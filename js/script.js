// Prompt for username on page load
window.addEventListener("load", function () {
    let userName = prompt("Welcome to Halcyon Dynamics! What is your name?");

    // If user cancels the prompt, use Guest
    if (!userName || userName.trim() === "") {
        userName = "Guest";
    }

    document.getElementById("username").textContent = userName;
});

// Form validation and submission (client-side)
document.getElementById("messageForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const form = e.target;
    const name = document.getElementById("name");
    const dob = document.getElementById("dob");
    const email = document.getElementById("email");
    const message = document.getElementById("messageText");
    const result = document.getElementById("result");

    form.querySelectorAll('.field-error').forEach(el => el.remove());
    [name, dob, email, message].forEach(input => input.removeAttribute('aria-invalid'));

    let firstInvalid = null;
    let hasError = false;

    function showError(input, text) {
        hasError = true;
        input.setAttribute('aria-invalid', 'true');
        const err = document.createElement('div');
        err.className = 'field-error';
        err.setAttribute('role', 'alert');
        err.textContent = text;
        input.parentNode.appendChild(err);
        if (!firstInvalid) firstInvalid = input;
    }

    if (!name.value.trim()) showError(name, 'Please enter your name.');
    if (!dob.value) showError(dob, 'Please enter your date of birth.');
    if (!email.value.trim()) showError(email, 'Please enter your email address.');
    else {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value.trim())) showError(email, 'Please enter a valid email address.');
    }
    if (!message.value.trim()) showError(message, 'Please write your message.');

    if (hasError) {
        result.innerHTML = '<p class="error-summary">Please enter required information and correct highlighted fields.</p>';
        result.classList.add('error-visible');
        if (firstInvalid) firstInvalid.focus();
        return;
    }

    // Escape input for safe display
    function escapeHtml(str) {
        return String(str).replace(/[&<>"']/g, function (m) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            }[m];
        });
    }

    function formatDateForDisplay(iso) {
        if (!iso) return '';
        const date = new Date(iso);
        if (isNaN(date)) return iso;
        const locale = 'en-GB';
        return date.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
    }

    const formattedDob = escapeHtml(formatDateForDisplay(dob.value));

    result.innerHTML = `
        <h3>Message Received</h3>
        <p><strong>Name:</strong> ${escapeHtml(name.value)}</p>
        <p><strong>Date of birth:</strong> ${formattedDob}</p>
        <p><strong>Email:</strong> ${escapeHtml(email.value)}</p>
        <p><strong>Message:</strong> ${escapeHtml(message.value)}</p>
    `;
    // show success style and clear any error style
    result.classList.remove('error-visible');
    result.classList.add('success');

    // briefly highlight then keep shown; remove success after a short time
    setTimeout(() => result.classList.remove('success'), 4000);

    // clear form and focus back to name for next message
    form.reset();
    name.focus();

    // ensure the result panel is visible to the user (scroll on small screens)
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// Mobile navbar toggle (hamburger)
document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function () {
            const open = navLinks.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    }
});
