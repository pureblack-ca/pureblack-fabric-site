const dialog = document.querySelector(".screen-dialog");

if (typeof dialog?.showModal === "function") {
  const screenshots = Array.from(document.querySelectorAll(".screen-link"));
  const title = dialog.querySelector("h3");
  const image = dialog.querySelector(".dialog-image");
  const caption = dialog.querySelector(".dialog-caption");
  let current = 0;
  let opener;

  function showScreen(index) {
    current = (index + screenshots.length) % screenshots.length;
    const link = screenshots[current];
    title.textContent = link.dataset.title;
    image.src = link.href;
    image.alt = link.querySelector("img").alt;
    caption.textContent = link.closest("figure").querySelector("figcaption p").textContent;
  }

  screenshots.forEach((link, index) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      showScreen(index);
      dialog.showModal();
    });
  });

  dialog.querySelectorAll("[data-move]").forEach((button) => {
    button.addEventListener("click", () => showScreen(current + Number(button.dataset.move)));
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showScreen(current + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });

  dialog.addEventListener("close", () => opener?.focus());
}
