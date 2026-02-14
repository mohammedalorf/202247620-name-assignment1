const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('theme');

const initialTheme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : 'light';
root.setAttribute('data-theme', initialTheme);

function updateThemeButtonLabel() {
  if (!themeToggle) return;
  const isDark = root.getAttribute('data-theme') === 'dark';
  themeToggle.textContent = isDark ? 'Light' : 'Dark';
}

if (themeToggle) {
  updateThemeButtonLabel();

  themeToggle.addEventListener('click', () => {
    const currentTheme = root.getAttribute('data-theme');
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
    updateThemeButtonLabel();
  });
}

// Smooth scrolling for anchor links with fixed-header offset.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 10;

    window.scrollTo({
      top: targetTop,
      behavior: 'smooth',
    });

    history.pushState(null, '', targetId);
  });
});

const form = document.getElementById('contact-form');

if (form) {
  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('name-error'),
      validate: (value) => {
        if (value.trim().length < 2) return 'Please enter at least 2 characters.';
        return '';
      },
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('email-error'),
      validate: (value) => {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value.trim())) return 'Please enter a valid email address.';
        return '';
      },
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('message-error'),
      validate: (value) => {
        if (value.trim().length < 10) return 'Message must be at least 10 characters.';
        return '';
      },
    },
  };

  const formStatus = document.getElementById('form-status');

  function setFieldState(fieldConfig, message) {
    fieldConfig.error.textContent = message;
    const invalid = message.length > 0;
    fieldConfig.input.classList.toggle('invalid', invalid);
    fieldConfig.input.setAttribute('aria-invalid', invalid ? 'true' : 'false');
  }

  function validateField(fieldConfig) {
    const message = fieldConfig.validate(fieldConfig.input.value);
    setFieldState(fieldConfig, message);
    return !message;
  }

  Object.values(fields).forEach((fieldConfig) => {
    fieldConfig.input.addEventListener('input', () => {
      validateField(fieldConfig);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = '';

    const results = Object.values(fields).map((fieldConfig) => validateField(fieldConfig));
    const isValid = results.every(Boolean);

    if (!isValid) {
      formStatus.textContent = 'Please fix the highlighted fields and try again.';
      formStatus.style.color = 'var(--error)';
      return;
    }

    formStatus.textContent = 'Thanks! Your message was validated successfully.';
    formStatus.style.color = 'var(--success)';
    form.reset();

    Object.values(fields).forEach((fieldConfig) => {
      setFieldState(fieldConfig, '');
    });
  });
}

const yearSpan = document.getElementById('current-year');
if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}
