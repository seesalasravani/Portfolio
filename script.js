
// DOM Elements
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');
const themeToggle = document.getElementById('toggle');
const scrollUp = document.getElementById('scroll-up');
const sections = document.querySelectorAll('section');
const form = document.getElementById('contact-form');
const yearElement = document.getElementById('year');

// Mobile menu toggle
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.add('show-menu');
  });
}

if (navClose) {
  navClose.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
}

// Close mobile menu when clicking on nav link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('show-menu');
  });
});

// Theme toggle
const setTheme = (isDark) => {
  if (isDark) {
    document.body.classList.add('dark-theme');
    localStorage.setItem('theme', 'dark');
  } else {
    document.body.classList.remove('dark-theme');
    localStorage.setItem('theme', 'light');
  }
};

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (themeToggle) {
  if (savedTheme === 'dark') {
    setTheme(true);
    themeToggle.checked = true;
  } else if (savedTheme === 'light') {
    setTheme(false);
    themeToggle.checked = false;
  }

  // Toggle theme on checkbox change
  themeToggle.addEventListener('change', () => {
    setTheme(themeToggle.checked);
  });
} else {
  // Apply saved theme even if the toggle control is missing
  if (savedTheme === 'dark') setTheme(true);
  else if (savedTheme === 'light') setTheme(false);
} 

// Scroll up button
window.addEventListener('scroll', () => {
  if (!scrollUp) return; // guard

  if (window.scrollY >= 200) {
    scrollUp.classList.add('show-scroll');
  } else {
    scrollUp.classList.remove('show-scroll');
  }
});

// Active link on scroll
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    const selector = `.nav__link[href*="${sectionId}"]`;
    const navLink = document.querySelector(selector);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      if (navLink) navLink.classList.add('active-link');
    } else {
      if (navLink) navLink.classList.remove('active-link');
    }
  });
});

// Animate skill bars on scroll
const animateSkills = () => {
  const skillBars = document.querySelectorAll('.skills__progress');
  
  skillBars.forEach(bar => {
    const width = bar.getAttribute('data-width');
    bar.style.width = `${width}%`;
  });
};

// Intersection Observer for animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // animate skills when the skills section (or its content) becomes visible
      if (entry.target.id === 'skills' || entry.target.querySelector('.skills__content')) {
        animateSkills();
      }
      entry.target.classList.add('animate');
    }
  });
}, {
  threshold: 0.1
});

sections.forEach(section => {
  observer.observe(section);
});

// Form validation
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const getError = (input) => input ? input.closest('.form__group').querySelector('.form__error') : null;

    // Validate name
    const nameInput = document.getElementById('name');
    const nameError = getError(nameInput);
    if (!nameInput || nameInput.value.trim() === '') {
      if (nameError) { nameError.textContent = 'Name is required'; nameError.classList.add('show'); }
      isValid = false;
    } else if (nameError) {
      nameError.classList.remove('show');
    }

    // Validate email
    const emailInput = document.getElementById('email');
    const emailError = getError(emailInput);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput || emailInput.value.trim() === '') {
      if (emailError) { emailError.textContent = 'Email is required'; emailError.classList.add('show'); }
      isValid = false;
    } else if (!emailRegex.test(emailInput.value)) {
      if (emailError) { emailError.textContent = 'Please enter a valid email'; emailError.classList.add('show'); }
      isValid = false;
    } else if (emailError) {
      emailError.classList.remove('show');
    }

    // Validate message
    const messageInput = document.getElementById('message');
    const messageError = getError(messageInput);
    if (!messageInput || messageInput.value.trim() === '') {
      if (messageError) { messageError.textContent = 'Message is required'; messageError.classList.add('show'); }
      isValid = false;
    } else if (messageError) {
      messageError.classList.remove('show');
    }

    // If form is valid, show success message
    if (isValid) {
      const successMessage = document.getElementById('form-success');
      if (successMessage) successMessage.classList.add('show');
      form.reset();
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        if (successMessage) successMessage.classList.remove('show');
      }, 5000);
    }
  });
} 

// Set current year in footer
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Animate home content
  const homeContent = document.querySelector('.home__content');
  if (homeContent) {
    homeContent.classList.add('animate');
  }

  // Animate about image
  const aboutImage = document.querySelector('.about__image');
  if (aboutImage) {
    aboutImage.classList.add('animate');
  }
});
  