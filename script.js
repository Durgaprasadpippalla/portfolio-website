// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// Highlight current section in navbar on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });
  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

// Dynamic year in footer
document.querySelector("footer p").innerHTML = 
  `© ${new Date().getFullYear()} - Pippalla Venkata Sai Durga Prasad | Built with HTML, CSS, JavaScript`;

// Contact form submission (dynamic message instead of alert)
const form = document.querySelector("form");
form.addEventListener("submit", function(e) {
  e.preventDefault();
  
  // Collect form data
  const name = form.querySelector("input[type=text]").value;
  const email = form.querySelector("input[type=email]").value;
  const message = form.querySelector("textarea").value;

  // Show a thank-you message dynamically
  const response = document.createElement("p");
  response.style.color = "green";
  response.style.fontWeight = "bold";
  response.innerText = `Thanks ${name}, your message has been received! I will reply to ${email} soon.`;

  form.reset(); // clear the form
  form.appendChild(response);

  setTimeout(() => response.remove(), 5000); // remove after 5s
});

// Dark mode toggle
const darkToggle = document.createElement("button");
darkToggle.innerText = "🌙 Dark Mode";
darkToggle.classList.add("dark-btn");
document.body.appendChild(darkToggle);

darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  darkToggle.innerText = document.body.classList.contains("dark-mode") ? "☀️ Light Mode" : "🌙 Dark Mode";
});
