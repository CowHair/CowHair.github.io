// Shows the project named in the address, for example project.html?id=cansat
const id = new URLSearchParams(location.search).get("id");
const p = PROJECTS.find((x) => x.id === id);
const main = document.querySelector("main");

function media(item) {
  if (item.video) return `<video src="${item.video}" poster="${item.poster || ""}" controls playsinline preload="metadata"></video>`;
  if (item.youtube) return `<iframe src="https://www.youtube-nocookie.com/embed/${item.youtube}" title="${item.caption}" allowfullscreen></iframe>`;
  return `<img src="${item.image}" alt="${item.caption}">`;
}

if (!p) {
  main.innerHTML = `<h1>Project not found</h1><p><a href="index.html#projects">Back to projects</a></p>`;
} else {
  document.title = `${p.title} | Zoey Cheang`;
  main.innerHTML = `
    <a href="index.html#projects">← All projects</a>
    <h1>${p.title}</h1>
    <small>${p.meta}</small>
    <p class="lead">${p.overview}</p>
    <strong>${p.stat}</strong>
    ${p.role ? `<h2>My part</h2><p>${p.role}</p>` : ""}
    <h2>Highlights</h2>
    <ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
    <h2>Built with</h2>
    <p>${p.tech.join(" · ")}</p>
    ${p.link ? `<a class="button" href="${p.link}" target="_blank" rel="noopener">View on GitHub ↗</a>` : ""}
    ${p.gallery.length ? `
      <h2>Gallery</h2>
      <div class="gallery" tabindex="0" aria-label="Project gallery, scroll sideways">
        ${p.gallery.map((item) => `<figure>${media(item)}<figcaption>${item.caption}</figcaption></figure>`).join("")}
      </div>
      <div class="arrows"${p.gallery.length < 2 ? " hidden" : ""}>
        <button type="button" data-step="-1" aria-label="Previous">←</button>
        <span class="count">1 / ${p.gallery.length}</span>
        <button type="button" data-step="1" aria-label="Next">→</button>
      </div>` : ""}
  `;
}

// Sideways gallery: arrow buttons, arrow keys and a position counter
const gallery = document.querySelector(".gallery");
if (gallery) {
  const slides = [...gallery.children];
  const current = () => Math.round(gallery.scrollLeft / gallery.clientWidth);
  const go = (n) => gallery.scrollTo({ left: n * gallery.clientWidth, behavior: "smooth" });
  for (const button of document.querySelectorAll(".arrows button")) {
    button.addEventListener("click", () => go(current() + Number(button.dataset.step)));
  }
  gallery.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") go(current() + 1);
    if (event.key === "ArrowLeft") go(current() - 1);
  });
  gallery.addEventListener("scroll", () => {
    const n = current();
    document.querySelector(".count").textContent = `${n + 1} / ${slides.length}`;
    slides.forEach((slide, i) => i !== n && slide.querySelector("video")?.pause());
  }, { passive: true });
}
