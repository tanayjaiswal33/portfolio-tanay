/**
 * Projects Module — Renders project cards and manages the Project Details modal.
 */

const PROJECTS_DATA = [
  {
    id: 'todo',
    index: '01',
    name: 'To-Do List with User Authentication',
    category: 'Web Application',
    shortDescription:
      'A task management website with user authentication, private tasks, shared lists, task priorities, deadlines, and light/dark mode.',
    image: 'assets/images/project-todo.png',
    imageAlt: 'Interface preview of To-Do List with User Authentication showing private tasks, shared lists, and priority tags',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    detailsHeading: 'Key Features',
    highlights: [
      'User authentication interface',
      'Private task management',
      'Shared lists',
      'Task priorities',
      'Deadline management',
      'Light and dark themes',
      'Responsive interface'
    ]
  },
  {
    id: 'sarthi',
    index: '02',
    name: 'Sarthi AI',
    category: 'AI & Public Utility Concept',
    shortDescription:
      'An AI-powered assistant designed to simplify government schemes, forms and public information for citizens.',
    image: 'assets/images/project-sarthi.png',
    imageAlt: 'Interface preview of Sarthi AI showing citizen-friendly guidance on government schemes and forms',
    technologies: ['Artificial Intelligence', 'Full Stack Web Development'],
    detailsHeading: 'Project Concept',
    highlights: [
      'Simplifying government information',
      'Accessible public information',
      'Easy-to-understand content',
      'Citizen-focused digital assistance'
    ]
  }
];

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

export function initProjects(projectLinksConfig = {}) {
  const grid = document.getElementById('projects-grid');
  const modal = document.getElementById('project-modal');
  const modalKicker = document.getElementById('modal-kicker');
  const modalBody = document.getElementById('modal-body');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  if (!grid) return;

  const projects = PROJECTS_DATA.map((proj) => {
    const overrides = projectLinksConfig[proj.id] || {};
    return {
      ...proj,
      liveUrl: overrides.liveUrl || '',
      githubUrl: overrides.githubUrl || ''
    };
  });

  function openProjectModal(project) {
    if (!modal || !modalBody) return;

    if (modalKicker) {
      modalKicker.textContent = `${project.index} — ${project.category}`;
    }

    modalBody.innerHTML = '';

    const title = createEl('h2', 'dialog-title', project.name);
    title.id = 'modal-title';

    const summary = createEl('p', 'dialog-summary', project.shortDescription);

    const mediaWrap = createEl('div', 'dialog-media');
    const img = document.createElement('img');
    img.src = project.image;
    img.alt = project.imageAlt;
    img.width = 1200;
    img.height = 750;
    img.loading = 'lazy';
    mediaWrap.appendChild(img);

    const metaGrid = createEl('div', 'dialog-meta-grid');

    const focusCol = createEl('div');
    focusCol.appendChild(createEl('span', 'dialog-meta-label', 'Category'));
    focusCol.appendChild(createEl('p', '', project.category));

    const stackCol = createEl('div');
    stackCol.appendChild(createEl('span', 'dialog-meta-label', 'Technologies'));
    const tagRow = createEl('div', 'project-tags');
    tagRow.style.marginBottom = '0';
    project.technologies.forEach((tech) => {
      tagRow.appendChild(createEl('span', 'project-tag', tech));
    });
    stackCol.appendChild(tagRow);

    metaGrid.append(focusCol, stackCol);

    const listLabel = createEl('span', 'dialog-meta-label', project.detailsHeading);
    const listEl = createEl('ul', 'dialog-list');
    project.highlights.forEach((item) => {
      listEl.appendChild(createEl('li', '', item));
    });

    const footerActions = createEl('div', 'dialog-footer-actions');

    if (project.liveUrl) {
      const liveLink = createEl('a', 'btn btn-primary', 'Open Live Project ↗');
      liveLink.href = project.liveUrl;
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      footerActions.appendChild(liveLink);
    }

    if (project.githubUrl) {
      const ghLink = createEl('a', 'btn btn-outline', 'View on GitHub ↗');
      ghLink.href = project.githubUrl;
      ghLink.target = '_blank';
      ghLink.rel = 'noopener noreferrer';
      footerActions.appendChild(ghLink);
    }

    if (!project.liveUrl && !project.githubUrl) {
      const hint = createEl(
        'p',
        'config-hint',
        'Live deployment and GitHub repository links are not yet published (coming soon — configurable in js/main.js).'
      );
      footerActions.appendChild(hint);
    }

    modalBody.append(title, summary, mediaWrap, metaGrid, listLabel, listEl, footerActions);

    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      modal.setAttribute('open', 'true');
    }
  }

  function closeProjectModal() {
    if (!modal) return;
    if (typeof modal.close === 'function' && modal.open) {
      modal.close();
    } else {
      modal.removeAttribute('open');
    }
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  // Render project cards
  grid.innerHTML = '';

  projects.forEach((project) => {
    const card = createEl('article', 'project-card reveal-on-scroll');

    const thumb = createEl('div', 'project-thumb');
    const img = document.createElement('img');
    img.src = project.image;
    img.alt = project.imageAlt;
    img.width = 1200;
    img.height = 750;
    img.loading = 'lazy';
    img.decoding = 'async';

    thumb.appendChild(img);

    const body = createEl('div', 'project-card-body');
    const idxPill = createEl('span', 'project-index-pill', `${project.index} · ${project.category}`);
    const title = createEl('h3', 'project-title', project.name);
    const desc = createEl('p', 'project-desc', project.shortDescription);

    const highlightsUl = createEl('ul', 'project-highlights');
    project.highlights.slice(0, 4).forEach((item) => {
      highlightsUl.appendChild(createEl('li', '', item));
    });

    const tags = createEl('div', 'project-tags');
    project.technologies.forEach((tech) => {
      tags.appendChild(createEl('span', 'project-tag', tech));
    });

    const actions = createEl('div', 'project-actions');

    const viewBtn = createEl('button', 'btn btn-primary', 'View Project');
    viewBtn.type = 'button';
    viewBtn.addEventListener('click', () => openProjectModal(project));
    actions.appendChild(viewBtn);

    if (project.githubUrl) {
      const ghBtn = createEl('a', 'btn btn-outline', 'GitHub ↗');
      ghBtn.href = project.githubUrl;
      ghBtn.target = '_blank';
      ghBtn.rel = 'noopener noreferrer';
      actions.appendChild(ghBtn);
    } else {
      const ghPlaceholder = createEl('button', 'btn btn-subtle btn-disabled', 'GitHub · Coming Soon');
      ghPlaceholder.type = 'button';
      ghPlaceholder.setAttribute('aria-disabled', 'true');
      ghPlaceholder.title = 'Repository link will be added once configured in js/main.js';
      actions.appendChild(ghPlaceholder);
    }

    body.append(idxPill, title, desc, highlightsUl, tags, actions);
    card.append(thumb, body);
    grid.appendChild(card);
  });
}
