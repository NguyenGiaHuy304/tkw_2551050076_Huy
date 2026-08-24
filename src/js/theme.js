export function initTheme() {
    const toggle = document.getElementById("theme-toggle");
    
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = savedTheme ? savedTheme === "dark" : prefersDark;
  
    document.documentElement.classList.toggle("dark", isDark);
    if (toggle) toggle.setAttribute("aria-checked", String(isDark));
  
    if (!toggle) return;
  
    toggle.addEventListener("click", () => {
      const isDarkNow = document.documentElement.classList.contains("dark");
      const nextState = !isDarkNow;
      document.documentElement.classList.toggle("dark", nextState);
      localStorage.setItem("theme", nextState ? "dark" : "light");
      toggle.setAttribute("aria-checked", String(nextState));
    });
  }