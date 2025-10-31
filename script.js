// script.js - mobile nav toggle, header scroll class, simple form UI

// Back to Top functionality
function handleBackToTop() {
  const backToTopButton = document.getElementById('backToTop');
  const scrollThreshold = 400; // Show button after scrolling down 400px

  // Show/hide button based on scroll position
  function toggleBackToTopButton() {
    if (window.scrollY > scrollThreshold) {
      backToTopButton.classList.remove('hidden', 'opacity-0');
    } else {
      backToTopButton.classList.add('opacity-0');
      // Add hidden class after fade out animation
      setTimeout(() => {
        if (window.scrollY <= scrollThreshold) {
          backToTopButton.classList.add('hidden');
        }
      }, 300);
    }
  }

  // Smooth scroll to top
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  // Add event listeners
  window.addEventListener('scroll', toggleBackToTopButton);
  backToTopButton.addEventListener('click', scrollToTop);
}

document.addEventListener('DOMContentLoaded', function () {
  // Initialize back to top functionality
  handleBackToTop();

  // mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const navOpenIcon = document.getElementById('navOpenIcon');
  const navCloseIcon = document.getElementById('navCloseIcon');

  navToggle.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('hidden');
    // show/hide icons
    navOpenIcon.classList.toggle('hidden');
    navCloseIcon.classList.toggle('hidden');
  });

  // header shadow on scroll
  const header = document.querySelector('header');
  const scrolledClass = 'scrolled';
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) header.classList.add(scrolledClass);
    else header.classList.remove(scrolledClass);
  });

  // contact form status feedback
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      // Show immediate feedback; Formspree will handle the network request.
      // Let the form submit normally (so Formspree receives it).
      formStatus.classList.remove('hidden');
      formStatus.textContent = 'Sending...';
      // Hide after some time (Formspree will send email)
      setTimeout(() => {
        formStatus.textContent = 'Message sent — we’ll get back to you soon.';
      }, 1500);
    });
  }

  // Smooth scroll for internal links (extra for browsers without css smooth scroll)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        // Close mobile menu if it's open
        if (!mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden');
          navOpenIcon.classList.remove('hidden');
          navCloseIcon.classList.add('hidden');
        }
        const target = document.querySelector(href);
        if (target) {
          const offset = 80; // header height
          const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });
});