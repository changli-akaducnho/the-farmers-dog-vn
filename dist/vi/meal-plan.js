(() => {
  const storageKey = "tfd-vn-meal-plan-v1";
  const stages = [...document.querySelectorAll("[data-stage]")];
  const introTitle = document.querySelector("[data-intro-title]");
  const start = document.querySelector("[data-start]");
  const back = document.querySelector("[data-plan-back]");
  const profileForm = document.querySelector("[data-profile]");
  const preferencesForm = document.querySelector("[data-preferences]");
  const results = document.querySelector("[data-results]");
  const cardTemplate = document.querySelector("#plan-card");
  const formatWeight = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 });
  const query = new URLSearchParams(location.search);
  const requestedGoal = query.get("ns") || query.get("goal") || "";
  const requestedProduct = query.get("product") || "";
  const topic = [requestedGoal, requestedProduct].join("|");
  const profileFields = ["name", "breed", "age", "weight"];
  const preferenceFields = ["activity", "currentFood", "goal", "serving"];
  const requiredFields = [...profileFields, ...preferenceFields];
  const products = {
    meal: {
      name: "Fresh Meal",
      image: "../assets/bao-bi/fresh-meal.webp",
      href: "../our-food/index.html",
      description: "Gà tươi và rau củ. Đây là dòng sản phẩm dành cho người muốn chọn thức ăn tươi cho bữa chính."
    },
    topper: {
      name: "Fresh Topper",
      image: "../assets/bao-bi/fresh-topper.webp",
      href: "../instant/index.html",
      description: "Gà và ngũ cốc. Đây là dòng sản phẩm dành cho người muốn trộn thêm vào bữa ăn hiện tại."
    }
  };
  const goalNotes = {
    adult_health: "Ghi lại mức vận động, cân nặng và những thay đổi trong thói quen ăn của cún.",
    weight_loss: "Ghi lại cân nặng để trao đổi về lượng ăn phù hợp với bác sĩ thú y.",
    picky_eating: "Ghi nhận món cún chịu ăn và phản ứng của cún khi thử thức ăn mới.",
    senior_longevity: "Ghi lại thay đổi về mức vận động hoặc lượng ăn của cún theo thời gian.",
    puppy_growth: "Trao đổi với bác sĩ thú y về lượng ăn phù hợp khi cún lớn lên."
  };

  function newDog() {
    const hasGoal = [...preferencesForm.elements.goal.options].some(option => option.value === requestedGoal);
    return {
      goal: hasGoal ? requestedGoal : "",
      serving: Object.hasOwn(products, requestedProduct) ? requestedProduct : "auto"
    };
  }

  function newPlan() {
    return { id: String(Date.now()), topic, dogs: [newDog()] };
  }

  function loadPlan() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey));
      if (saved?.id && Array.isArray(saved.dogs) && saved.dogs.length &&
          saved.dogs.every(dog => dog && typeof dog === "object") &&
          (topic === "|" || saved.topic === topic)) return saved;
    } catch {
      // The form also works when the browser does not allow session storage.
    }
    return newPlan();
  }

  let plan = loadPlan();
  let screen = "intro";
  let dogIndex = 0;

  function persist() {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(plan));
    } catch {
      // Keep the form usable for the rest of this visit.
    }
  }

  function complete(dog) {
    return requiredFields.every(field => String(dog[field] ?? "").trim()) &&
      Number(dog.weight) > 0 && (dog.serving === "auto" || Object.hasOwn(products, dog.serving));
  }

  function readFields(form, fields) {
    const dog = plan.dogs[dogIndex];
    for (const name of fields) dog[name] = form.elements[name].value.trim();
    if (form === preferencesForm) dog.restricted = form.elements.restricted.checked;
    persist();
  }

  function fillFields(form, fields, dog) {
    for (const name of fields) {
      const input = form.elements[name];
      input.value = dog[name] ?? "";
      input.setCustomValidity("");
    }
    if (form === preferencesForm) form.elements.restricted.checked = Boolean(dog.restricted);
  }

  function selectedText(form, name, value) {
    const option = [...form.elements[name].options].find(item => item.value === value);
    return option?.textContent.trim() ?? "";
  }

  function renderResults() {
    results.replaceChildren();
    for (const [index, dog] of plan.dogs.entries()) {
      if (!complete(dog)) continue;
      const card = cardTemplate.content.cloneNode(true);
      const set = (key, value) => { card.querySelector("[data-dog-" + key + "]").textContent = value; };
      set("name", "Thực đơn cho " + dog.name);
      set("breed", dog.breed);
      set("age", selectedText(profileForm, "age", dog.age));
      set("weight", formatWeight.format(Number(dog.weight)) + " kg");
      set("activity", selectedText(preferencesForm, "activity", dog.activity));
      set("food", selectedText(preferencesForm, "currentFood", dog.currentFood));
      set("goal", selectedText(preferencesForm, "goal", dog.goal));
      const edit = card.querySelector("[data-edit-dog]");
      edit.dataset.editDog = String(index);
      edit.setAttribute("aria-label", "Chỉnh hồ sơ của " + dog.name);

      const image = card.querySelector("[data-product-image]");
      const description = card.querySelector("[data-product-description]");
      const productName = card.querySelector("[data-product-name]");
      const productLink = card.querySelector("[data-product-link]");
      card.querySelector("[data-plan-tip]").textContent = goalNotes[dog.goal] ?? "";
      if (dog.restricted) {
        image.hidden = true;
        productName.textContent = "Kiểm tra thành phần với bác sĩ thú y";
        description.textContent = "Bạn đã ghi nhận cún có dị ứng hoặc cần chế độ ăn riêng. Hãy đối chiếu thành phần sản phẩm với chế độ ăn của cún trước khi chọn.";
        productLink.href = "../index.html#thuc-don";
        productLink.textContent = "Xem các sản phẩm";
      } else {
        const product = dog.serving === "auto"
          ? products[dog.currentFood === "kibble" && dog.goal === "picky_eating" ? "topper" : "meal"]
          : products[dog.serving];
        image.src = product.image;
        image.alt = "Bao bì " + product.name;
        productName.textContent = product.name;
        description.textContent = product.description;
        productLink.href = product.href;
        productLink.textContent = "Xem " + product.name;
      }
      results.append(card);
    }
  }

  function show(next, index = dogIndex, navigation = "pushState") {
    dogIndex = Number.isInteger(index) && plan.dogs[index] ? index : 0;
    if (!stages.some(stage => stage.dataset.stage === next)) next = "intro";
    if (next === "result" && !plan.dogs.some(complete)) next = "profile";
    if (next === "preferences" && !profileFields.every(field => plan.dogs[dogIndex][field])) next = "profile";
    screen = next;
    for (const stage of stages) stage.hidden = stage.dataset.stage !== next;
    const dog = plan.dogs[dogIndex];
    if (next === "intro") {
      introTitle.textContent = requestedGoal === "picky_eating"
        ? "Bữa ăn tốt hơn cho cún kén ăn"
        : "Bữa ăn tốt hơn bắt đầu từ đây";
      start.textContent = plan.dogs.some(complete) ? "Xem thực đơn đã lưu" : "Tiếp tục";
    }
    if (next === "profile") fillFields(profileForm, profileFields, dog);
    if (next === "preferences") {
      document.querySelector("[data-preferences-title]").textContent = "Bữa ăn hằng ngày của " + dog.name;
      fillFields(preferencesForm, preferenceFields, dog);
    }
    if (next === "result") renderResults();
    if (navigation) {
      history[navigation]({ mealPlan: plan.id, screen, dogIndex }, "");
    }
    if (next !== "intro") {
      document.querySelector('[data-stage="' + next + '"] h1').focus({ preventScroll: true });
    }
    window.scrollTo(0, 0);
    persist();
  }

  const entry = history.state;
  if (entry?.mealPlan === plan.id) show(entry.screen, entry.dogIndex, null);
  else show("intro", 0, "replaceState");

  window.addEventListener("popstate", ({ state }) => {
    if (state?.mealPlan === plan.id) show(state.screen, state.dogIndex, null);
    else show("intro", 0, null);
  });

  start.addEventListener("click", () => {
    const first = plan.dogs.findIndex(complete);
    show(first < 0 ? "profile" : "result", first < 0 ? 0 : first);
  });

  profileForm.addEventListener("input", event => {
    if (typeof event.target.setCustomValidity === "function") event.target.setCustomValidity("");
    readFields(profileForm, profileFields);
  });
  preferencesForm.addEventListener("change", () => readFields(preferencesForm, preferenceFields));

  profileForm.addEventListener("submit", event => {
    event.preventDefault();
    for (const name of ["name", "breed"]) {
      const field = profileForm.elements[name];
      if (!field.value.trim()) {
        field.setCustomValidity("Vui lòng điền thông tin này.");
        field.reportValidity();
        return;
      }
    }
    readFields(profileForm, profileFields);
    show("preferences");
  });

  preferencesForm.addEventListener("submit", event => {
    event.preventDefault();
    readFields(preferencesForm, preferenceFields);
    show("result");
  });

  back.addEventListener("click", event => {
    if (screen === "intro") return;
    event.preventDefault();
    if (screen === "result") show("preferences", dogIndex, "replaceState");
    else if (screen === "preferences") show("profile", dogIndex, "replaceState");
    else show(plan.dogs.some(complete) ? "result" : "intro", dogIndex, "replaceState");
  });

  results.addEventListener("click", event => {
    const button = event.target.closest("[data-edit-dog]");
    if (button) show("profile", Number(button.dataset.editDog));
  });

  document.querySelector("[data-add-dog]").addEventListener("click", () => {
    let next = plan.dogs.findIndex(dog => !complete(dog));
    if (next < 0) {
      next = plan.dogs.length;
      plan.dogs.push(newDog());
    }
    show("profile", next);
  });

  document.querySelector("[data-restart]").addEventListener("click", () => {
    plan = newPlan();
    show("intro", 0, "replaceState");
    start.focus();
  });
})();
