document.addEventListener('DOMContentLoaded', () => {
  const DEFAULT_RESUME_URL = 'assets/resume/Anand_Yadav_Resume.pdf';

  const KEYS = {
    THEME: 'ay_theme',
    ACCENT: 'ay_accent',
    PIN_HASH: 'ay_pin_hash',
    PROFILE: 'ay_profile_img',
    PROJECTS: 'ay_projects',
    CERTS: 'ay_certs',
    RESUME: 'ay_resume'
  };

  const DEFAULT_PROJECTS = [
    {
      id: 'proj-1',
      title: 'Hotel Management System',
      problem: 'Manual room tracking, guest registration, and billing slow down front-desk operations.',
      solution: 'Automates customer check-in/check-out, real-time room availability, and itemized invoice generation backed by a relational MySQL database.',
      tags: ['Python', 'Flask', 'MySQL', 'Bootstrap', 'JavaScript'],
      link: 'https://github.com/anandyadav97196-byte',
      image: '',
      custom: false
    },
    {
      id: 'proj-2',
      title: 'Flashcard Quiz App',
      problem: 'Static study notes make active recall difficult and disorganized.',
      solution: 'Delivers an interactive flip-card study interface with answer toggles, sequential navigation, and full CRUD deck management.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://github.com/anandyadav97196-byte',
      image: '',
      custom: false
    },
    {
      id: 'proj-3',
      title: 'LinguaLearn',
      problem: 'Language learners need structured daily practice with persistent progress tracking.',
      solution: 'Combines vocabulary flashcards, daily micro-quizzes, and client-side progress retention using browser LocalStorage.',
      tags: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
      link: 'https://github.com/anandyadav97196-byte',
      image: '',
      custom: false
    }
  ];

  const DEFAULT_CERTS = [
    { id: 'cert-1', date: '20 Sep – 20 Oct 2026', title: 'Cloud Computing Virtual Internship', issuer: 'CodeAlpha', image: 'assets/images/asd.png.jpeg', custom: false },
    { id: 'cert-2', date: '30 Mar 2026', title: 'AWS Cloud & Foundation Models', issuer: 'AWS / Cloud Training', image: 'assets/images/assfm.png.jpeg', custom: false },
    { id: 'cert-3', date: '13 Mar 2026', title: 'Full-Stack Web Development', issuer: 'Web Development Certification', image: 'assets/images/wdfs.png.jpeg', custom: false },
    { id: 'cert-4', date: '9 Mar 2026', title: 'Yuva AI for All', issuer: 'FutureSkills Prime, NASSCOM', image: '', custom: false },
    { id: 'cert-5', date: '1 Oct 2025', title: 'Machine Learning Using Python', issuer: 'Simplilearn SkillUP', image: '', custom: false },
    { id: 'cert-6', date: '12 Sep 2025', title: 'Introduction to Artificial Intelligence', issuer: 'Simplilearn SkillUP', image: '', custom: false }
  ];

  let isUnlocked = false;
  let projects = JSON.parse(localStorage.getItem(KEYS.PROJECTS)) || DEFAULT_PROJECTS;
  let storedCerts = JSON.parse(localStorage.getItem(KEYS.CERTS));
  let certs = storedCerts
    ? storedCerts.map(c => {
        const def = DEFAULT_CERTS.find(d => d.id === c.id);
        return (!c.image && def && def.image) ? { ...c, image: def.image } : c;
      })
    : DEFAULT_CERTS;
  let resumeData = JSON.parse(localStorage.getItem(KEYS.RESUME)) || {
    type: 'pdf',
    src: DEFAULT_RESUME_URL,
    name: 'Anand_Yadav_Resume.pdf'
  };

  // Toast & Security Helpers
  const root = document.documentElement;
  const toastEl = document.getElementById('toast');
  let toastTimer;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }
  window.showPortfolioToast = showToast;

  async function hashPin(pin) {
    const data = new TextEncoder().encode(pin);
    const buf = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  function compressImage(file, maxWidth = 900, quality = 0.8) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = img.width * scale;
          canvas.height = img.height * scale;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function readAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // Year & Typewriter
  document.getElementById('year').textContent = new Date().getFullYear();
  const roles = ['Aspiring Cloud Engineer', 'AI & Python Developer', 'AWS Enthusiast', 'Full-Stack Builder'];
  const typedEl = document.getElementById('typed');
  let rIdx = 0, cIdx = 0, deleting = false;

  function typeLoop() {
    const word = roles[rIdx];
    typedEl.textContent = word.slice(0, cIdx);
    if (!deleting && cIdx < word.length) {
      cIdx++;
      setTimeout(typeLoop, 75);
    } else if (!deleting && cIdx === word.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
    } else if (deleting && cIdx > 0) {
      cIdx--;
      setTimeout(typeLoop, 40);
    } else {
      deleting = false;
      rIdx = (rIdx + 1) % roles.length;
      setTimeout(typeLoop, 300);
    }
  }
  typeLoop();

  // Day / Night Mode
  const themeBtn = document.getElementById('themeBtn');
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem(KEYS.THEME, theme);
  }
  applyTheme(localStorage.getItem(KEYS.THEME) || 'dark');

  themeBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    showToast(`${next === 'dark' ? 'Night' : 'Day'} mode enabled`);
  });

  // Live Color Swatches
  const swatches = [...document.querySelectorAll('.palette button[data-a]')];
  const liveBtn = document.getElementById('liveBtn');
  let liveInterval = null;
  let swatchIdx = 0;

  function applyAccent(a, b) {
    root.style.setProperty('--a', a);
    root.style.setProperty('--b', b);
    localStorage.setItem(KEYS.ACCENT, JSON.stringify({ a, b }));
  }

  const savedAccent = JSON.parse(localStorage.getItem(KEYS.ACCENT));
  if (savedAccent) applyAccent(savedAccent.a, savedAccent.b);

  swatches.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      swatchIdx = i;
      applyAccent(btn.dataset.a, btn.dataset.b);
    });
  });

  liveBtn.addEventListener('click', () => {
    const isLive = liveBtn.getAttribute('aria-pressed') === 'true';
    liveBtn.setAttribute('aria-pressed', String(!isLive));
    if (!isLive) {
      showToast('Live color cycle started');
      liveInterval = setInterval(() => {
        swatchIdx = (swatchIdx + 1) % swatches.length;
        applyAccent(swatches[swatchIdx].dataset.a, swatches[swatchIdx].dataset.b);
      }, 2200);
    } else {
      clearInterval(liveInterval);
      showToast('Live color cycle paused');
    }
  });

  // Profile Photo
  const avatarBox = document.getElementById('avatarBox');
  const profileImg = document.getElementById('profileImg');
  const savedProfile = localStorage.getItem(KEYS.PROFILE);

  if (savedProfile) profileImg.src = savedProfile;
  profileImg.addEventListener('error', () => avatarBox.classList.add('no-img'));
  profileImg.addEventListener('load', () => avatarBox.classList.remove('no-img'));

  // Owner Security PIN
  const lockBtn = document.getElementById('lockBtn');

  function updateOwnerUI() {
    const hasPin = Boolean(localStorage.getItem(KEYS.PIN_HASH));
    document.querySelectorAll('.owner-only').forEach(el => {
      el.classList.toggle('hidden', !isUnlocked);
    });
    if (isUnlocked) {
      lockBtn.textContent = '🔓 Unlocked (Lock)';
      lockBtn.classList.add('unlocked');
    } else if (hasPin) {
      lockBtn.textContent = '🔒 Owner Locked';
      lockBtn.classList.remove('unlocked');
    } else {
      lockBtn.textContent = '🔒 Set Owner PIN';
      lockBtn.classList.remove('unlocked');
    }
    renderProjects();
    renderCerts();
  }

  lockBtn.addEventListener('click', () => {
    if (isUnlocked) {
      isUnlocked = false;
      updateOwnerUI();
      showToast('Portfolio locked');
      return;
    }
    const existingHash = localStorage.getItem(KEYS.PIN_HASH);
    if (!existingHash) {
      openModal(`
        <h3>Create Owner Security PIN</h3>
        <p class="sub">Set a 4+ character PIN so only you can edit your profile, projects, resume, or certificates.</p>
        <div class="field"><label for="newPin">New PIN / Password</label><input id="newPin" type="password" placeholder="Enter PIN (min 4 chars)"></div>
        <div class="field"><label for="confirmPin">Confirm PIN</label><input id="confirmPin" type="password" placeholder="Re-enter PIN"></div>
        <div class="modal-actions">
          <button type="button" class="btn ghost" onclick="closeModal()">Cancel</button>
          <button type="button" id="savePinBtn" class="btn primary grad-bg">Save &amp; Unlock</button>
        </div>
      `);
      document.getElementById('savePinBtn').addEventListener('click', async () => {
        const p1 = document.getElementById('newPin').value.trim();
        const p2 = document.getElementById('confirmPin').value.trim();
        if (p1.length < 4) return showToast('PIN must be at least 4 characters');
        if (p1 !== p2) return showToast('PINs do not match');
        localStorage.setItem(KEYS.PIN_HASH, await hashPin(p1));
        isUnlocked = true;
        closeModal();
        updateOwnerUI();
        showToast('Owner PIN set & portfolio unlocked');
      });
    } else {
      openModal(`
        <h3>Unlock Owner Mode</h3>
        <p class="sub">Enter your owner PIN to enable profile, project, resume, and certificate editing.</p>
        <div class="field"><label for="unlockPin">Owner PIN</label><input id="unlockPin" type="password" placeholder="Enter your PIN"></div>
        <div class="modal-actions">
          <button type="button" class="btn ghost" onclick="closeModal()">Cancel</button>
          <button type="button" id="verifyPinBtn" class="btn primary grad-bg">Unlock</button>
        </div>
      `);
      document.getElementById('verifyPinBtn').addEventListener('click', async () => {
        const entered = document.getElementById('unlockPin').value.trim();
        if ((await hashPin(entered)) === existingHash) {
          isUnlocked = true;
          closeModal();
          updateOwnerUI();
          showToast('Owner Mode unlocked');
        } else {
          showToast('Incorrect PIN');
        }
      });
    }
  });

  // Modal System
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalBox = document.getElementById('modalBox');

  window.openModal = function(html) {
    modalBox.innerHTML = html;
    modalBackdrop.classList.remove('hidden');
  };
  window.closeModal = function() {
    modalBackdrop.classList.add('hidden');
    modalBox.innerHTML = '';
  };
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  // Profile Photo Uploader
  document.getElementById('editProfileBtn').addEventListener('click', () => {
    if (!isUnlocked) return;
    openModal(`
      <h3>Update Profile Photo</h3>
      <div class="field">
        <label for="profileFile">Upload Photo (JPG / PNG / WebP)</label>
        <input id="profileFile" type="file" accept="image/*">
      </div>
      <div class="modal-actions">
        <button type="button" id="resetProfileBtn" class="btn btn-danger small">Reset Default</button>
        <button type="button" class="btn ghost small" onclick="closeModal()">Cancel</button>
        <button type="button" id="saveProfileBtn" class="btn primary grad-bg small">Save Photo</button>
      </div>
    `);
    document.getElementById('resetProfileBtn').addEventListener('click', () => {
      localStorage.removeItem(KEYS.PROFILE);
      profileImg.src = 'assets/images/pro.png.jpeg';
      closeModal();
      showToast('Reverted to default profile photo');
    });
    document.getElementById('saveProfileBtn').addEventListener('click', async () => {
      const file = document.getElementById('profileFile').files[0];
      if (!file) return showToast('Please choose an image file first');
      const dataUrl = await compressImage(file, 600, 0.85);
      localStorage.setItem(KEYS.PROFILE, dataUrl);
      profileImg.src = dataUrl;
      closeModal();
      showToast('Profile photo updated');
    });
  });

  // Resume Render & Add/Update Option
  function renderResume() {
    const openBtn = document.getElementById('resumeOpenBtn');
    const dlBtn = document.getElementById('resumeDownloadBtn');
    const label = document.getElementById('resumeLabel');
    const fallbackCard = document.getElementById('resumeFallbackCard');
    const frame = document.getElementById('resumeFrame');
    const imgPrev = document.getElementById('resumeImgPreview');

    openBtn.href = resumeData.src;
    dlBtn.href = resumeData.src;
    dlBtn.setAttribute('download', resumeData.name || 'Anand_Yadav_Resume.pdf');
    label.textContent = `Current Resume: ${resumeData.name || 'Anand_Yadav_Resume.pdf'}`;

    fallbackCard.classList.add('hidden');
    frame.classList.add('hidden');
    imgPrev.classList.add('hidden');

    if (resumeData.type === 'pdf') {
      frame.src = resumeData.src;
      frame.classList.remove('hidden');
    } else if (resumeData.type === 'image') {
      imgPrev.src = resumeData.src;
      imgPrev.classList.remove('hidden');
    } else {
      fallbackCard.classList.remove('hidden');
    }
  }

  document.getElementById('addResumeBtn').addEventListener('click', () => {
    if (!isUnlocked) return;
    openModal(`
      <h3>Add / Update Resume</h3>
      <p class="sub">Upload a PDF or Image resume, or paste a direct resume URL.</p>
      <div class="field">
        <label for="resumeFile">Upload Resume File (PDF, PNG, JPG)</label>
        <input id="resumeFile" type="file" accept="application/pdf,image/*">
      </div>
      <div class="field">
        <label for="resumeUrl">Or Paste Resume Link (Adobe / Google Drive / URL)</label>
        <input id="resumeUrl" placeholder="https://..." value="${resumeData.type === 'link' ? resumeData.src : ''}">
      </div>
      <div class="modal-actions">
        <button type="button" id="resetResumeBtn" class="btn btn-danger small">Reset Default</button>
        <button type="button" class="btn ghost small" onclick="closeModal()">Cancel</button>
        <button type="button" id="saveResumeBtn" class="btn primary grad-bg small">Save Resume</button>
      </div>
    `);

    document.getElementById('resetResumeBtn').addEventListener('click', () => {
      resumeData = { type: 'pdf', src: DEFAULT_RESUME_URL, name: 'Anand_Yadav_Resume.pdf' };
      localStorage.setItem(KEYS.RESUME, JSON.stringify(resumeData));
      renderResume();
      closeModal();
      showToast('Resume reset to default link');
    });

    document.getElementById('saveResumeBtn').addEventListener('click', async () => {
      const file = document.getElementById('resumeFile').files[0];
      const url = document.getElementById('resumeUrl').value.trim();

      if (file) {
        if (file.type === 'application/pdf') {
          if (file.size > 3.5 * 1024 * 1024) {
            return showToast('PDF is larger than 3.5MB; please compress or use a URL');
          }
          const pdfData = await readAsDataURL(file);
          resumeData = { type: 'pdf', src: pdfData, name: file.name };
        } else if (file.type.startsWith('image/')) {
          const imgData = await compressImage(file, 1200, 0.85);
          resumeData = { type: 'image', src: imgData, name: file.name };
        } else {
          return showToast('Please select a PDF or Image file');
        }
      } else if (url) {
        resumeData = { type: 'link', src: url, name: 'Anand_Yadav_Resume.pdf' };
      } else {
        return showToast('Please upload a file or enter a URL');
      }

      localStorage.setItem(KEYS.RESUME, JSON.stringify(resumeData));
      renderResume();
      closeModal();
      showToast('Resume updated!');
    });
  });

  // Projects Rendering & Add
  const projectsGrid = document.getElementById('projectsGrid');
  const statProjects = document.getElementById('statProjects');

  function renderProjects() {
    statProjects.textContent = projects.length;
    projectsGrid.innerHTML = projects.map(p => `
      <article class="card">
        <div>
          ${p.image ? `<img class="card-thumb" src="${p.image}" alt="${p.title}" onclick="viewLightbox('${p.image}', '${p.title.replace(/'/g, "\\'")}')">` : ''}
          <h3>${p.title}</h3>
          <p><b>Problem:</b> ${p.problem}</p>
          <p><b>Solution:</b> ${p.solution}</p>
          <p>${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</p>
        </div>
        <div class="card-actions">
          ${p.link ? `<a class="btn ghost small" href="${p.link}" target="_blank" rel="noopener">Source / Demo ↗</a>` : ''}
          ${isUnlocked && p.custom ? `<button type="button" class="btn btn-danger small" onclick="deleteProject('${p.id}')">Delete</button>` : ''}
        </div>
      </article>
    `).join('');
  }

  window.deleteProject = function(id) {
    if (!isUnlocked) return;
    projects = projects.filter(p => p.id !== id);
    localStorage.setItem(KEYS.PROJECTS, JSON.stringify(projects));
    renderProjects();
    showToast('Project removed');
  };

  document.getElementById('addProjectBtn').addEventListener('click', () => {
    if (!isUnlocked) return;
    openModal(`
      <h3>Add New Project</h3>
      <div class="field"><label for="pTitle">Project Title</label><input id="pTitle" placeholder="e.g., AWS Serverless Image Resizer"></div>
      <div class="field"><label for="pProblem">Problem Statement</label><textarea id="pProblem" rows="2" placeholder="What challenge does it solve?"></textarea></div>
      <div class="field"><label for="pSolution">Solution</label><textarea id="pSolution" rows="3" placeholder="How did you build it?"></textarea></div>
      <div class="field"><label for="pTags">Tech Stack (comma-separated)</label><input id="pTags" placeholder="AWS Lambda, S3, Python"></div>
      <div class="field"><label for="pLink">GitHub or Live URL (optional)</label><input id="pLink" placeholder="https://github.com/..."></div>
      <div class="field"><label for="pImg">Screenshot Image (optional)</label><input id="pImg" type="file" accept="image/*"></div>
      <div class="modal-actions">
        <button type="button" class="btn ghost" onclick="closeModal()">Cancel</button>
        <button type="button" id="saveProjBtn" class="btn primary grad-bg">Add Project</button>
      </div>
    `);
    document.getElementById('saveProjBtn').addEventListener('click', async () => {
      const title = document.getElementById('pTitle').value.trim();
      const problem = document.getElementById('pProblem').value.trim();
      const solution = document.getElementById('pSolution').value.trim();
      const tags = document.getElementById('pTags').value.split(',').map(s => s.trim()).filter(Boolean);
      const link = document.getElementById('pLink').value.trim();
      const file = document.getElementById('pImg').files[0];

      if (!title || !problem || !solution) return showToast('Title, problem, and solution are required');
      const image = file ? await compressImage(file, 900, 0.8) : '';

      const newProj = {
        id: 'proj-' + Date.now(),
        title,
        problem,
        solution,
        tags: tags.length ? tags : ['Software'],
        link,
        image,
        custom: true
      };

      projects.unshift(newProj);
      localStorage.setItem(KEYS.PROJECTS, JSON.stringify(projects));
      if (window.PortfolioCloud) window.PortfolioCloud.syncProject(newProj).catch(() => {});
      renderProjects();
      closeModal();
      showToast('Project added!');
    });
  });

  // Certificates Rendering, Image Upload & Lightbox
  const certsGrid = document.getElementById('certsGrid');
  const statCerts = document.getElementById('statCerts');

  function renderCerts() {
    statCerts.textContent = certs.length;
    certsGrid.innerHTML = certs.map(c => `
      <article class="card">
        <div>
          ${c.image ? `<img class="card-thumb" src="${c.image}" alt="${c.title}" onclick="viewLightbox('${c.image}', '${c.title.replace(/'/g, "\\'")}')">` : ''}
          <span class="when">${c.date}</span>
          <h3>${c.title}</h3>
          <p>${c.issuer}</p>
        </div>
        ${isUnlocked ? `
          <div class="card-actions">
            <button type="button" class="btn ghost small" onclick="attachCertImage('${c.id}')">📷 ${c.image ? 'Change Image' : 'Add Image'}</button>
            ${c.custom ? `<button type="button" class="btn btn-danger small" onclick="deleteCert('${c.id}')">Delete</button>` : ''}
          </div>
        ` : ''}
      </article>
    `).join('');
  }

  window.viewLightbox = function(src, title) {
    openModal(`
      <h3>${title}</h3>
      <img class="lightbox-img" src="${src}" alt="${title}">
      <div class="modal-actions">
        <button type="button" class="btn primary grad-bg" onclick="closeModal()">Close</button>
      </div>
    `);
  };

  window.attachCertImage = function(id) {
    if (!isUnlocked) return;
    openModal(`
      <h3>Upload Certificate Image</h3>
      <div class="field"><label for="singleCertImg">Choose Image</label><input id="singleCertImg" type="file" accept="image/*"></div>
      <div class="modal-actions">
        <button type="button" class="btn ghost" onclick="closeModal()">Cancel</button>
        <button type="button" id="saveSingleCertImg" class="btn primary grad-bg">Save Image</button>
      </div>
    `);
    document.getElementById('saveSingleCertImg').addEventListener('click', async () => {
      const file = document.getElementById('singleCertImg').files[0];
      if (!file) return showToast('Select an image first');
      const dataUrl = await compressImage(file, 1000, 0.82);
      certs = certs.map(c => c.id === id ? { ...c, image: dataUrl } : c);
      localStorage.setItem(KEYS.CERTS, JSON.stringify(certs));
      renderCerts();
      closeModal();
      showToast('Certificate image saved');
    });
  };

  window.deleteCert = function(id) {
    if (!isUnlocked) return;
    certs = certs.filter(c => c.id !== id);
    localStorage.setItem(KEYS.CERTS, JSON.stringify(certs));
    renderCerts();
    showToast('Certificate removed');
  };

  document.getElementById('addCertBtn').addEventListener('click', () => {
    if (!isUnlocked) return;
    openModal(`
      <h3>Add New Certificate</h3>
      <div class="field"><label for="certTitle">Certificate / Achievement Title</label><input id="certTitle" placeholder="e.g., AWS Cloud Practitioner"></div>
      <div class="field"><label for="certIssuer">Issuing Organization</label><input id="certIssuer" placeholder="e.g., Amazon Web Services"></div>
      <div class="field"><label for="certDate">Date</label><input id="certDate" placeholder="e.g., Dec 2026"></div>
      <div class="field"><label for="certImgFile">Certificate Image</label><input id="certImgFile" type="file" accept="image/*"></div>
      <div class="modal-actions">
        <button type="button" class="btn ghost" onclick="closeModal()">Cancel</button>
        <button type="button" id="saveNewCertBtn" class="btn primary grad-bg">Add Certificate</button>
      </div>
    `);
    document.getElementById('saveNewCertBtn').addEventListener('click', async () => {
      const title = document.getElementById('certTitle').value.trim();
      const issuer = document.getElementById('certIssuer').value.trim();
      const date = document.getElementById('certDate').value.trim() || '2026';
      const file = document.getElementById('certImgFile').files[0];

      if (!title || !issuer) return showToast('Title and issuer are required');
      const image = file ? await compressImage(file, 1000, 0.82) : '';

      const newCert = {
        id: 'cert-' + Date.now(),
        title,
        issuer,
        date,
        image,
        custom: true
      };

      certs.unshift(newCert);
      localStorage.setItem(KEYS.CERTS, JSON.stringify(certs));
      if (window.PortfolioCloud) window.PortfolioCloud.syncCertificate(newCert).catch(() => {});
      renderCerts();
      closeModal();
      showToast('Certificate added!');
    });
  });

  // Skills Filter Tabs
  document.querySelectorAll('.filter-tabs .tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tabs .tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      document.querySelectorAll('#skillsGrid .card').forEach(card => {
        if (filter === 'all') {
          card.classList.remove('hidden');
        } else {
          const hasTag = card.querySelector(`.tag.${filter}`);
          card.classList.toggle('hidden', !hasTag);
        }
      });
    });
  });

  // Mobile Menu & Scroll Progress
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));

  const progress = document.getElementById('progress');
  const topBtn = document.getElementById('top');
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : '0%';
    topBtn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });

  // Initialize
  renderResume();
  updateOwnerUI();
});