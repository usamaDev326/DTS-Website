function sendDtsForm() {
    var nameEl = document.getElementById('cf-name');
    var emailEl = document.getElementById('cf-email');
    var msgEl = document.getElementById('cf-message');
    var statusEl = document.getElementById('cf-status');
    if (!nameEl || !emailEl || !msgEl) return;

    var name = nameEl.value.trim();
    var email = emailEl.value.trim();
    var message = msgEl.value.trim();

    if (!name || !email || !message) {
        statusEl.textContent = 'Please fill in your name, email, and message.';
        return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
        statusEl.textContent = 'Please enter a valid email address.';
        return;
    }

    statusEl.textContent = 'Sending...';

    fetch('https://formspree.io/f/mkoyyezy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, email: email, message: message })
    }).then(function (res) {
        if (res.ok) {
            statusEl.textContent = "Message sent — we'll reply within 24 hours.";
            nameEl.value = '';
            emailEl.value = '';
            msgEl.value = '';
        } else {
            statusEl.textContent = 'Something went wrong. Please try again.';
        }
    }).catch(function () {
        statusEl.textContent = 'Could not send. Please check your connection.';
    });
}
