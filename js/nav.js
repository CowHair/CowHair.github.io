// Highlights the navbar link for the section on screen
const links = [...document.querySelectorAll('nav a[href^="#"]:not(.home)')];

function highlightNav() {
  const line = window.innerHeight * 0.4;
  const atBottom =
    window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
  let current = null;
  for (const link of links) {
    const section = document.querySelector(link.getAttribute("href"));
    if (section.getBoundingClientRect().top < line) current = link;
  }
  if (atBottom) current = links[links.length - 1];
  for (const link of links) link.classList.toggle("active", link === current);
}

addEventListener("scroll", highlightNav, { passive: true });
addEventListener("resize", highlightNav);
highlightNav();
