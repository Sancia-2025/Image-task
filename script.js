// js/script.js
document.addEventListener("DOMContentLoaded", () => {
  const gallery = document.getElementById("gallery");
  const modal = document.getElementById("modal");
  const modalImage = document.getElementById("modalImage");
  const modalCaption = document.getElementById("modalCaption");
  const closeBtn = document.getElementById("closeBtn");

  // Open modal when a .card is clicked
  gallery.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const img = card.querySelector("img");
    const full = img.dataset.full || img.src;
    const alt = img.alt || "";
    const caption = card.querySelector("figcaption")?.textContent || "";

    modalImage.src = full;
    modalImage.alt = alt;
    modalCaption.textContent = caption;
    modal.setAttribute("aria-hidden", "false");

    // trap focus on close button
    closeBtn.focus();
  });

  // Close handlers
  function closeModal() {
    modal.setAttribute("aria-hidden", "true");
    modalImage.src = "";
  }

  closeBtn.addEventListener("click", closeModal);

  // click outside to close
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // keyboard: Esc to close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.getAttribute("aria-hidden") === "false") {
      closeModal();
    }
  });
});
