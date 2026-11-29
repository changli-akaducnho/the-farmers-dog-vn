(() => {
  const storageKey = "tfd-vn-meal-plan-v2";
  const query = new URLSearchParams(location.search);
  const requestedGoal = query.get("ns") || query.get("goal") || "";
  const requestedProduct = query.get("product") || "";
  const topic = requestedGoal + "|" + requestedProduct;
  const stages = [...document.querySelectorAll("[data-stage]")];
  const introTitle = document.querySelector("[data-intro-title]");
  const back = document.querySelector("[data-plan-back]");
  const start = document.querySelector("[data-start]");
  const form = document.querySelector("[data-question-form]");
  const content = document.querySelector("[data-question-content]");
  const actions = document.querySelector("[data-question-actions]");
  const nextButton = document.querySelector("[data-next]");
  const progressHeader = document.querySelector("[data-progress-header]");
  const progress = progressHeader.querySelector("progress");
  const milestones = [...progressHeader.querySelectorAll("[data-milestone]")];
  const footer = document.querySelector("[data-intro-footer]");
  const results = document.querySelector("[data-results]");
  const cardTemplate = document.querySelector("#plan-card");
  const weightFormat = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 });
  const maxDogs = 8;
  const dogGraphic = "../subpage-assets/signup-pet-count.svg";
  const ageOptions = { puppy: "Chó con", adult: "Chó trưởng thành", senior: "Chó lớn tuổi" };
  const activityOptions = { low: "Ít vận động", normal: "Vận động vừa phải", high: "Vận động nhiều" };
  const foodOptions = { kibble: "Thức ăn hạt", wet: "Pâté hoặc thức ăn đóng hộp", fresh: "Thức ăn tươi", mixed: "Nhiều loại hoặc chưa rõ" };
  const goals = {
    adult_health: "Chăm sóc sức khỏe hằng ngày",
    weight_loss: "Quản lý cân nặng",
    picky_eating: "Cún kén ăn",
    senior_longevity: "Chăm sóc chó lớn tuổi",
    puppy_growth: "Chăm sóc chó con"
  };
  const goalNotes = {
    adult_health: "Ghi lại mức vận động, cân nặng và những thay đổi trong thói quen ăn của cún.",
    weight_loss: "Ghi lại cân nặng để trao đổi về lượng ăn phù hợp với bác sĩ thú y.",
    picky_eating: "Ghi nhận món cún chịu ăn và phản ứng của cún khi thử thức ăn mới.",
    senior_longevity: "Ghi lại thay đổi về mức vận động hoặc lượng ăn của cún theo thời gian.",
    puppy_growth: "Trao đổi với bác sĩ thú y về lượng ăn phù hợp khi cún lớn lên."
  };
  const products = {
    meal: {
      name: "Fresh Meal",
      image: "../assets/bao-bi/fresh-meal.webp",
      href: "../our-food/index.html",
      description: "Gà tươi và rau củ, dành cho người muốn chọn thức ăn tươi cho bữa chính."
    },
    topper: {
      name: "Fresh Topper",
      image: "../assets/bao-bi/fresh-topper.webp",
      href: "../instant/index.html",
      description: "Gà và ngũ cốc, dành cho người muốn trộn thêm vào bữa ăn hiện tại."
    }
  };

  const who = [
    { key: "count", progress: 0, title: "Tôi nuôi", type: "count" },
    { key: "names", progress: 10, title: "Cún tên gì?", type: "names" },
    { key: "owner", progress: 20, title: "Tên của tôi là", placeholder: "nhập tên của bạn", maxLength: 45, autocomplete: "given-name" },
    { key: "confidence", progress: 28, title: dog => "Bạn có tin rằng thức ăn tươi tốt nhất cho " + dog.name + " không?",
      options: { yes: "Tôi tin", unsure: "Tôi chưa chắc", no: "Tôi không tin" } },
    { key: "postcode", progress: 36, title: "Mã bưu chính của tôi là", placeholder: "nhập mã bưu chính", maxLength: 5, inputMode: "numeric", pattern: "[0-9]{5}" },
    { key: "email", progress: 42, title: "Địa chỉ email của tôi là", placeholder: "nhập email", type: "email", maxLength: 120,
      autocomplete: "email", hint: "Email được dùng để đi cùng hồ sơ trong phiên này." }
  ];

  const dogs = [
    { key: "breed", title: dog => dog.name + " thuộc giống gì?", placeholder: "nhập giống chó", maxLength: 70 },
    { key: "age", title: dog => dog.name + " đang ở độ tuổi nào?", options: ageOptions },
    { key: "weight", title: dog => dog.name + " nặng bao nhiêu?", placeholder: "nhập cân nặng", type: "number", hint: "Nhập cân nặng theo kg.", min: "0.1", max: "200", step: "0.1" },
    { key: "activity", title: dog => dog.name + " vận động như thế nào?", options: activityOptions },
    { key: "currentFood", title: dog => dog.name + " đang ăn loại thức ăn nào?", options: foodOptions },
    { key: "goal", title: dog => "Bạn quan tâm nhất đến điều gì ở " + dog.name + "?", options: goals },
    { key: "serving", title: dog => "Bạn muốn dùng thức ăn tươi cho " + dog.name + " như thế nào?",
      options: { auto: "Gợi ý cho tôi", meal: "Dùng cho bữa chính", topper: "Trộn vào bữa hiện tại" } },
    { key: "restricted", title: dog => dog.name + " có dị ứng hoặc cần chế độ ăn riêng không?",
      options: { yes: "Có", no: "Không" } }
  ];

  function blankDog() {
    return {
      name: "",
      goal: Object.hasOwn(goals, requestedGoal) ? requestedGoal : "",
      serving: Object.hasOwn(products, requestedProduct) ? requestedProduct : "auto"
    };
  }

  function newPlan() {
    const count = requestedGoal === "multi_pet" ? 2 : 1;
    return { id: String(Date.now()), topic, count, dogs: Array.from({ length: count }, blankDog) };
  }

  function loadPlan() {
    try {
      const prior = JSON.parse(sessionStorage.getItem(storageKey) || sessionStorage.getItem("tfd-vn-meal-plan-v1"));
      if (prior?.id && Array.isArray(prior.dogs) && prior.dogs.length &&
          prior.dogs.every(dog => dog && typeof dog === "object") && (topic === "|" || prior.topic === topic)) {
        prior.count = Math.max(1, Math.min(maxDogs, Number(prior.count) || prior.dogs.length));
        return prior;
      }
    } catch {
      // The form works when the browser does not allow session storage.
    }
    return newPlan();
  }

  let plan = loadPlan();
  let draftEmail = "";
  let screen = "intro";
  let dogIndex = 0;
  let editing = false;
  let adding = false;

  function activeDogs() {
    return plan.dogs.slice(0, plan.count);
  }

  function persist() {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(plan));
    } catch {
      // Keep the form usable for the rest of this visit.
    }
  }

  function completed(dog) {
    return Boolean(dog.name && dog.breed && dog.age && Number(dog.weight) > 0 &&
      dog.activity && dog.currentFood && dog.goal &&
      (dog.serving === "auto" || Object.hasOwn(products, dog.serving)));
  }

  function renderResults() {
    results.replaceChildren();
    activeDogs().forEach((dog, index) => {
      if (!completed(dog)) return;
      const card = cardTemplate.content.cloneNode(true);
      const set = (key, value) => { card.querySelector("[data-dog-" + key + "]").textContent = value; };
      set("name", "Thực đơn đề xuất cho " + dog.name);
      set("breed", dog.breed);
      set("age", ageOptions[dog.age] || "");
      set("weight", weightFormat.format(Number(dog.weight)) + " kg");
      set("activity", activityOptions[dog.activity] || "");
      set("food", foodOptions[dog.currentFood] || "");
      set("goal", goals[dog.goal] || "");
      const edit = card.querySelector("[data-edit-dog]");
      edit.dataset.editDog = String(index);
      edit.setAttribute("aria-label", "Chỉnh hồ sơ của " + dog.name);

      const image = card.querySelector("[data-product-image]");
      const description = card.querySelector("[data-product-description]");
      const productName = card.querySelector("[data-product-name]");
      const productLink = card.querySelector("[data-product-link]");
      card.querySelector("[data-plan-tip]").textContent = goalNotes[dog.goal] || "";

      if (dog.restricted) {
        image.hidden = true;
        productName.textContent = "Kiểm tra thành phần với bác sĩ thú y";
        description.textContent = "Bạn đã ghi nhận cún có dị ứng hoặc cần chế độ ăn riêng. Hãy đối chiếu thành phần sản phẩm với chế độ ăn của cún trước khi chọn.";
      } else {
        const choice = dog.serving === "auto"
          ? (dog.currentFood === "kibble" && dog.goal === "picky_eating" ? "topper" : "meal")
          : dog.serving;
        const product = products[choice];
        image.src = product.image;
        image.alt = "Bao bì " + product.name;
        productName.textContent = product.name;
        description.textContent = product.description;
        productLink.href = product.href;
        productLink.textContent = "Xem " + product.name;
      }
      results.append(card);
    });
    document.querySelector("[data-add-dog]").hidden = plan.count >= maxDogs && activeDogs().every(completed);
  }

  function makeInput(name, label, value, options = {}) {
    const input = document.createElement("input");
    input.name = name;
    input.setAttribute("aria-label", label);
    input.required = true;
    input.className = "signup-input";
    input.type = options.type || "text";
    input.placeholder = options.placeholder || "";
    input.autocomplete = options.autocomplete || "off";
    for (const property of ["maxLength", "inputMode", "pattern", "min", "max", "step"]) {
      if (options[property] !== undefined) input[property] = options[property];
    }
    input.value = value ?? "";
    return input;
  }

  function question() {
    return [...who, ...dogs].find(step => step.key === screen);
  }

  function answerValue(step) {
    if (step.key === "email") return draftEmail;
    if (dogs.includes(step)) return plan.dogs[dogIndex][step.key];
    return plan[step.key];
  }

  function record(step, value) {
    const key = step.key;
    if (key === "email") draftEmail = value;
    else if (dogs.includes(step)) plan.dogs[dogIndex][key] = key === "restricted" ? value === "yes" : value;
    else plan[key] = value;
    persist();
  }

  function checkForm() {
    const inputs = [...content.querySelectorAll("input, select")];
    const extraDogs = content.querySelector("[data-extra-dogs]");
    const needsSupport = extraDogs && form.elements.count.value === "more";
    if (extraDogs) extraDogs.hidden = !needsSupport;
    nextButton.disabled = needsSupport || !inputs.length ||
      inputs.some(input => !input.value.trim() || !input.validity.valid);
  }

  function renderQuestion(step) {
    const dog = plan.dogs[dogIndex];
    const name = typeof step.title === "function" ? step.title(dog) : step.title;
    const title = document.createElement("h1");
    title.textContent = step.key === "names" && plan.count > 1 ? "Tên các cún là" : name;
    title.tabIndex = -1;
    title.className = "signup-question-title";
    content.replaceChildren();
    actions.hidden = Boolean(step.options);

    if (step.type === "count") {
      const image = document.createElement("img");
      image.alt = "";
      image.width = 102;
      image.height = 86;
      image.src = dogGraphic;
      image.className = "signup-count-illustration";
      const count = document.createElement("select");
      count.setAttribute("aria-label", "Số lượng cún");
      count.name = "count";
      count.className = "signup-count-select";
      for (let n = 1; n <= maxDogs; n++) count.add(new Option(n, n, false, n === plan.count));
      count.add(new Option("9+", "more"));
      title.append(" ", count, " chú chó");
      const extraDogs = document.createElement("p");
      extraDogs.className = "signup-question-hint";
      extraDogs.dataset.extraDogs = "";
      extraDogs.hidden = true;
      const support = document.createElement("a");
      support.href = "../thong-tin/index.html#ho-tro";
      support.textContent = "Liên hệ bộ phận hỗ trợ";
      extraDogs.append("Bạn nuôi nhiều cún. ", support, " để được hướng dẫn đăng ký.");
      content.append(image, title, extraDogs);
    } else {
      content.append(title);
      if (step.options) {
        const choices = document.createElement("div");
        choices.className = "signup-choices";
        choices.setAttribute("role", "group");
        choices.setAttribute("aria-label", name);
        for (const [value, text] of Object.entries(step.options)) {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "signup-choice";
          button.dataset.answer = value;
          button.textContent = text;
          const previous = answerValue(step);
          const selected = step.key === "restricted" && typeof previous === "boolean"
            ? previous === (value === "yes")
            : previous === value;
          button.setAttribute("aria-pressed", String(selected));
          choices.append(button);
        }
        content.append(choices);
      } else if (step.type === "names") {
        const inputs = document.createElement("div");
        inputs.className = "signup-names";
        if (plan.count === 2) inputs.classList.add("signup-names-pair");
        activeDogs().forEach((profile, n) => {
          const label = plan.count === 1 ? "Tên cún" : "Tên cún thứ " + (n + 1);
          inputs.append(makeInput("dog-" + n, label, profile.name, {
            placeholder: plan.count === 1 ? "nhập tên cún" : label,
            maxLength: 45
          }));
        });
        content.append(inputs);
      } else {
        content.append(makeInput(step.key, name, answerValue(step), step));
      }
    }

    if (step.hint) {
      const hint = document.createElement("p");
      hint.className = "signup-question-hint";
      hint.textContent = step.hint;
      content.append(hint);
    }
    checkForm();
    (content.querySelector("input") || title).focus({ preventScroll: true });
  }

  function show(next, index = dogIndex, action = "pushState") {
    dogIndex = Number.isInteger(index) && plan.dogs[index] && index < plan.count ? index : 0;
    screen = next;
    let step = question();
    if (!step && next !== "intro" && next !== "result") screen = "intro";
    if (screen === "result" && !activeDogs().some(completed)) {
      screen = "breed";
      step = question();
    }
    const stageName = step ? "question" : screen;
    document.body.dataset.screen = stageName;
    for (const stage of stages) stage.hidden = stage.dataset.stage !== stageName;
    progressHeader.hidden = stageName === "intro";
    footer.hidden = stageName !== "intro";
    if (step) {
      renderQuestion(step);
      progress.value = step.key === "names" && plan.count > 1
        ? 6
        : step.progress ?? 48 + (dogs.indexOf(step) * 37 / dogs.length);
    }
    if (screen === "intro") {
      introTitle.textContent = requestedGoal === "picky_eating" ? "Bữa ăn tốt hơn cho cún kén ăn" : "Bữa ăn tốt hơn bắt đầu từ đây";
      start.textContent = activeDogs().length === plan.count && activeDogs().every(completed)
        ? "Xem thực đơn đã lưu" : "Tiếp tục";
    }
    if (screen === "result") {
      progress.value = 83;
      renderResults();
      document.querySelector('[data-stage="result"] h1').focus({ preventScroll: true });
    }
    const phase = screen === "result" ? "plan" : who.includes(step) ? "me" : dogs.includes(step) ? "dogs" : "";
    for (const mark of milestones) {
      if (mark.dataset.milestone === phase) mark.setAttribute("aria-current", "step");
      else mark.removeAttribute("aria-current");
    }
    if (action) history[action]({ mealPlan: plan.id, screen, dogIndex }, "");
    window.scrollTo(0, 0);
    persist();
  }

  function advance(step) {
    const firstPhase = who.indexOf(step);
    if (firstPhase >= 0) {
      if (firstPhase < who.length - 1 && !(adding && step.key === "names")) {
        show(who[firstPhase + 1].key);
      } else {
        show(dogs[0].key, adding ? dogIndex : 0);
      }
      return;
    }
    const position = dogs.indexOf(step);
    if (position < dogs.length - 1) show(dogs[position + 1].key);
    else if (!editing && !adding && dogIndex + 1 < plan.count) show(dogs[0].key, dogIndex + 1);
    else {
      editing = false;
      adding = false;
      show("result");
    }
  }

  start.addEventListener("click", () => {
    const saved = activeDogs();
    show(saved.length === plan.count && saved.every(completed) ? "result" : "count", 0);
  });

  form.addEventListener("input", checkForm);
  form.addEventListener("change", checkForm);
  form.addEventListener("submit", event => {
    event.preventDefault();
    checkForm();
    if (nextButton.disabled) return;
    const step = question();
    const data = new FormData(form);
    if (step.key === "count") {
      plan.count = Number(data.get("count"));
      while (plan.dogs.length < plan.count) plan.dogs.push(blankDog());
    } else if (step.key === "names") {
      activeDogs().forEach((dog, index) => { dog.name = data.get("dog-" + index).trim(); });
    } else {
      record(step, data.get(step.key).trim());
    }
    advance(step);
  });

  content.addEventListener("click", event => {
    const button = event.target.closest("[data-answer]");
    if (!button) return;
    const step = question();
    if (!Object.hasOwn(step.options ?? {}, button.dataset.answer)) return;
    record(step, button.dataset.answer);
    advance(step);
  });

  back.addEventListener("click", event => {
    if (screen === "intro") return;
    event.preventDefault();
    const step = question();
    const me = who.indexOf(step);
    const dog = dogs.indexOf(step);
    if (screen === "result") show(dogs.at(-1).key, dogIndex, "replaceState");
    else if (me > 0) show(adding && step.key === "names" ? "result" : who[me - 1].key, dogIndex, "replaceState");
    else if (me === 0) show("intro", 0, "replaceState");
    else if (dog > 0) show(dogs[dog - 1].key, dogIndex, "replaceState");
    else if (editing) {
      editing = false;
      show("result", dogIndex, "replaceState");
    } else if (adding) show("names", dogIndex, "replaceState");
    else if (dogIndex > 0) show(dogs.at(-1).key, dogIndex - 1, "replaceState");
    else show(who.at(-1).key, 0, "replaceState");
  });

  results.addEventListener("click", event => {
    const button = event.target.closest("[data-edit-dog]");
    if (!button) return;
    editing = true;
    show("breed", Number(button.dataset.editDog));
  });

  document.querySelector("[data-add-dog]").addEventListener("click", () => {
    let index = activeDogs().findIndex(dog => !completed(dog));
    if (index < 0) {
      if (plan.count >= maxDogs) return;
      index = plan.count;
      plan.dogs[index] = blankDog();
      plan.count++;
    }
    adding = true;
    show("names", index);
  });

  document.querySelector("[data-restart]").addEventListener("click", () => {
    draftEmail = "";
    editing = false;
    adding = false;
    plan = newPlan();
    show("intro", 0, "replaceState");
    start.focus();
  });

  window.addEventListener("popstate", ({ state }) => {
    if (state?.mealPlan === plan.id) show(state.screen, state.dogIndex, null);
    else show("intro", 0, null);
  });

  const entry = history.state;
  if (entry?.mealPlan === plan.id) show(entry.screen, entry.dogIndex, null);
  else show("intro", 0, "replaceState");
})();
