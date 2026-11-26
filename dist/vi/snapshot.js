document.querySelectorAll("svg.oD66RM:not([viewBox])").forEach((outline) => {
  const bounds = outline.getBBox();
  if (!bounds.width || !bounds.height) return;
  outline.setAttribute("viewBox", [bounds.x, bounds.y, bounds.width, bounds.height].join(" "));
  outline.setAttribute("preserveAspectRatio", "none");
});

const header = document.querySelector("[data-sitenav-bar]");
const food = header.querySelector("a[aria-controls]");
const menu = header.querySelector("button[aria-controls]");
const desktopPanel = document.getElementById(food.getAttribute("aria-controls"));
const mobilePanel = document.getElementById(menu.getAttribute("aria-controls"));
const desktop = matchMedia("(min-width: 1040px)");
let closeTimer;

function setNav(trigger, panel, className, open) {
  trigger.setAttribute("aria-expanded", String(open));
  panel.setAttribute("aria-hidden", String(!open));
  panel.classList.toggle(className, open);
  header.dataset.panelOpen = String(
    food.getAttribute("aria-expanded") === "true" || menu.getAttribute("aria-expanded") === "true"
  );
}

function setFood(open) {
  clearTimeout(closeTimer);
  setNav(food, desktopPanel, "nxVb9N", open);
}

function setMenu(open) {
  setNav(menu, mobilePanel, "_W2ttf", open);
}

function updateHeader() {
  header.dataset.sitenavScrolled = String(window.scrollY > 5);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
desktop.addEventListener("change", () => {
  setFood(false);
  setMenu(false);
});
for (const element of [food, desktopPanel]) {
  element.addEventListener("pointerenter", () => {
    if (desktop.matches) setFood(true);
  });
  element.addEventListener("pointerleave", () => {
    closeTimer = setTimeout(() => {
      if (!desktopPanel.contains(document.activeElement)) setFood(false);
    }, 140);
  });
}
food.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowDown" && event.key !== " ") return;
  event.preventDefault();
  setFood(true);
  desktopPanel.querySelector("a").focus();
});
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  setMenu(open);
  if (open && menu.matches(":focus-visible")) mobilePanel.querySelector("a").focus();
});
document.addEventListener("pointerdown", (event) => {
  if (!header.contains(event.target)) {
    setFood(false);
    setMenu(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (food.getAttribute("aria-expanded") === "true") {
    setFood(false);
    food.focus();
  } else if (menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

const reviews = [
  null,
  "Khi chúng tôi đón Ladybug về sáu tháng trước, cô bé gầy và ít cơ. Giờ cô bé đã tăng cân, có thêm cơ bắp và bộ lông dày mềm rất đẹp. Bụng cô bé vốn nhạy cảm, nhưng thức ăn này hợp với cô bé vì phân rất tốt.",
  "Lông Crosby bóng lên và hết rụng sau vài tuần đổi thức ăn. Bạn sẽ không hối tiếc khi đổi. Số tiền bỏ ra đáng giá gấp mười lần.",
  "Thor mới bảy tháng tuổi. Chúng tôi thấy ngay vài thay đổi: phân chắc hơn, bớt xì hơi nặng mùi, nhiều năng lượng hơn và lông trông óng ả hơn.",
  "Tôi rất muốn giới thiệu món ăn này. Hãng đóng gói sẵn lượng thức ăn mỗi ngày theo giống, tuổi và mục tiêu cân nặng của từng chú chó. Chẳng cần đong hay chuẩn bị gì, chỉ việc lấy ra khỏi tủ lạnh và cho ăn.",
  "Chúng tôi rất vui vì đã đổi từ thức ăn hạt mà Franklin chán sau vài ngày sang The Farmer’s Dog. Giờ cậu bé mong chờ từng bữa!",
  "Tôi rất thích thức ăn này cho cún con tám tháng tuổi! Bộ lông của Tobey cải thiện rõ, bụng dễ chịu và phân tốt hơn. Rất mừng vì đã thử và sẽ tiếp tục cho cậu bé ăn!",
  "Trong tất cả những chú chó chúng tôi từng nuôi, Chooch kén ăn nhất. Cậu bé còn chê cả bít tết. Ban đầu chúng tôi khá nghi ngờ, nhưng cậu bé rất thích The Farmer’s Dog. Cứ đến giờ ăn tối là cậu bé hào hứng hẳn lên."
];

const treats = [
  ["Bò & khoai lang", "Bánh quy giòn", "biscuits-beef-sweet-potato"],
  ["Sữa dê & việt quất", "Bánh quy giòn", "biscuits-goat-milk-blueberries"],
  ["Bơ đậu phộng & bí đỏ", "Bánh quy giòn", "biscuits-peanut-butter-pumpkin"],
  ["Bò & táo", "Que thưởng", "snap-sticks-beef-5oz"],
  ["Gà & táo", "Que thưởng", "snap-sticks-chicken-5oz"],
  ["Gà tây & lê", "Que thưởng", "snap-sticks-turkey-5oz"],
  ["Heo & lê", "Que thưởng", "snap-sticks-pork-5oz"]
];

function carousel(section, onChange) {
  section.dataset.tfdCarousel = "";
  const slides = Array.from(section.querySelectorAll("li[aria-roledescription]"));
  const track = slides[0].parentElement;
  const status = section.querySelector("[aria-live]");
  const dots = Array.from(section.querySelectorAll(".ZWve6_"));
  let active = 0;

  function setSlide(index) {
    const previous = active;
    active = (index + slides.length) % slides.length;
    const width = slides[active].offsetWidth;
    const center = (track.clientWidth - width) / 2;
    track.style.transform = "translate3d(" + center + "px, 0, 0)";
    slides.forEach((slide, item) => {
      let position = item - active;
      if (position > slides.length / 2) position -= slides.length;
      if (position < -slides.length / 2) position += slides.length;
      const offset = (position - item) * width;
      slide.style.transform = "translate3d(" + offset + "px, 0, 0)";
      slide.style.setProperty("--tfd-carousel-slide-distance", Math.abs(position));
      slide.style.setProperty("--tfd-carousel-slide-scale", position === 0 ? "1" : "");
      slide.style.setProperty("--tfd-carousel-slide-opacity", position === 0 ? "1" : "");
      slide.querySelector(".ByEFBG")?.classList.toggle("v8JNpq", item === active);
    });
    dots.forEach((button, item) => button.setAttribute("aria-current", String(item === active)));
    status.textContent = "Trang " + (active + 1) + " trên " + slides.length;
    onChange(active, slides[active]);
    if (active !== previous) section.dispatchEvent(new CustomEvent("tfd:carousel-change", { bubbles: true }));
  }

  section.querySelectorAll("button[aria-label]").forEach((button) => {
    const label = button.getAttribute("aria-label");
    button.addEventListener("click", () => {
      if (label === "Trang trước") setSlide(active - 1);
      if (label === "Trang sau") setSlide(active + 1);
      if (label.startsWith("Đến trang ")) setSlide(Number(label.split(" ").pop()) - 1);
    });
  });
  section.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    setSlide(active + (event.key === "ArrowLeft" ? -1 : 1));
  });
  section.addEventListener("tfd:carousel-step", (event) => setSlide(active + event.detail));
  window.addEventListener("resize", () => setSlide(active));
}

const reviewSection = document.querySelector(".udSiRy");
const [reviewQuote, reviewByline] = reviewSection.querySelector(".ZAIvFo").children;
const initialReview = reviewQuote.textContent;
carousel(reviewSection, (index, slide) => {
  reviewQuote.textContent = reviews[index] ? "“" + reviews[index] + "”" : initialReview;
  reviewByline.textContent = "Chủ của " + slide.querySelector("img").alt;
});

const treatsSection = document.querySelector(".e3rHmv");
const treatsCaption = treatsSection.closest(".dCeq6m").nextElementSibling;
const treatsLink = treatsCaption.querySelector("a");
const productLink = treatsSection.querySelector(".Ouq1HF");
carousel(treatsSection, (index, slide) => {
  const [flavor, category, slug] = treats[index];
  const url = "https://www.thefarmersdog.com/shop/treats/" + slug;
  treatsCaption.querySelector("p").replaceChildren(flavor, document.createElement("br"), category);
  treatsLink.href = url;
  productLink.href = url;
  productLink.setAttribute("aria-label", "Xem " + flavor.toLowerCase() + " trên trang Mỹ");
  slide.append(productLink);
});

document.querySelectorAll("video").forEach((video) => {
  const wrapper = video.closest(".w-video-wrapper");
  let region = wrapper.parentElement;
  while (region.parentElement && region.parentElement.querySelectorAll("video").length === 1) {
    region = region.parentElement;
  }
  function playPreview() {
    wrapper.classList.add("snapshot-video-wrapper");
    video.controls = true;
    video.muted = false;
    video.play().catch(() => {});
  }
  region.querySelectorAll("button").forEach((button) => {
    const label = button.getAttribute("aria-label") || "";
    if (label.startsWith("Phát video") || label === "Bấm để bật âm thanh") {
      button.addEventListener("click", playPreview);
    } else if (label === "Tạm dừng video") {
      button.addEventListener("click", () => video.paused ? playPreview() : video.pause());
    }
  });
});

const email = document.querySelector('input[type="email"]');
email?.closest("label")?.querySelector("button")?.addEventListener("click", () => {
  if (!email.value || !email.checkValidity()) {
    email.reportValidity();
    email.focus();
    return;
  }
  const status = document.getElementById(email.getAttribute("aria-describedby"));
  status.classList.remove("Oi_OFx");
  const link = document.createElement("a");
  link.href = "https://www.thefarmersdog.com/";
  link.textContent = "Đăng ký nhận tin trên trang chính thức";
  status.replaceChildren(link);
});

