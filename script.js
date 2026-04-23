const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const form = document.getElementById('campaignForm');
const formMessage = document.getElementById('formMessage');
const counters = document.querySelectorAll('.counter');
const revealItems = document.querySelectorAll('.reveal');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const animateCounter = (counter) => {
  const rawTarget = Number(counter.dataset.target);
  const isDecimal = String(counter.dataset.target).includes('.');
  const duration = 1500;
  const start = performance.now();

  const step = (timestamp) => {
    const progress = Math.min((timestamp - start) / duration, 1);
    const current = rawTarget * progress;

    if (isDecimal) {
      counter.textContent = current.toFixed(2).replace(/\.00$/, '');
    } else {
      counter.textContent = Math.floor(current).toLocaleString();
    }

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      counter.textContent = isDecimal
        ? rawTarget.toFixed(2).replace(/\.00$/, '')
        : rawTarget.toLocaleString();
    }
  };

  requestAnimationFrame(step);
};

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      if (entry.target.querySelector('.counter')) {
        entry.target.querySelectorAll('.counter').forEach(counter => {
          if (!counter.dataset.started) {
            counter.dataset.started = 'true';
            animateCounter(counter);
          }
        });
      }

      if (entry.target.classList.contains('counter') && !entry.target.dataset.started) {
        entry.target.dataset.started = 'true';
        animateCounter(entry.target);
      }

      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

revealItems.forEach(item => revealObserver.observe(item));
counters.forEach(counter => revealObserver.observe(counter));

if (form && formMessage) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = formData.get('name');
    const interest = formData.get('interest');

    formMessage.textContent = `Thanks, ${name}. You're in for ${interest}. Nice choice. Doing nothing was never a great campaign strategy anyway.`;
    form.reset();
  });
}