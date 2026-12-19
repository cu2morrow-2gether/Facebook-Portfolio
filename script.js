// Link the QR code points to. Set your real URL once deployed, e.g. "https://username.github.io/portfolio/"
const SITE_URL = "";
const url = SITE_URL || location.href.split("#")[0];

// Contact form: validate, then show a thank-you alert
const form = document.getElementById("contact-form");
const errorBox = document.getElementById("form-error");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  if (!name || !email || !message) {
    errorBox.textContent = "Please fill in all fields.";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errorBox.textContent = "Please enter a valid email address.";
    return;
  }
  errorBox.textContent = "";
  alert("Thank you for contacting me!");
  form.reset();
});

// Highlight the tab for the section in view
const links = [...document.querySelectorAll(".tabs a")];
const ids = ["home", "about", "skills", "gallery", "contact"];
function updateTabs() {
  let current = "home";
  ids.forEach((id) => {
    if (document.getElementById(id).getBoundingClientRect().top <= 120) current = id;
  });
  links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + current));
}
window.addEventListener("scroll", updateTabs, { passive: true });
updateTabs();

// QR code + business card download (skipped if the libraries fail to load)
if (window.QRCode) {
  new QRCode(document.getElementById("qr"), {
    text: url, width: 208, height: 208,
    colorDark: "#4a3a46", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.M
  });
}
document.getElementById("dl").addEventListener("click", async () => {
  if (!window.html2canvas) return alert("Download is unavailable right now.");
  const canvas = await html2canvas(document.getElementById("card"), { backgroundColor: "#ffffff", scale: 3 });
  const a = document.createElement("a");
  a.download = "business-card.png";
  a.href = canvas.toDataURL("image/png");
  a.click();
});
