const TELEGRAM_API = "https://api.telegram.org";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function clean(value, maxLength = 120) {
  return String(value || "").trim().slice(0, maxLength);
}

module.exports = async function bookingHandler(request, response) {
  response.setHeader("Cache-Control", "no-store");

  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ message: "Метод не поддерживается" });
  }

  let body = request.body || {};
  if (typeof body === "string") {
    try {
      body = JSON.parse(body || "{}");
    } catch {
      return response.status(400).json({ message: "Некорректный формат заявки" });
    }
  }

  if (clean(body.website)) {
    return response.status(200).json({ ok: true });
  }

  const name = clean(body.name, 80);
  const phone = clean(body.phone, 40);
  const service = clean(body.service, 100);
  const date = clean(body.date, 60);
  const time = clean(body.time, 20);
  const phoneDigits = phone.replace(/\D/g, "");

  if (!name || phoneDigits.length < 10 || !service || !date || !time) {
    return response.status(400).json({ message: "Проверьте заполнение формы" });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return response.status(503).json({ message: "Онлайн-запись временно недоступна" });
  }

  const message = [
    "<b>Новая заявка Aura Beauty</b>",
    "",
    `<b>Имя:</b> ${escapeHtml(name)}`,
    `<b>Телефон:</b> ${escapeHtml(phone)}`,
    `<b>Услуга:</b> ${escapeHtml(service)}`,
    `<b>Дата:</b> ${escapeHtml(date)}`,
    `<b>Время:</b> ${escapeHtml(time)}`,
  ].join("\n");

  try {
    const telegramResponse = await fetch(
      `${TELEGRAM_API}/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "HTML",
        }),
      },
    );

    if (!telegramResponse.ok) {
      const telegramError = await telegramResponse.text();
      console.error("Telegram booking error:", telegramError);
      throw new Error("Telegram request failed");
    }

    return response.status(200).json({ ok: true });
  } catch (error) {
    console.error("Booking handler error:", error);
    return response.status(502).json({ message: "Не удалось отправить заявку" });
  }
};
