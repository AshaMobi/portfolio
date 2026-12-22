// ===== EDIT YOUR PROJECTS HERE =====
const projects = [
  {
    title: "AI-Based Industrial Safety Monitoring System",
    description: "An intelligent safety system designed to improve worker protection in industries. Uses AI cameras to detect missing PPE, such as helmets and gloves. Sends violation alerts and images to HR and automatically controls machine operation.",
    tags: ["Python", "JavaScript", "MySQL", "ESP32"],
    image: "images/project1.jpg",
    link: "https://github.com/AshaMobi"
  },
  {
    title: "TerraSentinel – Autonomous Mine Rescue Robot",
    description: "An autonomous robot designed to support rescue operations during underground mine disasters. Detects hazardous gases, temperature changes, obstacles and possible survivors. Uses cameras and sensors to monitor dangerous environments.",
    tags: ["LiDAR", "Python", "Embedded C", "IoT"],
    image: "images/project2.jpg",
    link: "https://github.com/AshaMobi"
  },
  {
    title: "Yumora – Premium Restaurant Website",
    description: "A modern restaurant website showcasing a premium dining experience. Includes Home, About, Menu, Gallery and Contact pages. Displays food items, descriptions, pricing and restaurant information.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "images/project3.jpg",
    link: "https://github.com/AshaMobi"
  },
  {
    title: "CampusConnect – Web-Based Campus Management",
    description: "A website project designed to provide a connected campus experience. Focuses on organizing and presenting campus-related information. Developed using Java web technologies and a server-based environment.",
    tags: ["JavaScript", "Node.js", "CSS", "SQL"],
    image: "images/project4.jpg",
    link: "https://github.com/AshaMobi"
  },
  {
    title: "Smart Accident Detection and Emergency Alert System",
    description: "An intelligent system designed to detect road accidents and provide quick emergency assistance. Uses sensors and GPS technology to identify accidents and determine the vehicle's location. Automatically sends emergency alerts with location details to registered contacts.",
    tags: ["GSM Module", "IoT", "Embedded C++", "Python"],
    image: "images/project5.jpg",
    link: "https://github.com/AshaMobi"
  },
  {
    title: "IoT-Based Drone Detection and Alert System",
    description: "A proposed security system for detecting unauthorized drones. Uses radar sensors and a microcontroller to identify nearby drone activity. Sends detection information through wireless communication and generates alerts.",
    tags: ["React", "JavaScript", "WiFi", "CSS"],
    image: "images/project6.jpg",
    link: "https://github.com/AshaMobi"
  }
];

document.getElementById("projectGrid").innerHTML = projects.map(p => `
  <article class="card project">
    <img src="${p.image}" alt="${p.title}">
    <div>
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <ul class="chips">${p.tags.map(t => `<li>${t}</li>`).join("")}</ul>
      <a href="${p.link}" target="_blank" rel="noopener">View project &rarr;</a>
    </div>
  </article>`).join("");

// Routing: the part after # decides which page is shown
const nav = document.getElementById("nav");
function route() {
  const id = location.hash.slice(1) || "home";
  const target = document.querySelector(`.page#${CSS.escape(id)}`) || document.getElementById("home");
  document.querySelectorAll(".page").forEach(p => p.classList.toggle("show", p === target));
  nav.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.hash === "#" + target.id));
  nav.classList.remove("open");
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
route();

document.getElementById("menuBtn").addEventListener("click", () => nav.classList.toggle("open"));

// Saving preferences (ignored if the browser blocks storage)
function save(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

// Dark mode
const themeBtn = document.getElementById("themeBtn");
function setDark(on) {
  document.body.classList.toggle("dark", on);
  themeBtn.textContent = on ? "Light" : "Dark";
}
setDark(load("theme") === "dark");
themeBtn.addEventListener("click", () => {
  const on = !document.body.classList.contains("dark");
  setDark(on);
  save("theme", on ? "dark" : "light");
});

// Accent colour
const accent = document.getElementById("accent");
function setAccent(c) {
  accent.value = c;
  document.documentElement.style.setProperty("--accent", c);
}
if (load("accent")) setAccent(load("accent"));
accent.addEventListener("input", () => { setAccent(accent.value); save("accent", accent.value); });

// Contact form validation
const form = document.getElementById("contactForm");
form.addEventListener("submit", e => {
  e.preventDefault();
  const checks = [
    ["name", v => v.length >= 2, "Enter your name."],
    ["email", v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Enter a valid email."],
    ["message", v => v.length >= 10, "Message must be at least 10 characters."]
  ];
  let valid = true;
  checks.forEach(([id, ok, msg]) => {
    const field = document.getElementById(id);
    const passed = ok(field.value.trim());
    field.nextElementSibling.textContent = passed ? "" : msg;
    if (!passed) valid = false;
  });
  // No backend: opens the visitor's email app with the message filled in
  const status = document.getElementById("status");
  status.textContent = "";
  if (valid) {
    const body = `${form.message.value}\n\nFrom: ${form.querySelector("#name").value} (${form.email.value})`;
    location.href = `mailto:ashamobika88@gmail.com?subject=Portfolio message&body=${encodeURIComponent(body)}`;
    status.textContent = "Opening your email app to send the message.";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
