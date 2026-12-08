/**
 * Main Entry Point & Central Portfolio Configuration
 * --------------------------------------------------------------------------
 * Update PORTFOLIO_CONFIG below whenever you want to connect your real URLs,
 * GitHub username, resume PDF, certificates, or EmailJS credentials.
 */

import { initTheme } from './theme.js';
import { initNavigation } from './navigation.js';
import { initProjects } from './projects.js';
import { initContact } from './contact.js';

export const PORTFOLIO_CONFIG = {
  // 1. GitHub Username (leave empty '' until ready; no token required)
  githubUsername: 'tanayjaiswal33',

  // 2. Contact & Social Links (leave empty '' if not yet available)
  contact: {
    email: 'tanayjaiswal.in@gmail.com',
    github: 'https://github.com/tanayjaiswal33',
    linkedin: 'https://www.linkedin.com/in/tanay-jaiswal-093915355/',
    instagram: '',
    other: []
  },

  // 3. Project URLs (leave empty '' to mark as Coming Soon)
  projects: {
    todo: {
      liveUrl: 'https://taskflow-to-do-ebon-six.vercel.app/',
      githubUrl: 'https://github.com/tanayjaiswal33/Taskflow-To-Do.git'
    },
    sarthi: {
      liveUrl: '',
      githubUrl: ''
    }
  },

  // 4. Certifications & Learning
  // Add imageUrl (e.g. 'assets/certificates/gcloud.png') and verifyUrl when ready.
  // The "View Certificate" button renders ONLY when verifyUrl is non-empty.
  certifications: [
    {
      organization: 'Google Cloud Skills Boost',
      title: 'Google Cloud Skills Boost Badges',
      note: 'Hands-on cloud fundamentals and skill badge learning track.',
      imageUrl: '',
      verifyUrl: ''
    },
    {
      organization: 'Generative AI Track',
      title: 'Generative AI Learning',
      note: 'Exploring generative AI concepts, prompt design, and practical applications.',
      imageUrl: '',
      verifyUrl: ''
    },
    {
      organization: 'GeeksforGeeks (GFG)',
      title: 'GFG Learn with Community – Google Cloud',
      note: 'Community-led Google Cloud learning program and technical sessions.',
      imageUrl: '',
      verifyUrl: ''
    }
  ],

  // 5. Resume Configuration
  // Upload your PDF to documents/resume.pdf and set isUploaded: true
  resume: {
    filePath: 'documents/resume.pdf',
    isUploaded: false
  },

  // 6. EmailJS Configuration (optional — never fakes sending when disabled)
  emailjs: {
    enabled: false,
    serviceId: '',
    templateId: '',
    publicKey: ''
  }
};

/* ==========================================================================
   Helper Renderers
   ========================================================================== */

function getSocialSvg(platform) {
  if (platform === 'github') {
    return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`;
  }
  return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`;
}

function renderSocialChips(containerId, contactConfig) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  const items = [
    { key: 'github', label: 'GitHub', url: contactConfig.github },
    { key: 'linkedin', label: 'LinkedIn', url: contactConfig.linkedin }
  ];

  items.forEach(({ key, label, url }) => {
    if (url && url.trim()) {
      const link = document.createElement('a');
      link.className = 'social-chip';
      link.href = url.trim();
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', `${label} profile`);
      link.innerHTML = `${getSocialSvg(key)}<span>${label} ↗</span>`;
      container.appendChild(link);
    } else {
      const placeholder = document.createElement('span');
      placeholder.className = 'social-chip is-placeholder';
      placeholder.title = `Configure ${label} URL in js/main.js`;
      placeholder.innerHTML = `${getSocialSvg(key)}<span>${label}</span><span class="social-chip-tag">· Link pending</span>`;
      container.appendChild(placeholder);
    }
  });
}

function renderCertifications(certs) {
  const grid = document.getElementById('certs-grid');
  if (!grid) return;
  grid.innerHTML = '';

  certs.forEach((cert) => {
    const card = document.createElement('article');
    card.className = 'cert-card reveal-on-scroll';

    const media = document.createElement('div');
    media.className = 'cert-placeholder-media';

    if (cert.imageUrl && cert.imageUrl.trim()) {
      const img = document.createElement('img');
      img.src = cert.imageUrl.trim();
      img.alt = `${cert.title} certificate from ${cert.organization}`;
      img.loading = 'lazy';
      img.decoding = 'async';
      media.appendChild(img);
    } else {
      media.innerHTML = `
        <div class="cert-icon-ring" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="8" r="6"></circle>
            <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"></path>
          </svg>
        </div>
        <span class="cert-placeholder-label">Certificate Image Placeholder</span>
      `;
    }

    const body = document.createElement('div');
    body.className = 'cert-body';

    const org = document.createElement('span');
    org.className = 'cert-org';
    org.textContent = cert.organization;

    const title = document.createElement('h3');
    title.className = 'cert-title';
    title.textContent = cert.title;

    const note = document.createElement('p');
    note.className = 'cert-note';
    note.textContent = cert.note;

    const footer = document.createElement('div');
    footer.className = 'cert-footer';

    if (cert.verifyUrl && cert.verifyUrl.trim()) {
      const btn = document.createElement('a');
      btn.className = 'btn btn-outline';
      btn.href = cert.verifyUrl.trim();
      btn.target = '_blank';
      btn.rel = 'noopener noreferrer';
      btn.textContent = 'View Certificate ↗';
      footer.appendChild(btn);
    } else {
      const status = document.createElement('span');
      status.className = 'cert-status-text';
      status.textContent = 'Credential link not yet configured';
      footer.appendChild(status);
    }

    body.append(org, title, note, footer);
    card.append(media, body);
    grid.appendChild(card);
  });
}

async function initGitHubActivity(username) {
  const content = document.getElementById('github-content');
  const actionBox = document.getElementById('github-profile-action');
  if (!content) return;

  const cleanUser = (username || '').trim();

  if (!cleanUser) {
    content.innerHTML = `
      <div class="github-placeholder-box">
        <h3>GitHub username not configured yet</h3>
        <p>
          Public repository statistics and activity are hidden until a real GitHub username is provided.
          Set <code>githubUsername</code> in <code>js/main.js</code> to load live public GitHub data automatically (no API token required).
        </p>
      </div>
    `;
    return;
  }

  if (actionBox) {
    const profileLink = document.createElement('a');
    profileLink.className = 'btn btn-outline';
    profileLink.href = `https://github.com/${encodeURIComponent(cleanUser)}`;
    profileLink.target = '_blank';
    profileLink.rel = 'noopener noreferrer';
    profileLink.textContent = `@${cleanUser} ↗`;
    actionBox.appendChild(profileLink);
  }

  content.innerHTML = '';
  const loadingBox = document.createElement('div');
  loadingBox.className = 'github-loading';
  const spinner = document.createElement('span');
  spinner.className = 'spinner';
  spinner.setAttribute('aria-hidden', 'true');
  const loadingMsg = document.createElement('span');
  loadingMsg.textContent = `Loading public GitHub activity for @${cleanUser}...`;
  loadingBox.append(spinner, loadingMsg);
  content.appendChild(loadingBox);

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(cleanUser)}`),
      fetch(`https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?sort=updated&per_page=4`)
    ]);

    if (!userRes.ok) {
      throw new Error(`GitHub user request failed (${userRes.status})`);
    }

    const userData = await userRes.json();
    const reposData = reposRes.ok ? await reposRes.json() : [];

    content.innerHTML = '';

    const statsRow = document.createElement('div');
    statsRow.className = 'github-stats-row';

    const stats = [
      { label: 'Public Repos', value: userData.public_repos ?? 0 },
      { label: 'Followers', value: userData.followers ?? 0 },
      { label: 'Following', value: userData.following ?? 0 }
    ];

    stats.forEach((stat) => {
      const tile = document.createElement('div');
      tile.className = 'stat-tile';
      const val = document.createElement('span');
      val.className = 'stat-value tabular-nums';
      val.textContent = String(stat.value);
      const lbl = document.createElement('span');
      lbl.className = 'stat-label';
      lbl.textContent = stat.label;
      tile.append(val, lbl);
      statsRow.appendChild(tile);
    });

    content.appendChild(statsRow);

    if (Array.isArray(reposData) && reposData.length > 0) {
      const repoGrid = document.createElement('div');
      repoGrid.className = 'repo-list';

      reposData.forEach((repo) => {
        const card = document.createElement('a');
        card.className = 'repo-card';
        card.href = repo.html_url;
        card.target = '_blank';
        card.rel = 'noopener noreferrer';

        const name = document.createElement('span');
        name.className = 'repo-name';
        name.textContent = repo.name;

        const desc = document.createElement('p');
        desc.className = 'repo-desc';
        desc.textContent = repo.description || 'Public repository on GitHub.';

        const meta = document.createElement('div');
        meta.className = 'repo-meta';
        meta.textContent = `${repo.language || 'Code'} · ★ ${repo.stargazers_count ?? 0}`;

        card.append(name, desc, meta);
        repoGrid.appendChild(card);
      });

      content.appendChild(repoGrid);
    }
  } catch {
    content.innerHTML = `
      <div class="github-placeholder-box">
        <h3>Unable to load GitHub statistics</h3>
        <p>Could not fetch public GitHub data right now (API rate limit or network issue). You can still visit the configured GitHub profile directly.</p>
      </div>
    `;
  }
}

function initResumeSection(resumeConfig) {
  const badge = document.getElementById('resume-status-badge');
  const viewBtn = document.getElementById('view-resume-btn');
  const downloadBtn = document.getElementById('download-resume-btn');
  const feedback = document.getElementById('resume-feedback');
  const viewer = document.getElementById('resume-viewer');

  if (!viewBtn || !downloadBtn || !feedback || !viewer) return;

  const isUploaded = Boolean(resumeConfig && resumeConfig.isUploaded && resumeConfig.filePath);

  if (badge) {
    badge.textContent = isUploaded ? 'PDF Available' : 'Pending Upload';
    badge.classList.toggle('is-ready', isUploaded);
  }

  function showPendingMessage() {
    feedback.hidden = false;
    feedback.innerHTML =
      '<strong>Resume PDF not uploaded yet.</strong> Add your real PDF file at <code>' +
      (resumeConfig.filePath || 'documents/resume.pdf') +
      '</code> and set <code>resume.isUploaded: true</code> in <code>js/main.js</code> to activate inline viewing and download.';
  }

  viewBtn.addEventListener('click', () => {
    if (!isUploaded) {
      showPendingMessage();
      return;
    }

    feedback.hidden = true;
    const isCurrentlyOpen = !viewer.hidden;
    if (isCurrentlyOpen) {
      viewer.hidden = true;
      viewer.innerHTML = '';
      viewBtn.querySelector('span').textContent = 'View Resume';
      return;
    }

    viewer.hidden = false;
    const frame = document.createElement('iframe');
    frame.src = resumeConfig.filePath;
    frame.title = 'Tanay Jaiswal Resume PDF Preview';
    viewer.innerHTML = '';
    viewer.appendChild(frame);
    viewBtn.querySelector('span').textContent = 'Hide Preview';
  });

  downloadBtn.addEventListener('click', () => {
    if (!isUploaded) {
      showPendingMessage();
      return;
    }

    const tempLink = document.createElement('a');
    tempLink.href = resumeConfig.filePath;
    tempLink.download = 'Tanay_Jaiswal_Resume.pdf';
    document.body.appendChild(tempLink);
    tempLink.click();
    tempLink.remove();
  });
}

function initLiveClock() {
  const clockEl = document.getElementById('live-clock-time');
  if (!clockEl) return;

  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  const update = () => {
    clockEl.textContent = formatter.format(new Date());
  };

  update();
  setInterval(update, 1000);
}

function initScrollReveal() {
  const targets = Array.from(document.querySelectorAll('.reveal-on-scroll'));
  if (!targets.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

function initCopyrightYear() {
  const yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* ==========================================================================
   Bootstrap Application
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initLiveClock();
  initCopyrightYear();

  renderSocialChips('hero-socials', PORTFOLIO_CONFIG.contact);
  renderSocialChips('footer-socials', PORTFOLIO_CONFIG.contact);

  initProjects(PORTFOLIO_CONFIG.projects);
  renderCertifications(PORTFOLIO_CONFIG.certifications);
  initGitHubActivity(PORTFOLIO_CONFIG.githubUsername);
  initResumeSection(PORTFOLIO_CONFIG.resume);
  initContact(PORTFOLIO_CONFIG.contact, PORTFOLIO_CONFIG.emailjs);

  // Run scroll reveal after dynamic cards have been injected
  initScrollReveal();
});
