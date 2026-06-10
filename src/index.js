import { renderHomePage } from "./home.js";
import { renderMenuPage } from "./menu.js";
import { renderContactPage } from "./contact.js";
import "./styles.css";

const nav = document.querySelector("nav");

nav.addEventListener("click", (event) => {
  const target = event.target;

  if (target.id === "home-btn") {
    renderHomePage();
  } else if (target.id === "menu-btn") {
    renderMenuPage();
  } else if (target.id === "contact-btn") {
    renderContactPage();
  }
});

renderHomePage();
