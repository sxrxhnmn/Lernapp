/* =====================================================================
 * Ratio Legis — Hauptlogik (Editorial Dashboard, Kalender, 6 Bereiche,
 * Abfragemodus für Karteikarten & universeller Notizbuch-Export)
 * ===================================================================== */
(function () {
  const EVENT_TYPES = ['Klausur', 'Vorlesung', 'Hausarbeit', 'Sonstiges'];

  let state = createEmptyState();
  let view = { name: 'home', areaId: null, subjectId: null, tab: 'karteikarten', folderId: 'all' };
  let navHistory = [];
  let calDate = new Date();
  let selectedDateStr = todayIso();
  let eventTypeFilter = 'Alle';
  let cdInterval = null;

  // Karteikarten-Abfragemodus State
  let quizActive = false;
  let quizQueue = [];
  let quizIndex = 0;
  let quizFlipped = false;
  let quizStats = { perfect: 0, unsure: 0, again: 0 };
  let quizFilter = 'all'; // all | open
  let quizShuffle = false;

  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function createEmptyState() {
    return {
      updatedAt: Date.now(),
      customAreas: [],
      customSubjects: [],
      events: [],
      todos: [],
      data: {}, // { [subjectId]: { karteikarten:[], schemata:[], definitionen:[], streits:[], folders:[], files:[], notebooks:[] } }
      settings: {
        applePencilMode: true,
        widthSlots: [1.5, 3.0, 5.5],
        defaultFont: 'Bubblegum Sans',
        customFonts: [],
        savedColors: ['#232A24', '#4F6E57', '#A87C7A', '#6B859E', '#3A5FCD', '#C0392B', '#E7D36C']
      }
    };
  }
  function allAreas() { return [...window.RL_AREAS, ...(state.customAreas || [])]; }
  function allSubjects() { return [...window.RL_SUBJECTS, ...(state.customSubjects || [])]; }
  function getArea(id) { return allAreas().find((a) => a.id === id); }
  function getSubject(id) { return allSubjects().find((s) => s.id === id); }
  const COVER_THEMES = [
    { id: 'salbei', label: 'Salbei' },
    { id: 'tannengrun', label: 'Tannengrün' },
    { id: 'leinen', label: 'Hafer-Leinen' },
    { id: 'terrakotta', label: 'Altrosa' },
    { id: 'schiefer', label: 'Schieferblau' }
  ];

  function defaultCoverForSubject(id) {
    const sub = getSubject(id);
    if (!sub) return 'salbei';
    if (sub.areaId === 'strafrecht') return 'terrakotta';
    if (sub.areaId === 'oeffentliches') return 'schiefer';
    if (sub.areaId === 'schwerpunkt') return 'leinen';
    return 'salbei';
  }

  function ensureSubjectData(id) {
    const sub = getSubject(id);
    if (!state.data[id]) {
      state.data[id] = {
        karteikarten: [], schemata: [], definitionen: [], streits: [],
        folders: [{ id: 'f_default', name: 'Allgemein' }],
        files: [],
        notebooks: [{
          id: 'nb_' + id,
          title: sub ? sub.title : 'Notizbuch',
          cover: defaultCoverForSubject(id),
          pages: [{ id: 'p_1', template: 'liniert_karo', size: 'a4_p', strokes: [], texts: [] }]
        }]
      };
    }
    return state.data[id];
  }
  function save() { window.RLSync.saveStateDebounced(state, 700); }
  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function navigate(next, push = true) {
    if (push) navHistory.push({ ...view });
    view = { ...view, ...next };
    quizActive = false;
    quizFlipped = false;
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  function goBack() {
    if (navHistory.length) {
      view = navHistory.pop();
      quizActive = false;
      quizFlipped = false;
      render();
    } else {
      navigate({ name: 'home', areaId: null, subjectId: null }, false);
    }
  }

  function renderHeaderControls() {
    document.getElementById('backBtn').classList.toggle('hidden', view.name === 'home');
  }

  /* --- Countdown (only visible when at least one upcoming event exists) --- */
  function renderCountdownHtml() {
    const now = Date.now();
    const upcoming = (state.events || [])
      .filter((ev) => new Date(`${ev.date}T00:00:00`).getTime() + 86400000 > now)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 4);
    if (!upcoming.length) return '';
    return `<div class="countdown-strip" id="countdownStrip">${upcoming.map((ev) => {
      const target = new Date(`${ev.date}T00:00:00`).getTime();
      const ref = ev.scopeType === 'subject' ? getSubject(ev.scopeId)?.title : getArea(ev.scopeId)?.title;
      return `<div class="countdown-card">
        <span class="cd-badge">${esc(ev.type || 'Klausur')}</span>
        <div class="cd-title">${esc(ev.title)}</div>
        <div class="cd-meta">${esc(ev.date)}${ref ? ' · ' + esc(ref) : ''}</div>
        <div class="cd-timer" data-target="${target}">${formatRemaining(target - now)}</div>
      </div>`;
    }).join('')}</div>`;
  }
  function formatRemaining(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${d}T ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(sec).padStart(2, '0')}s`;
  }
  function startCountdownTick() {
    clearInterval(cdInterval);
    cdInterval = setInterval(() => {
      document.querySelectorAll('.cd-timer[data-target]').forEach((el) => {
        el.textContent = formatRemaining(Number(el.dataset.target) - Date.now());
      });
    }, 1000);
  }

  /* --- Home View --- */
  function renderHome() {
    const main = document.getElementById('appMain');
    const areas = allAreas();
    const year = calDate.getFullYear();
    const month = calDate.getMonth();
    const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const monthName = calDate.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
    const todayPretty = new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const filteredEvents = (state.events || []).filter((e) => eventTypeFilter === 'Alle' || e.type === eventTypeFilter);

    let calCells = '';
    for (let i = 0; i < firstDay; i++) calCells += `<div class="cal-day empty"></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const evs = filteredEvents.filter((e) => e.date === iso);
      const cls = `cal-day${iso === todayIso() ? ' today' : ''}${iso === selectedDateStr ? ' selected' : ''}`;
      calCells += `<div class="${cls}" data-date="${iso}">
        <span class="cal-day-num">${d}</span>
        <div class="cal-dots">${evs.map(() => `<span class="cal-dot"></span>`).join('')}</div>
      </div>`;
    }

    const dayEvents = filteredEvents.filter((e) => e.date === selectedDateStr);
    const openTodos = (state.todos || []).filter((t) => !t.done).length;
    const roman = ['I', 'II', 'III', 'IV', 'V', 'VI'];

    main.innerHTML = `
      <div class="home-date-bar">
        <span class="home-date-text">${esc(todayPretty)}</span>
        <span class="home-date-sep">·</span>
        <span class="home-date-sub">Erstes Juristisches Staatsexamen</span>
      </div>

      ${renderCountdownHtml()}

      <div class="section-label">Rechtsgebiete</div>
      <div class="areas-grid">
        ${areas.map((a, idx) => {
          const cnt = allSubjects().filter((s) => s.areaId === a.id).length;
          return `<button class="area-card" data-area="${esc(a.id)}" style="--card-bg:${a.bg};--card-ink:${a.text};--card-border:${a.border}">
            <div class="area-card-top">
              <span class="area-roman">${roman[idx] || idx + 1}</span>
              <span class="area-arrow">→</span>
            </div>
            <div class="area-card-title">${esc(a.title)}</div>
            <div class="area-card-sub">${esc(a.subtitle)}</div>
            <div class="area-card-foot">${cnt} Teilgebiete</div>
          </button>`;
        }).join('')}
      </div>

      <div class="section-label">Planung & Tagesfokus</div>
      <div class="dash-grid">
        <section class="panel">
          <div class="panel-head">
            <div>
              <div class="panel-kicker">Examenskalender</div>
              <h2>${esc(monthName)}</h2>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
              <select id="eventFilterSel" class="pill-btn">
                <option value="Alle">Alle Terminarten</option>
                ${EVENT_TYPES.map((t) => `<option value="${t}" ${eventTypeFilter === t ? 'selected' : ''}>${t}</option>`).join('')}
              </select>
              <button class="pill-btn cal-nav-btn" id="calPrev" aria-label="Vorheriger Monat">‹</button>
              <button class="pill-btn cal-nav-btn" id="calNext" aria-label="Nächster Monat">›</button>
              <button class="primary-btn" id="addEventBtn">+ Termin</button>
            </div>
          </div>
          <div class="cal-weekdays"><div>Mo</div><div>Di</div><div>Mi</div><div>Do</div><div>Fr</div><div>Sa</div><div>So</div></div>
          <div class="cal-days">${calCells}</div>
          <div class="cal-day-detail">
            <div class="cal-detail-head">Termine am ${esc(selectedDateStr)}</div>
            ${dayEvents.length ? dayEvents.map((e) => `
              <div class="event-row">
                <div><strong>${esc(e.title)}</strong> <span class="cd-badge" style="margin:0 0 0 6px">${esc(e.type)}</span></div>
                <button class="ghost-btn" data-del-ev="${esc(e.id)}">Löschen</button>
              </div>`).join('') : '<div class="empty-note">Keine Termine an diesem Tag.</div>'}
          </div>
        </section>

        <section class="panel">
          <div class="panel-head">
            <div>
              <div class="panel-kicker">Aufgaben</div>
              <h2>Lern-To-Do-Liste</h2>
            </div>
            <span class="count-pill">${openTodos} offen</span>
          </div>
          <form class="todo-form" id="todoForm">
            <input id="todoInput" placeholder="Neue Lernaufgabe eintragen…" required>
            <button class="primary-btn" type="submit">+</button>
          </form>
          <div class="todo-list">
            ${(state.todos || []).length ? state.todos.map((t) => `
              <div class="todo-row ${t.done ? 'done' : ''}">
                <input type="checkbox" data-toggle-todo="${esc(t.id)}" ${t.done ? 'checked' : ''}>
                <span style="flex:1">${esc(t.title)}</span>
                <button class="icon-del-btn" data-del-todo="${esc(t.id)}" aria-label="Aufgabe löschen">×</button>
              </div>`).join('') : '<div class="empty-note">Noch keine Aufgaben eingetragen.</div>'}
          </div>
        </section>
      </div>
    `;

    main.querySelectorAll('[data-area]').forEach((b) => {
      b.onclick = () => navigate({ name: 'area', areaId: b.dataset.area });
    });
    main.querySelectorAll('[data-date]').forEach((c) => {
      c.onclick = () => { selectedDateStr = c.dataset.date; render(); };
    });
    document.getElementById('calPrev').onclick = () => { calDate.setMonth(calDate.getMonth() - 1); render(); };
    document.getElementById('calNext').onclick = () => { calDate.setMonth(calDate.getMonth() + 1); render(); };
    document.getElementById('eventFilterSel').onchange = (e) => { eventTypeFilter = e.target.value; render(); };
    document.getElementById('addEventBtn').onclick = () => openEventModal(selectedDateStr);
    main.querySelectorAll('[data-del-ev]').forEach((b) => {
      b.onclick = () => { state.events = state.events.filter((e) => e.id !== b.dataset.delEv); save(); render(); };
    });
    document.getElementById('todoForm').onsubmit = (e) => {
      e.preventDefault();
      const val = document.getElementById('todoInput').value.trim();
      if (!val) return;
      state.todos.unshift({ id: 'td_' + Date.now(), title: val, done: false });
      save(); render();
    };
    main.querySelectorAll('[data-toggle-todo]').forEach((cb) => {
      cb.onchange = () => {
        const t = state.todos.find((x) => x.id === cb.dataset.toggleTodo);
        if (t) { t.done = cb.checked; save(); render(); }
      };
    });
    main.querySelectorAll('[data-del-todo]').forEach((b) => {
      b.onclick = () => { state.todos = state.todos.filter((t) => t.id !== b.dataset.delTodo); save(); render(); };
    });
    startCountdownTick();
  }

  /* --- Area View (Subfields — komplett ohne unnötige Zähl-Beschreibungen) --- */
  function renderArea() {
    const area = getArea(view.areaId);
    const subs = allSubjects().filter((s) => s.areaId === view.areaId);

    const main = document.getElementById('appMain');
    main.innerHTML = `
      <div class="breadcrumb"><button id="bcHome">Startseite</button> <span>/</span> <span>${esc(area.title)}</span></div>
      <div class="page-head page-head-ruled">
        <div>
          <div class="panel-kicker">Rechtsgebiet</div>
          <h1>${esc(area.title)}</h1>
          <div class="page-sub">${esc(area.subtitle)}</div>
        </div>
        <button class="primary-btn" id="addCustomSubjectBtn">+ Eigenes Rechtsgebiet hinzufügen</button>
      </div>
      <div class="subjects-grid">
        ${subs.map((s, idx) => `
          <div class="subject-card" data-sub="${esc(s.id)}">
            <div class="subject-card-top">
              <span class="subject-index">${String(idx + 1).padStart(2, '0')}</span>
              <span class="subject-arrow">→</span>
            </div>
            <h3>${esc(s.title)}</h3>
            <div class="subject-desc">${esc(s.desc)}</div>
          </div>
        `).join('')}
      </div>
    `;
    document.getElementById('bcHome').onclick = () => navigate({ name: 'home' });
    document.getElementById('addCustomSubjectBtn').onclick = () => {
      const title = prompt('Name des neuen Rechtsgebiets / Schwerpunkts:');
      if (!title) return;
      const desc = prompt('Kurze Beschreibung / §§-Normen (optional):') || 'Eigenes Rechtsgebiet';
      state.customSubjects.push({ id: 'cs_' + Date.now(), areaId: view.areaId, title, desc });
      save(); render();
    };
    main.querySelectorAll('[data-sub]').forEach((el) => {
      el.onclick = () => navigate({ name: 'subject', subjectId: el.dataset.sub, tab: 'karteikarten' });
    });
  }

  /* --- Subject View (6 Workspaces) --- */
  const WS_ICONS = {
    karteikarten: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2.5"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
    schemata: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>',
    definitionen: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    streits: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M3 14l2-7 2 7a2 2 0 0 1-4 0z"/><path d="M17 14l2-7 2 7a2 2 0 0 1-4 0z"/></svg>',
    dateien: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
    notizbuch: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>'
  };

  function renderSubject() {
    const sub = getSubject(view.subjectId);
    const area = getArea(sub.areaId);
    const d = ensureSubjectData(sub.id);
    const tabs = [
      { id: 'karteikarten', label: 'Karteikarten', count: d.karteikarten.length },
      { id: 'schemata', label: 'Schemata', count: d.schemata.length },
      { id: 'definitionen', label: 'Definitionen', count: d.definitionen.length },
      { id: 'streits', label: 'Probleme / Meinungsstreits', count: d.streits.length },
      { id: 'dateien', label: 'Dateien & Ordner', count: d.files.length },
      { id: 'notizbuch', label: 'Notizbuch', count: d.notebooks.length }
    ];

    const main = document.getElementById('appMain');
    main.innerHTML = `
      <div class="breadcrumb">
        <button id="bcHome">Startseite</button> <span>/</span>
        <button id="bcArea">${esc(area.title)}</button> <span>/</span>
        <span>${esc(sub.title)}</span>
      </div>
      <div class="page-head page-head-ruled">
        <div>
          <div class="panel-kicker">${esc(area.title)}</div>
          <h1>${esc(sub.title)}</h1>
          <div class="page-sub">${esc(sub.desc)}</div>
        </div>
      </div>
      <div class="ws-grid">
        ${tabs.map((t) => `<button class="ws-card ${view.tab === t.id ? 'active' : ''}" data-tab="${t.id}">
          <div class="ws-card-top">
            <span class="ws-icon">${WS_ICONS[t.id] || ''}</span>
            <span class="ws-count">${t.count}</span>
          </div>
          <h4>${esc(t.label)}</h4>
        </button>`).join('')}
      </div>
      <div class="panel" id="wsContent"></div>
    `;
    document.getElementById('bcHome').onclick = () => navigate({ name: 'home' });
    document.getElementById('bcArea').onclick = () => navigate({ name: 'area', areaId: area.id });
    main.querySelectorAll('[data-tab]').forEach((b) => {
      b.onclick = () => navigate({ name: 'subject', subjectId: sub.id, tab: b.dataset.tab }, false);
    });

    const box = document.getElementById('wsContent');
    if (view.tab === 'karteikarten') renderFlashcardsTab(box, d);
    else if (view.tab === 'schemata' || view.tab === 'definitionen' || view.tab === 'streits') renderEntriesTab(box, d, view.tab);
    else if (view.tab === 'dateien') renderFilesTab(box, d);
    else if (view.tab === 'notizbuch') renderNotebooksTab(box, d);
  }

  /* --- Karteikarten: Übersicht & dedizierter Abfragemodus (Vorder- & Rückseite 100 % zuverlässig) --- */
  function startQuiz(d, modeFilter = 'all', shuffle = false) {
    quizFilter = modeFilter;
    quizShuffle = shuffle;
    let pool = [...d.karteikarten];
    if (modeFilter === 'open') {
      pool = pool.filter((c) => c.status !== 'perfect');
    }
    if (!pool.length) {
      alert(modeFilter === 'open' ? 'Alle Karteikarten sind bereits als „Perfekt gelernt“ markiert!' : 'Bitte lege zuerst mindestens eine Karteikarte an.');
      return;
    }
    if (shuffle) {
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
    }
    quizQueue = pool.map((c) => c.id);
    quizIndex = 0;
    quizFlipped = false;
    quizStats = { perfect: 0, unsure: 0, again: 0 };
    quizActive = true;
    render();
  }

  function statusLabel(st) {
    if (st === 'perfect') return 'Perfekt gelernt';
    if (st === 'unsure') return 'Unsicher';
    if (st === 'again') return 'Nochmal üben';
    return 'Neu';
  }

  function renderFlashcardsTab(box, d) {
    const cards = d.karteikarten;
    const openCount = cards.filter((c) => c.status !== 'perfect').length;

    if (quizActive) {
      const done = quizIndex >= quizQueue.length;
      if (done) {
        box.innerHTML = `
          <div class="panel-head">
            <div>
              <div class="panel-kicker">Abfragemodus</div>
              <h2>Runde abgeschlossen</h2>
            </div>
            <button class="ghost-btn" id="exitQuizBtn">Zur Übersicht</button>
          </div>
          <div class="quiz-summary">
            <div class="quiz-summary-grid">
              <div class="qs-box ok"><strong>${quizStats.perfect}</strong><span>Perfekt gelernt</span></div>
              <div class="qs-box mid"><strong>${quizStats.unsure}</strong><span>Unsicher</span></div>
              <div class="qs-box warn"><strong>${quizStats.again}</strong><span>Wiederholt</span></div>
            </div>
            <div class="study-controls" style="margin-top:22px">
              <button class="primary-btn" id="restartQuizBtn">Neue Abfragerunde</button>
              <button class="pill-btn" id="restartOpenBtn">Nur offene Karten (${openCount})</button>
              <button class="ghost-btn" id="backToListBtn">Alle Karteikarten</button>
            </div>
          </div>
        `;
        document.getElementById('exitQuizBtn').onclick = () => { quizActive = false; render(); };
        document.getElementById('backToListBtn').onclick = () => { quizActive = false; render(); };
        document.getElementById('restartQuizBtn').onclick = () => startQuiz(d, 'all', quizShuffle);
        document.getElementById('restartOpenBtn').onclick = () => startQuiz(d, 'open', quizShuffle);
        return;
      }

      const cardId = quizQueue[quizIndex];
      const card = cards.find((c) => c.id === cardId);
      if (!card) {
        quizIndex++;
        render();
        return;
      }
      const pct = Math.round(((quizIndex + 1) / quizQueue.length) * 100);
      const imgSide = card.imageSide || 'front'; // kompatibel mit bestehenden Karten

      box.innerHTML = `
        <div class="panel-head">
          <div>
            <div class="panel-kicker">Abfragemodus · Karte ${quizIndex + 1} von ${quizQueue.length}</div>
            <h2>Aktive Abfrage</h2>
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <button class="ghost-btn" id="exitQuizBtn">Beenden</button>
          </div>
        </div>
        <div class="quiz-progress"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>

        <div class="study-stage">
          <div class="fc-card ${quizFlipped ? 'is-back' : 'is-front'}" id="quizCard" role="button" tabindex="0" aria-label="Karteikarte umdrehen">
            ${!quizFlipped ? `
              <div class="fc-side fc-front">
                <div class="fc-side-tag">Vorderseite · Frage</div>
                <div class="fc-front-text">${esc(card.front)}</div>
                ${card.image && imgSide === 'front' ? `<img class="entry-img fc-img" src="${card.image}" alt="Vorderseite">` : ''}
                <div class="fc-hint">Tippe auf die Karte oder unten auf „Umdrehen“</div>
              </div>
            ` : `
              <div class="fc-side fc-back">
                <div class="fc-side-tag fc-tag-back">Rückseite · Antwort</div>
                <div class="fc-back-q">${esc(card.front)}</div>
                <div class="fc-divider"></div>
                <div class="fc-back-text">${esc(card.back || '—')}</div>
                ${card.image && imgSide === 'back' ? `<img class="entry-img fc-img" src="${card.image}" alt="Rückseite">` : ''}
              </div>
            `}
          </div>

          <div class="study-controls">
            <button class="ghost-btn" id="quizPrevBtn" ${quizIndex === 0 ? 'disabled' : ''}>‹ Zurück</button>
            <button class="pill-btn" id="quizFlipBtn">${quizFlipped ? '↺ Vorderseite zeigen' : '↺ Antwort aufdecken'}</button>
            <button class="ghost-btn" id="quizNextBtn">Überspringen ›</button>
          </div>

          ${quizFlipped ? `
            <div class="quiz-rate-row">
              <button class="rate-btn rate-again" data-rate="again">Nicht gewusst <span>(kommt nochmal)</span></button>
              <button class="rate-btn rate-unsure" data-rate="unsure">Unsicher</button>
              <button class="rate-btn rate-perfect" data-rate="perfect">Perfekt gelernt</button>
            </div>
          ` : ''}
        </div>
      `;

      document.getElementById('exitQuizBtn').onclick = () => { quizActive = false; render(); };
      const toggleFlip = () => { quizFlipped = !quizFlipped; render(); };
      document.getElementById('quizCard').onclick = toggleFlip;
      document.getElementById('quizFlipBtn').onclick = toggleFlip;
      document.getElementById('quizPrevBtn').onclick = () => {
        if (quizIndex > 0) { quizIndex--; quizFlipped = false; render(); }
      };
      document.getElementById('quizNextBtn').onclick = () => {
        quizIndex++; quizFlipped = false; render();
      };
      box.querySelectorAll('[data-rate]').forEach((b) => {
        b.onclick = () => {
          const r = b.dataset.rate;
          card.status = r;
          quizStats[r] = (quizStats[r] || 0) + 1;
          if (r === 'again') {
            // Karte am Ende dieser Abfragerunde erneut einreihen
            quizQueue.push(card.id);
          }
          quizIndex++;
          quizFlipped = false;
          save();
          render();
        };
      });
      return;
    }

    // Standard-Ansicht: Karten-Übersicht + Start-Buttons für den Abfragemodus
    box.innerHTML = `
      <div class="panel-head">
        <div>
          <div class="panel-kicker">Karteikasten</div>
          <h2>Karteikarten (${cards.length})</h2>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${cards.length ? `
            <button class="primary-btn" id="startQuizAllBtn">▶ Abfragemodus starten</button>
            <button class="pill-btn" id="startQuizShuffleBtn">🔀 Gemischt abfragen</button>
            ${openCount > 0 && openCount < cards.length ? `<button class="pill-btn" id="startQuizOpenBtn">Nur offene (${openCount})</button>` : ''}
          ` : ''}
          <button class="${cards.length ? 'pill-btn' : 'primary-btn'}" id="newCardBtn">+ Karteikarte</button>
        </div>
      </div>

      ${cards.length ? `
        <div class="flashcard-overview-grid">
          ${cards.map((c) => `
            <div class="fc-list-card">
              <div class="fc-list-head">
                <span class="status-pill st-${esc(c.status || 'neu')}">${esc(statusLabel(c.status))}</span>
                <div style="display:flex;gap:6px">
                  <button class="ghost-btn btn-xs" data-edit-card="${esc(c.id)}">Bearbeiten</button>
                  <button class="ghost-btn btn-xs" data-del-card="${esc(c.id)}">Löschen</button>
                </div>
              </div>
              <div class="fc-list-split">
                <div class="fc-list-col">
                  <div class="fc-col-label">Vorderseite</div>
                  <div class="fc-col-front">${esc(c.front)}</div>
                </div>
                <div class="fc-list-col fc-list-col-back">
                  <div class="fc-col-label">Rückseite</div>
                  <div class="fc-col-back">${esc(c.back || '—')}</div>
                </div>
              </div>
              ${c.image ? `<img class="entry-img" src="${c.image}" alt="Kartenbild">` : ''}
            </div>
          `).join('')}
        </div>
      ` : '<div class="empty-state"><p>Noch keine Karteikarten in diesem Rechtsgebiet angelegt.</p><p class="empty-sub">Erstelle eine neue Karteikarte oder übernimm Seiten direkt aus dem Notizbuch.</p></div>'}
    `;

    document.getElementById('newCardBtn').onclick = () => openEntryModal('karteikarten', d);
    const btnAll = document.getElementById('startQuizAllBtn');
    const btnShuf = document.getElementById('startQuizShuffleBtn');
    const btnOpen = document.getElementById('startQuizOpenBtn');
    if (btnAll) btnAll.onclick = () => startQuiz(d, 'all', false);
    if (btnShuf) btnShuf.onclick = () => startQuiz(d, 'all', true);
    if (btnOpen) btnOpen.onclick = () => startQuiz(d, 'open', true);

    box.querySelectorAll('[data-edit-card]').forEach((b) => {
      b.onclick = () => {
        const card = cards.find((x) => x.id === b.dataset.editCard);
        if (card) openEntryModal('karteikarten', d, card);
      };
    });
    box.querySelectorAll('[data-del-card]').forEach((b) => {
      b.onclick = () => {
        d.karteikarten = d.karteikarten.filter((x) => x.id !== b.dataset.delCard);
        save(); render();
      };
    });
  }

  function renderEntriesTab(box, d, tab) {
    const label = tab === 'schemata' ? 'Schema' : tab === 'definitionen' ? 'Definition' : 'Problem / Meinungsstreit';
    const list = d[tab];
    box.innerHTML = `
      <div class="panel-head">
        <div>
          <div class="panel-kicker">Sammlung</div>
          <h2>${label} (${list.length})</h2>
        </div>
        <button class="primary-btn" id="addEntryBtn">+ ${label}</button>
      </div>
      <div class="entry-list">
        ${list.length ? list.map((e) => `<div class="entry-card">
          <div class="entry-head"><h4>${esc(e.title)}</h4></div>
          ${e.body ? `<div class="entry-body">${esc(e.body)}</div>` : ''}
          ${e.image ? `<img class="entry-img" src="${e.image}" alt="${esc(e.title)}">` : ''}
          <div class="entry-actions">
            <button class="pill-btn" data-edit-entry="${esc(e.id)}">Bearbeiten</button>
            <button class="pill-btn" data-to-card="${esc(e.id)}">→ Als Karteikarte</button>
            <button class="ghost-btn" data-del-entry="${esc(e.id)}">Löschen</button>
          </div>
        </div>`).join('') : `<div class="empty-state"><p>Noch keine Einträge unter „${label}“ angelegt.</p></div>`}
      </div>
    `;
    document.getElementById('addEntryBtn').onclick = () => openEntryModal(tab, d);
    box.querySelectorAll('[data-edit-entry]').forEach((b) => {
      b.onclick = () => {
        const item = list.find((x) => x.id === b.dataset.editEntry);
        if (item) openEntryModal(tab, d, item);
      };
    });
    box.querySelectorAll('[data-to-card]').forEach((b) => {
      b.onclick = () => {
        const item = list.find((x) => x.id === b.dataset.toCard);
        if (!item) return;
        d.karteikarten.push({
          id: 'kk_' + Date.now(),
          front: `${label}: ${item.title}`,
          back: item.body || 'Siehe Abbildung auf der Rückseite.',
          image: item.image || null,
          imageSide: 'back',
          status: 'neu'
        });
        save(); alert('Als Karteikarte übernommen.');
        render();
      };
    });
    box.querySelectorAll('[data-del-entry]').forEach((b) => {
      b.onclick = () => { d[tab] = list.filter((x) => x.id !== b.dataset.delEntry); save(); render(); };
    });
  }

  function renderFilesTab(box, d) {
    const files = d.files.filter((f) => view.folderId === 'all' || f.folderId === view.folderId);
    box.innerHTML = `
      <div class="panel-head">
        <div>
          <div class="panel-kicker">Ablage</div>
          <h2>Dateien & Ordner</h2>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="pill-btn" id="newFolderBtn">+ Ordner</button>
          <label class="primary-btn" style="cursor:pointer">+ Datei hochladen<input type="file" id="fileUploadInput" hidden></label>
        </div>
      </div>
      <div class="folder-strip">
        <button class="folder-chip ${view.folderId === 'all' ? 'active' : ''}" data-fid="all">Alle</button>
        ${d.folders.map((f) => `<button class="folder-chip ${view.folderId === f.id ? 'active' : ''}" data-fid="${esc(f.id)}">${esc(f.name)}</button>`).join('')}
      </div>
      <div class="entry-list">
        ${files.length ? files.map((f) => `<div class="entry-card">
          <div class="entry-head"><h4>${esc(f.name)}</h4><span class="cd-badge">${esc(f.type || 'Datei')}</span></div>
          <div class="entry-actions">
            <button class="pill-btn" data-edit-file="${esc(f.id)}">Mit Stift bearbeiten</button>
            <button class="ghost-btn" data-del-file="${esc(f.id)}">Löschen</button>
          </div>
        </div>`).join('') : '<div class="empty-state"><p>Noch keine Dateien in diesem Ordner.</p></div>'}
      </div>
    `;
    box.querySelectorAll('[data-fid]').forEach((b) => {
      b.onclick = () => { view.folderId = b.dataset.fid; render(); };
    });
    document.getElementById('newFolderBtn').onclick = () => {
      const name = prompt('Name des neuen Ordners:');
      if (!name) return;
      d.folders.push({ id: 'f_' + Date.now(), name });
      save(); render();
    };
    document.getElementById('fileUploadInput').onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const r = new FileReader();
      r.onload = () => {
        d.files.push({
          id: 'fl_' + Date.now(),
          folderId: view.folderId === 'all' ? d.folders[0].id : view.folderId,
          name: file.name, type: file.type, dataUrl: r.result
        });
        save(); render();
      };
      r.readAsDataURL(file);
    };
    box.querySelectorAll('[data-edit-file]').forEach((b) => {
      b.onclick = () => {
        const f = d.files.find((x) => x.id === b.dataset.editFile);
        if (!f) return;
        const nb = {
          id: 'nb_file_' + Date.now(),
          title: f.name,
          pages: [{ id: 'p_1', template: 'blanko', size: 'a4_p', strokes: [], texts: [] }]
        };
        d.notebooks.push(nb);
        save();
        openNotebook(nb, d);
      };
    });
    box.querySelectorAll('[data-del-file]').forEach((b) => {
      b.onclick = () => { d.files = d.files.filter((x) => x.id !== b.dataset.delFile); save(); render(); };
    });
  }

  function openNotebookMetaModal(d, existing = null) {
    const sub = getSubject(view.subjectId);
    const modal = document.getElementById('genericModal');
    let chosenCover = existing?.cover || defaultCoverForSubject(view.subjectId);
    const initialTitle = existing ? (existing.title === 'Hauptnotizbuch' && sub ? sub.title : existing.title) : '';

    const renderModal = () => {
      modal.innerHTML = `<div class="modal-card">
        <h3>${existing ? 'Notizbuch anpassen' : 'Neues Notizbuch'}</h3>
        <div class="field">
          <label>Titel auf dem Umschlag</label>
          <input id="nbMetaTitle" value="${esc(initialTitle)}" placeholder="z. B. ${esc(sub ? sub.title + ' – Vorlesung' : 'Mein Notizbuch')}">
        </div>
        <div class="field">
          <label>Umschlagfarbe</label>
          <div class="cover-picker-row">
            ${COVER_THEMES.map((c) => `
              <button type="button" class="cover-swatch cover-swatch-${c.id} ${chosenCover === c.id ? 'active' : ''}" data-pick-cover="${c.id}" title="${c.label}">
                <span>${c.label}</span>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="modal-actions">
          <button class="ghost-btn" id="nbMetaCancel">Abbrechen</button>
          <button class="primary-btn" id="nbMetaSave">Speichern</button>
        </div>
      </div>`;

      modal.querySelectorAll('[data-pick-cover]').forEach((b) => {
        b.onclick = () => {
          const curVal = document.getElementById('nbMetaTitle')?.value || '';
          chosenCover = b.dataset.pickCover;
          renderModal();
          const inp = document.getElementById('nbMetaTitle');
          if (inp) inp.value = curVal;
        };
      });
      document.getElementById('nbMetaCancel').onclick = () => modal.classList.add('hidden');
      document.getElementById('nbMetaSave').onclick = () => {
        const title = document.getElementById('nbMetaTitle').value.trim() || (sub ? sub.title : 'Notizbuch');
        if (existing) {
          existing.title = title;
          existing.cover = chosenCover;
        } else {
          d.notebooks.push({
            id: 'nb_' + Date.now(),
            title,
            cover: chosenCover,
            pages: [{ id: 'p_1', template: 'liniert_karo', size: 'a4_p', strokes: [], texts: [] }]
          });
        }
        save();
        modal.classList.add('hidden');
        render();
      };
    };

    modal.classList.remove('hidden');
    renderModal();
  }

  function renderNotebooksTab(box, d) {
    const sub = getSubject(view.subjectId);
    const area = sub ? getArea(sub.areaId) : null;

    box.innerHTML = `
      <div class="panel-head">
        <div>
          <div class="panel-kicker">Handschrift · Tippe auf einen Umschlag zum Öffnen</div>
          <h2>Notizbücher</h2>
        </div>
        <button class="primary-btn" id="newNbBtn">+ Neues Notizbuch</button>
      </div>
      <div class="nb-shelf-grid">
        ${d.notebooks.map((nb, idx) => {
          const displayTitle = (nb.title === 'Hauptnotizbuch' && sub) ? sub.title : (nb.title || (sub ? sub.title : 'Notizbuch'));
          const cover = nb.cover || COVER_THEMES[idx % COVER_THEMES.length].id || defaultCoverForSubject(view.subjectId);
          const pageCount = nb.pages?.length || 1;
          return `
            <div class="nb-book-item">
              <div class="nb-book-cover nb-cover-${esc(cover)}" data-open-nb="${esc(nb.id)}" role="button" tabindex="0" aria-label="${esc(displayTitle)} öffnen">
                <div class="nb-book-spine"></div>
                <div class="nb-book-band"></div>
                <div class="nb-book-actions">
                  <button type="button" class="nb-book-act-btn" data-edit-nb="${esc(nb.id)}" title="Titel & Umschlag ändern" aria-label="Bearbeiten">✎</button>
                  ${d.notebooks.length > 1 ? `<button type="button" class="nb-book-act-btn nb-book-del" data-del-nb="${esc(nb.id)}" title="Notizbuch löschen" aria-label="Löschen">×</button>` : ''}
                </div>
                <div class="nb-book-plate">
                  <div class="nb-book-kicker">${esc(area ? area.title : 'Ratio Legis')}</div>
                  <div class="nb-book-title">${esc(displayTitle)}</div>
                  <div class="nb-book-rule"></div>
                  <div class="nb-book-pages">${pageCount} ${pageCount === 1 ? 'Seite' : 'Seiten'}</div>
                </div>
                <div class="nb-book-seal">§</div>
              </div>
              <div class="nb-book-caption">${esc(displayTitle)}</div>
            </div>
          `;
        }).join('')}

        <button class="nb-book-new" id="newNbCoverBtn" type="button">
          <span class="nb-book-new-plus">+</span>
          <span>Neues Notizbuch</span>
        </button>
      </div>
    `;

    document.getElementById('newNbBtn').onclick = () => openNotebookMetaModal(d);
    document.getElementById('newNbCoverBtn').onclick = () => openNotebookMetaModal(d);

    box.querySelectorAll('[data-open-nb]').forEach((el) => {
      el.onclick = () => {
        const nb = d.notebooks.find((x) => x.id === el.dataset.openNb);
        if (nb) {
          if (nb.title === 'Hauptnotizbuch' && sub) nb.title = sub.title;
          openNotebook(nb, d);
        }
      };
    });
    box.querySelectorAll('[data-edit-nb]').forEach((b) => {
      b.onclick = (ev) => {
        ev.stopPropagation();
        const nb = d.notebooks.find((x) => x.id === b.dataset.editNb);
        if (nb) openNotebookMetaModal(d, nb);
      };
    });
    box.querySelectorAll('[data-del-nb]').forEach((b) => {
      b.onclick = (ev) => {
        ev.stopPropagation();
        if (d.notebooks.length <= 1) return;
        d.notebooks = d.notebooks.filter((x) => x.id !== b.dataset.delNb);
        save(); render();
      };
    });
  }

  function openNotebook(nb, d) {
    window.RLNotebook.open(nb, state.settings, {
      onSave: () => save(),
      onSaveSettings: (s) => { state.settings = { ...state.settings, ...s }; save(); },
      onClose: () => render(),
      onExportImage: (dataUrl) => openNotebookExportModal(dataUrl, d)
    });
  }

  /* --- Universeller Notizbuch-Export (Karteikarte, Schema, Definition, Streit) --- */
  function openNotebookExportModal(dataUrl, d) {
    const modal = document.getElementById('genericModal');
    let targetType = 'karteikarten';
    let imgSide = 'back';

    const renderModal = () => {
      const isCard = targetType === 'karteikarten';
      const titleLabel = isCard ? 'Vorderseite (Frage)' : targetType === 'schemata' ? 'Titel des Schemas' : targetType === 'definitionen' ? 'Begriff / Definition' : 'Problem / Meinungsstreit';
      const bodyLabel = isCard ? 'Rückseite (Antwort, optional zum Bild)' : 'Ergänzende Notiz / Stichpunkte (optional)';

      modal.innerHTML = `<div class="modal-card">
        <h3>Aus Notizbuch übernehmen</h3>
        <div class="export-preview-box">
          <img src="${dataUrl}" alt="Vorschau">
        </div>
        <div class="field">
          <label>Speichern als</label>
          <div class="export-type-grid">
            <button type="button" class="nb-shape-opt ${targetType === 'karteikarten' ? 'active' : ''}" data-exp-type="karteikarten">Karteikarte</button>
            <button type="button" class="nb-shape-opt ${targetType === 'schemata' ? 'active' : ''}" data-exp-type="schemata">Schema</button>
            <button type="button" class="nb-shape-opt ${targetType === 'definitionen' ? 'active' : ''}" data-exp-type="definitionen">Definition</button>
            <button type="button" class="nb-shape-opt ${targetType === 'streits' ? 'active' : ''}" data-exp-type="streits">Meinungsstreit</button>
          </div>
        </div>
        ${isCard ? `
          <div class="field">
            <label>Notizbuch-Bild platzieren auf</label>
            <div class="gn-seg" style="margin-bottom:0">
              <button type="button" class="gn-seg-btn ${imgSide === 'front' ? 'active' : ''}" data-img-side="front">Vorderseite</button>
              <button type="button" class="gn-seg-btn ${imgSide === 'back' ? 'active' : ''}" data-img-side="back">Rückseite</button>
            </div>
          </div>
        ` : ''}
        <div class="field"><label>${titleLabel}</label><input id="expTitle" placeholder="z. B. Prüfungsschema § 823 I BGB"></div>
        <div class="field"><label>${bodyLabel}</label><textarea id="expBody" rows="3" placeholder="Optionaler Text…"></textarea></div>
        <div class="modal-actions">
          <button class="ghost-btn" id="expCancel">Abbrechen</button>
          <button class="primary-btn" id="expSave">Speichern</button>
        </div>
      </div>`;

      modal.querySelectorAll('[data-exp-type]').forEach((b) => {
        b.onclick = () => {
          const prevTitle = document.getElementById('expTitle')?.value || '';
          const prevBody = document.getElementById('expBody')?.value || '';
          targetType = b.dataset.expType;
          renderModal();
          const tIn = document.getElementById('expTitle');
          const bIn = document.getElementById('expBody');
          if (tIn) tIn.value = prevTitle;
          if (bIn) bIn.value = prevBody;
        };
      });
      modal.querySelectorAll('[data-img-side]').forEach((b) => {
        b.onclick = () => {
          const prevTitle = document.getElementById('expTitle')?.value || '';
          const prevBody = document.getElementById('expBody')?.value || '';
          imgSide = b.dataset.imgSide;
          renderModal();
          const tIn = document.getElementById('expTitle');
          const bIn = document.getElementById('expBody');
          if (tIn) tIn.value = prevTitle;
          if (bIn) bIn.value = prevBody;
        };
      });
      document.getElementById('expCancel').onclick = () => modal.classList.add('hidden');
      document.getElementById('expSave').onclick = () => {
        const title = document.getElementById('expTitle').value.trim() || 'Notizbuch-Ausschnitt';
        const body = document.getElementById('expBody').value.trim();
        if (targetType === 'karteikarten') {
          d.karteikarten.push({
            id: 'kk_' + Date.now(),
            front: title,
            back: body,
            image: dataUrl,
            imageSide: imgSide,
            status: 'neu'
          });
        } else {
          d[targetType].push({
            id: 'en_' + Date.now(),
            title,
            body,
            image: dataUrl
          });
        }
        save();
        modal.classList.add('hidden');
      };
    };

    modal.classList.remove('hidden');
    renderModal();
  }

  /* --- Modals --- */
  function openEventModal(dateStr) {
    const modal = document.getElementById('genericModal');
    const areaOpts = allAreas().map((a) => `<option value="area:${esc(a.id)}">Obergebiet: ${esc(a.title)}</option>`).join('');
    const subOpts = allSubjects().map((s) => `<option value="subject:${esc(s.id)}">${esc(s.title)}</option>`).join('');
    modal.innerHTML = `<div class="modal-card">
      <h3>Neuer Termin</h3>
      <div class="field"><label>Titel</label><input id="evTitle" placeholder="z. B. Große Übung Zivilrecht"></div>
      <div class="field"><label>Datum</label><input id="evDate" type="date" value="${esc(dateStr)}"></div>
      <div class="field"><label>Terminart</label><select id="evType">${EVENT_TYPES.map((t) => `<option value="${t}">${t}</option>`).join('')}</select></div>
      <div class="field"><label>Zuordnung</label><select id="evScope"><option value="">Ohne Zuordnung / Allgemein</option>${areaOpts}${subOpts}</select></div>
      <div class="modal-actions">
        <button class="ghost-btn" id="evCancel">Abbrechen</button>
        <button class="primary-btn" id="evSave">Speichern</button>
      </div>
    </div>`;
    modal.classList.remove('hidden');
    document.getElementById('evCancel').onclick = () => modal.classList.add('hidden');
    document.getElementById('evSave').onclick = () => {
      const title = document.getElementById('evTitle').value.trim();
      if (!title) return;
      const scopeRaw = document.getElementById('evScope').value;
      const [scopeType, scopeId] = scopeRaw ? scopeRaw.split(':') : ['', ''];
      state.events.push({ id: 'ev_' + Date.now(), title, date: document.getElementById('evDate').value, type: document.getElementById('evType').value, scopeType, scopeId });
      save(); modal.classList.add('hidden'); render();
    };
  }

  function openEntryModal(tab, d, existing = null) {
    const isCard = tab === 'karteikarten';
    const modal = document.getElementById('genericModal');
    modal.innerHTML = `<div class="modal-card">
      <h3>${existing ? (isCard ? 'Karteikarte bearbeiten' : 'Eintrag bearbeiten') : (isCard ? 'Neue Karteikarte' : 'Neuer Eintrag')}</h3>
      <div class="field"><label>${isCard ? 'Vorderseite (Frage)' : 'Titel'}</label><input id="enTitle" value="${esc(existing ? (isCard ? existing.front : existing.title) : '')}"></div>
      <div class="field"><label>${isCard ? 'Rückseite (Antwort)' : 'Inhalt / Prüfungsaufbau'}</label><textarea id="enBody" rows="6">${esc(existing ? (isCard ? existing.back : existing.body) : '')}</textarea></div>
      <div class="modal-actions">
        <button class="ghost-btn" id="enCancel">Abbrechen</button>
        <button class="primary-btn" id="enSave">Speichern</button>
      </div>
    </div>`;
    modal.classList.remove('hidden');
    document.getElementById('enCancel').onclick = () => modal.classList.add('hidden');
    document.getElementById('enSave').onclick = () => {
      const t = document.getElementById('enTitle').value.trim();
      const b = document.getElementById('enBody').value.trim();
      if (!t) return;
      if (existing) {
        if (isCard) { existing.front = t; existing.back = b; }
        else { existing.title = t; existing.body = b; }
      } else {
        if (isCard) d.karteikarten.push({ id: 'kk_' + Date.now(), front: t, back: b, status: 'neu' });
        else d[tab].push({ id: 'en_' + Date.now(), title: t, body: b });
      }
      save(); modal.classList.add('hidden'); render();
    };
  }

  function openSyncModal() {
    const cfg = window.RLSync.getConfig() || { url: '', anonKey: '', syncKey: '' };
    const modal = document.getElementById('genericModal');
    modal.innerHTML = `<div class="modal-card">
      <h3>Automatischer Cloud-Sync (Supabase)</h3>
      <div class="field"><label>Project URL</label><input id="sbUrl" value="${esc(cfg.url)}" placeholder="https://xxx.supabase.co"></div>
      <div class="field"><label>Anon Key</label><input id="sbKey" value="${esc(cfg.anonKey)}" placeholder="eyJ..."></div>
      <div class="field"><label>Persönlicher Sync-Schlüssel</label>
        <div style="display:flex;gap:6px">
          <input id="sbSync" value="${esc(cfg.syncKey)}" placeholder="mein-geheimer-schluessel">
          <button class="pill-btn" id="sbRandBtn">Zufall</button>
        </div>
      </div>
      <div class="sql-box">${esc(window.RLSync.SQL_SNIPPET)}</div>
      <div class="modal-actions">
        <button class="ghost-btn" id="sbCopySql">SQL kopieren</button>
        <button class="ghost-btn" id="sbDisconnect">Trennen</button>
        <button class="ghost-btn" id="sbClose">Schließen</button>
        <button class="primary-btn" id="sbSave">Speichern & Sync</button>
      </div>
    </div>`;
    modal.classList.remove('hidden');
    document.getElementById('sbRandBtn').onclick = () => { document.getElementById('sbSync').value = 'rl-' + Math.random().toString(36).slice(2, 12); };
    document.getElementById('sbCopySql').onclick = () => navigator.clipboard?.writeText(window.RLSync.SQL_SNIPPET);
    document.getElementById('sbDisconnect').onclick = () => { window.RLSync.setConfig(null); modal.classList.add('hidden'); window.RLSync.startAutoSync(() => state, () => {}, () => false); };
    document.getElementById('sbClose').onclick = () => modal.classList.add('hidden');
    document.getElementById('sbSave').onclick = async () => {
      window.RLSync.setConfig({
        url: document.getElementById('sbUrl').value.trim(),
        anonKey: document.getElementById('sbKey').value.trim(),
        syncKey: document.getElementById('sbSync').value.trim()
      });
      modal.classList.add('hidden');
      await window.RLSync.pushToCloud(state);
      window.RLSync.startAutoSync(() => state, (remote) => { state = remote; render(); }, () => window.RLNotebook.isBusy());
    };
  }

  function render() {
    renderHeaderControls();
    if (view.name === 'home') renderHome();
    else if (view.name === 'area') renderArea();
    else if (view.name === 'subject') renderSubject();
  }

  function bindGlobalUI() {
    document.getElementById('brandHomeBtn').onclick = () => navigate({ name: 'home' });
    document.getElementById('backBtn').onclick = goBack;
    document.getElementById('exportBtn').onclick = () => window.RLSync.exportBackup(state);
    document.getElementById('importInput').onchange = async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      try {
        const parsed = await window.RLSync.importBackup(f);
        if (parsed && parsed.data) { state = parsed; window.RLSync.saveStateNow(state); render(); }
      } catch { alert('Ungültige Backup-Datei.'); }
    };
    document.getElementById('syncBtn').onclick = openSyncModal;
    window.RLSync.onStatus((kind, label) => {
      const btn = document.getElementById('syncBtn');
      btn.textContent = label;
      btn.className = 'pill-btn sync-pill ' + (kind === 'ok' ? 'ok' : kind === 'err' ? 'err' : '');
    });

    const search = document.getElementById('globalSearch');
    const dd = document.getElementById('searchDropdown');
    search.oninput = () => {
      const q = search.value.trim().toLowerCase();
      if (!q) { dd.classList.add('hidden'); return; }
      const hits = allSubjects().filter((s) => s.title.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q)).slice(0, 10);
      dd.innerHTML = hits.length ? hits.map((s) => `<div class="search-item" data-hit="${esc(s.id)}"><strong>${esc(s.title)}</strong><div style="font-size:12px;color:var(--muted)">${esc(s.desc)}</div></div>`).join('') : '<div class="search-item">Keine Treffer</div>';
      dd.classList.remove('hidden');
      dd.querySelectorAll('[data-hit]').forEach((el) => {
        el.onclick = () => { dd.classList.add('hidden'); search.value = ''; navigate({ name: 'subject', subjectId: el.dataset.hit, tab: 'karteikarten' }); };
      });
    };
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-wrap')) dd.classList.add('hidden');
    });
  }

  async function init() {
    bindGlobalUI();
    render();
    const loaded = await window.RLSync.loadState();
    if (loaded) { state = { ...createEmptyState(), ...loaded }; render(); }
    document.getElementById('storagePill').textContent = await window.RLSync.getStorageLabel();
    window.RLSync.startAutoSync(
      () => state,
      (remote) => { state = { ...createEmptyState(), ...remote }; render(); },
      () => window.RLNotebook.isBusy()
    );
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
