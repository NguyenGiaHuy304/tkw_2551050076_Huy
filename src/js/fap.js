export function initFaq() {
    const root = document.getElementById("faq");
    if (!root) return;
  
    root.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-faq-trigger]");
      if (!trigger) return;
  
      const panelId = trigger.getAttribute("aria-controls");
      const panel = document.getElementById(panelId);
      const willOpen = trigger.getAttribute("aria-expanded") !== "true";
  
      root.querySelectorAll("[data-faq-trigger]").forEach((t) => {
        t.setAttribute("aria-expanded", "false");
        const p = document.getElementById(t.getAttribute("aria-controls"));
        if (p) p.classList.add("hidden");
      });
  
      if (willOpen && panel) {
        trigger.setAttribute("aria-expanded", "true");
        panel.classList.remove("hidden");
      }
    });
  }