const form = document.getElementById("whatsappForm");
const error = document.getElementById("formError");
const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("navLinks");

document.getElementById("year").textContent = new Date().getFullYear();

toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  error.textContent = "";
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const fields = ["name", "email", "subject", "message"];
  const values = Object.fromEntries(fields.map(key => [key, String(data.get(key) || "").trim()]));
  if (fields.some(key => !values[key])) {
    error.textContent = "Please complete all fields.";
    return;
  }

  const whatsappNumber = "9779808319345";
  const text = [
    "Hello Sanjeev Maharjan,",
    "",
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Subject: ${values.subject}`,
    "",
    "Message:",
    values.message
  ].join("\\n");

  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});
