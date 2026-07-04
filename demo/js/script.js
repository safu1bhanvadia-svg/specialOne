// ---------- Countdown ----------
const PARTY_DATE = new Date('2026-08-22T18:00:00').getTime();

function updateCountdown(){
  const now = new Date().getTime();
  const dist = PARTY_DATE - now;

  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minsEl = document.getElementById('mins');
  const secsEl = document.getElementById('secs');
  if(!daysEl) return;

  if(dist < 0){
    daysEl.textContent = hoursEl.textContent = minsEl.textContent = secsEl.textContent = '00';
    return;
  }

  const days = Math.floor(dist / (1000*60*60*24));
  const hours = Math.floor((dist % (1000*60*60*24)) / (1000*60*60));
  const mins = Math.floor((dist % (1000*60*60)) / (1000*60));
  const secs = Math.floor((dist % (1000*60)) / 1000);

  daysEl.textContent = String(days).padStart(2,'0');
  hoursEl.textContent = String(hours).padStart(2,'0');
  minsEl.textContent = String(mins).padStart(2,'0');
  secsEl.textContent = String(secs).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ---------- Scroll fade-in ----------
const faders = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
faders.forEach(el => observer.observe(el));

// ---------- Tilt effect on info cards ----------
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height/2) / rect.height) * -10;
    const rotateY = ((x - rect.width/2) / rect.width) * 10;
    card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ---------- Smooth nav active state ----------
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// ---------- Prefilled email: select-all on focus for easy replace ----------
const rsvpEmail = document.getElementById('rsvp-email');
if(rsvpEmail){
  rsvpEmail.addEventListener('focus', () => rsvpEmail.select());
}

// ---------- RSVP form (EmailJS) ----------
// Sign up free at emailjs.com, add an email service (Gmail etc), create a
// template with variables: from_name, from_email, status, message.
// Then paste your 3 IDs below.
const EMAILJS_PUBLIC_KEY = 'jdU1_us1uPfgIROgu';
const EMAILJS_SERVICE_ID = 'service_goia8gl';
const EMAILJS_TEMPLATE_ID = 'template_gfq8b46';

if(window.emailjs){
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

const rsvpForm = document.getElementById('rsvp-form');
const formStatus = document.getElementById('form-status');

function getRsvpFormData(){
  return {
    from_name: document.getElementById('rsvp-name').value,
    from_email: document.getElementById('rsvp-email').value,
    status: document.getElementById('rsvp-status').value,
    message: document.getElementById('rsvp-message').value
  };
}

if(rsvpForm){
  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = rsvpForm.querySelector('.btn-rsvp');
    const original = btn.textContent;

    if(EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY'){
      formStatus.textContent = 'Email not connected yet — add your EmailJS IDs in js/script.js';
      formStatus.style.color = '#c0392b';
      return;
    }

    const params = getRsvpFormData();

    btn.disabled = true;
    btn.textContent = 'Sending...';
    formStatus.textContent = '';

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params)
      .then(() => {
        btn.textContent = 'Sent! 🎉';
        formStatus.style.color = '#3a9d5d';
        formStatus.textContent = 'RSVP sent — check your inbox soon!';
        rsvpForm.reset();
      })
      .catch((err) => {
        btn.textContent = original;
        formStatus.style.color = '#c0392b';
        formStatus.textContent = 'Failed to send. Try again.';
        console.error('EmailJS error:', err);
      })
      .finally(() => {
        btn.disabled = false;
        setTimeout(() => { btn.textContent = original; }, 3000);
      });
  });
}
