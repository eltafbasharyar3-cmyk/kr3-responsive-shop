const dialog = document.querySelector("#order-help");

for (const button of document.querySelectorAll("[data-dialog-open]")) {
  button.hidden = false;
  button.addEventListener("click", () => dialog.showModal());
}
