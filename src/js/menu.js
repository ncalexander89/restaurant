// src/menu.js
export default function loadMenu() {
  const content = document.querySelector("#content");

  const menu = document.createElement("div");
  menu.classList.add("menu");

  const heading = document.createElement("h1");
  heading.textContent = "Our Menu";

  const list = document.createElement("ul");

  const items = [
    {
      name: "Charred Lemon Risotto",
      desc: "Creamy arborio, grilled lemon, thyme, shaved parmesan.",
    },
    {
      name: "Slow-Braised Short Rib",
      desc: "Red wine reduction, potato purée, roasted roots.",
    },
    {
      name: "Midnight Olive Focaccia",
      desc: "House-made, soft and salty, served warm.",
    },
  ];

  items.forEach((item) => {
    const li = document.createElement("li");

    const title = document.createElement("h3");
    title.textContent = item.name;

    const description = document.createElement("p");
    description.textContent = item.desc;

    li.appendChild(title);
    li.appendChild(description);
    list.appendChild(li);
  });

  menu.appendChild(heading);
  menu.appendChild(list);
  content.appendChild(menu);
}
