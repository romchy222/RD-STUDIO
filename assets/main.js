const themeToggle = document.querySelector('[data-theme-toggle]');
const html = document.documentElement;

const storedTheme = localStorage.getItem('rd-theme');
if (storedTheme) {
  html.setAttribute('data-theme', storedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', current);
    localStorage.setItem('rd-theme', current);
    themeToggle.textContent = current === 'dark' ? 'Светлая тема' : 'Тёмная тема';
  });

  const initial = html.getAttribute('data-theme') === 'dark' ? 'Светлая тема' : 'Тёмная тема';
  themeToggle.textContent = initial;
}

const forms = document.querySelectorAll('[data-validate]');
forms.forEach((form) => {
  form.addEventListener('submit', (event) => {
    const requiredFields = form.querySelectorAll('[data-required]');
    let valid = true;

    requiredFields.forEach((field) => {
      const errorTarget = form.querySelector(`[data-error-for="${field.name}"]`);
      const isCheckbox = field.type === 'checkbox';
      const value = isCheckbox ? field.checked : field.value.trim();

      if (!value) {
        valid = false;
        field.setAttribute('aria-invalid', 'true');
        if (errorTarget) {
          errorTarget.textContent = 'Заполните поле.';
        }
        return;
      }

      if (field.type === 'email') {
        const isEmail = /\S+@\S+\.\S+/.test(field.value.trim());
        if (!isEmail) {
          valid = false;
          field.setAttribute('aria-invalid', 'true');
          if (errorTarget) {
            errorTarget.textContent = 'Введите корректный email.';
          }
          return;
        }
      }

      field.removeAttribute('aria-invalid');
      if (errorTarget) {
        errorTarget.textContent = '';
      }
    });

    if (!valid) {
      event.preventDefault();
    }
  });
});
