<?php
/**
 * Contact form handler for dtspk.com
 * Receives the website's contact / quote forms and emails them to the DTS inbox.
 * Sends through the Titan mailbox over SMTP when mail-config.php has its password
 * (reliable: passes SPF), otherwise falls back to the hosting server's mail().
 *
 * Responds with JSON when the request asks for it (the site's JavaScript does),
 * otherwise redirects back to the page the form was sent from.
 */

/* ---------- Settings ---------- */
$TO_EMAIL   = 'info@dtspk.com';              // where enquiries are delivered
$FROM_EMAIL = 'no-reply@dtspk.com';          // must be an address on this domain so mail isn't flagged as spam
$FROM_NAME  = 'DTS Website';
$MAX_PER_WINDOW = 5;                         // max submissions per IP ...
$WINDOW_SECONDS = 600;                       // ... in this many seconds
// Automatic "thank you" email to the visitor. Demo requests always get one;
// set this to true to send one for every contact / quote form as well.
$THANK_YOU_FOR_ALL_FORMS = false;

require __DIR__ . '/mail-templates.php';     // email designs and wording

// SMTP login lives in mail-config.php (kept separate so this file can be shared safely).
$SMTP = is_file(__DIR__ . '/mail-config.php') ? (array)(include __DIR__ . '/mail-config.php') : [];
$useSmtp = !empty($SMTP['password']);
if ($useSmtp) {
    $FROM_EMAIL = $SMTP['username'];         // Titan only sends as the mailbox that logged in
}

date_default_timezone_set('Asia/Karachi');

/* ---------- Helpers ---------- */
$wantsJson = stripos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;

function respond($ok, $message, $status = 200) {
    global $wantsJson;
    if ($wantsJson) {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'message' => $message]);
    } else {
        $back = $_SERVER['HTTP_REFERER'] ?? '/';
        $back = preg_replace('/[?#].*$/', '', $back) . '?sent=' . ($ok ? '1' : '0');
        header('Location: ' . $back, true, 303);
    }
    exit;
}

// Plain single-line text: no line breaks (prevents header injection), trimmed and length-limited.
function line($key, $max = 200) {
    $v = trim((string)($_POST[$key] ?? ''));
    $v = preg_replace('/[\r\n\t]+/', ' ', $v);
    return mb_substr($v, 0, $max);
}

function encode_header($text) {
    return '=?UTF-8?B?' . base64_encode($text) . '?=';
}

// Sends one email with a plain-text and an HTML version. $extraHeaders: e.g. Reply-To.
// Returns true, or an error string for the log.
function send_email($to, $subject, $text, $html, $extraHeaders = '', $fromName = null) {
    global $SMTP, $useSmtp, $FROM_EMAIL, $FROM_NAME;
    $boundary = '=_dts_' . bin2hex(random_bytes(8));
    $headers  = 'From: ' . encode_header($fromName ?? $FROM_NAME) . " <$FROM_EMAIL>\r\n";
    $headers .= $extraHeaders;
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: multipart/alternative; boundary=\"$boundary\"\r\n";
    $headers .= "X-Mailer: DTS-Website\r\n";

    $body  = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n";
    $body .= chunk_split(base64_encode($text));
    $body .= "--$boundary\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n";
    $body .= chunk_split(base64_encode($html));
    $body .= "--$boundary--\r\n";

    if ($useSmtp) {
        return smtp_send($SMTP, $FROM_EMAIL, $to, encode_header($subject), $body, $headers);
    }
    return @mail($to, encode_header($subject), $body, $headers, '-f' . $FROM_EMAIL) ? true : 'mail() failed';
}

// Minimal SMTP client (implicit TLS, AUTH LOGIN). Returns true, or an error string.
function smtp_send($cfg, $from, $to, $subject, $body, $headers) {
    $fp = @stream_socket_client('ssl://' . $cfg['host'] . ':' . $cfg['port'], $errno, $errstr, 20);
    if (!$fp) return "connect failed: $errstr ($errno)";
    stream_set_timeout($fp, 20);

    $read = function () use ($fp) {
        $out = '';
        while (($l = fgets($fp, 515)) !== false) {
            $out .= $l;
            if (strlen($l) < 4 || $l[3] === ' ') break;   // last line of a multi-line reply
        }
        return $out;
    };
    $cmd = function ($line, $expect) use ($fp, $read) {
        if ($line !== null) fwrite($fp, $line . "\r\n");
        $reply = $read();
        return (int)substr($reply, 0, 3) === $expect ? true : trim($reply);
    };

    // Normalise line endings and dot-stuff lines that start with "." (RFC 5321).
    $body = preg_replace('/\r\n|\r|\n/', "\r\n", $body);
    $body = preg_replace('/^\./m', '..', $body);
    $data  = $headers;
    $data .= "To: <$to>\r\n";
    $data .= 'Subject: ' . $subject . "\r\n";
    $data .= 'Date: ' . date('r') . "\r\n";
    $data .= 'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . substr(strrchr($from, '@'), 1) . ">\r\n";
    $data .= "\r\n" . $body . "\r\n.";

    $steps = [
        [null, 220],
        ['EHLO ' . ($_SERVER['SERVER_NAME'] ?? 'localhost'), 250],
        ['AUTH LOGIN', 334],
        [base64_encode($cfg['username']), 334],
        [base64_encode($cfg['password']), 235],
        ["MAIL FROM:<$from>", 250],
        ["RCPT TO:<$to>", 250],
        ['DATA', 354],
        [$data, 250],
    ];
    foreach ($steps as $i => $s) {
        $r = $cmd($s[0], $s[1]);
        if ($r !== true) {
            fclose($fp);
            return 'step ' . ($i === 4 ? 'password' : $i) . ': ' . $r;   // never log the password itself
        }
    }
    fwrite($fp, "QUIT\r\n");
    fclose($fp);
    return true;
}

// Asks Google whether the visitor passed the "I'm not a robot" check. Returns true, or a reason for the log.
function recaptcha_check($secret, $token, $ip) {
    if ($token === '') return 'missing token';
    $fields = http_build_query(['secret' => $secret, 'response' => $token, 'remoteip' => $ip]);
    $url = 'https://www.google.com/recaptcha/api/siteverify';
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => $fields, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10]);
        $reply = curl_exec($ch);
    } else {
        $reply = @file_get_contents($url, false, stream_context_create(['http' => [
            'method' => 'POST', 'header' => 'Content-Type: application/x-www-form-urlencoded', 'content' => $fields, 'timeout' => 10,
        ]]));
    }
    $json = json_decode((string)$reply, true);
    if (!is_array($json)) return 'no reply from Google';
    return !empty($json['success']) ? true : (implode(', ', $json['error-codes'] ?? []) ?: 'rejected');
}

/* ---------- Checks ---------- */
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'Method not allowed.', 405);
}

// Honeypot: real visitors never fill this hidden field. Pretend success so bots move on.
if (!empty($_POST['_gotcha'])) {
    respond(true, 'Thank you.');
}

$name    = line('name', 100);
$email   = line('email', 150);
$company = line('company', 150);
$phone   = line('phone', 40);
$service = line('service', 100);
$page    = line('page', 150);
$message = trim(mb_substr((string)($_POST['message'] ?? ''), 0, 5000));

if ($name === '' || $email === '' || $phone === '' || $service === '') {
    respond(false, 'Please fill in name, email, phone and what you are interested in.', 422);
}
// The page checks the number for the chosen country; here only its length (7 to 15 digits, the international limit).
$phoneDigits = strlen(preg_replace('/\D/', '', $phone));
if ($phoneDigits < 7 || $phoneDigits > 15) {
    respond(false, 'Please enter a valid phone number.', 422);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(false, 'Please enter a valid email address.', 422);
}

// Simple per-IP rate limit, stored in the server's temp folder.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = rtrim(sys_get_temp_dir(), '/\\') . '/dts_form_' . md5($ip);
$now = time();
$hits = [];
if (is_file($rateFile)) {
    $hits = array_filter(
        array_map('intval', explode(',', (string)@file_get_contents($rateFile))),
        function ($t) use ($now, $WINDOW_SECONDS) { return $t > $now - $WINDOW_SECONDS; }
    );
}
if (count($hits) >= $MAX_PER_WINDOW) {
    respond(false, 'Too many messages from your connection. Please try again in a few minutes.', 429);
}

// reCAPTCHA: on when mail-config.php has a 'recaptcha_secret'. Must be checked here
// because bots post straight to this file without opening the page.
if (!empty($SMTP['recaptcha_secret'])) {
    $token = is_string($_POST['g-recaptcha-response'] ?? null) ? $_POST['g-recaptcha-response'] : '';
    $check = recaptcha_check($SMTP['recaptcha_secret'], $token, $ip);
    if ($check !== true) {
        error_log('DTS contact form: reCAPTCHA failed - ' . $check);
        respond(false, 'Security check failed. Please tick "I\'m not a robot" and try again.', 422);
    }
}

/* ---------- Build and send the email ---------- */
// Demo request? The demo form sends the service as "<Product> demo" (e.g. "eQualitySphere demo").
$product = '';
foreach ($MAIL_PRODUCTS as $p) {
    if (strcasecmp($service, $p . ' demo') === 0) { $product = $p; break; }
}
$sendThankYou = $product !== '' || $THANK_YOU_FOR_ALL_FORMS;

$data = [
    'name' => $name, 'email' => $email, 'company' => $company, 'phone' => $phone,
    'service' => $service, 'page' => $page, 'message' => $message,
    'product' => $product, 'ip' => $ip, 'date' => date('d M Y, H:i'),
    'autoReplied' => $sendThankYou,
];

// 1. Email to DTS. This one must succeed; Reply goes straight to the visitor.
$mail = notification_email($data);
$result = send_email($TO_EMAIL, $mail['subject'], $mail['text'], $mail['html'],
    'Reply-To: ' . encode_header($name) . " <$email>\r\n");
if ($result !== true) {
    error_log('DTS contact form: sending failed for ' . $email . ' - ' . $result);
    respond(false, 'Could not send your message right now. Please email us at ' . $TO_EMAIL . '.', 500);
}

// 2. Thank-you email to the visitor. A failure here is only logged: their message already reached DTS.
if ($sendThankYou) {
    $thanks = thank_you_email($data);
    $r = send_email($email, $thanks['subject'], $thanks['text'], $thanks['html'],
        'Reply-To: ' . encode_header($MAIL_SITE['name']) . ' <' . $TO_EMAIL . ">\r\nAuto-Submitted: auto-replied\r\n",
        $MAIL_SITE['name']);
    if ($r !== true) error_log('DTS contact form: thank-you email failed for ' . $email . ' - ' . $r);
}

$hits[] = $now;
@file_put_contents($rateFile, implode(',', $hits));

respond(true, "Thank you. We'll get back to you within 24 hours.");
