window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    preloader.classList.add('loaded');
    setTimeout(() => preloader.remove(), 800);
  }
});

const smoothLinks = document.querySelectorAll('a[href^="#"]');
for (const link of smoothLinks) {
  link.addEventListener('click', function (e) {
    if (this.hash !== '') {
      e.preventDefault();
      const target = document.querySelector(this.hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
}

const testimonials = document.querySelectorAll('.testimonial-card');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
let currentTestimonial = 0;

function showTestimonial(index) {
  testimonials.forEach((card, idx) => {
    card.classList.toggle('active', idx === index);
  });
}

function nextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  showTestimonial(currentTestimonial);
}

function prevTestimonial() {
  currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
  showTestimonial(currentTestimonial);
}

if (nextBtn && prevBtn && testimonials.length) {
  nextBtn.addEventListener('click', nextTestimonial);
  prevBtn.addEventListener('click', prevTestimonial);
  setInterval(nextTestimonial, 7000);
}

gsap.registerPlugin(ScrollTrigger);

gsap.from('.hero-copy', {
  opacity: 0,
  y: 40,
  duration: 1.5,
  ease: 'power3.out',
});

gsap.from('.hero-buttons a', {
  opacity: 0,
  y: 25,
  duration: 1.1,
  delay: 0.6,
  stagger: 0.15,
  ease: 'power3.out',
});

gsap.utils.toArray('.glass-card, .feature-card, .gallery-item, .icon-card, .event-card, .night-panel').forEach((section) => {
  gsap.from(section, {
    opacity: 0,
    y: 40,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: section,
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
  });
});

gsap.to('.floating-dot', {
  y: -20,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut',
  duration: 5,
});

gsap.to('.hero-video', {
  scale: 1.06,
  duration: 40,
  ease: 'power1.inOut',
});

const menuCards = document.querySelectorAll('.menu-card');
menuCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  });
});

const form = document.querySelector('.form-card form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Thank you! Your table reservation request has been sent.');
    form.reset();
  });
}
