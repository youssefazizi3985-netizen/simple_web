/* main.js
   Loads PROJECTS from projects.js and renders animated clickable cards.
   Clicking a card opens a modal with details and buttons to open the project.
*/

function el(tag, cls = "", attrs = {}) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  Object.keys(attrs).forEach(k => e.setAttribute(k, attrs[k]));
  return e;
}

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("projectsGrid");
  const exploreBtn = document.getElementById("exploreBtn");

  if (!window.PROJECTS || !Array.isArray(PROJECTS)) {
    grid.innerHTML = "<p style='color:var(--muted)'>No projects found. Edit projects.js to add entries.</p>";
    return;
  }

  // Render project cards
  PROJECTS.forEach(project => {
    const card = el("button", "project-card");
    card.type = "button";
    card.setAttribute("data-id", project.id);
    card.setAttribute("aria-label", `Open ${project.title}`);

    const iconwrap = el("div", "project-icon");
    iconwrap.textContent = project.icon || "📁";

    const body = el("div", "project-body");
    const title = el("h3", "project-title");
    title.textContent = project.title;
    const desc = el("p", "project-desc");
    desc.textContent = project.short || "";

    body.appendChild(title);
    body.appendChild(desc);

    card.appendChild(iconwrap);
    card.appendChild(body);

    // Click: open modal
    card.addEventListener("click", () => openModal(project));
    grid.appendChild(card);
  });

  // Explore -> scroll to projects
  exploreBtn.addEventListener("click", () => {
    document.querySelector("#projects").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Modal elements
  const modal = document.getElementById("projectModal");
  const backdrop = document.getElementById("modalBackdrop");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalIcon = document.getElementById("modalIcon");
  const modalLinks = document.getElementById("modalLinks");

  function openModal(project) {
    modal.setAttribute("aria-hidden", "false");
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.details || project.short || "";
    modalIcon.textContent = project.icon || "📁";
    modalLinks.innerHTML = "";

    if (Array.isArray(project.links)) {
      project.links.forEach(link => {
        const a = el("a", "btn ghost");
        a.href = link.url || "#";
        a.textContent = link.label || "Open";
        // If the link points to an internal file (relative path), open in new tab
        if (link.url && link.url.startsWith("projects/")) {
          a.target = "_blank";
          a.rel = "noopener";
        } else if (link.url && link.url.startsWith("#")) {
          // keep it local
        }
        modalLinks.appendChild(a);
      });
    }
    // Focus close button for accessibility
    modalCloseBtn.focus();
  }

  function closeModal() {
    modal.setAttribute("aria-hidden", "true");
  }

  backdrop.addEventListener("click", closeModal);
  modalCloseBtn.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
});