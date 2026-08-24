export function initPricing() {
    const toggle = document.getElementById("pricing-toggle");
    if (!toggle) return;
  
    const dong = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });
  
    toggle.addEventListener("click", () => {
      const isYearly = toggle.getAttribute("aria-checked") === "true";
      const nextState = !isYearly;
      toggle.setAttribute("aria-checked", String(nextState));
  
      document.querySelectorAll("[data-price]").forEach((el) => {
        const val = nextState ? el.dataset.yearly : el.dataset.monthly;
        el.textContent = dong.format(Number(val));
      });
    });
  }