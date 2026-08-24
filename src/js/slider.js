export function initSlider() {
    const root = document.getElementById("slider");
    if (!root) return;
  
    const track = root.querySelector("[data-slider-track]");
    const slides = Array.from(root.querySelectorAll("[data-slide]"));
    const prevBtn = root.querySelector("[data-slider-prev]");
    const nextBtn = root.querySelector("[data-slider-next]");
    let index = 0;
    let timer = null;
  
    function go(next) {
      index = (next + slides.length) % slides.length;
      if (track) track.style.transform = `translateX(-${index * 100}%)`;
      slides.forEach((s, i) => s.toggleAttribute("inert", i !== index));
    }
  
    function start() {
      stop();
      timer = setInterval(() => go(index + 1), 4000);
    }
  
    function stop() {
      if (timer) clearInterval(timer);
    }
  
    prevBtn?.addEventListener("click", () => { stop(); go(index - 1); start(); });
    nextBtn?.addEventListener("click", () => { stop(); go(index + 1); start(); });
  
    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
  
    go(0);
    start();
  }