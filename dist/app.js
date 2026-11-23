const recipes = [
  {
    slug: "ga-bi-do",
    name: "Gà & bí đỏ",
    ingredients: "Thịt gà, bí đỏ, cà rốt",
    description: "Một vị gà quen thuộc, kết hợp cùng vị ngọt dịu của bí đỏ và cà rốt.",
    color: "#e8e9d6",
    image: "",
  },
  {
    slug: "bo-khoai-lang",
    name: "Bò & khoai lang",
    ingredients: "Thịt bò, khoai lang, đậu Hà Lan",
    description: "Vị bò đậm đà đi cùng khoai lang và đậu Hà Lan trong một công thức minh họa.",
    color: "#efd9c7",
    image: "",
  },
  {
    slug: "ca-hoi-ca-rot",
    name: "Cá hồi & cà rốt",
    ingredients: "Cá hồi, cà rốt, đậu que",
    description: "Một lựa chọn đổi vị với cá hồi, cà rốt và đậu que.",
    color: "#dbebe3",
    image: "",
  },
];

const ageOptions = [
  ["", "Chọn độ tuổi"],
  ["puppy", "Dưới 1 tuổi"],
  ["adult", "Từ 1 đến 7 tuổi"],
  ["senior", "Trên 7 tuổi"],
];
const activityOptions = [
  ["", "Chọn mức vận động"],
  ["low", "Ít vận động"],
  ["normal", "Vận động vừa"],
  ["high", "Năng động"],
];
const cities = {
  hcm: { name: "TP. Hồ Chí Minh", fee: 30000 },
  hn: { name: "Hà Nội", fee: 35000 },
};
const payments = {
  cod: "Thanh toán khi nhận hàng (COD)",
  transfer: "Chuyển khoản mô phỏng",
};
const packages = [
  { days: 7, discount: 1 },
  { days: 14, discount: 0.95 },
  { days: 28, discount: 0.9 },
];
const offerGift = "Tặng 1 túi đồ thưởng";
const freshDelivery = () => ({ contact: "", phone: "", city: "", address: "", payment: "cod" });
const state = {
  slide: 0,
  dog: { name: "", weight: "", age: "", activity: "" },
  recipe: recipes[0].slug,
  days: packages[0].days,
  offer: false,
  cart: null,
  delivery: freshDelivery(),
};

const recipeSlide = document.querySelector("#recipe-slide");
const recipeDots = document.querySelector("#recipe-dots");
const recipeStatus = document.querySelector("#recipe-status");
const dialog = document.querySelector("#order-dialog");
const content = document.querySelector("#order-content");
const money = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });
const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);
const icon = (name) => '<svg class="icon" aria-hidden="true"><use href="#' + name + '"/></svg>';
let returnFocus;

function renderRecipe(index, direction = 1) {
  state.slide = (index + recipes.length) % recipes.length;
  const recipe = recipes[state.slide];
  const placeholder = '<div class="recipe-placeholder">' + icon("photo") + '<span>Vị trí ảnh bao bì</span></div>';
  const visual = recipe.image
    ? '<img class="recipe-image" src="' + escape(recipe.image) + '" alt="Bao bì ' + escape(recipe.name) + '">' + placeholder
    : placeholder;
  recipeSlide.style.setProperty("--recipe-color", recipe.color);
  recipeSlide.style.setProperty("--slide-offset", direction > 0 ? "16px" : "-16px");
  recipeSlide.innerHTML =
    '<div class="recipe-media">' + visual + '</div>' +
    '<div class="recipe-copy"><p class="eyebrow">Công thức minh họa</p><h3>' + recipe.name +
    '</h3><p>' + recipe.description + '</p><p class="recipe-ingredients">' + recipe.ingredients +
    '</p><button type="button" class="button secondary" data-start data-recipe="' + recipe.slug +
    '">Chọn công thức này</button></div>';
  recipeSlide.querySelector("img")?.addEventListener("error", (event) => event.currentTarget.remove(), { once: true });
  for (const [dotIndex, dot] of [...recipeDots.children].entries()) {
    dot.setAttribute("aria-current", String(dotIndex === state.slide));
  }
  recipeStatus.textContent = recipe.name + ", " + (state.slide + 1) + " trên " + recipes.length;
}

for (const [index, recipe] of recipes.entries()) {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "recipe-dot";
  dot.setAttribute("aria-label", recipe.name);
  dot.addEventListener("click", () => {
    if (state.slide !== index) renderRecipe(index, index - state.slide);
  });
  recipeDots.append(dot);
}
document.querySelector("#recipe-prev").addEventListener("click", () => renderRecipe(state.slide - 1, -1));
document.querySelector("#recipe-next").addEventListener("click", () => renderRecipe(state.slide + 1));
document.querySelector("#showcase").addEventListener("keydown", (event) => {
  const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!direction || event.target.matches(".recipe-copy button")) return;
  event.preventDefault();
  renderRecipe(state.slide + direction, direction);
});
renderRecipe(0);

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("#main-nav");
const header = nav.closest(".header");
const foodMenu = nav.querySelector(".food-menu");

function toggleMenu(open) {
  nav.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.querySelector("use").setAttribute("href", open ? "#close" : "#menu");
  menuButton.setAttribute("aria-label", open ? "Đóng điều hướng" : "Mở điều hướng");
  if (!open) foodMenu.open = false;
}

menuButton.addEventListener("click", () => toggleMenu(menuButton.getAttribute("aria-expanded") === "false"));
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) toggleMenu(false);
});
document.addEventListener("click", (event) => {
  if (dialog.open || dialog.contains(event.target)) return;
  if (!header.contains(event.target)) toggleMenu(false);
  else if (!foodMenu.contains(event.target)) foodMenu.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || dialog.open) return;
  if (foodMenu.open) {
    foodMenu.open = false;
    foodMenu.querySelector("summary").focus();
  } else if (nav.classList.contains("is-open")) {
    toggleMenu(false);
    menuButton.focus();
  }
});

function options(items, selected) {
  return items.map(([value, label]) => (
    '<option value="' + escape(value) + '"' + (selected === value ? " selected" : "") +
    (value === "" ? " disabled" : "") + ">" + escape(label) + "</option>"
  )).join("");
}

function progress(step) {
  const steps = ["Hồ sơ cún", "Gói ăn", "Giao hàng"];
  return '<ol class="progress" aria-label="Tiến độ đặt hàng">' + steps.map((label, index) => (
    '<li' + (index < step ? ' class="done"' : "") + (index + 1 === step ? ' aria-current="step"' : "") +
    '><span class="visually-hidden">' + label + "</span></li>"
  )).join("") + "</ol>";
}

function panel(title, body, step = 0, intro = "", mark = "") {
  content.innerHTML = '<section class="order-panel">' +
    (step ? progress(step) : "") + mark + '<header>' +
    (step ? '<p class="eyebrow">Bước ' + step + ' / 3</p>' : "") +
    '<h2 id="dialog-title" tabindex="-1">' + title + '</h2>' +
    (intro ? '<p>' + intro + '</p>' : "") + '</header>' + body + '</section>';
  dialog.scrollTop = 0;
  if (dialog.open) content.querySelector("#dialog-title").focus({ preventScroll: true });
}

function actions(primary, secondary = "") {
  return '<div class="form-actions">' + secondary +
    '<button class="button primary" type="submit">' + primary + '</button></div>';
}

function action(label, name, variant = "secondary") {
  return '<button class="button ' + variant + '" type="button" data-order-action="' + name + '">' + label + '</button>';
}

function startDogForm(offer = false, recipe) {
  state.offer = offer;
  if (recipe) state.recipe = recipe;
  showDogForm();
}

function showDogForm() {
  const { name, weight, age, activity } = state.dog;
  panel("Kể về cún của bạn", '<form data-order-form="dog"><div class="form-grid">' +
    '<label class="field">Tên cún<input name="name" required maxlength="35" placeholder="Ví dụ: Bơ" value="' + escape(name) + '"></label>' +
    '<label class="field">Cân nặng (kg)<input name="weight" type="number" inputmode="decimal" min="1" max="100" step="0.1" required placeholder="Ví dụ: 10" value="' + escape(weight) + '"></label>' +
    '<label class="field"><span id="label-age">Độ tuổi</span><select name="age" aria-labelledby="label-age" required>' + options(ageOptions, age) + '</select></label>' +
    '<label class="field"><span id="label-activity">Mức vận động</span><select name="activity" aria-labelledby="label-activity" required>' + options(activityOptions, activity) + '</select></label>' +
    '</div><p class="hint">Bạn có thể dùng hồ sơ mẫu để trình diễn nhanh.</p>' +
    actions("Xem gói gợi ý", action("Điền hồ sơ mẫu", "sample-dog")) + '</form>', 1,
    state.offer ? "Đã chọn ưu đãi Black Friday cho gói ăn demo." : "");
}

function dailyPrice(dog) {
  const sizeCharge = Math.min(70, Math.ceil(Number(dog.weight))) * 1000;
  const ageCharge = dog.age === "puppy" ? 4000 : 0;
  const activityCharge = { low: 0, normal: 3000, high: 7000 }[dog.activity];
  return 24000 + sizeCharge + ageCharge + activityCharge;
}

function packagePrice(plan) {
  return Math.round(dailyPrice(state.dog) * plan.days * plan.discount / 1000) * 1000;
}

function offerDiscount(subtotal, offer) {
  return offer ? subtotal / 2 : 0;
}

function showPlans() {
  const intro = "Chọn công thức và số ngày cho " + escape(state.dog.name) + ". Giá hiển thị là giá mô phỏng.";
  const planChoices = packages.map((plan) => {
    const subtotal = packagePrice(plan);
    const price = subtotal - offerDiscount(subtotal, state.offer);
    return '<label class="plan-card"><input type="radio" name="days" value="' + plan.days + '"' +
      (state.days === plan.days ? " checked" : "") + '><span>' + plan.days + ' ngày</span><strong>' +
      money.format(price) + '</strong></label>';
  }).join("");
  const note = state.offer
    ? "Giá đã giảm 50% cho gói ăn. " + offerGift + "."
    : "Giá thay đổi theo hồ sơ cún và thời lượng gói.";
  panel("Gói ăn của " + escape(state.dog.name), '<form data-order-form="plan">' +
    '<label class="field"><span id="label-recipe">Công thức</span><select name="recipe" aria-labelledby="label-recipe">' + options(recipes.map(({ slug, name }) => [slug, name]), state.recipe) +
    '</select></label><fieldset class="plan-options"><legend>Thời lượng gói</legend>' + planChoices + '</fieldset>' +
    '<p class="hint">' + note + '</p>' +
    actions("Thêm vào giỏ", action("Sửa hồ sơ", "edit-dog")) + '</form>', 2, intro);
}

function updateCartCount() {
  const count = document.querySelector("[data-cart-count]");
  count.hidden = !state.cart;
  document.querySelector("[data-cart]").setAttribute("aria-label", state.cart ? "Giỏ hàng, 1 gói ăn" : "Giỏ hàng trống");
}

function showCart() {
  if (!state.cart) {
    panel("Giỏ hàng", '<div class="form-actions">' + action("Lên gói ăn", "start-dog", "primary") + '</div>', 0, "Giỏ hàng đang trống.");
    return;
  }
  const { dog, days, recipe, subtotal, offer } = state.cart;
  const price = subtotal - offerDiscount(subtotal, offer);
  const note = offer ? '<p class="hint">Ưu đãi Black Friday giảm 50% giá gói. ' + offerGift + '.</p>' : '';
  panel("Giỏ hàng",
    '<div class="cart-item">' + icon("box") + '<div><strong>' + recipe + '</strong><p>Gói ' + days +
    ' ngày cho ' + escape(dog) + '</p></div><strong>' + money.format(price) + '</strong></div>' + note +
    '<div class="form-actions">' + action("Bỏ gói", "remove") + action("Sửa gói", "edit-plan") +
    action("Tiếp tục đặt hàng", "checkout", "primary") + '</div>');
}

function totals({ subtotal, offer }, fee) {
  const discount = offerDiscount(subtotal, offer);
  const total = subtotal - discount + (fee ?? 0);
  const offerRows = offer
    ? '<div><dt>Black Friday (−50%)</dt><dd>' + money.format(-discount) + '</dd></div>' +
      '<div><dt>' + offerGift + '</dt><dd>' + money.format(0) + '</dd></div>'
    : '';
  return '<dl class="totals" aria-live="polite"><div><dt>Tiền gói ăn</dt><dd>' + money.format(subtotal) +
    '</dd></div>' + offerRows + '<div><dt>Phí giao lạnh</dt><dd>' + (fee === null ? "Chọn thành phố" : money.format(fee)) +
    '</dd></div><div class="grand-total"><dt>Tổng cộng</dt><dd>' + money.format(total) + '</dd></div></dl>';
}

function renderDeliveryDetails(form) {
  const city = cities[form.elements.city.value];
  form.querySelector("[data-totals]").innerHTML = totals(state.cart, city?.fee ?? null);
  form.querySelector("[data-payment-note]").textContent = form.elements.payment.value === "transfer"
    ? "Chuyển khoản được mô phỏng trên trang xác nhận. Bạn không cần quét mã hay chuyển tiền."
    : "COD minh họa thanh toán khi giao hàng. Bản demo không phát sinh giao dịch.";
}

function showCheckout() {
  if (!state.cart) return showCart();
  const { contact, phone, city, address, payment } = state.delivery;
  const cityChoices = [["", "Chọn thành phố"], ...Object.entries(cities).map(([key, value]) => [key, value.name])];
  panel("Thông tin giao hàng", '<form data-order-form="checkout"><div class="form-grid">' +
    '<label class="field">Người nhận<input name="contact" required maxlength="70" placeholder="Tên người nhận" value="' + escape(contact) + '"></label>' +
    '<label class="field">Số điện thoại<input name="phone" type="tel" pattern="0[0-9]{9}" title="Nhập 10 chữ số bắt đầu bằng 0" required maxlength="10" placeholder="10 chữ số" value="' + escape(phone) + '"></label>' +
    '<label class="field"><span id="label-city">Thành phố</span><select name="city" aria-labelledby="label-city" required>' + options(cityChoices, city) + '</select></label>' +
    '<label class="field"><span id="label-payment">Thanh toán</span><select name="payment" aria-labelledby="label-payment">' + options(Object.entries(payments), payment) + '</select></label>' +
    '<label class="field full">Địa chỉ giao hàng<input name="address" required maxlength="160" placeholder="Số nhà, đường, phường/xã" value="' + escape(address) + '"></label>' +
    '</div><p class="hint" data-payment-note></p><div data-totals></div>' +
    actions("Xác nhận đơn demo", action("Điền địa chỉ mẫu", "sample-address") + action("Về giỏ hàng", "cart")) +
    '</form>', 3, "Dùng thông tin mẫu khi trình diễn. Hai khu vực giao thử là Hà Nội và TP. Hồ Chí Minh.");
  renderDeliveryDetails(content.querySelector("form"));
}

function showConfirmation(delivery) {
  const cart = state.cart;
  const city = cities[delivery.city];
  const code = "TFD-" + Date.now().toString(36).slice(-6).toUpperCase();
  state.cart = null;
  state.offer = false;
  state.delivery = freshDelivery();
  updateCartCount();
  panel("Đã đặt đơn demo",
    '<p><strong>Mã đơn ' + code + '</strong></p><p>' + cart.recipe + ' · ' + cart.days +
    ' ngày cho ' + escape(cart.dog) + '</p><p>' + city.name + ' · ' + payments[delivery.payment] + '</p>' +
    totals(cart, city.fee) +
    '<div class="form-actions">' + action("Về trang chủ", "close", "primary") + '</div>',
    0, "Đơn mẫu đã được xác nhận trên trình duyệt. Không phát sinh thanh toán hay giao hàng.",
    '<span class="success-mark">' + icon("check") + '</span>');
}

function readForm(form) {
  return Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
}

function fillForm(form, values) {
  for (const [key, value] of Object.entries(values)) form.elements[key].value = value;
}

const orderActions = {
  "start-dog": () => startDogForm(),
  "sample-dog": () => fillForm(content.querySelector("form"), { name: "Bơ", weight: 10, age: "adult", activity: "normal" }),
  "sample-address": () => {
    const form = content.querySelector("form");
    fillForm(form, { contact: "Người nhận mẫu", phone: "0900000000", city: "hcm", address: "12 Đường Mẫu, Phường Mẫu" });
    state.delivery = readForm(form);
    renderDeliveryDetails(form);
  },
  "edit-dog": showDogForm,
  "edit-plan": () => {
    state.dog = { ...state.cart.profile };
    state.recipe = state.cart.recipeSlug;
    state.days = state.cart.days;
    state.offer = state.cart.offer;
    showPlans();
  },
  checkout: showCheckout,
  cart: showCart,
  remove: () => {
    state.cart = null;
    state.offer = false;
    state.delivery = freshDelivery();
    updateCartCount();
    showCart();
  },
  close: () => dialog.close(),
};

const submissions = {
  dog: (data, form) => {
    if (!data.name) {
      form.elements.name.setCustomValidity("Nhập tên cún để tiếp tục.");
      form.elements.name.reportValidity();
      return;
    }
    state.dog = data;
    showPlans();
  },
  plan: (data) => {
    const recipe = recipes.find(({ slug }) => slug === data.recipe);
    const plan = packages.find(({ days }) => days === Number(data.days));
    state.recipe = recipe.slug;
    state.days = plan.days;
    state.cart = {
      dog: state.dog.name,
      profile: { ...state.dog },
      recipe: recipe.name,
      recipeSlug: recipe.slug,
      days: plan.days,
      subtotal: packagePrice(plan),
      offer: state.offer,
    };
    updateCartCount();
    showCart();
  },
  checkout: (data, form) => {
    const empty = ["contact", "address"].find((field) => !data[field]);
    if (empty) {
      form.elements[empty].setCustomValidity("Điền thông tin này để tiếp tục.");
      form.elements[empty].reportValidity();
      return;
    }
    showConfirmation(data);
  },
};

document.addEventListener("click", (event) => {
  const start = event.target.closest("[data-start]");
  const cart = event.target.closest("[data-cart]");
  if (!start && !cart) return;
  returnFocus = start || cart;
  if (start) {
    startDogForm(start.hasAttribute("data-offer"), start.dataset.recipe);
  } else {
    showCart();
  }
  dialog.showModal();
  content.querySelector("#dialog-title").focus({ preventScroll: true });
});

dialog.addEventListener("click", (event) => {
  const target = event.target.closest("[data-order-action]");
  if (target) orderActions[target.dataset.orderAction]();
  if (event.target === dialog || event.target.closest("[data-order-close]")) dialog.close();
});
dialog.addEventListener("close", () => returnFocus?.focus({ preventScroll: true }));
content.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  submissions[form.dataset.orderForm](readForm(form), form);
});
content.addEventListener("input", (event) => {
  event.target.setCustomValidity("");
  const form = event.target.form;
  if (form.dataset.orderForm === "dog") state.dog = readForm(form);
  if (form.dataset.orderForm === "checkout") state.delivery = readForm(form);
});
content.addEventListener("change", (event) => {
  const form = event.target.form;
  if (form.dataset.orderForm === "checkout") renderDeliveryDetails(form);
});

