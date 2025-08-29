import {
      getEvents, addEvent, removeEvent,
      getMembers, addMember, removeMember,
      getNews, addNews, removeNews,
      getProjects, addProject, removeProject,
      getResources, addResource, removeResource,
      getGallery, addImage, removeImage
    } from './data.js';

    const els = {
      eventsList: document.getElementById('events-list'),
      membersList: document.getElementById('members-list'),
      newsList: document.getElementById('news-list'),
      projectsList: document.getElementById('projects-list'),
      resourcesList: document.getElementById('resources-list'),
      galleryList: document.getElementById('gallery-list'),
      stats: {
        events: document.getElementById('stat-events'),
        members: document.getElementById('stat-members'),
        projects: document.getElementById('stat-projects'),
        upcoming: document.getElementById('upcoming-event')
      },
      toast: document.getElementById('toast'),
      lightbox: document.getElementById('lightbox'),
      lightboxContent: document.getElementById('lightbox-content'),
      lightboxClose: document.getElementById('lightbox-close')
    };

    function escapeHtmlWithDom(s) {
      const div = document.createElement('div');
      div.textContent = s == null ? '' : String(s);
      return div.innerHTML;
    }

    function formatDate(d) {
      if (!d) return '';
      try {
        const dt = new Date(d + 'T00:00:00');
        return dt.toLocaleDateString('fa-IR');
      } catch {
        return d;
      }
    }

    export function renderStats() {
      const evs = getEvents();
      const mbs = getMembers();
      const prj = getProjects();
      if (els.stats.events) els.stats.events.textContent = evs.length;
      if (els.stats.members) els.stats.members.textContent = mbs.length;
      if (els.stats.projects) els.stats.projects.textContent = prj.length;
      if (els.stats.upcoming) els.stats.upcoming.textContent = evs.length ? `${evs[0].title} — ${formatDate(evs[0].date)}` : '— رویدادی ثبت نشده است';
    }

    export function renderEvents() {
      const target = els.eventsList;
      if (!target) return;
      const events = getEvents();
      target.innerHTML = events.map(ev => `
        <article class="card surface" data-id="${ev.id}">
          <h3>${escapeHtmlWithDom(ev.title)}</h3>
          <p class="muted" style="font-size:0.9rem">${formatDate(ev.date)} · ${escapeHtmlWithDom(ev.place || '')}</p>
          <p>${escapeHtmlWithDom(ev.desc || '')}</p>
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn small" data-action="view-event" data-id="${ev.id}">جزئیات</button>
            <button class="btn small btn-outline" data-action="delete-event" data-id="${ev.id}">حذف</button>
          </div>
        </article>
      `).join('') || '<p class="muted">هیچ رویدادی ثبت نشده است.</p>';
    }

    export function renderMembers() {
      const target = els.membersList;
      if (!target) return;
      const members = getMembers();
      target.innerHTML = members.map(m => `
        <article class="card surface" data-id="${m.id}">
          <h3>${escapeHtmlWithDom(m.name)}</h3>
          <p class="muted" style="font-size:0.9rem">${escapeHtmlWithDom(m.role || '')}</p>
          <p>${escapeHtmlWithDom(m.bio || '')}</p>
          <div style="margin-top:10px">
            <button class="btn small btn-outline" data-action="del-member" data-id="${m.id}">حذف</button>
          </div>
        </article>
      `).join('') || '<p class="muted">هیچ عضوی ثبت نشده است.</p>';
    }

    export function renderNews() {
      const target = els.newsList;
      if (!target) return;
      const items = getNews();
      target.innerHTML = items.map(n => `
        <article class="card surface" data-id="${n.id}">
          <h3>${escapeHtmlWithDom(n.title)}</h3>
          <p class="muted" style="font-size:0.85rem">${formatDate(n.date)}</p>
          <p>${escapeHtmlWithDom(n.summary || '')}</p>
          <div style="margin-top:10px;display:flex;gap:8px;">
            <button class="btn small" data-action="view-news" data-id="${n.id}">مشاهده کامل</button>
            <button class="btn small btn-outline" data-action="delete-news" data-id="${n.id}">حذف</button>
          </div>
        </article>
      `).join('') || '<p class="muted">هیچ خبری ثبت نشده است.</p>';
    }

    export function renderProjects() {
      const target = els.projectsList;
      if (!target) return;
      const items = getProjects();
      target.innerHTML = items.map(p => `
        <article class="card surface" data-id="${p.id}">
          <h3>${escapeHtmlWithDom(p.title)}</h3>
          <p class="muted">${escapeHtmlWithDom(p.team || '')}</p>
          <p>${escapeHtmlWithDom(p.summary || '')}</p>
          <div style="margin-top:10px;display:flex;gap:8px;">
            <button class="btn small" data-action="view-project" data-id="${p.id}">جزئیات</button>
            <button class="btn small btn-outline" data-action="delete-project" data-id="${p.id}">حذف</button>
          </div>
        </article>
      `).join('') || '<p class="muted">هنوز پروژه‌ای ثبت نشده است.</p>';
    }

    export function renderResources() {
      const target = els.resourcesList;
      if (!target) return;
      const items = getResources();
      target.innerHTML = items.map(r => `
        <article class="card surface" data-id="${r.id}">
          <h3>${escapeHtmlWithDom(r.title)}</h3>
          <p class="muted">${escapeHtmlWithDom(r.type || '')}</p>
          <p><a class="link" href="${escapeHtmlWithDom(r.link || '#')}" target="_blank" rel="noreferrer noopener">${escapeHtmlWithDom(r.link || '')}</a></p>
          <div style="margin-top:8px">
            <button class="btn small btn-outline" data-action="delete-resource" data-id="${r.id}">حذف</button>
          </div>
        </article>
      `).join('') || '<p class="muted">منبعی ثبت نشده است.</p>';
    }

    export function renderGallery() {
      const target = els.galleryList;
      if (!target) return;
      const items = getGallery();
      target.innerHTML = items.map(img => `
        <div class="gallery-item card surface" data-id="${img.id}">
          <img src="${escapeHtmlWithDom(img.url)}" alt="${escapeHtmlWithDom(img.title || 'تصویر')}" loading="lazy" />
          <div class="gallery-caption">${escapeHtmlWithDom(img.title || '')}</div>
          <div style="margin-top:8px;display:flex;gap:8px;">
            <button class="btn small" data-action="open-image" data-id="${img.id}">مشاهده</button>
            <button class="btn small btn-outline" data-action="delete-image" data-id="${img.id}">حذف</button>
          </div>
        </div>
      `).join('') || '<p class="muted">تصویری ثبت نشده است.</p>';
    }

    /* UI binding */
    export function bindUI() {
      // Events delegation helper
      function delegate(listEl, handler) {
        if (!listEl) return;
        listEl.addEventListener('click', (e) => {
          const btn = e.target.closest('button');
          if (!btn) return;
          handler(btn, e);
        });
      }

      delegate(els.eventsList, (btn) => {
        const action = btn.dataset.action;
        const id = btn.dataset.id;
        if (action === 'delete-event') {
          removeEvent(id);
          renderEvents(); renderStats();
          showToast('رویداد حذف شد.');
        } else if (action === 'view-event') {
          const ev = getEvents().find(x => x.id === id);
          if (ev) openLightbox(`<h3>${escapeHtmlWithDom(ev.title)}</h3><p class="muted">${formatDate(ev.date)} · ${escapeHtmlWithDom(ev.place || '')}</p><p>${escapeHtmlWithDom(ev.desc || '')}</p>`);
        }
      });

      delegate(els.membersList, (btn) => {
        if (btn.dataset.action === 'del-member') {
          removeMember(btn.dataset.id);
          renderMembers(); renderStats();
          showToast('عضو حذف شد.');
        }
      });

      delegate(els.newsList, (btn) => {
        const action = btn.dataset.action;
        const id = btn.dataset.id;
        if (action === 'delete-news') {
          removeNews(id);
          renderNews();
          showToast('خبر حذف شد.');
        } else if (action === 'view-news') {
          const n = getNews().find(x => x.id === id);
          if (n) openLightbox(`<h3>${escapeHtmlWithDom(n.title)}</h3><p class="muted">${formatDate(n.date)}</p><div>${escapeHtmlWithDom(n.content || n.summary || '')}</div>`);
        }
      });

      delegate(els.projectsList, (btn) => {
        if (btn.dataset.action === 'delete-project') {
          removeProject(btn.dataset.id);
          renderProjects(); renderStats();
          showToast('پروژه حذف شد.');
        } else if (btn.dataset.action === 'view-project') {
          const p = getProjects().find(x => x.id === btn.dataset.id);
          if (p) openLightbox(`<h3>${escapeHtmlWithDom(p.title)}</h3><p class="muted">${escapeHtmlWithDom(p.team || '')}</p><p>${escapeHtmlWithDom(p.summary || '')}</p>`);
        }
      });

      delegate(els.resourcesList, (btn) => {
        if (btn.dataset.action === 'delete-resource') {
          removeResource(btn.dataset.id);
          renderResources();
          showToast('منبع حذف شد.');
        }
      });

      delegate(els.galleryList, (btn) => {
        const action = btn.dataset.action;
        const id = btn.dataset.id;
        if (action === 'delete-image') {
          removeImage(id);
          renderGallery();
          showToast('تصویر حذف شد.');
        } else if (action === 'open-image') {
          const it = getGallery().find(x => x.id === id);
          if (it) openLightbox(`<img src="${escapeHtmlWithDom(it.url)}" alt="${escapeHtmlWithDom(it.title || '')}" style="max-width:100%;border-radius:8px" />`);
        }
      });

      // Modals
      const eventForm = document.getElementById('event-form');
      const memberForm = document.getElementById('member-form');
      const newsForm = document.getElementById('news-form');
      const projectForm = document.getElementById('project-form');
      const resourceForm = document.getElementById('resource-form');
      const imageForm = document.getElementById('image-form');

      const addEventBtn = document.getElementById('add-event-btn');
      if (addEventBtn) addEventBtn.addEventListener('click', () => openModal(eventForm));
      const closeEventBtn = document.getElementById('close-event-form');
      if (closeEventBtn) closeEventBtn.addEventListener('click', () => closeModal(eventForm));
      if (eventForm) eventForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(eventForm);
        addEvent({ title: fd.get('title'), date: fd.get('date'), place: fd.get('place'), desc: fd.get('desc') });
        renderEvents(); renderStats();
        closeModal(eventForm);
        showToast('رویداد افزوده شد.');
        eventForm.reset();
      });

      const addMemberBtn = document.getElementById('add-member-btn');
      if (addMemberBtn) addMemberBtn.addEventListener('click', () => openModal(memberForm));
      const closeMemberBtn = document.getElementById('close-member-form');
      if (closeMemberBtn) closeMemberBtn.addEventListener('click', () => closeModal(memberForm));
      if (memberForm) memberForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(memberForm);
        addMember({ name: fd.get('name'), role: fd.get('role'), bio: fd.get('bio') });
        renderMembers(); renderStats();
        closeModal(memberForm);
        showToast('عضو جدید ثبت شد.');
        memberForm.reset();
      });

      const addNewsBtn = document.getElementById('add-news-btn');
      if (addNewsBtn) addNewsBtn.addEventListener('click', () => openModal(newsForm));
      const closeNewsBtn = document.getElementById('close-news-form');
      if (closeNewsBtn) closeNewsBtn.addEventListener('click', () => closeModal(newsForm));
      if (newsForm) newsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(newsForm);
        addNews({ title: fd.get('title'), date: fd.get('date'), summary: fd.get('summary'), content: fd.get('content') });
        renderNews();
        closeModal(newsForm);
        showToast('خبر افزوده شد.');
        newsForm.reset();
      });

      const addProjectBtn = document.getElementById('add-project-btn');
      if (addProjectBtn) addProjectBtn.addEventListener('click', () => openModal(projectForm));
      const closeProjectBtn = document.getElementById('close-project-form');
      if (closeProjectBtn) closeProjectBtn.addEventListener('click', () => closeModal(projectForm));
      if (projectForm) projectForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(projectForm);
        addProject({ title: fd.get('title'), team: fd.get('team'), summary: fd.get('summary') });
        renderProjects(); renderStats();
        closeModal(projectForm);
        showToast('پروژه ثبت شد.');
        projectForm.reset();
      });

      const addResourceBtn = document.getElementById('add-resource-btn');
      if (addResourceBtn) addResourceBtn.addEventListener('click', () => openModal(resourceForm));
      const closeResourceBtn = document.getElementById('close-resource-form');
      if (closeResourceBtn) closeResourceBtn.addEventListener('click', () => closeModal(resourceForm));
      if (resourceForm) resourceForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(resourceForm);
        addResource({ title: fd.get('title'), type: fd.get('type'), link: fd.get('link') });
        renderResources();
        closeModal(resourceForm);
        showToast('منبع افزوده شد.');
        resourceForm.reset();
      });

      const addImageBtn = document.getElementById('add-image-btn');
      if (addImageBtn) addImageBtn.addEventListener('click', () => openModal(imageForm));
      const closeImageBtn = document.getElementById('close-image-form');
      if (closeImageBtn) closeImageBtn.addEventListener('click', () => closeModal(imageForm));
      if (imageForm) imageForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(imageForm);
        addImage({ title: fd.get('title'), url: fd.get('url') });
        renderGallery();
        closeModal(imageForm);
        showToast('تصویر افزوده شد.');
        imageForm.reset();
      });

      const contactForm = document.getElementById('contact-form');
      if (contactForm) contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('پیام شما دریافت شد. متشکریم!');
        contactForm.reset();
      });

      // Nav toggle
      const navToggle = document.getElementById('nav-toggle');
      if (navToggle) navToggle.addEventListener('click', () => {
        const nav = document.getElementById('main-nav');
        if (!nav) return;
        if (getComputedStyle(nav).display === 'flex') {
          nav.style.display = 'none';
        } else {
          nav.style.display = 'flex';
          nav.style.flexDirection = 'column';
        }
      });

      // Global search
      const searchInput = document.getElementById('global-search');
      const searchClear = document.getElementById('search-clear');
      let searchTimer = null;
      if (searchInput) {
        searchInput.addEventListener('input', () => {
          clearTimeout(searchTimer);
          searchTimer = setTimeout(() => performSearch(searchInput.value.trim()), 300);
        });
      }
      if (searchClear) searchClear.addEventListener('click', () => { if (searchInput) { searchInput.value=''; performSearch(''); } });

      // Lightbox close
      if (els.lightboxClose) els.lightboxClose.addEventListener('click', closeLightbox);
      if (els.lightbox) els.lightbox.addEventListener('click', (e) => { if (e.target === els.lightbox) closeLightbox(); });

      // Close modals and lightbox on Esc
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          document.querySelectorAll('.modal').forEach(m => closeModal(m));
          closeLightbox();
        }
      });
    }

    /* Modal helpers */
    function openModal(el) {
      if (!el) return;
      el.classList.remove('hidden');
      el.setAttribute('aria-hidden', 'false');
    }
    function closeModal(el) {
      if (!el) return;
      el.classList.add('hidden');
      el.setAttribute('aria-hidden', 'true');
    }

    /* Toast */
    let toastTimeout = null;
    export function showToast(message, timeout = 3500) {
      const t = els.toast;
      if (!t) return;
      t.textContent = message;
      t.classList.remove('hidden');
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => t.classList.add('hidden'), timeout);
    }

    /* Lightbox */
    function openLightbox(html) {
      if (!els.lightbox) return;
      els.lightboxContent.innerHTML = html;
      els.lightbox.classList.remove('hidden');
      els.lightbox.setAttribute('aria-hidden', 'false');
    }
    function closeLightbox() {
      if (!els.lightbox) return;
      els.lightbox.classList.add('hidden');
      els.lightbox.setAttribute('aria-hidden', 'true');
      els.lightboxContent.innerHTML = '';
    }

    /* Search across content (uses current render functions via imports in app.js) */
    function performSearch(q) {
      // to avoid circular dependency we query data directly and update lists minimally here
      const ql = (q || '').toLowerCase();
      if (!q) {
        // re-render all via app.js entry
        document.dispatchEvent(new CustomEvent('render-all'));
        showToast('جستجو پاک شد.', 1200);
        return;
      }

      const newsHits = getNews().filter(n => (n.title + ' ' + (n.summary||'') + ' ' + (n.content||'')).toLowerCase().includes(ql));
      const eventHits = getEvents().filter(e => (e.title + ' ' + (e.desc||'') + ' ' + (e.place||'')).toLowerCase().includes(ql));
      const projectHits = getProjects().filter(p => (p.title + ' ' + (p.team||'') + ' ' + (p.summary||'')).toLowerCase().includes(ql));

      if (els.newsList) els.newsList.innerHTML = newsHits.length ? newsHits.map(n => `<article class="card surface"><h3>${escapeHtmlWithDom(n.title)}</h3><p class="muted">${formatDate(n.date)}</p><p>${escapeHtmlWithDom(n.summary||'')}</p></article>`).join('') : '<p class="muted">موردی یافت نشد.</p>';
      if (els.eventsList) els.eventsList.innerHTML = eventHits.length ? eventHits.map(e => `<article class="card surface"><h3>${escapeHtmlWithDom(e.title)}</h3><p class="muted">${formatDate(e.date)} · ${escapeHtmlWithDom(e.place||'')}</p><p>${escapeHtmlWithDom(e.desc||'')}</p></article>`).join('') : '<p class="muted">موردی یافت نشد.</p>';
      if (els.projectsList) els.projectsList.innerHTML = projectHits.length ? projectHits.map(p => `<article class="card surface"><h3>${escapeHtmlWithDom(p.title)}</h3><p class="muted">${escapeHtmlWithDom(p.team||'')}</p><p>${escapeHtmlWithDom(p.summary||'')}</p></article>`).join('') : '<p class="muted">موردی یافت نشد.</p>';

      showToast(`نتایج جستجو برای «${q}» نمایش داده شد.`, 1800);
    }

    export function renderAll() {
      renderStats();
      renderEvents();
      renderMembers();
      renderNews();
      renderProjects();
      renderResources();
      renderGallery();
    }
