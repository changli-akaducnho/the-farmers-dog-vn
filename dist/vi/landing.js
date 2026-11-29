(() => {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function initializeBowl() {
    const button = document.querySelector("[data-bowl-toggle]");
    const bowls = [...button.parentElement.querySelectorAll("[data-fader-item]")];
    let index = 0;
    let paused = reducedMotion.matches;
    let visible = false;
    let timer;

    function show(index) {
      bowls.forEach((bowl, item) => {
        bowl.style.removeProperty("opacity");
        bowl.toggleAttribute("data-bowl-current", item === index);
        bowl.setAttribute("aria-hidden", String(item !== index));
      });
    }

    function schedule() {
      clearTimeout(timer);
      button.toggleAttribute("data-bowl-paused", paused);
      button.setAttribute("aria-label", paused ? "Tiếp tục đổi bát ăn" : "Dừng đổi bát ăn");
      if (!visible || paused || document.hidden) return;
      timer = setTimeout(advance, 1800);
    }

    async function advance() {
      const next = (index + 1) % bowls.length;
      try {
        await bowls[next].querySelector("img").decode();
        if (!paused && visible && !document.hidden) {
          index = next;
          show(index);
        }
      } catch {
        // Skip an unavailable image at the next interval.
        index = next;
      }
      schedule();
    }

    show(index);
    button.addEventListener("click", () => {
      paused = !paused;
      schedule();
    });
    document.addEventListener("visibilitychange", schedule);
    reducedMotion.addEventListener("change", () => {
      paused = reducedMotion.matches;
      schedule();
    });
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        schedule();
      }, { threshold: 0.2 });
      observer.observe(button.parentElement);
    } else {
      visible = true;
      schedule();
    }
  }

  function initializeVideoPreviews() {
    let stopActive;
    for (const video of document.querySelectorAll('[data-testid="real-food-cards"] video')) {
      const card = video.closest(".ZJbBFL");
      const button = card.querySelector("button");
      let mode = "";
      let request = 0;

      function stop() {
        request++;
        mode = "";
        video.pause();
        card.removeAttribute("data-home-video-playing");
        button.removeAttribute("data-video-pinned");
        button.setAttribute("aria-label", "Phát video");
      }

      function play(nextMode) {
        if (stopActive !== stop) stopActive?.();
        stopActive = stop;
        mode = nextMode;
        const current = ++request;
        video.muted = mode === "preview";
        button.toggleAttribute("data-video-pinned", mode === "manual");
        button.setAttribute("aria-label", mode === "manual" ? "Tạm dừng video" : "Phát video có âm thanh");
        video.play().catch(() => {
          if (current === request) stop();
        });
      }

      video.addEventListener("playing", () => {
        if (mode) card.setAttribute("data-home-video-playing", "");
      });
      card.addEventListener("pointerenter", (event) => {
        if (event.pointerType === "mouse" && !reducedMotion.matches && !mode) play("preview");
      });
      card.addEventListener("pointerleave", () => {
        if (mode === "preview") stop();
      });
      button.addEventListener("click", () => mode === "manual" ? stop() : play("manual"));
      card.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && mode) stop();
      });
      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(([entry]) => {
          if (!entry.isIntersecting && mode) stop();
        });
        observer.observe(card);
      }
    }
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopActive?.();
    });
    reducedMotion.addEventListener("change", () => {
      if (reducedMotion.matches) stopActive?.();
    });
  }

  initializeBowl();
  initializeVideoPreviews();

  function initializeHeroGallery() {
    const gallery = document.querySelector("[data-hero-gallery]");
    const picker = gallery.querySelector(".vn-hero-picker");
    const buttons = [...picker.querySelectorAll("button")];
    const views = [...gallery.querySelectorAll("[data-hero-view]")];
    const link = gallery.querySelector("[data-hero-product]");
    const linkLabel = link.querySelector("span");
    let requestedView;

    picker.hidden = false;
    picker.addEventListener("click", async (event) => {
      const button = event.target.closest("button");
      if (!button) return;

      const view = views.find((image) => image.dataset.heroView === button.dataset.heroPick);
      requestedView = view;
      if (!view.complete || !view.naturalWidth) {
        try {
          await view.decode();
        } catch {
          return;
        }
      }
      if (view !== requestedView) return;

      for (const image of views) {
        image.toggleAttribute("data-active", image === view);
        image.setAttribute("aria-hidden", String(image !== view));
      }
      for (const item of buttons) item.setAttribute("aria-pressed", String(item === button));
      link.href = button.dataset.href;
      linkLabel.textContent = button.dataset.heroPick === "box"
        ? "Xem bộ giao hàng"
        : "Xem " + button.textContent.trim();
    });
  }

  initializeHeroGallery();

  if (!("IntersectionObserver" in window) || reducedMotion.matches) return;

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
