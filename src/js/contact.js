// src/contact.js
export default function loadContact() {
  const content = document.querySelector("#content");

  const contact = document.createElement("div");
  contact.classList.add("contact");

  const heading = document.createElement("h1");
  heading.textContent = "Contact Us";

  const info = document.createElement("p");
  info.textContent =
    "We’d love to hear from you. Bookings, events, or just to say hello:";

  const phone = document.createElement("p");
  phone.textContent = "Phone: (03) 1234 5678";

  const email = document.createElement("p");
  email.textContent = "Email: hello@lumieredining.example";

  const address = document.createElement("p");
  address.textContent = "Address: 123 Nightfall Lane, Melbourne";

  contact.appendChild(heading);
  contact.appendChild(info);
  contact.appendChild(phone);
  contact.appendChild(email);
  contact.appendChild(address);

  content.appendChild(contact);
}
