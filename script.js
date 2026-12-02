const cargoImage = (hash, name) => `https://freight.cargo.site/w/1800/i/${hash}/${name}`;

const recatoColumns = [
  [{ hash: "H3106921412044166241265769726632", name: "dfgh.png" }],
  [
    { hash: "S3106922860703871837824277234344", name: "MN.png" },
    { hash: "P3106922933918999066377487598248", name: "SDFGH.png" },
    { hash: "C3106922996453461476252867576488", name: "SDFG.png" },
    { hash: "S3106923235043649325612208177832", name: "J-NM.png" },
    { hash: "I3106923115176706334647541777064", name: "M-.png" },
    { hash: "D3106923359061109733161523692200", name: "BJM.png" }
  ],
  [
    { hash: "K3106921990091338535028279165608", name: "VGBNV.png" },
    { hash: "T3106922290478119031314617680552", name: "CVB.png" },
    { hash: "P3106922128146771182670563459752", name: "JNM.png" },
    { hash: "Z3106922546795627935508837384872", name: "MN_.png" },
    { hash: "L3106922415381023154401991672488", name: "HNMN_.png" }
  ],
  [
    { hash: "M3106923615304831661060905190056", name: "vb.png" },
    { hash: "P3106923824177314807674158138024", name: "jmnm.png" },
    { hash: "Z3106923526004143600232965817000", name: "cvbn.png" },
    { hash: "C3106923914400340072187575091880", name: "gjh.png" },
    { hash: "G3106923992725215409158331253416", name: "gbn.png" },
    { hash: "F3106924106025117509882397278888", name: "cgh.png" }
  ]
];
const recatoFinalImages = [
  { hash: "P3106931319015644979570141512360", name: "bhnm.png" },
  { hash: "X3106931373230625812202513711784", name: "as.png" },
  { hash: "T3106931614569378528544577503912", name: "ksaa.png" },
  { hash: "Q3106931885588942459485309846184", name: "hjv.png" },
  { hash: "G3106932011137482625152518144680", name: "fhgngvnm.png" },
  { hash: "F3106932071126294352855979999912", name: "fhgnf.png" },
  { hash: "T3106932482580920916947528794792", name: "idkazz.png" },
  { hash: "N3106932584923457037888121160360", name: "hgfnbv.png" }
];

const projects = [
  { title: "REVIRAL | SS26", short: "REVIRAL", category: "BERSHKA", description: "Collaborative project with Bershka exploring emerging trends through digital fashion design and artificial intelligence, translating research and creative direction into a fully digital collection and campaign." },
  { title: "EFÍMERO", short: "EFÍMERO", category: "DIGITAL FASHION", description: "Collection articulated in the form of an autor spot, combining elements of fantasy and product." },
  { title: "RECATO | SS25", short: "RECATO", category: "INDEPENDENT BRAND", description: "This brand was born from the intention of giving voice to my creative concerns. My goal is to transform a personal project into a tangible, coherent, and manageable proposition, maintaining its conceptual and emotional weight, but adapting it to a language more accessible to the public. For now, it functions as a hobby project, but it remains a fundamental space where we explore ideas, experiment, and shape our shared vision." },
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
  if (project.short === "RECATO") {
    const img = document.createElement("img");
    img.src = cargoImage("V3106919513763520592110651130536", "recatomodelos.png");
    img.alt = "RECATO SS25 collection";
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
function addCargoImage(container, item, alt, extraClass = "") {
  const img = document.createElement("img");
  img.src = cargoImage(item.hash, item.name);
  img.alt = alt;
  img.loading = "lazy";
  if (extraClass) img.className = extraClass;
  container.appendChild(img);
}
function renderRecato(content) {
  content.classList.add("recato-detail");

  const title = document.createElement("h1");
  title.className = "recato-title";
  title.textContent = "RECATO SS25";
  content.appendChild(title);

  const heroRow = document.createElement("div");
  heroRow.className = "recato-hero-row";
  const hero = document.createElement("div");
  hero.className = "recato-hero";
  addCargoImage(hero, { hash: "V3106919513763520592110651130536", name: "recatomodelos.png" }, "RECATO SS25 — five looks");
  heroRow.appendChild(hero);
  content.appendChild(heroRow);

  const columns = [
    [{ hash: "H3106921412044166241265769726632", name: "dfgh.png" }],
    [
      { hash: "S3106922860703871837824277234344", name: "look-02.png" },
      { hash: "P3106922933918999066377487598248", name: "look-03.png" },
      { hash: "C3106922996453461476252867576488", name: "look-04.png" },
      { hash: "S3106923235043649325612208177832", name: "look-05.png" },
      { hash: "I3106923115176706334647541777064", name: "look-06.png" },
      { hash: "D3106923359061109733161523692200", name: "look-07.png" }
    ],
    [
      { hash: "K3106921990091338535028279165608", name: "look-08.png" },
      { hash: "T3106922290478119031314617680552", name: "look-09.png" },
      { hash: "P3106922128146771182670563459752", name: "look-10.png" },
      { hash: "Z3106922546795627935508837384872", name: "look-11.png" },
      { hash: "L3106922415381023154401991672488", name: "look-12.png" }
    ],
    [
      { hash: "M3106923615304831661060905190056", name: "look-13.png" },
      { hash: "P3106923824177314807674158138024", name: "look-14.png" },
      { hash: "Z3106923526004143600232965817000", name: "look-15.png" },
      { hash: "C3106923914400340072187575091880", name: "look-16.png" },
      { hash: "G3106923992725215409158331253416", name: "look-17.png" },
      { hash: "F3106924106025117509882397278888", name: "look-18.png" }
    ]
  ];

  const galleryRow = document.createElement("div");
  galleryRow.className = "recato-columns";
  columns.forEach((items) => {
    const column = document.createElement("div");
    column.className = "recato-column";
    const slideshow = document.createElement("div");
    slideshow.className = "recato-slideshow";
    items.forEach((item, index) => {
      const slide = document.createElement("div");
      slide.className = "recato-slide";
      addCargoImage(slide, item, "RECATO collection image");
      if (index > 0) slide.hidden = true;
      slideshow.appendChild(slide);
    });
    if (items.length > 1) {
      let active = 0;
      const advance = () => {
        const slides = [...slideshow.children];
        slides[active].hidden = true;
        active = (active + 1) % slides.length;
        slides[active].hidden = false;
      };
      slideshow.dataset.autoplay = "true";
      slideshow._recatoAdvance = advance;
    }
    column.appendChild(slideshow);
    galleryRow.appendChild(column);
  });
  content.appendChild(galleryRow);
  galleryRow.querySelectorAll(".recato-slideshow").forEach((slideshow) => {
    if (slideshow.children.length > 1) {
      window.setInterval(() => {
        const slides = [...slideshow.children];
        const current = slides.findIndex((slide) => !slide.hidden);
        slides[current < 0 ? 0 : current].hidden = true;
        slides[(current + 1) % slides.length].hidden = false;
      }, 3200);
    }
  });

  const stories = document.createElement("div");
  stories.className = "recato-stories";
  stories.innerHTML = `
    <div class="recato-story"><strong>DROP 1. “LA DISCRETA”</strong><br><br>Te gustaba porque no llamaba la atención.<br>Pero de repente, todos estaban preguntando por ella.<br>Y tú ahí, pensando que la elegiste por “tranquila”, cuando en realidad…ella te eligió para hacer escándalo en silencio.<br><br>Next.</div>
    <div class="recato-story"><strong>DROP 2. “LA INOCENTE”</strong><br><br>Parecía un error.<br>Un accidente psicodélico en tonos pastel.<br>Dulce, soñadora, muy “yo nunca haría eso”.<br>Pero terminó dejándote en visto con tu hoodie puesta.<br>Inocente, claro.<br><br>Next.</div>
    <div class="recato-story"><strong>DROP 3. “LA TÍMIDA”</strong><br><br>La viste y pensaste: “necesita que la cuiden”.<br>Error.<br>Ella solo necesitaba espacio para observar, medir y atacar con precisión.<br>Porque la más callada no siempre es la más inocente.<br>Y tú caíste... sin que ella dijera una sola palabra.<br><br>Next.</div>`;
  content.appendChild(stories);

  const finalGrid = document.createElement("div");
  finalGrid.className = "recato-final-grid";
  [
    "P3106931319015644979570141512360",
    "X3106931373230625812202513711784",
    "T3106931614569378528544577503912",
    "Q3106931885588942459485309846184",
    "N3106932584923457037888121160360",
    "T3106932482580920916947528794792",
    "G3106932011137482625152518144680",
    "F3106932071126294352855979999912"
  ].forEach((hash, index) => {
    const item = document.createElement("div");
    addCargoImage(item, { hash, name: `recato-final-${index + 1}.png` }, "RECATO campaign image");
    finalGrid.appendChild(item);
  });
  content.appendChild(finalGrid);

  const instagram = document.createElement("a");
  instagram.className = "recato-instagram";
  instagram.href = "https://www.instagram.com/recatobrand/";
  instagram.target = "_blank";
  instagram.rel = "noopener";
  instagram.textContent = "INSTAGRAM";
  content.appendChild(instagram);
}
function renderProject() {
  const project = projects[activeProject];
  document.getElementById("detailCounter").textContent =
    `${String(activeProject + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
  const content = document.getElementById("detailContent");
  content.replaceChildren();
  content.classList.remove("recato-detail");
  if (project.short === "RECATO") {
    renderRecato(content);
    return;
  }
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
  ["PROJECT IMAGE", "PROJECT IMAGE", "PROJECT IMAGE"].forEach((label, index) => {
    const placeholder = document.createElement("div");
    placeholder.className = index === 0 ? "detail-placeholder detail-placeholder-large" : "detail-placeholder";
    placeholder.textContent = label;
    gallery.appendChild(placeholder);
  });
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
