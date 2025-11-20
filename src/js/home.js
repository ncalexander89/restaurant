// src/home.js
export default function loadHome() {
  const content = document.querySelector("#content");

  const home = document.createElement("div");
  home.classList.add("home");

  const heading = document.createElement("h1");
  heading.textContent = "Welcome to Lumière Dining";

  const p1 = document.createElement("p");
  p1.textContent =
    "A warm, glowing corner of culinary joy where comfort food meets creative twists.";

  const p2 = document.createElement("p");
  p2.textContent =
    "Join us for slow-crafted dishes, good wine, and better conversations.";

  home.appendChild(heading);
  home.appendChild(p1);
  home.appendChild(p2);

  content.appendChild(home);
}
