// =========================================================
// UNIVERSAL MODAL ENGINE (CLEAN + OPTIMIZED)
// Works for ALL pages & ALL modals
// =========================================================

console.log("SuamiSihat microsite loaded.");

// OPEN MODAL
document.querySelectorAll(".open-modal").forEach(btn => {
  btn.addEventListener("click", () => {
    const modalId = btn.dataset.modal;
    const modal = document.getElementById(modalId);

    if (!modal) {
      console.warn("Modal not found:", modalId);
      return;
    }

    modal.classList.add("active");
    document.body.classList.add("modal-open");
  });
});

// CLOSE MODAL (via close button)
document.querySelectorAll(".close-modal").forEach(btn => {
  btn.addEventListener("click", () => {
    const overlay = btn.closest(".modal-overlay");
    overlay.classList.remove("active");
    document.body.classList.remove("modal-open");
  });
});

// CLOSE MODAL (click outside box)
document.querySelectorAll(".modal-overlay").forEach(overlay => {
  overlay.addEventListener("click", e => {
    if (e.target === overlay) {
      overlay.classList.remove("active");
      document.body.classList.remove("modal-open");
    }
  });
});
// Page 11 modals use global modal logic (no new JS required).
console.log("Page 11 loaded.");
