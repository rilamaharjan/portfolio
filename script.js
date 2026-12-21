// Put your email address here so the contact form works
const MY_EMAIL = "rilamaharjan12@gmail.com";

const menu = document.getElementById("menu");
const links = document.getElementById("links");

function setMenu(open) {
  links.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}

menu.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.addEventListener("click", () => setMenu(false));

document.getElementById("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
  const body = encodeURIComponent(`${data.get("message")}\n\nReply to: ${data.get("email")}`);
  window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
  document.getElementById("status").textContent =
    "Your email app should open. Press send there to deliver the message.";
});

document.getElementById("year").textContent = new Date().getFullYear();
