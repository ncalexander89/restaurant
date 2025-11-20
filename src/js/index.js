import "./styles.css";

// src/index.js
import loadHome from "./home";
import loadMenu from "./menu";
import loadContact from "./contact";

console.log("Webpack running, setting up tabs…");

function clearContent() {
  const content = document.querySelector("#content");
  content.innerHTML = "";
}

function setActiveTab(loadFn) {
  clearContent();
  loadFn();
}

document.addEventListener("DOMContentLoaded", () => {
  const homeBtn = document.getElementById("home-btn");
  const menuBtn = document.getElementById("menu-btn");
  const contactBtn = document.getElementById("contact-btn");

  // Default tab
  setActiveTab(loadHome);

  homeBtn.addEventListener("click", () => setActiveTab(loadHome));
  menuBtn.addEventListener("click", () => setActiveTab(loadMenu));
  contactBtn.addEventListener("click", () => setActiveTab(loadContact));
});


