<?php
/**
 * Email templates used by send-mail.php.
 *
 *  - notification_email(): the email DTS receives for every form submission
 *  - thank_you_email():    the automatic "thank you" sent to the person who filled in the form
 *
 * Edit the wording or company details here. Each function returns
 * ['subject' => ..., 'html' => ..., 'text' => ...]; the text version is shown by email
 * apps that can't display HTML, so keep both in step.
 * Images must be full https:// URLs.
 */
if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === basename(__FILE__)) { http_response_code(404); exit; }

/* ---------- Company details ---------- */
$MAIL_SITE = [
    'name'    => 'Dynamics Technology Systems',
    'url'     => 'https://dtspk.com',
    'logo'    => 'https://dtspk.com/images/logo.png',
    'phone'   => '+92 21 34822216',
    'email'   => 'info@dtspk.com',
    'address' => 'C-222, 1st Floor, Block 6, Gulshan-e-Iqbal, Karachi, Pakistan',
];
// Products with a demo form (matched against the "service" field, e.g. "eQualitySphere demo").
$MAIL_PRODUCTS = ['eQualitySphere', 'DeepDMS', 'StewardArc', 'Fleet Desk', 'Data Warden', 'PartnerHub', 'Campus360'];

/* ---------- Helpers ---------- */
function m_e($s) { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }

function m_first_name($name) {
    $first = preg_split('/\s+/', trim($name))[0] ?? '';
    return $first !== '' ? $first : 'there';
}

// Plain white email: logo + company name, the content, a short footer.
function m_layout($content) {
    global $MAIL_SITE;
    $s = $MAIL_SITE;
    return '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' . m_e($s['name']) . '</title></head>'
        . '<body style="margin:0;padding:0;background:#ffffff">'
        . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:32px 16px">'
        . '<table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:560px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#222222">'
        . '<tr><td style="padding-bottom:20px;border-bottom:1px solid #e5e7eb">'
        . '<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>'
        . '<td style="vertical-align:middle"><img src="' . m_e($s['logo']) . '" alt="DTS" width="40" height="40" style="display:block;border:0"></td>'
        . '<td style="vertical-align:middle;padding-left:10px;font-size:16px;font-weight:bold;color:#222222">' . m_e($s['name']) . '</td>'
        . '</tr></table></td></tr>'
        . '<tr><td style="padding:24px 0">' . $content . '</td></tr>'
        . '<tr><td style="padding-top:16px;border-top:1px solid #e5e7eb;font-size:12px;line-height:1.6;color:#888888">'
        . m_e($s['name']) . ' · ' . m_e($s['address']) . '<br>'
        . m_e($s['phone']) . ' · <a href="mailto:' . m_e($s['email']) . '" style="color:#888888">' . m_e($s['email']) . '</a> · <a href="' . m_e($s['url']) . '" style="color:#888888">dtspk.com</a>'
        . '</td></tr>'
        . '</table></td></tr></table></body></html>';
}

/* ---------- 1. Email DTS receives ---------- */
function notification_email(array $d) {
    $subject = ($d['product'] ? 'Demo request: ' . $d['product'] : 'New website enquiry') . ' from ' . $d['name']
        . ($d['company'] !== '' ? ' (' . $d['company'] . ')' : '');

    $rows = [
        'Name'    => $d['name'],
        'Email'   => $d['email'],
        'Phone'   => $d['phone'],
        'Company' => $d['company'],
        'Service' => $d['service'],
        'Page'    => $d['page'],
    ];
    $table = '';
    $list  = '';
    foreach ($rows as $label => $value) {
        if ($value === '') continue;
        $table .= '<tr><td style="padding:4px 16px 4px 0;color:#888888;vertical-align:top">' . $label . '</td><td style="padding:4px 0;vertical-align:top">' . m_e($value) . '</td></tr>';
        $list  .= str_pad($label . ':', 10) . $value . "\n";
    }
    $msg   = $d['message'] !== '' ? $d['message'] : '(No message)'; // the message field is optional
    $intro = $d['product'] ? 'New demo request for ' . $d['product'] . '.' : 'New enquiry from the website.';

    $content = '<p style="margin:0 0 16px">' . m_e($intro) . '</p>'
        . '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="font-size:15px;margin-bottom:20px">' . $table . '</table>'
        . '<p style="margin:0 0 4px;color:#888888">Message</p>'
        . '<p style="margin:0 0 20px">' . nl2br(m_e($msg)) . '</p>'
        . '<p style="margin:0;font-size:13px;color:#888888">' . m_e($d['date']) . ' · IP ' . m_e($d['ip']) . '<br>Reply to this email to answer ' . m_e($d['name']) . ' directly.</p>';

    $text = "$intro\n\n$list\nMessage:\n{$msg}\n\n{$d['date']} · IP {$d['ip']}\nReply to this email to answer {$d['name']} directly.\n";

    return ['subject' => $subject, 'html' => m_layout($content), 'text' => $text];
}

/* ---------- 2. Automatic thank-you to the visitor ---------- */
function thank_you_email(array $d) {
    global $MAIL_SITE;
    $s = $MAIL_SITE;
    $first = m_first_name($d['name']);

    if ($d['product']) {
        $subject = 'Thank you for your ' . $d['product'] . ' demo request';
        $line = 'Thank you for requesting a demo of ' . $d['product'] . '. We have received your request and our team will contact you within 24 hours to arrange a time.';
    } else {
        $subject = 'Thank you for contacting ' . $s['name'];
        $line = 'Thank you for contacting us. We have received your message and will get back to you within 24 hours.';
    }
    $help = 'If you need anything in the meantime, just reply to this email or call us on ' . $s['phone'] . '.';

    $content = '<p style="margin:0 0 16px">Hi ' . m_e($first) . ',</p>'
        . '<p style="margin:0 0 16px">' . m_e($line) . '</p>'
        . '<p style="margin:0 0 16px">' . m_e($help) . '</p>'
        . '<p style="margin:0">Regards,<br>DTS Team</p>';

    $text = "Hi $first,\n\n$line\n\n$help\n\nRegards,\nDTS Team\n\n"
        . "{$s['name']} · {$s['address']}\n{$s['phone']} · {$s['email']} · dtspk.com\n";

    return ['subject' => $subject, 'html' => m_layout($content), 'text' => $text];
}
