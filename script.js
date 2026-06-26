const body = document.body;
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const navLinks = document.querySelectorAll(".main-nav a");
const timeButtons = document.querySelectorAll(".times button");
const accordionButtons = document.querySelectorAll(".accordion button");
const bookingForm = document.querySelector(".booking-form");

menuToggle?.addEventListener("click", () => {
  const isOpen = body.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    body.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("click", (event) => {
  if (!body.classList.contains("menu-open")) return;
  if (nav?.contains(event.target) || menuToggle?.contains(event.target)) return;
  body.classList.remove("menu-open");
  menuToggle?.setAttribute("aria-expanded", "false");
});

timeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    timeButtons.forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
  });
});

accordionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("active");
  });
});

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const submitButton = bookingForm.querySelector("button[type='submit']");
  const originalText = submitButton.textContent;
  submitButton.textContent = "Заявка отправлена";
  submitButton.disabled = true;

  window.setTimeout(() => {
    submitButton.textContent = originalText;
    submitButton.disabled = false;
    bookingForm.reset();
  }, 2200);
});
