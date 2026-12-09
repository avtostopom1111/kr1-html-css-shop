// Минимальная интерактивность HTML/CSS-версии: dialog и HTML-валидация.
const dialog = document.querySelector(".order-dialog");
document.querySelectorAll("[data-order]").forEach((button) => {
  button.addEventListener("click", () => {
    const form = dialog.querySelector("form");
    form.reset();
    form.elements.product.value = button.dataset.order;
    dialog.showModal();
  });
});
dialog
  .querySelector("[data-close]")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  const rect = dialog.getBoundingClientRect();
  if (
    event.target === dialog &&
    (event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom)
  )
    dialog.close();
});
document.querySelectorAll("[data-order-form]").forEach((form) => {
  const message = form.querySelector(".order-form__message");
  form.addEventListener("reset", () => {
    message.textContent = "";
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    form.reset();
    message.textContent =
      "Заявка подготовлена. Это учебная демонстрация: данные не отправлены.";
  });
});
const order = document.querySelector(".order-panel form");
if (order) {
  const selected = new URLSearchParams(location.search).get("product");
  if (
    [...order.elements.product.options].some(
      (option) => option.value === selected,
    )
  )
    order.elements.product.value = selected;
}
