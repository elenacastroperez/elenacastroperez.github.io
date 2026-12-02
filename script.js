const projects = [
  { title: "REVIRAL | SS26", short: "REVIRAL", category: "BERSHKA", description: "Collaborative project with Bershka exploring emerging trends through digital fashion design and artificial intelligence, translating research and creative direction into a fully digital collection and campaign." },
  { title: "EFÍMERO", short: "EFÍMERO", category: "DIGITAL FASHION", description: "Collection articulated in the form of an autor spot, combining elements of fantasy and product." },
  { title: "RECATO | SS25", short: "RECATO", category: "INDEPENDENT BRAND", description: "This brand was born from the intention of giving voice to my creative concerns. My goal is to transform a personal project into a tangible, coherent, and manageable proposition, maintaining its conceptual and emotional weight, but adapting it to a language more accessible to the public. For now, it functions as a hobby project, but it remains a fundamental space where we explore ideas, experiment, and shape our shared vision.", images: [] },
  { title: "BSK ACCESORIES", short: "BSK ACCESORIES", category: "BERSHKA", description: "SwagSS26 Capsule Collection of Accessories for Bershka in Blender." },
  { title: "EMERGE | 26", short: "EMERGE", category: "DIGITAL FASHION", description: "Organic growth, artistic emotion and generative processes applied to digital fashion design." },
  { title: "AVANCCINO", short: "AVANCCINO", category: "PERSONAL PROJECT", description: "Personal project inspired by the painters Picasso and Velázquez, two very different painters in terms of era and style, but who share a great enigma." },
  { title: "FAME | AW26", short: "FAME", category: "FASHION COLLECTION", description: "A fashion collection exploring two emerging microtrends through looks across womenswear." },
  { title: "SWIMWEAR | 27", short: "SWIMWEAR", category: "FASHION COLLECTION", description: "A swimwear collection exploring two summer destinations through contrasting aesthetics and contemporary beachwear." },
  { title: "EFÍMERO COLLECTION", short: "EFÍMERO COLLECTION", category: "CLO 3D", description: "Digital collection developed in CLO 3D." },
  { title: "FLAKKO", short: "FLAKKO", category: "DIGITAL FASHION", description: "Selected project. Images and project information will be added." },
  { title: "BEAST", short: "BEAST", category: "DIGITAL FASHION", description: "Selected project. Images and project information will be added." },
  { title: "EN BLANCO", short: "EN BLANCO", category: "FASHION DESIGN", description: "Selected project. Images and project information will be added." },
  { title: "AKAKLAV", short: "AKAKLAV", category: "FASHION DESIGN", description: "Selected project. Images and project information will be added." },
  { title: "EMBODYING VISION", short: "EMBODYING VISION", category: "DIGITAL FASHION", description: "Selected project. Images and project information will be added." }
];

const grid = document.getElementById("projectGrid");
const workPanel = document.getElementById("work");
const infoPanel = document.getElementById("information");
const detailPanel = document.getElementById("projectDetail");
let activeProject = 0;

function makeCard(project, index) {
  const card = document.createElement("button");
  card.className = "project-card";
  card.type = "button";
  card.setAttribute("aria-label", `Open ${project.title}`);

  const media = document.createElement("span");
  media.className = "project-image";
  if (project.images && project.images.length) {
    const img = document.createElement("img");
    img.src = project.images[0];
    img.alt = `${project.short} — project preview`;
    img.loading = "lazy";
    media.appendChild(img);
  } else {
    const placeholder = document.createElement("span");
    placeholder.className = "image-placeholder";
    placeholder.innerHTML = `<span class="placeholder-index">${String(index + 1).padStart(2, "0")}</span><span class="placeholder-label">IMAGE TO BE ADDED</span>`;
    media.appendChild(placeholder);
  }

  const title = document.createElement("span");
  title.className = "project-title";
  title.textContent = project.short;
  card.append(media, title);
  card.addEventListener("click", () => openProject(index));
  return card;
}

function refreshGrid() {
  grid.replaceChildren();
  projects.forEach((project, index) => grid.appendChild(makeCard(project, index)));
}
refreshGrid();

function closePanels() {
  workPanel.hidden = true;
  infoPanel.hidden = true;
  detailPanel.hidden = true;
  document.body.classList.remove("panel-open");
}
function openPanel(name) {
  closePanels();
  (name === "work" ? workPanel : infoPanel).hidden = false;
  document.body.classList.add("panel-open");
  window.scrollTo({ top: 0, behavior: "instant" });
}
function openProject(index) {
  activeProject = index;
  workPanel.hidden = true;
  detailPanel.hidden = false;
  document.body.classList.add("panel-open");
  renderProject();
  window.scrollTo({ top: 0, behavior: "instant" });
}
function renderProject() {
  const project = projects[activeProject];
  document.getElementById("detailCounter").textContent =
    `${String(activeProject + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;

  const content = document.getElementById("detailContent");
  content.replaceChildren();

  const category = document.createElement("p");
  category.className = "detail-category";
  category.textContent = project.category;
  const heading = document.createElement("h1");
  heading.textContent = project.title;
  const description = document.createElement("p");
  description.className = "detail-description";
  description.textContent = project.description;
  const gallery = document.createElement("div");
  gallery.className = "detail-gallery";

  if (project.images && project.images.length) {
    project.images.forEach((src, index) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = `${project.short} — image ${index + 1}`;
      img.loading = index < 2 ? "eager" : "lazy";
      if (index === 0) img.className = "detail-image-large";
      gallery.appendChild(img);
    });
  } else {
    ["PROJECT IMAGE", "PROJECT IMAGE", "PROJECT IMAGE"].forEach((label, index) => {
      const placeholder = document.createElement("div");
      placeholder.className = index === 0 ? "detail-placeholder detail-placeholder-large" : "detail-placeholder";
      placeholder.textContent = label;
      gallery.appendChild(placeholder);
    });
  }

  content.append(category, heading, description, gallery);
}
document.querySelectorAll("[data-open]").forEach(button =>
  button.addEventListener("click", () => openPanel(button.dataset.open))
);
document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", closePanels));
document.querySelector("[data-close-detail]").addEventListener("click", () => openPanel("work"));
document.getElementById("previousProject").addEventListener("click", () => {
  activeProject = (activeProject - 1 + projects.length) % projects.length;
  renderProject();
});
document.getElementById("nextProject").addEventListener("click", () => {
  activeProject = (activeProject + 1) % projects.length;
  renderProject();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closePanels();
  if (!detailPanel.hidden && event.key === "ArrowRight") document.getElementById("nextProject").click();
  if (!detailPanel.hidden && event.key === "ArrowLeft") document.getElementById("previousProject").click();
});

const heroVideo = document.getElementById("heroVideo");
if (heroVideo) {
  heroVideo.addEventListener("error", () => heroVideo.classList.add("video-unavailable"));
  const playAttempt = heroVideo.play();
  if (playAttempt && typeof playAttempt.catch === "function") playAttempt.catch(() => {});
}

// Load the gallery prepared from the RECATO ZIP files in the repository.
fetch("assets/recato/manifest.json")
  .then(response => {
    if (!response.ok) throw new Error("RECATO gallery manifest not found");
    return response.json();
  })
  .then(files => {
    const recato = projects.find(project => project.short === "RECATO");
    if (!recato || !Array.isArray(files)) return;
    recato.images = files.map(file => `assets/recato/${file}`);
    refreshGrid();
  })
  .catch(error => console.warn("RECATO gallery is not ready yet:", error));
