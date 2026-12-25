// Builds the project cards. Edit project text in js/projects-data.js.
document.getElementById("projects-slot").innerHTML = `
<section id="projects">
  <h2>Projects</h2>
  <div class="cards">
    ${PROJECTS.map(
      (p, i) => `
      <article class="box card">
        <div class="bar"><span>${String(i + 1).padStart(2, "0")}</span><span>${p.id}.log</span></div>
        <a class="thumb" href="project.html?id=${p.id}" aria-label="${p.title}">
          ${p.gallery.some((g) => g.image) ? `<img src="${p.gallery.find((g) => g.image).image}" alt="">` : `<pre aria-hidden="true">${p.art}</pre>`}
        </a>
        <div class="body">
          <h3><a href="project.html?id=${p.id}">${p.title}</a></h3>
          <small>${p.meta}</small>
          <p>${p.summary}</p>
          <a class="learn" href="project.html?id=${p.id}">Learn more →</a>
          <strong>${p.stat}</strong>
        </div>
      </article>`,
    ).join("")}
  </div>
</section>`;

