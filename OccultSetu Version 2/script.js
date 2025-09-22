document.addEventListener("DOMContentLoaded", () => {
  // Year update
  document.getElementById("year").textContent = new Date().getFullYear();

  // Smooth scroll effect
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href"))
        .scrollIntoView({ behavior: "smooth" });
      });
    });
  });
function openWhatsApp() {
  const phoneNumber = "918076613661"; // 🔹 Replace with your number
  const message = "Hello, I’d like to know more about your courses.";
  const url = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message);
  window.open(url, "_blank");
}
// Add "scrolled" class when user scrolls
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".nav");
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});
