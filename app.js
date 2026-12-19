/* =====================================================================
 * Ratio Legis — Hauptlogik (Navigation, Dashboard, Kalender, 6 Bereiche)
 * ===================================================================== */
(function () {
  const EVENT_TYPES = ['Klausur', 'Vorlesung', 'Hausarbeit', 'Sonstiges'];

  let state = createEmptyState();
  let view = { name: 'home', areaId: null, subjectId: null, tab: 'karteikarten', folderId: 'all' };
  let navHistory = [];
  let calDate = new Date();
  let selectedDateStr = todayIso();
  let eventTypeFilter = 'Alle';
  let studyIdx = 0;
  let studyFlipped = false;
  let cdInterval = null;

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
  function ensureSubjectData(id) {
    if (!state.data[id]) {
      state.data[id] = {
        karteikarten: [], schemata: [], definitionen: [], streits: [],
        folders: [{ id: 'f_default', name: 'Allgemein' }],
        files: [],
        notebooks: [{
          id: 'nb_' + id,
          title: 'Hauptnotizbuch',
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
    studyIdx = 0; studyFlipped = false;
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  function goBack() {
    if (navHistory.length) {
      view = navHistory.pop();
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
    const filteredEvents = (state.events || []).filter((e) => eventTypeFilter === 'Alle' || e.type === eventTypeFilter);

    let calCells = '';
    for (let i = 0; i < firstDay; i++) calCells += `<div class="cal-day empty"></div>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const evs = filteredEvents.filter((e) => e.date === iso);
      const cls = `cal-day${iso === todayIso() ? ' today' : ''}${iso === selectedDateStr ? ' selected' : ''}`;
      calCells += `<div class="${cls}" data-date="${iso}">
        <span class="cal-day-num">${d}</span>
        <div>${evs.map(() => `<span class="cal-dot" style="background:var(--accent)"></span>`).join('')}</div>
      </div>`;
    }

    const dayEvents = filteredEvents.filter((e) => e.date === selectedDateStr);
    const openTodos = (state.todos || []).filter((t) => !t.done).length;

    main.innerHTML = `
      ${renderCountdownHtml()}
      <div class="areas-grid">
        ${areas.map((a) => {
          const cnt = allSubjects().filter((s) => s.areaId === a.id).length;
          return `<button class="area-card" data-area="${esc(a.id)}" style="background:${a.bg};color:${a.text};border-color:${a.border}">
            <div class="area-card-title">${esc(a.title)}</div>
            <div class="area-card-sub">${esc(a.subtitle)} · ${cnt} Gebiete</div>
          </button>`;
        }).join('')}
      </div>

      <div class="dash-grid">
        <section class="panel">
          <div class="panel-head">
            <h2>${esc(monthName)}</h2>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <select id="eventFilterSel" class="pill-btn">
                <option value="Alle">Alle Terminarten</option>
                ${EVENT_TYPES.map((t) => `<option value="${t}" ${eventTypeFilter === t ? 'selected' : ''}>${t}</option>`).join('')}
              </select>
              <button class="pill-btn" id="calPrev">‹</button>
              <button class="pill-btn" id="calNext">›</button>
              <button class="primary-btn" id="addEventBtn">+ Termin</button>
            </div>
          </div>
          <div class="cal-weekdays"><div>Mo</div><div>Di</div><div>Mi</div><div>Do</div><div>Fr</div><div>Sa</div><div>So</div></div>
          <div class="cal-days">${calCells}</div>
          <div style="margin-top:14px">
            <div style="font-size:13px;color:var(--muted)">Termine am ${esc(selectedDateStr)}</div>
            ${dayEvents.length ? dayEvents.map((e) => `
              <div class="event-row">
                <div><strong>${esc(e.title)}</strong> <span class="cd-badge">${esc(e.type)}</span></div>
                <button class="ghost-btn" data-del-ev="${esc(e.id)}">Löschen</button>
              </div>`).join('') : '<div style="font-size:13px;color:var(--muted);margin-top:6px">Keine Termine an diesem Tag.</div>'}
          </div>
        </section>

        <section class="panel">
          <div class="panel-head">
            <h2>Lern-To-Do-Liste</h2>
            <span style="font-size:12px;color:var(--muted)">${openTodos} offen</span>
          </div>
          <form class="todo-form" id="todoForm">
            <input id="todoInput" placeholder="Neue Lernaufgabe…" required>
            <button class="primary-btn" type="submit">+</button>
          </form>
          <div>
            ${(state.todos || []).length ? state.todos.map((t) => `
              <div class="todo-row ${t.done ? 'done' : ''}">
                <input type="checkbox" data-toggle-todo="${esc(t.id)}" ${t.done ? 'checked' : ''}>
                <span style="flex:1">${esc(t.title)}</span>
                <button class="ghost-btn" data-del-todo="${esc(t.id)}">×</button>
              </div>`).join('') : '<div style="font-size:13px;color:var(--muted)">Noch keine Aufgaben eingetragen.</div>'}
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

  /* --- Area View (Subfields) --- */
  function renderArea() {
    const area = getArea(view.areaId);
    const subs = allSubjects().filter((s) => s.areaId === view.areaId);
    const totalCards = subs.reduce((acc, s) => acc + (state.data[s.id]?.karteikarten?.length || 0), 0);
    const perfCards = subs.reduce((acc, s) => acc + (state.data[s.id]?.karteikarten?.filter((c) => c.status === 'perfect').length || 0), 0);

    const main = document.getElementById('appMain');
    main.innerHTML = `
      <div class="breadcrumb"><button id="bcHome">Startseite</button> / ${esc(area.title)}</div>
      <div class="page-head">
        <div>
          <h1>${esc(area.title)}</h1>
          <div class="page-sub">${esc(area.subtitle)} · ${perfCards} von ${totalCards} Karteikarten perfekt gelernt</div>
        </div>
        <button class="primary-btn" id="addCustomSubjectBtn">+ Eigenes Rechtsgebiet hinzufügen</button>
      </div>
      <div class="subjects-grid">
        ${subs.map((s) => {
          const d = state.data[s.id] || {};
          const pages = (d.notebooks || []).reduce((n, nb) => n + (nb.pages?.length || 0), 0) || 1;
          const sc = d.schemata?.length || 0;
          const df = d.definitionen?.length || 0;
          const st = d.streits?.length || 0;
          const kk = d.karteikarten?.length || 0;
          const pk = (d.karteikarten || []).filter((c) => c.status === 'perfect').length;
          return `<div class="subject-card" data-sub="${esc(s.id)}">
            <div>
              <div class="subject-card-head"><h3>${esc(s.title)}</h3><span style="color:var(--muted)">→</span></div>
              <div class="subject-desc">${esc(s.desc)}</div>
            </div>
            <div class="subject-meta">
              <span>${pages} S. Notizen · ${sc} Schemata · ${df} Def. · ${st} Streits</span>
              <span>${pk}/${kk} perfekt</span>
            </div>
          </div>`;
        }).join('')}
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
  function renderSubject() {
    const sub = getSubject(view.subjectId);
    const area = getArea(sub.areaId);
    const d = ensureSubjectData(sub.id);
    const tabs = [
      { id: 'karteikarten', label: 'Karteikarten', desc: `${d.karteikarten.length} Abfragekarten · 3D-Lernmodus` },
      { id: 'schemata', label: 'Schemata', desc: `${d.schemata.length} Prüfungsschemata` },
      { id: 'definitionen', label: 'Definitionen', desc: `${d.definitionen.length} Definitionen` },
      { id: 'streits', label: 'Probleme / Meinungsstreits', desc: `${d.streits.length} Streitstände` },
      { id: 'dateien', label: 'Dateien & Ordner', desc: `${d.files.length} Dateien in ${d.folders.length} Ordnern` },
      { id: 'notizbuch', label: 'Notizbuch', desc: `${d.notebooks.length} Notizbuch / Notizbücher` }
    ];

    const main = document.getElementById('appMain');
    main.innerHTML = `
      <div class="breadcrumb"><button id="bcHome">Startseite</button> / <button id="bcArea">${esc(area.title)}</button> / ${esc(sub.title)}</div>
      <div class="page-head">
        <div>
          <h1>${esc(sub.title)}</h1>
          <div class="page-sub">${esc(sub.desc)}</div>
        </div>
      </div>
      <div class="ws-grid">
        ${tabs.map((t) => `<button class="ws-card ${view.tab === t.id ? 'active' : ''}" data-tab="${t.id}">
          <h4>${esc(t.label)}</h4><p>${esc(t.desc)}</p>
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

  function renderFlashcardsTab(box, d) {
    const cards = d.karteikarten;
    const card = cards[studyIdx];
    box.innerHTML = `
      <div class="panel-head">
        <h2>Karteikarten (${cards.length})</h2>
        <div style="display:flex;gap:8px">
          <button class="primary-btn" id="newCardBtn">+ Karteikarte</button>
        </div>
      </div>
      ${card ? `
        <div class="study-stage">
          <div class="flip-card ${studyFlipped ? 'flipped' : ''}" id="flipCard">
            <div class="flip-face">
              <div class="cd-badge">Frage ${studyIdx + 1} / ${cards.length}</div>
              <h3 style="font-size:26px">${esc(card.front)}</h3>
              ${card.image ? `<img class="entry-img" src="${card.image}">` : ''}
            </div>
            <div class="flip-face flip-back">
              <div class="cd-badge">Antwort</div>
              <div class="entry-body">${esc(card.back)}</div>
            </div>
          </div>
          <div class="study-controls">
            <button class="ghost-btn" id="prevCardBtn">‹ Zurück</button>
            <button class="pill-btn" data-rate="again">Nicht gewusst</button>
            <button class="pill-btn" data-rate="unsure">Unsicher</button>
            <button class="primary-btn" data-rate="perfect">Perfekt gelernt</button>
            <button class="ghost-btn" id="nextCardBtn">Weiter ›</button>
          </div>
        </div>
      ` : '<p style="color:var(--muted)">Noch keine Karteikarten vorhanden.</p>'}
      <div class="entry-list" style="margin-top:18px">
        ${cards.map((c, i) => `<div class="entry-card">
          <div class="entry-head"><h4>${esc(c.front)}</h4><button class="ghost-btn" data-del-card="${esc(c.id)}">Löschen</button></div>
          <div class="entry-body">${esc(c.back)}</div>
          <span class="cd-badge">${esc(c.status || 'neu')}</span>
        </div>`).join('')}
      </div>
    `;
    document.getElementById('newCardBtn').onclick = () => openEntryModal('karteikarten', d);
    const fc = document.getElementById('flipCard');
    if (fc) fc.onclick = () => { studyFlipped = !studyFlipped; fc.classList.toggle('flipped', studyFlipped); };
    const prev = document.getElementById('prevCardBtn');
    const next = document.getElementById('nextCardBtn');
    if (prev) prev.onclick = () => { studyIdx = (studyIdx - 1 + cards.length) % cards.length; studyFlipped = false; render(); };
    if (next) next.onclick = () => { studyIdx = (studyIdx + 1) % cards.length; studyFlipped = false; render(); };
    box.querySelectorAll('[data-rate]').forEach((b) => {
      b.onclick = () => {
        card.status = b.dataset.rate;
        studyIdx = (studyIdx + 1) % cards.length;
        studyFlipped = false;
        save(); render();
      };
    });
    box.querySelectorAll('[data-del-card]').forEach((b) => {
      b.onclick = () => { d.karteikarten = d.karteikarten.filter((x) => x.id !== b.dataset.delCard); studyIdx = 0; save(); render(); };
    });
  }

  function renderEntriesTab(box, d, tab) {
    const label = tab === 'schemata' ? 'Schema' : tab === 'definitionen' ? 'Definition' : 'Problem / Meinungsstreit';
    const list = d[tab];
    box.innerHTML = `
      <div class="panel-head">
        <h2>${label} (${list.length})</h2>
        <button class="primary-btn" id="addEntryBtn">+ ${label}</button>
      </div>
      <div class="entry-list">
        ${list.length ? list.map((e) => `<div class="entry-card">
          <div class="entry-head"><h4>${esc(e.title)}</h4></div>
          <div class="entry-body">${esc(e.body)}</div>
          ${e.image ? `<img class="entry-img" src="${e.image}">` : ''}
          <div class="entry-actions">
            <button class="pill-btn" data-to-card="${esc(e.id)}">→ Karteikarte</button>
            <button class="ghost-btn" data-del-entry="${esc(e.id)}">Löschen</button>
          </div>
        </div>`).join('') : '<p style="color:var(--muted)">Noch keine Einträge angelegt.</p>'}
      </div>
    `;
    document.getElementById('addEntryBtn').onclick = () => openEntryModal(tab, d);
    box.querySelectorAll('[data-to-card]').forEach((b) => {
      b.onclick = () => {
        const item = list.find((x) => x.id === b.dataset.toCard);
        if (!item) return;
        d.karteikarten.push({ id: 'kk_' + Date.now(), front: `${label}: ${item.title}`, back: item.body, image: item.image || null, status: 'neu' });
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
        <h2>Dateien & Ordner</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="pill-btn" id="newFolderBtn">+ Ordner</button>
          <label class="primary-btn" style="cursor:pointer">+ Datei hochladen<input type="file" id="fileUploadInput" hidden></label>
        </div>
      </div>
      <div class="folder-strip">
        <button class="folder-chip ${view.folderId === 'all' ? 'active' : ''}" data-fid="all">Alle</button>
        ${d.folders.map((f) => `<button class="folder-chip ${view.folderId === f.id ? 'active' : ''}" data-fid="${esc(f.id)}">📁 ${esc(f.name)}</button>`).join('')}
      </div>
      <div class="entry-list">
        ${files.length ? files.map((f) => `<div class="entry-card">
          <div class="entry-head"><h4>${esc(f.name)}</h4><span class="cd-badge">${esc(f.type || 'Datei')}</span></div>
          <div class="entry-actions">
            <button class="pill-btn" data-edit-file="${esc(f.id)}">✏️ Mit Stift bearbeiten</button>
            <button class="ghost-btn" data-del-file="${esc(f.id)}">Löschen</button>
          </div>
        </div>`).join('') : '<p style="color:var(--muted)">Noch keine Dateien hochgeladen.</p>'}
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

  function renderNotebooksTab(box, d) {
    box.innerHTML = `
      <div class="panel-head">
        <h2>Notizbücher (${d.notebooks.length})</h2>
        <button class="primary-btn" id="newNbBtn">+ Neues Notizbuch</button>
      </div>
      <div class="entry-list">
        ${d.notebooks.map((nb) => `<div class="entry-card">
          <div class="entry-head"><h4>${esc(nb.title)}</h4><span class="cd-badge">${nb.pages.length} Seiten</span></div>
          <div class="entry-actions">
            <button class="primary-btn" data-open-nb="${esc(nb.id)}">Öffnen (Vollbild)</button>
            <button class="ghost-btn" data-del-nb="${esc(nb.id)}">Löschen</button>
          </div>
        </div>`).join('')}
      </div>
    `;
    document.getElementById('newNbBtn').onclick = () => {
      const title = prompt('Titel des neuen Notizbuchs:') || 'Neues Notizbuch';
      d.notebooks.push({ id: 'nb_' + Date.now(), title, pages: [{ id: 'p_1', template: 'liniert_karo', size: 'a4_p', strokes: [], texts: [] }] });
      save(); render();
    };
    box.querySelectorAll('[data-open-nb]').forEach((b) => {
      b.onclick = () => {
        const nb = d.notebooks.find((x) => x.id === b.dataset.openNb);
        if (nb) openNotebook(nb, d);
      };
    });
    box.querySelectorAll('[data-del-nb]').forEach((b) => {
      b.onclick = () => {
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
      onExportImage: (dataUrl) => {
        const q = prompt('Frage / Titel für die Karteikarte:') || 'Notizbuch-Ausschnitt';
        d.karteikarten.push({ id: 'kk_' + Date.now(), front: q, back: 'Siehe Bildausschnitt / Notiz.', image: dataUrl, status: 'neu' });
        save(); alert('Als Karteikarte gespeichert.');
      }
    });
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

  function openEntryModal(tab, d) {
    const isCard = tab === 'karteikarten';
    const modal = document.getElementById('genericModal');
    modal.innerHTML = `<div class="modal-card">
      <h3>${isCard ? 'Neue Karteikarte' : 'Neuer Eintrag'}</h3>
      <div class="field"><label>${isCard ? 'Vorderseite (Frage)' : 'Titel'}</label><input id="enTitle"></div>
      <div class="field"><label>${isCard ? 'Rückseite (Antwort)' : 'Inhalt / Prüfungsaufbau'}</label><textarea id="enBody" rows="6"></textarea></div>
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
      if (isCard) d.karteikarten.push({ id: 'kk_' + Date.now(), front: t, back: b, status: 'neu' });
      else d[tab].push({ id: 'en_' + Date.now(), title: t, body: b });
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
          <button class="pill-btn" id="sbRandBtn">🎲 Zufall</button>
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
    render(); // sofortiger synchroner Start-Render (keine leere Vorschau)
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
