/* ========= Data & Persistence ========= */
const DEFAULT_STATE = {
  owner: {
    name: "Jus",
    tagline: "Creative Developer & Designer",
    about:
      "I craft clean, accessible web apps with a focus on performance and delightful UX.",
    email: "youremail@example.com",
    linkedin: "",
    github: "",
    resumeUrl: "#"
  },
  projects: [
    {
      id: crypto.randomUUID(),
      title: "Project Alpha",
      description: "A web application for project management.",
      images: [
        "https://picsum.photos/seed/alpha1/1200/800",
        "https://picsum.photos/seed/alpha2/1200/800"
      ],
      liveUrl: "#",
      repoUrl: "#"
    },
    {
      id: crypto.randomUUID(),
      title: "E-commerce Platform",
      description: "A sleek and modern online store.",
      images: [
        "https://picsum.photos/seed/shop1/1200/800",
        "https://picsum.photos/seed/shop2/1200/800",
        "https://picsum.photos/seed/shop3/1200/800"
      ],
      liveUrl: "#",
      repoUrl: "#"
    },
    {
      id: crypto.randomUUID(),
      title: "Mobile App Concept",
      description: "A social networking app prototype.",
      images: [
        "https://picsum.photos/seed/mobile1/1200/800",
        "https://picsum.photos/seed/mobile2/1200/800"
      ],
      liveUrl: "#",
      repoUrl: "#"
    }
  ]
};

const LS_KEY = "jus_portfolio_state";

function loadState() {
  const saved = localStorage.getItem(LS_KEY);
  if (!saved) return structuredClone(DEFAULT_STATE);
  try { return JSON.parse(saved); } catch { return structuredClone(DEFAULT_STATE); }
}
function saveState() {
  localStorage.setItem(LS_KEY, JSON.stringify(state));
}

/* ========= Render ========= */
let state = loadState();
const els = {
  brand: document.getElementById("brand"),
  ownerName: document.getElementById("ownerName"),
  ownerShort: document.getElementById("ownerShort"),
  ownerTagline: document.getElementById("ownerTagline"),
  ownerAbout: document.getElementById("ownerAbout"),
  projectGrid: document.getElementById("projectGrid"),
  resumeLink: document.getElementById("resumeLink"),
  emailLink: document.getElementById("emailLink"),
  linkedinLink: document.getElementById("linkedinLink"),
  githubLink: document.getElementById("githubLink"),
};

function renderOwner() {
  const o = state.owner;
  els.brand.textContent = `🌿 ${o.name} Portfolio`;
  els.ownerName.textContent = o.name;
  els.ownerShort.textContent = o.name.split(" ")[0] || o.name;
  els.ownerTagline.textContent = o.tagline || "";
  els.ownerAbout.textContent = o.about || "";
  els.resumeLink.href = o.resumeUrl || "#";
  els.emailLink.textContent = o.email || "youremail@example.com";
  els.emailLink.href = o.email ? `mailto:${o.email}` : "mailto:youremail@example.com";
  setLink(els.linkedinLink, o.linkedin);
  setLink(els.githubLink, o.github);
}
function setLink(el, url) {
  el.href = url || "#"; el.textContent = url || "#";
}

function renderProjects() {
  els.projectGrid.innerHTML = "";
  if (!state.projects.length) {
    els.projectGrid.innerHTML = `<p class="muted">No projects yet. Add one from the Admin panel.</p>`;
    return;
  }
  state.projects.forEach(p => {
    const card = document.createElement("article");
    card.className = "card project";
    card.innerHTML = `
      <img src="${(p.images && p.images[0]) || 'https://picsum.photos/seed/placeholder/1200/800'}" alt="${escapeHtml(p.title)} cover">
      <div class="pad">
        <h3>${escapeHtml(p.title)}</h3>
        <p class="muted">${escapeHtml(p.description)}</p>
      </div>`;
    card.addEventListener("click", () => openModal(p.id));
    els.projectGrid.appendChild(card);
  });
}

function renderAll() {
  renderOwner();
  renderProjects();
  document.getElementById("year").textContent = String(new Date().getFullYear());
}
renderAll();

/* ========= Modal / Album ========= */
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc  = document.getElementById("modalDesc");
const modalLinks = document.getElementById("modalLinks");
const imgEl = document.getElementById("carouselImg");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentProject = null;
let currentIndex = 0;

function openModal(projectId){
  currentProject = state.projects.find(p=>p.id===projectId);
  if(!currentProject) return;
  currentIndex = 0;
  modalTitle.textContent = currentProject.title;
  modalDesc.textContent = currentProject.description;
  modalLinks.innerHTML = "";
  if (currentProject.liveUrl) modalLinks.innerHTML += `<a href="${currentProject.liveUrl}" target="_blank" rel="noopener">Live</a>`;
  if (currentProject.repoUrl) modalLinks.innerHTML += `<a href="${currentProject.repoUrl}" target="_blank" rel="noopener">Repo</a>`;
  updateCarousel();
  modal.classList.add("show");
  modal.setAttribute("open","");
  document.body.style.overflow = "hidden";
}
function closeModal(){
  modal.classList.remove("sho
