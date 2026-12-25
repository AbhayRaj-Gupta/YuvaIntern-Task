const themeToggle = document.querySelector("#theme-toggle");
const contactForm = document.querySelector("#contact-form");
const emailInput = document.querySelector("#email");
const emailError = document.querySelector("#email-error");
const formSuccess = document.querySelector("#form-success");
const backToTop = document.querySelector("#back-to-top");

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.textContent = isDark ? "Switch to light mode" : "Switch to dark mode";
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formSuccess.hidden = true;

  if (!emailInput.value.trim()) {
    emailError.textContent = "Please enter your email address.";
  } else if (emailInput.validity.typeMismatch) {
    emailError.textContent = "Please enter a valid email address.";
  } else {
    emailError.hidden = true;
    emailInput.removeAttribute("aria-invalid");
    formSuccess.hidden = false;
    return;
  }

  emailError.hidden = false;
  emailInput.setAttribute("aria-invalid", "true");
  emailInput.focus();
});

emailInput.addEventListener("input", () => {
  emailError.hidden = true;
  emailInput.removeAttribute("aria-invalid");
  formSuccess.hidden = true;
});

window.addEventListener("scroll", () => {
  backToTop.hidden = window.scrollY < 250;
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
