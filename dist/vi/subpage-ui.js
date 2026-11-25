const testimonialCopy = [
  null,
  "Khi chúng tôi đón Ladybug về sáu tháng trước, cô bé gầy và ít cơ. Giờ cô bé đã tăng cân, có thêm cơ bắp và bộ lông dày mềm rất đẹp. Bụng cô bé vốn nhạy cảm, nhưng thức ăn này hợp với cô bé vì phân rất tốt.",
  "Lông Crosby bóng lên và hết rụng sau vài tuần đổi thức ăn. Bạn sẽ không hối tiếc khi đổi. Số tiền bỏ ra đáng giá gấp mười lần.",
  "Thor mới bảy tháng tuổi. Chúng tôi thấy ngay vài thay đổi: phân chắc hơn, bớt xì hơi nặng mùi, nhiều năng lượng hơn và lông trông óng ả hơn.",
  "Tôi rất muốn giới thiệu món ăn này. Hãng đóng gói sẵn lượng thức ăn mỗi ngày theo giống, tuổi và mục tiêu cân nặng của từng chú chó. Chẳng cần đong hay chuẩn bị gì, chỉ việc lấy ra khỏi tủ lạnh và cho ăn.",
  "Chúng tôi rất vui vì đã đổi từ thức ăn hạt mà Franklin chán sau vài ngày sang The Farmer’s Dog. Giờ cậu bé mong chờ từng bữa!",
  "Tôi rất thích thức ăn này cho cún con tám tháng tuổi! Bộ lông của Tobey cải thiện rõ, bụng dễ chịu và phân tốt hơn. Rất mừng vì đã thử và sẽ tiếp tục cho cậu bé ăn!",
  "Trong tất cả những chú chó chúng tôi từng nuôi, Chooch kén ăn nhất. Cậu bé còn chê cả bít tết. Ban đầu chúng tôi khá nghi ngờ, nhưng cậu bé rất thích The Farmer’s Dog. Cứ đến giờ ăn tối là cậu bé hào hứng hẳn lên."
];

const header = document.querySelector("[data-sitenav-bar]");
if (header) {
  const food = header.querySelector("a[aria-controls]");
  const menu = header.querySelector("button[aria-controls]");
  const foodPanel = document.getElementById(food?.getAttribute("aria-controls"));
  const menuPanel = document.getElementById(menu?.getAttribute("aria-controls"));
  let closeTimer;
  const desktop = matchMedia("(min-width: 1040px)");

  function set(trigger, panel, state, open) {
    if (!trigger || !panel) return;
    trigger.setAttribute("aria-expanded", String(open));
    panel.setAttribute("aria-hidden", String(!open));
    panel.classList.toggle(state, open);
    header.dataset.panelOpen = String(Boolean(header.querySelector('[aria-expanded="true"]')));
  }

  function setFood(open) {
    clearTimeout(closeTimer);
    set(food, foodPanel, "nxVb9N", open);
  }

  function setMenu(open) {
    set(menu, menuPanel, "_W2ttf", open);
  }

  function syncHeader() {
    header.dataset.sitenavScrolled = String(window.scrollY > 5);
  }

  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });
  desktop.addEventListener("change", () => {
    setFood(false);
    setMenu(false);
  });
  for (const element of [food, foodPanel].filter(Boolean)) {
    element.addEventListener("pointerenter", () => {
      if (desktop.matches) setFood(true);
    });
    element.addEventListener("pointerleave", () => {
      closeTimer = setTimeout(() => {
        if (!foodPanel?.contains(document.activeElement)) setFood(false);
      }, 140);
    });
  }
  food?.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown" && event.key !== " ") return;
    event.preventDefault();
    setFood(true);
    foodPanel?.querySelector("a")?.focus();
  });
  menu?.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    setMenu(open);
    if (open && menu.matches(":focus-visible")) menuPanel?.querySelector("a")?.focus();
  });
  document.addEventListener("pointerdown", (event) => {
    if (!header.contains(event.target)) {
      setFood(false);
      setMenu(false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (food?.getAttribute("aria-expanded") === "true") {
      setFood(false);
      food.focus();
    } else if (menu?.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menu.focus();
    }
  });
}

function setAccordionPanel(panel, open) {
  const wrapper = panel.parentElement;
  if (!wrapper.classList.contains("GOCO0b")) {
    panel.hidden = !open;
    return;
  }

  const height = wrapper.getBoundingClientRect().height;
  const opacity = getComputedStyle(wrapper).opacity;
  wrapper.getAnimations?.().find((effect) => effect.id === "tfd-accordion")?.cancel();
  panel.inert = !open;
  if (open) panel.hidden = false;
  wrapper.style.opacity = open ? "1" : "0";
  wrapper.style.height = open ? "auto" : "0";
  wrapper.style.pointerEvents = open ? "auto" : "none";

  function finish() {
    panel.hidden = !open;
    delete wrapper.dataset.tfdAccordionMoving;
  }

  if (matchMedia("(prefers-reduced-motion: reduce)").matches || typeof wrapper.animate !== "function") {
    finish();
    return;
  }

  wrapper.dataset.tfdAccordionMoving = "";
  const effect = wrapper.animate([
    { height: height + "px", opacity },
    { height: (open ? wrapper.getBoundingClientRect().height : 0) + "px", opacity: open ? 1 : 0 },
  ], { duration: 280, easing: "cubic-bezier(.22,.7,.25,1)" });
  effect.id = "tfd-accordion";
  effect.onfinish = finish;
}

document.querySelectorAll("button[aria-expanded][aria-controls]").forEach((button) => {
  if (header?.contains(button)) return;
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  if (!panel) return;
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    setAccordionPanel(panel, open);
  });
});

function initializeCarousel(section) {
  const slides = Array.from(section.querySelectorAll("li[aria-roledescription]"));
  if (slides.length < 2) return;
  section.dataset.tfdCarousel = "";
  const track = slides[0].parentElement;
  const controls = [...section.querySelectorAll("button[aria-label]")];
  const quoteArea = section.querySelector(".ZAIvFo");
  const quote = quoteArea?.firstElementChild;
  const attribution = quoteArea?.lastElementChild;
  const initialQuote = quote?.textContent;
  const status = section.querySelector("[aria-live]");
  let selected = 0;
  const navFor = (button) => {
    if (button.matches(".JUOS2G,.S5y08s") || /^(Trang|Trang chiếu) trước$/i.test(button.getAttribute("aria-label"))) return -1;
    if (button.matches(".NHLwqG,.zrV8RA") || /^(Trang|Trang chiếu) sau$/i.test(button.getAttribute("aria-label"))) return 1;
    return 0;
  };
  function select(index) {
    const previous = selected;
    selected = (index + slides.length) % slides.length;
    const width = slides[selected].offsetWidth;
    if (!width) return;
    track.style.transform = "translate3d(" + ((track.clientWidth - width) / 2) + "px,0,0)";
    slides.forEach((slide, i) => {
      let slot = i - selected;
      if (slot > slides.length / 2) slot -= slides.length;
      if (slot < -slides.length / 2) slot += slides.length;
      slide.style.transform = "translate3d(" + ((slot - i) * width) + "px,0,0)";
      slide.style.setProperty("--tfd-carousel-slide-distance",Math.abs(slot));
    });
    for (const button of controls.filter(button => button.matches(".ZWve6_,.wsZ3It"))) {
      const page = Number(button.getAttribute("aria-label").match(/\d+$/)?.[0]);
      button.setAttribute("aria-current",String(page === selected + 1));
    }
    if (status) status.textContent = "Trang " + (selected + 1) + " trên " + slides.length;
    if (quote && attribution) {
      quote.textContent = testimonialCopy[selected] ? "“" + testimonialCopy[selected] + "”" : initialQuote;
      attribution.textContent = "Chủ của " + slides[selected].querySelector("img")?.alt;
    }
    if (selected !== previous) section.dispatchEvent(new CustomEvent("tfd:carousel-change", { bubbles: true }));
  }
  for (const button of controls) {
    button.addEventListener("click", () => {
      const advance = navFor(button);
      if (advance) select(selected + advance);
      else {
        const page = button.getAttribute("aria-label").match(/\d+$/)?.[0];
        if (page) select(Number(page) - 1);
      }
    });
  }
  section.addEventListener("keydown",(event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    select(selected + (event.key === "ArrowLeft" ? -1 : 1));
  });
  section.addEventListener("tfd:carousel-step", (event) => select(selected + event.detail));
  window.addEventListener("resize", () => select(selected));
}

document.querySelectorAll("section[aria-roledescription]").forEach(initializeCarousel);

document.querySelectorAll("svg.oD66RM:not([viewBox])").forEach((outline) => {
  const bounds = outline.getBBox();
  if (!bounds.width || !bounds.height) return;
  outline.setAttribute("viewBox", [bounds.x, bounds.y, bounds.width, bounds.height].join(" "));
  outline.setAttribute("preserveAspectRatio", "none");
});

const continueLink = document.getElementById("continue-official");
if (continueLink && window.location.search) {
  const official = new URL(continueLink.href);
  official.search = window.location.search;
  continueLink.href = official.href;
}
const email = document.querySelector('input[type="email"]');
email?.closest("label")?.querySelector("button")?.addEventListener("click", () => {
  if (!email.value || !email.checkValidity()) {
    email.reportValidity();
    email.focus();
    return;
  }
  const status = document.getElementById(email.getAttribute("aria-describedby"));
  if (!status) return;
  status.classList.remove("Oi_OFx");
  const link = document.createElement("a");
  link.href = "https://www.thefarmersdog.com/";
  link.textContent = "Đăng ký nhận tin trên trang chính thức";
  status.replaceChildren(link);
});

