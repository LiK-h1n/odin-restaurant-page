import menu1 from "./images/menu1.jpg";
import menu2 from "./images/menu2.jpg";
import menu3 from "./images/menu3.jpg";
import menu4 from "./images/menu4.jpg";
import menu5 from "./images/menu5.jpg";
import menu6 from "./images/menu6.jpg";

function renderMenuPage() {
  const contentDiv = document.querySelector("#content");
  contentDiv.replaceChildren();
  const homeBtn = document.querySelector("#home-btn");
  homeBtn.classList.remove("active");
  const menuBtn = document.querySelector("#menu-btn");
  menuBtn.className = "active";
  const contBtn = document.querySelector("#contact-btn");
  contBtn.classList.remove("active");

  const titleDiv = document.createElement("div");
  titleDiv.className = "menu-title-section";
  const titleH1 = document.createElement("h1");
  titleH1.textContent = "The Macro Menu";
  const titleP = document.createElement("p");
  titleP.textContent = "Eat big to get big.";
  titleDiv.appendChild(titleH1);
  titleDiv.appendChild(titleP);
  contentDiv.appendChild(titleDiv);

  const menuDiv = document.createElement("div");
  menuDiv.className = "menu-grid";

  const items = [
    [
      "The PR Breaker Burger",
      " Double lean-beef patty, turkey bacon, and zero-calorie BBQ sauce on a protein bun.",
      "$14.99",
      menu1,
    ],
    [
      "Anabolic Chicken Bowl",
      "12oz of grilled chicken breast, sweet potato mash, and steamed broccoli.",
      "$12.50",
      menu2,
    ],
    [
      "Whey Protein Pancakes",
      "Stack of 4 fluffy oat-and-whey pancakes drizzled with sugar-free maple syrup.",
      "$10.00",
      menu3,
    ],
    [
      "The Cut Salad",
      "Mixed greens, spinach, grilled tofu, and a light vinaigrette dressing.",
      "$11.00",
      menu4,
    ],
    [
      "The Iron Steak Plate",
      "8oz grass-fed sirloin, roasted asparagus, and a side of jasmine rice for those clean carb gains.",
      "$18.50",
      menu5,
    ],
    [
      "Post-Workout Pump Shake",
      "Double scoop vanilla whey, creatine, frozen bananas, and almond milk blended thick.",
      "$8.00",
      menu6,
    ],
  ];

  items.forEach((item) => {
    const itemDiv = document.createElement("div");
    itemDiv.className = "menu-item";
    const photoDiv = document.createElement("div");
    photoDiv.className = "item-photo-frame";
    const itemImg = document.createElement("img");
    itemImg.src = item[3];
    const itemH3 = document.createElement("h3");
    itemH3.className = "item-title";
    const itemP = document.createElement("p");
    itemP.className = "item-description";
    const priceP = document.createElement("p");
    priceP.className = "item-price";
    itemH3.textContent = item[0];
    itemP.textContent = item[1];
    priceP.textContent = item[2];
    photoDiv.appendChild(itemImg);
    itemDiv.appendChild(photoDiv);
    itemDiv.appendChild(itemH3);
    itemDiv.appendChild(itemP);
    itemDiv.appendChild(priceP);
    menuDiv.appendChild(itemDiv);
  });

  contentDiv.appendChild(menuDiv);
}

export { renderMenuPage };
