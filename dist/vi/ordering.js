(() => {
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

const goals = {
  adult_health: "Sức khỏe chó trưởng thành",
  weight_loss: "Kiểm soát cân nặng",
  picky_eating: "Cún kén ăn",
  senior_longevity: "Chăm sóc chó lớn tuổi",
  puppy_growth: "Chăm sóc chó con",
  multi_pet: "Nhà có nhiều cún",
};
const cartKey = "tfd-vn-demo-cart";
const receiptKey = "tfd-vn-demo-receipt";
const query = new URLSearchParams(window.location.search);
const requestedGoal = Object.hasOwn(goals, query.get("ns")) ? query.get("ns") : "";
const hasOffer = query.get("campaign") === "black-friday";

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
  dog: { name: "", weight: "", age: "", activity: "", goal: requestedGoal },
  recipe: recipes[0].slug,
  days: packages[0].days,
  offer: false,
  cart: null,
  delivery: freshDelivery(),
};

const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);
const icon = (name) => '<svg class="icon" aria-hidden="true"><use href="#' + name + '"/></svg>';

window.tfdOrdering = { recipes, escape, icon };

const dialog = document.querySelector("#order-dialog");
const content = document.querySelector("#order-content");
const money = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });
const account = document.querySelector("[data-demo-account]");
if (account) initializeDemoAccount(account);
if (!content) return;
const inline = content.closest(".signup-order-frame");
let returnFocus;

function options(items, selected, disablePlaceholder = true) {
  return items.map(([value, label]) => (
    '<option value="' + escape(value) + '"' + (selected === value ? " selected" : "") +
    (value === "" && disablePlaceholder ? " disabled" : "") + ">" + escape(label) + "</option>"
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
  const heading = content.querySelector("#dialog-title");
  if (inline) {
    inline.hidden = false;
    document.body.dataset.orderActive = "true";
    heading.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  } else {
    dialog.scrollTop = 0;
    if (dialog.open) heading.focus({ preventScroll: true });
  }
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
  const { name, weight, age, activity, goal } = state.dog;
  panel("Kể về cún của bạn", '<form data-order-form="dog"><div class="form-grid">' +
    '<label class="field">Tên cún<input name="name" required maxlength="35" placeholder="Ví dụ: Bơ" value="' + escape(name) + '"></label>' +
    '<label class="field">Cân nặng (kg)<input name="weight" type="number" inputmode="decimal" min="1" max="100" step="0.1" required placeholder="Ví dụ: 10" value="' + escape(weight) + '"></label>' +
    '<label class="field"><span id="label-age">Độ tuổi</span><select name="age" aria-labelledby="label-age" required>' + options(ageOptions, age) + '</select></label>' +
    '<label class="field"><span id="label-activity">Mức vận động</span><select name="activity" aria-labelledby="label-activity" required>' + options(activityOptions, activity) + '</select></label>' +
    (inline ? '<label class="field full"><span id="label-goal">Điều bạn quan tâm</span><select name="goal" aria-labelledby="label-goal">' +
      options([["", "Chọn nếu cần"], ...Object.entries(goals)], goal, false) + '</select></label>' : '') +
    '</div><p class="hint">Bạn có thể dùng hồ sơ mẫu để trình diễn nhanh.</p>' +
    actions("Xem gói gợi ý", action("Điền hồ sơ mẫu", "sample-dog")) + '</form>', 1,
    [state.offer ? "Đã chọn ưu đãi Black Friday cho gói ăn demo." : "",
     inline && goal === "multi_pet" ? "Bạn có thể tạo hồ sơ và đặt gói cho từng cún." : ""].filter(Boolean).join(" "));
}

function dailyPrice(dog) {
  const sizeCharge = Math.min(70, Math.ceil(Number(dog.weight))) * 1000;
  const ageCharge = dog.age === "puppy" ? 4000 : 0;
  const activityCharge = { low: 0, normal: 3000, high: 7000 }[dog.activity];
  return 24000 + sizeCharge + ageCharge + activityCharge;
}

function packagePrice(plan, profile = state.dog) {
  return Math.round(dailyPrice(profile) * plan.days * plan.discount / 1000) * 1000;
}

function createCart(profile, recipe, plan, offer) {
  return {
    dog: profile.name,
    profile: { ...profile },
    recipe: recipe.name,
    recipeSlug: recipe.slug,
    days: plan.days,
    subtotal: packagePrice(plan, profile),
    offer,
  };
}

function restoreCart() {
  if (!inline) return null;
  try {
    const saved = JSON.parse(sessionStorage.getItem(cartKey));
    if (!saved) return null;
    const { profile, recipeSlug, days, offer } = saved;
    const recipe = recipes.find(({ slug }) => slug === recipeSlug);
    const plan = packages.find((option) => option.days === days);
    if (!recipe || !plan || !profile || typeof offer !== "boolean" ||
        typeof profile.name !== "string" || !profile.name.trim() || profile.name.length > 35 ||
        !Number.isFinite(Number(profile.weight)) || Number(profile.weight) < 1 || Number(profile.weight) > 100 ||
        !ageOptions.slice(1).some(([id]) => id === profile.age) ||
        !activityOptions.slice(1).some(([id]) => id === profile.activity)) return null;
    return createCart({
      name: profile.name, weight: String(profile.weight), age: profile.age, activity: profile.activity,
      goal: Object.hasOwn(goals, profile.goal) ? profile.goal : "",
    }, recipe, plan, offer);
  } catch {
    return null;
  }
}

function offerDiscount(subtotal, offer) {
  return offer ? subtotal / 2 : 0;
}

function orderTotal({ subtotal, offer }, fee) {
  return subtotal - offerDiscount(subtotal, offer) + (fee ?? 0);
}

function initializeDemoAccount(account) {
  const empty = account.querySelector("[data-empty-order]");
  const details = account.querySelector("[data-receipt]");
  const status = account.querySelector("[data-account-status]");
  const clear = account.querySelector("[data-clear-demo-session]");
  function render() {
    let receipt = null;
    try {
      receipt = JSON.parse(sessionStorage.getItem(receiptKey));
      clear.disabled = !receipt && !sessionStorage.getItem(cartKey);
    } catch {
      clear.disabled = true;
    }
    const recipe = recipes.find(({ slug }) => slug === receipt?.recipeSlug);
    const validReceipt = recipe && Object.hasOwn(cities, receipt.city) &&
      Object.hasOwn(payments, receipt.payment) && packages.some(({ days }) => days === receipt.days) &&
      typeof receipt.code === "string" && /^TFD-[0-9A-Z]+$/.test(receipt.code) &&
      Number.isSafeInteger(receipt.total) && receipt.total > 0;
    details.hidden = !validReceipt;
    empty.hidden = Boolean(validReceipt);
    if (!validReceipt) return;
    const fields = {
      code: receipt.code,
      plan: recipe.name + " · " + receipt.days + " ngày",
      city: cities[receipt.city].name,
      payment: payments[receipt.payment],
      total: money.format(receipt.total),
    };
    for (const field of details.querySelectorAll("[data-order-field]")) {
      field.textContent = fields[field.dataset.orderField];
    }
  }
  clear.addEventListener("click", () => {
    try {
      sessionStorage.removeItem(cartKey);
      sessionStorage.removeItem(receiptKey);
      status.textContent = "Đã xóa giỏ hàng và tóm tắt đơn mẫu trong tab.";
    } catch {
      status.textContent = "Trình duyệt đang chặn quyền truy cập vào dữ liệu trong tab.";
    }
    render();
  });
  render();
  window.addEventListener("pageshow", render);
}

function showPlans() {
  const intro = "Chọn công thức và số ngày cho " + escape(state.dog.name) + ". Giá hiển thị là giá mô phỏng.";
  const planChoices = packages.map((plan) => {
    const subtotal = packagePrice(plan);
    const price = subtotal - offerDiscount(subtotal, state.offer);
    return '<label class="plan-card"><input type="radio" name="days" value="' + plan.days + '"' +
      (state.days === plan.days ? " checked" : "") + '><span>' + plan.days + ' ngày</span><strong>' +
      money.format(price) + '</strong>' + (inline ? '<small>Khoảng ' + money.format(Math.round(price / plan.days)) + '/ngày</small>' : '') + '</label>';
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
  for (const trigger of document.querySelectorAll("[data-cart]")) {
    const count = trigger.querySelector("[data-cart-count]");
    if (count) count.hidden = !state.cart;
    trigger.setAttribute("aria-label", state.cart ? "Giỏ hàng, 1 gói ăn" : "Giỏ hàng trống");
  }
  if (!inline) return;
  try {
    if (state.cart) sessionStorage.setItem(cartKey, JSON.stringify(state.cart));
    else sessionStorage.removeItem(cartKey);
  } catch {
    // The current checkout still works if the browser blocks tab storage.
  }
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
  const total = orderTotal({ subtotal, offer }, fee);
  const offerRows = offer
    ? '<div><dt>Black Friday (−50%)</dt><dd>' + money.format(-discount) + '</dd></div>' +
      '<div><dt>' + offerGift + '</dt><dd>' + money.format(0) + '</dd></div>'
    : '';
  return '<dl class="totals" aria-live="polite"><div><dt>Tiền gói ăn</dt><dd>' + money.format(subtotal) +
    '</dd></div>' + offerRows + '<div><dt>Phí giao lạnh</dt><dd>' + (fee === null ? "Chọn thành phố" : money.format(fee)) +
    '</dd></div><div class="grand-total"><dt>' + (fee === null ? "Tạm tính" : "Tổng cộng") + '</dt><dd>' + money.format(total) + '</dd></div></dl>';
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
    '<label class="field">Số điện thoại<input name="phone" type="tel" inputmode="tel" required maxlength="22" placeholder="Ví dụ: 0900000000" value="' + escape(phone) + '"></label>' +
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
  try {
    sessionStorage.setItem(receiptKey, JSON.stringify({
      code, recipeSlug: cart.recipeSlug, days: cart.days, city: delivery.city,
      payment: delivery.payment, total: orderTotal(cart, city.fee),
    }));
  } catch {
    // Confirmation remains available if the browser blocks tab storage.
  }
  state.cart = null;
  state.offer = false;
  state.delivery = freshDelivery();
  updateCartCount();
  panel("Đã đặt đơn demo",
    '<p><strong>Mã đơn ' + code + '</strong></p><p>' + cart.recipe + ' · ' + cart.days +
    ' ngày cho ' + escape(cart.dog) + '</p><p>' + city.name + ' · ' + payments[delivery.payment] + '</p>' +
    totals(cart, city.fee) +
    '<div class="form-actions">' + action("Về trang chủ", "close", "primary") +
    '<a class="button secondary" href="' + (inline ? "../" : "vi/") +
    'tai-khoan/index.html#don-hang">Xem đơn mẫu</a></div>',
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
  "sample-dog": () => fillForm(content.querySelector("form"), { name: "Bơ", weight: 10, age: "adult", activity: "normal", ...(inline ? { goal: state.dog.goal || requestedGoal } : {}) }),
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
  close: () => inline ? window.location.assign(document.querySelector(".signup-back").href) : dialog.close(),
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
    state.cart = createCart(state.dog, recipe, plan, state.offer);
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
    if (!/^(?:0[0-9]{9}|\+84[0-9]{9})$/.test(data.phone.replace(/[ .-]/g, ""))) {
      form.elements.phone.setCustomValidity("Nhập số điện thoại Việt Nam dạng 0xxxxxxxxx hoặc +84xxxxxxxxx.");
      form.elements.phone.reportValidity();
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
    startDogForm(inline ? hasOffer : start.hasAttribute("data-offer"), start.dataset.recipe);
  } else {
    showCart();
  }
  if (dialog) {
    dialog.showModal();
    content.querySelector("#dialog-title").focus({ preventScroll: true });
  }
});

(dialog || inline).addEventListener("click", (event) => {
  const target = event.target.closest("[data-order-action]");
  if (target) orderActions[target.dataset.orderAction]();
  if (dialog && (event.target === dialog || event.target.closest("[data-order-close]"))) dialog.close();
});
dialog?.addEventListener("close", () => returnFocus?.focus({ preventScroll: true }));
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
  if (form.dataset.orderForm === "dog") state.dog = readForm(form);
  if (form.dataset.orderForm === "checkout") {
    state.delivery = readForm(form);
    renderDeliveryDetails(form);
  }
});
if (inline) {
  state.cart = restoreCart();
  updateCartCount();
  const offerBar = document.querySelector(".signup-promo");
  offerBar.textContent = hasOffer ? "Demo Việt Nam · Giảm 50% gói đầu và tặng 1 túi đồ thưởng" : "Đặt hàng mô phỏng tại Việt Nam";
  if (query.get("dong") === "instant") {
    document.querySelector(".signup-market-note").textContent =
      "Instant Fresh® được giới thiệu trên trang sản phẩm. Luồng đặt hàng Việt Nam hiện minh họa gói Fresh.";
  }
  if (query.get("buoc") === "gio-hang") showCart();
}

})();
