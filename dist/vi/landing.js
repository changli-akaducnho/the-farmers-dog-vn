(() => {
  document.querySelectorAll(".egi_kQ a").forEach((link, index) => {
    link.dataset.vnMenuLink = "";
    link.style.setProperty("--vn-menu-delay", Math.min(index * 60, 200) + "ms");
  });

  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const heading = document.querySelector("[data-tagline]");
  if (!heading) return;

  const lines = [...heading.querySelectorAll("[data-tagline-line]")];
  heading.setAttribute("aria-label", lines.map((line) => line.textContent.trim()).join(" "));
  heading.classList.add("has-word-reveal");

  const observer = new IntersectionObserver((entries) => {
    let delay = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.style.setProperty("--vn-word-delay", delay + "ms");
      entry.target.classList.add("is-lit");
      observer.unobserve(entry.target);
      delay += 40;
    }
  }, { rootMargin: "0px 0px -20% 0px" });

  for (const line of lines) {
    const words = line.textContent.trim().split(/\s+/);
    line.setAttribute("aria-hidden", "true");
    line.replaceChildren();
    words.forEach((word, index) => {
      if (index) line.append(" ");
      const span = document.createElement("span");
      span.className = "vn-word";
      span.textContent = word;
      line.append(span);
      observer.observe(span);
    });
  }
})();
