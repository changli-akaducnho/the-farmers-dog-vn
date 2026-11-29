document.querySelectorAll("svg.oD66RM:not([viewBox])").forEach((outline) => {
  const bounds = outline.getBBox();
  if (!bounds.width || !bounds.height) return;
  outline.setAttribute("viewBox", [bounds.x, bounds.y, bounds.width, bounds.height].join(" "));
  outline.setAttribute("preserveAspectRatio", "none");
});

const header = document.querySelector("[data-home-header]");
const foodGroup = header.querySelector(".vn-menu-food");
const foodToggle = header.querySelector(".vn-food-toggle");
const mobileToggle = header.querySelector(".vn-mobile-toggle");
const mainMenu = header.querySelector(".vn-home-menu");
const desktop = matchMedia("(min-width: 1100px)");
let foodPinned = false;

function setFood(open) {
  foodToggle.setAttribute("aria-expanded", String(open));
  header.toggleAttribute("data-food-open", open);
  if (!open) foodPinned = false;
}

function setMobile(open) {
  mobileToggle.setAttribute("aria-expanded", String(open));
  mobileToggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
  header.toggleAttribute("data-mobile-open", open);
}

function updateHeader() {
  header.toggleAttribute("data-scrolled", window.scrollY > 8);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
desktop.addEventListener("change", () => {
  const wasInMenu = mainMenu.contains(document.activeElement);
  const wasOnToggle = document.activeElement === mobileToggle;
  setFood(false);
  setMobile(false);
  if (!desktop.matches && wasInMenu) mobileToggle.focus();
  if (desktop.matches && wasOnToggle) foodToggle.focus();
});

foodGroup.addEventListener("pointerenter", (event) => {
  if (desktop.matches && event.pointerType === "mouse") setFood(true);
});
foodGroup.addEventListener("pointerleave", () => {
  if (!foodPinned && !foodGroup.contains(document.activeElement)) setFood(false);
});
foodGroup.addEventListener("focusout", (event) => {
  if (!foodGroup.contains(event.relatedTarget)) setFood(false);
});
foodToggle.addEventListener("click", (event) => {
  const expanded = foodToggle.getAttribute("aria-expanded") === "true";
  const close = expanded && (foodPinned || event.detail === 0);
  setFood(!close);
  foodPinned = !close;
});
foodToggle.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowDown") return;
  event.preventDefault();
  setFood(true);
  foodGroup.querySelector("a").focus();
});

mainMenu.querySelectorAll("a").forEach((link, index) => {
  link.style.setProperty("--vn-menu-delay", Math.min(index * 60, 360) + "ms");
});
mobileToggle.addEventListener("click", () => {
  const open = !header.hasAttribute("data-mobile-open");
  setMobile(open);
  if (open) mainMenu.querySelector("a").focus();
});
header.addEventListener("focusout", (event) => {
  if (!header.contains(event.relatedTarget)) setMobile(false);
});
document.addEventListener("pointerdown", (event) => {
  if (!foodGroup.contains(event.target)) setFood(false);
  if (!header.contains(event.target)) setMobile(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (header.hasAttribute("data-food-open")) {
    setFood(false);
    foodToggle.focus();
  } else if (header.hasAttribute("data-mobile-open")) {
    setMobile(false);
    mobileToggle.focus();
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

const packaging = [
  ["Cả bộ khi mở thùng", "ca-bo"],
  ["Thùng giao hàng", "thung-giao-hang"],
  ["Túi giữ lạnh", "tui-giu-lanh"],
  ["Thẻ hướng dẫn", "the-huong-dan"],
];

function carousel(section, onChange) {
  section.dataset.tfdCarousel = "";
  section.dataset.homeCarousel = "";
  const slides = Array.from(section.querySelectorAll("li[aria-roledescription]"));
  const track = slides[0].parentElement;
  const status = section.querySelector("[aria-live]");
  const dots = Array.from(section.querySelectorAll(".ZWve6_"));
  const slots = [];
  let active = -1;

  for (const slide of slides) {
    for (const name of ["scale", "opacity", "distance"]) {
      slide.firstElementChild.style.removeProperty("--tfd-carousel-slide-" + name);
    }
    slide.querySelector(".WfZENg")?.removeAttribute("role");
  }

  function setSlide(index) {
    const previous = active;
    active = (index + slides.length) % slides.length;
    const width = slides[0].offsetWidth;
    const center = (track.clientWidth - width) / 2;
    const offsets = slides.map((slide) => slide.offsetLeft - slides[0].offsetLeft);
    const step = offsets[1] || width;
    const halfway = Math.floor(slides.length / 2);
    track.style.transform = "translate3d(" + center + "px, 0, 0)";
    slides.forEach((slide, item) => {
      const position = (item - active + slides.length + halfway) % slides.length - halfway;
      const offset = position * step - offsets[item];
      slide.toggleAttribute("data-carousel-wrap", previous === -1 || previous === active ||
        (slots[item] !== undefined && Math.abs(position - slots[item]) > halfway));
      slide.style.transform = "translate3d(" + offset + "px, 0, 0)";
      slide.dataset.carouselSlot = String(position);
      slide.setAttribute("aria-hidden", String(position !== 0));
      slide.querySelector(".ByEFBG")?.classList.toggle("v8JNpq", item === active);
      slots[item] = position;
    });
    if (active === previous) return;
    dots.forEach((button, item) => button.setAttribute("aria-current", String(item === active)));
    status.textContent = "Trang " + (active + 1) + " trên " + slides.length;
    onChange(active, slides[active]);
    if (previous !== -1) section.dispatchEvent(new CustomEvent("tfd:carousel-change", { bubbles: true }));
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
  track.addEventListener("click", (event) => {
    if (event.target.closest("a, button")) return;
    const index = slides.indexOf(event.target.closest("li[aria-roledescription]"));
    if (index !== -1 && Math.abs(slots[index]) === 1) setSlide(index);
  });
  window.addEventListener("resize", () => setSlide(active));
  setSlide(0);
}

const reviewSection = document.querySelector(".udSiRy");
const [reviewQuote, reviewByline] = reviewSection.querySelector(".ZAIvFo").children;
const initialReview = reviewQuote.textContent;
carousel(reviewSection, (index, slide) => {
  reviewQuote.textContent = reviews[index] ? "“" + reviews[index] + "”" : initialReview;
  reviewByline.textContent = "Chủ của " + slide.querySelector("img").alt;
});

const packagingSection = document.querySelector(".vn-packaging-carousel .e3rHmv");
const packagingCaption = packagingSection.closest(".dCeq6m").nextElementSibling;
const packagingLink = packagingCaption.querySelector("a");
const productLink = packagingSection.querySelector(".Ouq1HF");
carousel(packagingSection, (index, slide) => {
  const [name, slug] = packaging[index];
  const url = "treats/index.html#" + slug;
  const label = "Xem " + name.toLowerCase();
  packagingCaption.querySelector("p").textContent = name;
  for (const link of [packagingLink, productLink]) {
    link.href = url;
    link.setAttribute("aria-label", label);
  }
  slide.querySelector(".EPfekZ").append(productLink);
});
