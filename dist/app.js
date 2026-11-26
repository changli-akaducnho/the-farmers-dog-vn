const { recipes, escape, icon } = window.tfdOrdering;
const recipeSlide = document.querySelector("#recipe-slide");
const recipeDots = document.querySelector("#recipe-dots");
const recipeStatus = document.querySelector("#recipe-status");
const dialog = document.querySelector("#order-dialog");
let slideIndex = 0;

function renderRecipe(index, direction = 1) {
  slideIndex = (index + recipes.length) % recipes.length;
  const recipe = recipes[slideIndex];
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
    dot.setAttribute("aria-current", String(dotIndex === slideIndex));
  }
  recipeStatus.textContent = recipe.name + ", " + (slideIndex + 1) + " trên " + recipes.length;
}

for (const [index, recipe] of recipes.entries()) {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "recipe-dot";
  dot.setAttribute("aria-label", recipe.name);
  dot.addEventListener("click", () => {
    if (slideIndex !== index) renderRecipe(index, index - slideIndex);
  });
  recipeDots.append(dot);
}
document.querySelector("#recipe-prev").addEventListener("click", () => renderRecipe(slideIndex - 1, -1));
document.querySelector("#recipe-next").addEventListener("click", () => renderRecipe(slideIndex + 1));
document.querySelector("#showcase").addEventListener("keydown", (event) => {
  const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!direction || event.target.matches(".recipe-copy button")) return;
  event.preventDefault();
  renderRecipe(slideIndex + direction, direction);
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
