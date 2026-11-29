(() => {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const isLanding = document.body.hasAttribute("data-vn-landing");
  const effects = new WeakMap();

  function enter(element, distance, duration, delay = 0) {
    if (!element || reducedMotion.matches || typeof element.animate !== "function") return;
    effects.get(element)?.cancel();
    const style = getComputedStyle(element);
    const opacity = Number(style.opacity);
    if (style.visibility === "hidden" || opacity === 0 || element.getClientRects().length === 0) return;
    const start = { opacity: opacity * 0.32 };
    const finish = { opacity };
    if (style.translate === "none" && distance) {
      start.translate = "0 " + distance + "px";
      finish.translate = "0 0";
    }
    const effect = element.animate([start, finish], {
      duration,
      delay,
      easing: isLanding ? "cubic-bezier(.22,1,.36,1)" : "cubic-bezier(.22,.7,.25,1)",
      fill: "backwards",
    });
    effect.id = "tfd-entrance";
    effects.set(element, effect);
  }

  const main = document.querySelector("main") || document.body;
  const title = main.querySelector("h1");
  const hero = title?.closest("section") || main;
  const lead = hero.querySelector(".hero-deal,.signup-copy p,.waUMCY + p") ||
    (title?.nextElementSibling?.matches("p,h2") ? title.nextElementSibling : null);
  const action = hero.querySelector(".vn-cta,.KIzqOq,.signup-continue,.atPdGn a");
  const heroImage = Array.from(hero.querySelectorAll("picture img, .signup-photo, .vn-hero-media img")).find((image) => {
    const box = image.getBoundingClientRect();
    return box.width > 290 && box.height > 210 && box.bottom > 0 && box.top < innerHeight;
  });
  const animatedOnLoad = new Set([title, lead, action, heroImage].filter(Boolean));
  enter(heroImage, 0, 650);
  enter(title, 18, 560);
  enter(lead, 14, 470, 85);
  enter(action, 10, 400, 140);

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const appear = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        appear.unobserve(entry.target);
        enter(entry.target, isLanding ? 32 : 15, isLanding ? 700 : 470);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    for (const element of main.querySelectorAll("section h2, section h3, section figure")) {
      if (animatedOnLoad.has(element) || element.closest("[data-tagline],button,[hidden],[aria-hidden=true],[role=dialog],[aria-roledescription]")) continue;
      if (element.getBoundingClientRect().top >= innerHeight * 0.85) appear.observe(element);
    }
  }

  document.querySelectorAll("[data-tfd-carousel]").forEach((section) => {
    let firstTouch;

    section.addEventListener("touchstart", (event) => {
      firstTouch = event.touches.length === 1 && !event.target.closest("button")
        ? event.touches[0] : null;
    }, { passive: true });
    section.addEventListener("touchcancel", () => { firstTouch = null; }, { passive: true });
    section.addEventListener("touchend", (event) => {
      const start = firstTouch;
      firstTouch = null;
      if (!start || event.touches.length > 0) return;
      const end = Array.from(event.changedTouches).find((touch) => touch.identifier === start.identifier);
      if (!end) return;
      const horizontal = end.clientX - start.clientX;
      const vertical = end.clientY - start.clientY;
      if (Math.abs(horizontal) < 48 || Math.abs(horizontal) < Math.abs(vertical) * 1.35) return;
      if (event.cancelable) event.preventDefault();
      section.dispatchEvent(new CustomEvent("tfd:carousel-step", { detail: horizontal < 0 ? 1 : -1 }));
    }, { passive: false });
  });

  document.addEventListener("tfd:carousel-change", (event) => {
    const carousel = event.target;
    const productCaption = carousel.closest(".dCeq6m")?.nextElementSibling;
    const caption = carousel.querySelector(".ZAIvFo") || (productCaption?.matches(".MoQZP9") ? productCaption : null);
    enter(caption, 8, 300);
  });

  reducedMotion.addEventListener("change", () => {
    if (!reducedMotion.matches) return;
    for (const effect of document.getAnimations()) {
      if (effect.id === "tfd-entrance") effect.cancel();
      if (effect.id === "tfd-accordion") effect.finish();
    }
  });
})();

