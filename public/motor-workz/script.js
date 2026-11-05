const config = window.MOTOR_WORKZ_CONFIG || {};
const phone = (config.phone || '').trim();
const email = (config.email || '').trim();
const phoneText = phone || 'Phone number coming soon';
for (const id of ['phone-link', 'footer-phone']) {
  const el = document.getElementById(id);
  if (el) { el.textContent = phoneText; el.href = phone ? `tel:${phone.replace(/[^+\d]/g, '')}` : '#contact'; }
}
const emailLink = document.getElementById('email-link');
emailLink.textContent = email || 'Email coming soon';
emailLink.href = email ? `mailto:${email}` : '#contact';
document.getElementById('service-area').textContent = config.serviceArea || 'Contact us for service area details';
document.getElementById('year').textContent = new Date().getFullYear();
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('navigation');
toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); toggle.textContent = open ? '✕' : '☰'; });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = '☰'; }));
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const status = document.getElementById('form-status');
  if (!email) { status.textContent = 'Add the business email address to config.js before using this form.'; return; }
  const data = new FormData(e.currentTarget);
  const subject = `Motor Workz inquiry: ${data.get('service')}`;
  const body = `Name: ${data.get('name')}\nReply email: ${data.get('reply')}\nService: ${data.get('service')}\n\n${data.get('message')}`;
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = 'Your email app should open with a prepared message. Please press Send there.';
});
