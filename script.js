document.addEventListener("DOMContentLoaded", () => {
  const data = window.portfolioData;

  renderProjects("projectsList", data.projects);
  renderProjects("moreProjectsList", data.moreProjects);
  renderOpenSource(data.openSource.prs);
  renderExperience(data.work);
  renderCertifications(data.achievementsAndCerts);
  renderSkills(data.skills.categories);
  renderHighlights(data.highlights);
  renderHackathons(data.hackathons);
  setupSearch(data);
  setupEmailCopy(data.personal.email);

  document.getElementById("currentYear").textContent = new Date().getFullYear();
});

function renderProjects(id, projects) {
  document.getElementById(id).innerHTML = projects.map(project => {
    const title = escapeHtml(project.title);
    const { preview } = project;
    return `
      <article class="project-card${preview ? " project-card--feature" : ""}">
        ${preview ? `
          <a class="project-preview" href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${title}">
            <img src="${escapeHtml(preview.src)}" width="${preview.width}" height="${preview.height}" alt="${escapeHtml(preview.alt)}" loading="lazy" decoding="async">
          </a>
        ` : ""}
        <div class="project-content">
          <p class="eyebrow project-kind">${escapeHtml(project.category || project.language)}</p>
          <h3 class="project-title">${title}</h3>
          <p class="project-desc">${escapeHtml(project.description)}</p>
          ${project.tags?.length ? `<div class="project-tags">${renderTags(project.tags)}</div>` : ""}
          <div class="project-actions">
            ${externalLink(project.url, project.linkLabel || "View on GitHub", "text-link")}
            ${project.youtubeUrl ? externalLink(project.youtubeUrl, "Watch on YouTube", "text-link") : ""}
            ${project.contributeUrl ? externalLink(project.contributeUrl, "Contribute here", "text-link") : ""}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderOpenSource(pullRequests) {
  const list = document.getElementById("prList");
  const toggle = document.getElementById("togglePrsBtn");
  const previewCount = 6;

  function renderRows(expanded) {
    const visible = expanded ? pullRequests : pullRequests.slice(0, previewCount);
    list.innerHTML = visible.map(pr => `
      <a class="pr-row" href="${escapeHtml(pr.url)}" target="_blank" rel="noopener noreferrer">
        <span class="pr-details">
          <span class="pr-title">${escapeHtml(pr.title)}</span>
          <span class="pr-repo">${escapeHtml(pr.repo)}</span>
        </span>
        <span class="pr-meta">
          <span class="pr-status">${escapeHtml(pr.status)}</span>
          <span class="pr-github-badge" aria-hidden="true">↗</span>
        </span>
      </a>
    `).join("");

    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.textContent = expanded ? "Show fewer pull requests ↑" : "Show more pull requests ↓";
  }

  renderRows(false);
  toggle.hidden = pullRequests.length <= previewCount;
  toggle.addEventListener("click", () => renderRows(toggle.getAttribute("aria-expanded") !== "true"));
}

function renderExperience(jobs) {
  document.getElementById("workList").innerHTML = jobs.map(job => {
    const hasDetails = job.description || job.bullets?.length || job.links?.length || job.technologies?.length;
    const heading = `
      <span>
        <span class="work-title">${escapeHtml(job.company)}</span>
        <span class="work-role">${escapeHtml(job.role)}</span>
      </span>
      <span class="work-meta-right">
        <span class="work-period">${escapeHtml(job.period)}</span>
        <span class="work-indicator" aria-hidden="true">${hasDetails ? "" : "↗"}</span>
      </span>
    `;

    if (!hasDetails) return `<a class="work-header" href="#oss">${heading}</a>`;

    const bullets = (job.bullets || []).map(bullet => `<li>${escapeHtml(bullet)}</li>`).join("");
    const links = (job.links || []).map(link => externalLink(link.url, link.label, "tag-badge")).join("");
    const tags = renderTags(job.technologies || []);

    return `
      <details class="work-item">
        <summary class="work-header">${heading}</summary>
        <div class="work-body">
          ${job.description ? `<p>${escapeHtml(job.description)}</p>` : ""}
          ${bullets ? `<ul class="work-bullets">${bullets}</ul>` : ""}
          ${links || tags ? `<div class="work-footer-links">${links}${tags}</div>` : ""}
        </div>
      </details>
    `;
  }).join("");
}

function renderCertifications(certifications) {
  document.getElementById("achievementsList").innerHTML = certifications.map(cert => `
    <article class="achievement-card${cert.organization === "Amazon Web Services" ? " achievement-card--aws" : ""}">
      <p class="achievement-org">${escapeHtml(cert.organization)}</p>
      <h3 class="achievement-title">${escapeHtml(cert.title)}</h3>
      <p class="achievement-desc">${escapeHtml(cert.description)}</p>
      ${cert.url ? externalLink(cert.url, "View credential", "text-link") : ""}
    </article>
  `).join("");
}

function renderSkills(categories) {
  const container = document.getElementById("skillsContainer");
  container.innerHTML = categories.map(category => `
    <div class="skill-category">
      <h3>${escapeHtml(category.name)}</h3>
      <ul class="skill-icons">
        ${category.skills.map(skill => `
          <li>
            <button class="skill-icon" type="button" aria-label="${escapeHtml(skill.name)}" aria-pressed="false">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <use href="assets/skill-icons.svg#${escapeHtml(skill.icon)}"></use>
              </svg>
              <span class="skill-tooltip" aria-hidden="true">${escapeHtml(skill.name)}</span>
            </button>
          </li>
        `).join("")}
      </ul>
    </div>
  `).join("");

  container.addEventListener("click", event => {
    const selected = event.target.closest(".skill-icon");
    if (!selected) return;

    const previous = container.querySelector('.skill-icon[aria-pressed="true"]');
    previous?.setAttribute("aria-pressed", "false");
    if (previous !== selected) selected.setAttribute("aria-pressed", "true");
  });
}

function renderHighlights(highlights) {
  document.getElementById("highlightsList").innerHTML = highlights.map(item => `
    <div class="highlight-row">
      ${item.url?.startsWith("#")
        ? `<a class="highlight-text" href="${escapeHtml(item.url)}">${escapeHtml(item.title)}</a>`
        : item.url ? externalLink(item.url, item.title, "highlight-text") : `<span class="highlight-text">${escapeHtml(item.title)}</span>`}
      <span class="highlight-tag">${escapeHtml(item.tag)}</span>
    </div>
  `).join("");
}

function renderHackathons(hackathons) {
  document.getElementById("hackathonsList").innerHTML = hackathons.map(event => `
    <article class="hackathon-card">
      <p class="hackathon-award">${escapeHtml(event.award)}</p>
      <h3 class="hackathon-title">${escapeHtml(event.event)}</h3>
      <p class="hackathon-desc">${escapeHtml(event.description)}</p>
    </article>
  `).join("");
}

function setupSearch(data) {
  const dialog = document.getElementById("cmdModal");
  const trigger = document.getElementById("cmdTriggerBtn");
  const close = document.getElementById("closeSearchBtn");
  const input = document.getElementById("cmdSearchInput");
  const results = document.getElementById("cmdResults");
  const sections = [
    ["Highlights", "highlights"], ["Experience", "work"], ["Selected projects", "projects"],
    ["Open source", "oss"], ["Certifications", "achievements"], ["Skills", "skills"],
    ["Hackathons", "hackathons"], ["Education", "education"], ["Contact", "contact"]
  ];

  const items = [
    ...sections.map(([label, id]) => ({ label, category: "Section", href: `#${id}` })),
    { label: "Open résumé", category: "Action", href: data.personal.resumeUrl },
    { label: `Copy email: ${data.personal.email}`, category: "Action", action: () => document.getElementById("emailCopyBtn").click() },
    ...Object.entries(data.personal.socials).map(([label, href]) => ({ label, category: "Social", href })),
    ...[...data.projects, ...data.moreProjects].map(project => ({
      label: `${project.title} (${project.language || project.category})`, category: "Project", href: project.url
    })),
    ...data.skills.categories.flatMap(category => category.skills.map(skill => ({
      label: skill.name, category: "Skill", href: "#skills"
    }))),
    ...data.achievementsAndCerts.map(cert => ({
      label: cert.title, category: "Certification", href: "#achievements"
    })),
    ...data.openSource.prs.map(pr => ({
      label: `${pr.repo} · ${pr.title}`, category: "Pull request", href: pr.url
    }))
  ];

  let filtered = [];
  let selected = 0;

  function renderResults() {
    const query = input.value.toLowerCase().trim();
    filtered = query
      ? items.filter(item => `${item.label} ${item.category}`.toLowerCase().includes(query))
      : items.slice(0, 9);
    selected = 0;
    results.innerHTML = filtered.length ? filtered.map((item, index) => `
      <li><button type="button" class="cmd-item${index === 0 ? " selected" : ""}" data-index="${index}">
        <span>${escapeHtml(item.label)}</span>
        <span class="cmd-item-badge">${escapeHtml(item.category)}</span>
      </button></li>
    `).join("") : '<li class="cmd-empty">No matching results.</li>';
    results.scrollTop = 0;
  }

  function showSearch() {
    input.value = "";
    renderResults();
    dialog.showModal();
  }

  function activate(index) {
    const item = filtered[index];
    if (!item) return;
    dialog.close();
    if (item.action) item.action();
    else if (item.href.startsWith("#")) window.location.hash = item.href;
    else window.open(item.href, "_blank", "noopener,noreferrer");
  }

  trigger.addEventListener("click", showSearch);
  close.addEventListener("click", () => dialog.close());
  input.addEventListener("input", renderResults);
  dialog.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
  });
  results.addEventListener("click", event => {
    const button = event.target.closest("[data-index]");
    if (button) activate(Number(button.dataset.index));
  });
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });

  input.addEventListener("keydown", event => {
    if (!filtered.length) return;
    if (event.key === "Enter") {
      event.preventDefault();
      activate(selected);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      results.children[selected].firstElementChild.classList.remove("selected");
      const step = event.key === "ArrowDown" ? 1 : -1;
      selected = (selected + step + filtered.length) % filtered.length;
      const button = results.children[selected].firstElementChild;
      button.classList.add("selected");
      button.scrollIntoView({ block: "nearest" });
    }
  });

  window.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (dialog.open) dialog.close();
      else showSearch();
    }
  });
}

function setupEmailCopy(email) {
  const toast = document.getElementById("toastNotice");
  let dismissToast;
  document.getElementById("emailCopyBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast.textContent = `Copied ${email} to clipboard.`;
      clearTimeout(dismissToast);
      dismissToast = setTimeout(() => { toast.textContent = ""; }, 2800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

function renderTags(tags) {
  return tags.map(tag => `<span class="tag-badge">${escapeHtml(tag)}</span>`).join("");
}

function externalLink(url, label, className) {
  return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="${className}">${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
