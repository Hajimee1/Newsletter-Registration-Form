const form = document.querySelector(".form");
const emailInput = document.querySelector(".mail");
const successMenu = document.querySelector(".success");

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = emailInput.value.trim();
  const isValid = validateEmail(value);

  if (!isValid) {
    form.classList.add("invalid");
    successMenu.classList.remove("active");
  } else {
    form.classList.remove("invalid");
    successMenu.classList.add("active");
  }
});

emailInput.addEventListener("input", () => {
  const value = emailInput.value.trim();
  const isValid = validateEmail(value);

  if (isValid) {
    form.classList.remove("invalid");
  }
});
const dismissBtn = document.querySelector(".dismiss-btn");

dismissBtn.addEventListener("click", () => {
  emailInput.value = "";
  successMenu.classList.remove("active");
});
