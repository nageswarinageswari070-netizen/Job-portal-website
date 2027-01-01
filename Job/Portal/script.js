/*
  Nageswari's Resume Portfolio
  CUSTOMIZE THESE LINKS:
  - RESUME_IMAGE_URL: direct URL/path to your resume image.
  - CERTIFICATE_URL: optional certificate reference link.
  - Replace the contact placeholders in index.html with your details.
*/
const RESUME_IMAGE_URL = ""; // Example: "assets/my-resume.jpg"
const CERTIFICATE_URL = "";  // Example: "https://example.com/my-certificate"

const pages = [...document.querySelectorAll(".page")];
const progressBar = document.getElementById("progressBar");
const progressLabel = document.getElementById("progressLabel");
const sectionMenu = document.getElementById("sectionMenu");
const menuButton = document.getElementById("menuButton");
const pageNames = ["Welcome", "Introduction", "Skills", "Education", "Training", "Career profile", "Interests", "Contact"];
let currentIndex = 0;

function showPage(id) {
  const target = document.getElementById(id);
  if (!target) return;
  pages.forEach(page => page.classList.toggle("active", page.id === id));
  currentIndex = pages.findIndex(page => page.id === id);
  progressBar.style.width = `${((currentIndex + 1) / pages.length) * 100}%`;
  progressLabel.textContent = pageNames[currentIndex] || "Portfolio";
  sectionMenu.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
  // Re-trigger welcome word animation whenever returning to the welcome screen.
  if (id === "welcome") {
    document.querySelectorAll(".word").forEach(word => {
      word.style.animation = "none";
      void word.offsetWidth;
      word.style.animation = "";
    });
  }
}

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.next));
});
document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.go));
});

menuButton.addEventListener("click", () => {
  const isOpen = sectionMenu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.addEventListener("click", event => {
  if (!sectionMenu.contains(event.target) && !menuButton.contains(event.target)) {
    sectionMenu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

// The Not Interested choice closes the introduction experience and offers a return-home action.
const notInterested = document.getElementById("notInterested");
const exitMessage = document.getElementById("exitMessage");
notInterested.addEventListener("click", () => {
  document.querySelector(".royal-layout").hidden = true;
  document.querySelector(".choice-row").hidden = true;
  exitMessage.hidden = false;
});
document.getElementById("returnWelcome").addEventListener("click", () => {
  document.querySelector(".royal-layout").hidden = false;
  document.querySelector(".choice-row").hidden = false;
  exitMessage.hidden = true;
  showPage("welcome");
});

// Resume preview: displays an image when a valid URL/path has been added above.
const resumeModal = document.getElementById("resumeModal");
const resumeImageArea = document.getElementById("resumeImageArea");
const openResumeImage = document.getElementById("openResumeImage");

function openResumePreview() {
  resumeImageArea.innerHTML = "";
  if (RESUME_IMAGE_URL.trim()) {
    const image = document.createElement("img");
    image.src = RESUME_IMAGE_URL;
    image.alt = "Nageswari's full resume";
    image.onerror = () => {
      resumeImageArea.innerHTML = '<span class="placeholder-icon">!</span><strong>Resume image could not be loaded</strong><p>Check the RESUME_IMAGE_URL in script.js.</p>';
    };
    resumeImageArea.appendChild(image);
    openResumeImage.href = RESUME_IMAGE_URL;
    openResumeImage.hidden = false;
  } else {
    resumeImageArea.innerHTML = '<span class="placeholder-icon">▤</span><strong>Your resume image will appear here</strong><p>To display it, add your image path or direct image URL to <code>RESUME_IMAGE_URL</code> near the top of <code>script.js</code>.</p>';
    openResumeImage.hidden = true;
  }
  resumeModal.classList.add("open");
  resumeModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("closeResume").focus();
}

function closeResumePreview() {
  resumeModal.classList.remove("open");
  resumeModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  document.getElementById("showResume").focus();
}

document.getElementById("showResume").addEventListener("click", openResumePreview);
document.getElementById("closeResume").addEventListener("click", closeResumePreview);
resumeModal.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click", closeResumePreview));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && resumeModal.classList.contains("open")) closeResumePreview();
});

// Certificate reference is intentionally a replaceable placeholder.
const certificateLink = document.getElementById("certificateLink");
if (CERTIFICATE_URL.trim()) {
  certificateLink.href = CERTIFICATE_URL;
  certificateLink.target = "_blank";
  certificateLink.rel = "noopener";
} else {
  certificateLink.addEventListener("click", event => {
    event.preventDefault();
    alert("Add your certificate URL to CERTIFICATE_URL in script.js.");
  });
}
document.getElementById("resumeReference").addEventListener("click", event => {
  event.preventDefault();
  alert("To add your resume image, update RESUME_IMAGE_URL near the top of script.js.");
});
document.getElementById("backToTop").addEventListener("click", () => showPage("welcome"));
document.getElementById("year").textContent = new Date().getFullYear();

// Start at the welcome screen.
showPage("welcome");
