export function initModal() {
  const backdrop = document.getElementById("modalBackdrop");
  const closeBtn = document.getElementById("closeModalBtn");

  if (!backdrop) return;

  closeBtn?.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !backdrop.classList.contains("hidden")) {
      closeModal();
    }
  });
}

export function openModal(title, bodyContent) {
  const backdrop = document.getElementById("modalBackdrop");
  const titleEl = document.getElementById("modalTitle");
  const bodyEl = document.getElementById("modalBody");
  if (!backdrop || !titleEl || !bodyEl) return;

  titleEl.textContent = title;
  bodyEl.innerHTML = "";

  if (typeof bodyContent === "string") {
    bodyEl.innerHTML = bodyContent;
  } else if (bodyContent instanceof Node) {
    bodyEl.appendChild(bodyContent);
  }

  backdrop.classList.remove("hidden");
}

export function closeModal() {
  document.getElementById("modalBackdrop")?.classList.add("hidden");
}