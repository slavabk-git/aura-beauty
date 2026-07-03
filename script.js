const body = document.body;
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const navLinks = document.querySelectorAll(".main-nav a");
const timeButtons = document.querySelectorAll(".times button");
const accordionButtons = document.querySelectorAll(".accordion button");
const bookingForm = document.querySelector(".booking-form");
const selectedDateInput = bookingForm?.querySelector("input[name='date']");
const selectedTimeInput = bookingForm?.querySelector("input[name='time']");
const phoneInput = bookingForm?.querySelector("input[name='phone']");
const formStatus = bookingForm?.querySelector(".form-status");
const calendarDays = document.querySelector(".days");
const calendarLabel = document.querySelector("[data-calendar-label]");
const previousMonthButton = document.querySelector("[data-calendar-prev]");
const nextMonthButton = document.querySelector("[data-calendar-next]");
const comparisonRanges = document.querySelectorAll(".comparison-range");

const today = new Date();
today.setHours(0, 0, 0, 0);

const firstAvailableDate = new Date(today);
firstAvailableDate.setDate(firstAvailableDate.getDate() + 1);

let displayedMonth = new Date(
  firstAvailableDate.getFullYear(),
  firstAvailableDate.getMonth(),
  1,
);
let selectedDate = new Date(firstAvailableDate);

const monthFormatter = new Intl.DateTimeFormat("ru-RU", {
  month: "long",
  year: "numeric",
});
const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

comparisonRanges.forEach((range) => {
  const comparison = range.closest("[data-comparison]");

  const updateComparison = () => {
    const value = Number(range.value);
    comparison?.style.setProperty("--comparison-position", `${value}%`);
    range.setAttribute("aria-valuetext", `${value}% фотографии после`);
  };

  range.addEventListener("input", updateComparison);
  range.addEventListener("dblclick", () => {
    range.value = "50";
    updateComparison();
  });
  updateComparison();
});

function closeMenu() {
  body.classList.remove("menu-open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Открыть меню");
}

menuToggle?.addEventListener("click", () => {
  const isOpen = body.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));

document.addEventListener("click", (event) => {
  if (!body.classList.contains("menu-open")) return;
  if (nav?.contains(event.target) || menuToggle?.contains(event.target)) return;
  closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && body.classList.contains("menu-open")) {
    closeMenu();
    menuToggle?.focus();
  }
});

function sameDate(first, second) {
  return (
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
}

function updateSelectedDate() {
  if (selectedDateInput) {
    selectedDateInput.value = dateFormatter.format(selectedDate);
  }
}

function renderCalendar() {
  if (!calendarDays || !calendarLabel) return;

  const year = displayedMonth.getFullYear();
  const month = displayedMonth.getMonth();
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  calendarLabel.textContent = monthFormatter.format(displayedMonth);
  calendarDays.replaceChildren();

  for (let index = 0; index < firstWeekday; index += 1) {
    const empty = document.createElement("span");
    empty.className = "calendar-empty";
    empty.setAttribute("aria-hidden", "true");
    calendarDays.append(empty);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day);
    const button = document.createElement("button");
    const isPast = date < today;
    const isSelected = sameDate(date, selectedDate);

    button.type = "button";
    button.textContent = String(day);
    button.dataset.date = [
      year,
      String(month + 1).padStart(2, "0"),
      String(day).padStart(2, "0"),
    ].join("-");
    button.disabled = isPast;
    button.classList.toggle("active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
    button.setAttribute("aria-label", dateFormatter.format(date));
    calendarDays.append(button);
  }

  const firstCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  previousMonthButton.disabled = displayedMonth <= firstCurrentMonth;
  updateSelectedDate();
}

calendarDays?.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-date]");
  if (!button || button.disabled) return;

  const [year, month, day] = button.dataset.date.split("-").map(Number);
  selectedDate = new Date(year, month - 1, day);
  renderCalendar();
});

previousMonthButton?.addEventListener("click", () => {
  displayedMonth = new Date(
    displayedMonth.getFullYear(),
    displayedMonth.getMonth() - 1,
    1,
  );
  renderCalendar();
});

nextMonthButton?.addEventListener("click", () => {
  displayedMonth = new Date(
    displayedMonth.getFullYear(),
    displayedMonth.getMonth() + 1,
    1,
  );
  renderCalendar();
});

timeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    timeButtons.forEach((item) => {
      item.classList.remove("selected");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("selected");
    button.setAttribute("aria-pressed", "true");
    if (selectedTimeInput) {
      selectedTimeInput.value = button.textContent.trim();
    }
  });
});

accordionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const content = document.getElementById(button.getAttribute("aria-controls"));
    const isOpen = button.getAttribute("aria-expanded") === "true";

    button.classList.toggle("active", !isOpen);
    button.setAttribute("aria-expanded", String(!isOpen));
    if (content) content.hidden = isOpen;
  });
});

document.querySelectorAll("[data-dialog-open]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.dialogOpen)?.showModal();
  });
});

document.querySelectorAll("[data-dialog-close]").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog")?.close());
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

phoneInput?.addEventListener("input", () => {
  const digits = phoneInput.value.replace(/\D/g, "");
  phoneInput.setCustomValidity(
    digits.length >= 10 ? "" : "Введите номер телефона полностью",
  );
});

bookingForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!bookingForm.reportValidity()) return;

  const submitButton = bookingForm.querySelector("button[type='submit']");
  const originalText = submitButton.textContent;
  const payload = Object.fromEntries(new FormData(bookingForm));

  submitButton.textContent = "Отправляем...";
  submitButton.disabled = true;
  formStatus.textContent = "";

  try {
    const response = await fetch("/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(result.message || "Не удалось отправить заявку");
    }

    formStatus.textContent = "Заявка отправлена. Администратор скоро свяжется с вами.";
    bookingForm.reset();
    selectedTimeInput.value = "12:00";
    updateSelectedDate();
  } catch (error) {
    formStatus.textContent = `${error.message}. Можно позвонить: +7 (495) 123-45-67.`;
  } finally {
    submitButton.textContent = originalText;
    submitButton.disabled = false;
  }
});

timeButtons.forEach((button) => {
  button.setAttribute(
    "aria-pressed",
    String(button.classList.contains("selected")),
  );
});
renderCalendar();
