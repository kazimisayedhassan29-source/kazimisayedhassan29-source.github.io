/* =====================================================
   EDIT YOUR PERSONAL INFORMATION IN THIS FILE.
   Add project, certificate, experience and social links
   here later. Leave a value empty ("") until you have it.
===================================================== */
const portfolioData = {
  personal: {
    fullName: "Sayed Hasan Kazemi",
    firstName: "Sayed Hasan",
    lastName: "Kazemi",
    role: "Front-End Developer",
    location: "Herat, Afghanistan",
    age: "19",
    email: "kazimisayedhassan29@gmail.com",
    englishLevel: "C1",
    about: "Hi, I'm Sayed Hasan Kazemi, an aspiring Front-End Developer based in Herat, Afghanistan. I'm passionate about technology, web development, and continuous learning. I enjoy exploring new technologies, solving problems, and turning ideas into functional and user-friendly websites. I'm currently building my skills in HTML, CSS, JavaScript, and modern web development tools. My goal is to become a professional developer, work on meaningful projects, and grow in the world of technology."
  },

  education: [
    {
      title: "High School Graduate",
      institution: "Sang Mom High School",
      location: "Nili, Afghanistan",
      detail: "Graduated from high school."
    }
  ],

  skills: [
    { title: "Front-End Development", icon: "</>", tools: ["HTML", "CSS", "JavaScript"], level: "Beginner" },
    { title: "Computer Skills (ICDL)", icon: "01", tools: ["Windows", "Microsoft Word", "Excel", "PowerPoint", "Internet"], level: "Beginner" },
    { title: "Development Tools", icon: "{ }", tools: ["Visual Studio Code", "Git", "GitHub"], level: "Beginner" },
    { title: "Problem Solving", icon: "✳", tools: ["Problem Solving", "Logical Thinking", "Self-Learning"], level: "Beginner" }
  ],

  // Add projects later. Example:
  // { title: "My First Website", description: "A responsive website...", image: "assets/images/project-1.jpg", technologies: ["HTML", "CSS"], github: "https://github.com/...", demo: "https://..." }
  projects: [],

  certificates: [],
  experience: [],
  achievements: [],
  services: [],

  // Replace empty strings with your real profile URLs.
  social: {
    instagram: "",
    linkedin: "",
    github: "",
    whatsappNumber: "" // International format, digits only, e.g. country code + number
  }
};

// Populate personal details.
document.getElementById("aboutText").textContent = portfolioData.personal.about;
document.getElementById("infoName").textContent = portfolioData.personal.fullName;
document.getElementById("infoLocation").textContent = portfolioData.personal.location;
document.getElementById("profileInitials").textContent = "HK";
document.getElementById("emailLink").href = `mailto:${portfolioData.personal.email}`;
document.getElementById("emailLink").innerHTML = `${portfolioData.personal.email} <span>↗</span>`;
document.getElementById("year").textContent = new Date().getFullYear();

// Render skill cards from the data above.
const skillsGrid = document.getElementById("skillsGrid");
portfolioData.skills.forEach((skill) => {
  const card = document.createElement("article");
  card.className = "skill-card reveal";
  card.innerHTML = `
    <div class="skill-card-head">
      <div class="skill-icon">${skill.icon}</div>
      <div><h3>${skill.title}</h3><small>Current learning area</small></div>
    </div>
    <div class="skill-list">${skill.tools.map(tool => `<span>${tool}</span>`).join("")}</div>
    <div class="skill-level"><span>Current level</span><strong>${skill.level}</strong></div>
    <div class="level-track"><div class="level-fill"></div></div>
  `;
  skillsGrid.appendChild(card);
});

// Render education timeline.
const timeline = document.getElementById("educationTimeline");
portfolioData.education.forEach((item) => {
  const entry = document.createElement("article");
  entry.className = "timeline-item reveal";
  entry.innerHTML = `<span>EDUCATION</span><h3>${item.title}</h3><p>${item.institution} · ${item.location}</p><p>${item.detail}</p>`;
  timeline.appendChild(entry);
});

// Social links are hidden until a real URL/number is added.
const socialLabels = [
  ["instagram", "Instagram"],
  ["linkedin", "LinkedIn"],
  ["github", "GitHub"]
];
const heroSocials = document.getElementById("heroSocials");
const contactLinks = document.getElementById("contactLinks");

socialLabels.forEach(([key, label]) => {
  const url = portfolioData.social[key];
  if (url.trim()) {
    const safeUrl = url.startsWith("http") ? url : `https://${url}`;
    const heroLink = document.createElement("a");
    heroLink.href = safeUrl; heroLink.target = "_blank"; heroLink.rel = "noopener noreferrer";
    heroLink.textContent = label; heroSocials.appendChild(heroLink);

    const contact = document.createElement("a");
    contact.className = "contact-item"; contact.href = safeUrl;
    contact.target = "_blank"; contact.rel = "noopener noreferrer";
    contact.innerHTML = `<span>FIND ME ON</span><strong>${label} ↗</strong>`;
    contactLinks.appendChild(contact);
  }
});

if (portfolioData.social.whatsappNumber.trim()) {
  const number = portfolioData.social.whatsappNumber.replace(/\D/g, "");
  const whatsapp = document.createElement("a");
  whatsapp.className = "contact-item";
  whatsapp.href = `https://wa.me/${number}`;
  whatsapp.target = "_blank"; whatsapp.rel = "noopener noreferrer";
  whatsapp.innerHTML = `<span>MESSAGE ME</span><strong>WhatsApp ↗</strong>`;
  contactLinks.appendChild(whatsapp);
}
const emailContact = document.createElement("a");
emailContact.className = "contact-item";
emailContact.href = `mailto:${portfolioData.personal.email}`;
emailContact.innerHTML = `<span>EMAIL</span><strong>Send an email ↗</strong>`;
contactLinks.appendChild(emailContact);

// Mobile navigation.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Dark/light theme. The default is dark.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  themeToggle.textContent = document.body.classList.contains("light-theme") ? "☾" : "☼";
});

// Scroll progress and active navigation.
const progress = document.getElementById("scrollProgress");
const sections = [...document.querySelectorAll("main section[id]")];
const navItems = [...document.querySelectorAll(".nav-link")];
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  let current = "home";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 150) current = section.id;
  });
  navItems.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
});

// Reveal elements as they enter the viewport.
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
