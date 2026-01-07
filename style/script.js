document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".cta-form");
  const input = document.querySelector(".cta-input");
  const error = document.querySelector(".cta-error");

  if (!form || !input || !error) return;

  const showError = () => {
    error.classList.add("is-visible");
    input.classList.add("is-error");
    input.setAttribute("aria-invalid", "true");
  };

  const hideError = () => {
    error.classList.remove("is-visible");
    input.classList.remove("is-error");
    input.removeAttribute("aria-invalid");
  };

  const isValidEmail = (value) => {
    const re = /^(?!\s).+@.+(?<!\s)$/;
    return re.test(value.trim());
  };

  form.addEventListener("submit", (e) => {
    const value = input.value.trim();

    if (!value || !isValidEmail(value)) {
      e.preventDefault();
      showError();
      input.focus();
      return;
    }

    hideError();
  });

  input.addEventListener("input", () => {
    if (error.classList.contains("is-visible")) {
      const value = input.value.trim();
      if (value && isValidEmail(value)) hideError();
    }
  });
});
