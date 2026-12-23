// IMPORTANT: Replace the placeholder below with the client's WhatsApp number.
// Use international format with digits only, e.g. 27821234567 (no +, spaces or brackets).
const WHATSAPP_NUMBER = "27784779544";

const whatsappUrl = (message) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.querySelectorAll("[data-product]").forEach(link => {
  link.addEventListener("click", () => {
    const select = document.getElementById("product");
    const match = [...select.options].find(option => option.text.toLowerCase().includes(link.dataset.product.toLowerCase().split(" — ")[0]));
    if (match) select.value = match.value;
  });
});

document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = [
    "Hello Jozi LPG Gas, I'd like to make an enquiry.",
    `Name: ${form.get("name")}`,
    `Product: ${form.get("product")}`,
    `Area: ${form.get("area")}`,
    `Additional details: ${form.get("notes") || "None"}`
  ].join("\n");
  const url = whatsappUrl(message);
  if (url) window.open(url, "_blank", "noopener,noreferrer");
});

document.getElementById("floatingWhatsApp").addEventListener("click", event => {
  event.preventDefault();
  const url = whatsappUrl("Hello Jozi LPG Gas, I'd like to enquire about gas delivery.");
  if (url) window.open(url, "_blank", "noopener,noreferrer");
});