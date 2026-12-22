/* =====================================================================
 * Ratio Legis — GoodNotes-5-Vektor-Notizbuch (120Hz Display-Pixel-Engine)
 * Überarbeitet:
 * - 700 % sprungfreier Focal-Point-Zoom (#nbStage + #nbTextLayer synchron)
 * - Gestochen scharfe, glatte Handschrift (Chaikin-Glättung + Bézier + 3× DPR)
 * - Präziser Farbwähler (2D-HSV mit Fadenkreuz, RGB 0–255, HEX, Sync)
 * - Dauerhafter Import eigener Schriftarten (.ttf/.otf/.woff/.woff2) & iFont
 * - 100 % durchsichtige, zweistufige Textfelder (1× Klick = Bewegen, 2× = Edit)
 * - Apple-Pencil-Modus standardmäßig AN (1-Finger-Scroll mit Momentum)
 * ===================================================================== */
window.RLNotebook = (function () {
  const KARO_GRID_SIZE = 22;
  const PAGE_SIZES = {
    a4_p: { label: 'A4 Hoch', w: 595, h: 842 },
    a4_l: { label: 'A4 Quer', w: 842, h: 595 },
    a5_p: { label: 'A5 Hoch', w: 420, h: 595 },
    letter: { label: 'US Letter', w: 612, h: 792 },
    goodnotes: { label: 'GoodNotes Standard', w: 600, h: 800 },
    wide: { label: 'Breitbild 16:9', w: 960, h: 540 },
    square: { label: 'Quadratisch', w: 700, h: 700 },
    legal: { label: 'Legal', w: 612, h: 1008 }
  };
  const TEMPLATES = [
    { id: 'liniert_karo', label: 'Liniert (Karo-Abstand)' },
    { id: 'kariert', label: 'Kariert (A4)' },
    { id: 'punktraster', label: 'Punktraster' },
    { id: 'liniert_breit', label: 'Liniert (breit)' },
    { id: 'blanko', label: 'Blanko' },
    { id: 'cornell', label: 'Cornell-Notiz' }
  ];

  let hooks = {};
  let nbRef = null;
  let pageIndex = 0;

  let viewport, stage, mainCanvas, liveCanvas, textLayer, mainCtx, liveCtx;
  let tool = 'pen'; // pen | ballpoint | highlighter | eraser | shape | lasso | text | laser | crop
  let penColor = '#232A24';
  let hlColor = '#E7D36C';
  let eraserMode = 'stroke'; // stroke | precision
  let shapeType = 'rect';
  let widthSlots = [1.5, 3.0, 5.5];
  let activeSlot = 0;
  let currentWidth = 1.5;
  let pencilOnly = true;

  // Text & Font settings
  let defaultFont = 'Bubblegum Sans';
  // customFonts unterstützt sowohl Strings (iFont-Name) als auch { name, dataUrl } (importierte Dateien)
  let customFonts = [];
  let loadedFontNames = new Set();
  let selectedTextId = null;
  let editingTextId = null;

  // Camera state (live vs committed for jump-free zooming up to 700%)
  let zoom = 1, panX = 0, panY = 0;
  let renderZoom = 1, renderPanX = 0, renderPanY = 0;
  let commitTimer = null;
  let momentumRaf = null;
  let velX = 0, velY = 0;

  // Input / Palm rejection
  let activePenId = null;
  let lastPenTime = 0;
  let isDrawing = false;
  let activeStroke = null;
  let shapeStart = null;
  let lassoPath = null;
  let selectedIds = new Set();
  let dragLassoStart = null;
  let cropRect = null;
  let pointers = new Map();
  let pinchStart = null;
  let oneFingerPan = null;
  let undoStack = [];
  let redoStack = [];
  let savedColors = ['#232A24', '#4F6E57', '#A87C7A', '#6B859E', '#3A5FCD', '#C0392B', '#E7D36C'];
  let hsv = { h: 135, s: 0.2, v: 0.2 };
  let isColorPicking = false;

  function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }
  function fmtPt(n) { return `${Number(n).toFixed(1).replace('.', ',')} pt`; }
  function getDpr() { return Math.min(window.devicePixelRatio || 1, 3); }

  function curPage() {
    if (!nbRef.pages.length) {
      nbRef.pages.push({ id: 'p_' + Date.now(), template: 'liniert_karo', size: 'a4_p', strokes: [], texts: [] });
    }
    pageIndex = clamp(pageIndex, 0, nbRef.pages.length - 1);
    return nbRef.pages[pageIndex];
  }
  function pageDim() {
    const p = curPage();
    return PAGE_SIZES[p.size] || PAGE_SIZES.a4_p;
  }

  function isBusy() {
    return isDrawing || !!editingTextId;
  }

  /* ---------------------------------------------------------------------
   * Kamera & sprungfreier 700-%-Zoom (#nbStage + #nbTextLayer synchron)
   * --------------------------------------------------------------------- */
  function applyStagePreviewTransform() {
    if (!stage) return;
    const scale = zoom / (renderZoom || 1);
    const tx = panX - renderPanX * scale;
    const ty = panY - renderPanY * scale;
    stage.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
    if (textLayer) {
      textLayer.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${zoom})`;
    }
    const zEl = document.getElementById('nbZoomLabel');
    if (zEl) zEl.textContent = `${Math.round(zoom * 100)}%`;
  }

  function scheduleCommit(delay = 140) {
    clearTimeout(commitTimer);
    commitTimer = setTimeout(() => {
      if (pointers.size > 0) return; // Nie mitten in einer Geste neu rastern -> absolut sprungfrei
      commitCameraNow();
    }, delay);
  }

  function commitCameraNow() {
    if (!viewport || !mainCanvas || !liveCanvas) return;
    const dpr = getDpr();
    const vw = Math.max(1, viewport.clientWidth);
    const vh = Math.max(1, viewport.clientHeight);
    const pw = Math.round(vw * dpr);
    const ph = Math.round(vh * dpr);

    // Canvas nur neu dimensionieren, wenn sich die Größe geändert hat (verhindert Flackern)
    if (mainCanvas.width !== pw || mainCanvas.height !== ph) {
      mainCanvas.width = pw;
      mainCanvas.height = ph;
      mainCanvas.style.width = `${vw}px`;
      mainCanvas.style.height = `${vh}px`;
    }
    if (liveCanvas.width !== pw || liveCanvas.height !== ph) {
      liveCanvas.width = pw;
      liveCanvas.height = ph; // Fix: verhindert vertikale Verzerrung beim Zeichnen
      liveCanvas.style.width = `${vw}px`;
      liveCanvas.style.height = `${vh}px`;
    }

    renderZoom = zoom;
    renderPanX = panX;
    renderPanY = panY;
    stage.style.transform = 'translate3d(0px, 0px, 0) scale(1)';

    if (textLayer) {
      textLayer.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${zoom})`;
    }
    redrawMainCanvas();
    const zEl = document.getElementById('nbZoomLabel');
    if (zEl) zEl.textContent = `${Math.round(zoom * 100)}%`;
  }

  function zoomAt(factor, clientX, clientY) {
    if (!viewport) return;
    const rect = viewport.getBoundingClientRect();
    const sx = clientX - rect.left;
    const sy = clientY - rect.top;
    const wx = (sx - panX) / zoom;
    const wy = (sy - panY) / zoom;
    zoom = clamp(zoom * factor, 0.5, 7.0);
    panX = sx - wx * zoom;
    panY = sy - wy * zoom;
    applyStagePreviewTransform();
    scheduleCommit(75);
  }

  function fitPageToViewport() {
    if (!viewport) return;
    const dim = pageDim();
    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;
    zoom = clamp(Math.min((vw - 40) / dim.w, (vh - 40) / dim.h), 0.5, 2.0);
    panX = (vw - dim.w * zoom) / 2;
    panY = Math.max(16, (vh - dim.h * zoom) / 2);
    commitCameraNow();
  }

  function screenToWorld(clientX, clientY) {
    const rect = viewport.getBoundingClientRect();
    return {
      x: (clientX - rect.left - panX) / zoom,
      y: (clientY - rect.top - panY) / zoom
    };
  }

  /* ---------------------------------------------------------------------
   * Papiervorlagen
   * --------------------------------------------------------------------- */
  function drawTemplate(ctx, p, dim) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, dim.w, dim.h);
    ctx.strokeStyle = '#E5EBE6';
    ctx.fillStyle = '#C9D3CB';
    ctx.lineWidth = 0.8;

    if (p.template === 'liniert_karo') {
      ctx.beginPath();
      for (let y = KARO_GRID_SIZE; y < dim.h; y += KARO_GRID_SIZE) {
        ctx.moveTo(0, y); ctx.lineTo(dim.w, y);
      }
      ctx.stroke();
    } else if (p.template === 'liniert_breit') {
      ctx.beginPath();
      for (let y = 30; y < dim.h; y += 30) {
        ctx.moveTo(0, y); ctx.lineTo(dim.w, y);
      }
      ctx.stroke();
    } else if (p.template === 'kariert') {
      ctx.beginPath();
      for (let x = KARO_GRID_SIZE; x < dim.w; x += KARO_GRID_SIZE) {
        ctx.moveTo(x, 0); ctx.lineTo(x, dim.h);
      }
      for (let y = KARO_GRID_SIZE; y < dim.h; y += KARO_GRID_SIZE) {
        ctx.moveTo(0, y); ctx.lineTo(dim.w, y);
      }
      ctx.stroke();
    } else if (p.template === 'punktraster') {
      for (let y = KARO_GRID_SIZE; y < dim.h; y += KARO_GRID_SIZE) {
        for (let x = KARO_GRID_SIZE; x < dim.w; x += KARO_GRID_SIZE) {
          ctx.beginPath();
          ctx.arc(x, y, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (p.template === 'cornell') {
      ctx.strokeStyle = '#D5DFD7';
      ctx.beginPath();
      ctx.moveTo(140, 0); ctx.lineTo(140, dim.h - 110);
      ctx.moveTo(0, dim.h - 110); ctx.lineTo(dim.w, dim.h - 110);
      ctx.stroke();
    }
  }

  /* ---------------------------------------------------------------------
   * Seidige GoodNotes-5 Handschriftglättung (Chaikin + quadratische Bézier)
   * --------------------------------------------------------------------- */
  function chaikinSmooth(pts, iterations = 1) {
    if (!pts || pts.length < 3) return pts;
    let cur = pts;
    for (let it = 0; it < iterations; it++) {
      const next = [cur[0]];
      for (let i = 0; i < cur.length - 1; i++) {
        const p0 = cur[i], p1 = cur[i + 1];
        next.push({ x: 0.75 * p0.x + 0.25 * p1.x, y: 0.75 * p0.y + 0.25 * p1.y });
        next.push({ x: 0.25 * p0.x + 0.75 * p1.x, y: 0.25 * p0.y + 0.75 * p1.y });
      }
      next.push(cur[cur.length - 1]);
      cur = next;
    }
    return cur;
  }

  function drawStrokePath(ctx, st, isSelected) {
    if (!st.pts || !st.pts.length) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.globalAlpha = st.tool === 'highlighter' ? 0.34 : 1;
    ctx.strokeStyle = isSelected ? '#4F6E57' : st.color;
    ctx.fillStyle = isSelected ? '#4F6E57' : st.color;
    ctx.lineWidth = st.width;

    if (st.kind === 'shape') {
      const a = st.pts[0], b = st.pts[st.pts.length - 1];
      ctx.beginPath();
      if (st.shapeType === 'line') {
        ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
      } else if (st.shapeType === 'ellipse') {
        ctx.ellipse((a.x + b.x) / 2, (a.y + b.y) / 2, Math.abs(b.x - a.x) / 2, Math.abs(b.y - a.y) / 2, 0, 0, Math.PI * 2);
      } else {
        ctx.rect(Math.min(a.x, b.x), Math.min(a.y, b.y), Math.abs(b.x - a.x), Math.abs(b.y - a.y));
      }
      ctx.stroke();
    } else if (st.pts.length === 1) {
      ctx.beginPath();
      ctx.arc(st.pts[0].x, st.pts[0].y, st.width / 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (st.pts.length === 2) {
      ctx.beginPath();
      ctx.moveTo(st.pts[0].x, st.pts[0].y);
      ctx.lineTo(st.pts[1].x, st.pts[1].y);
      ctx.stroke();
    } else {
      const smooth = chaikinSmooth(st.pts, 1);
      ctx.beginPath();
      ctx.moveTo(smooth[0].x, smooth[0].y);
      for (let i = 1; i < smooth.length - 1; i++) {
        const mx = (smooth[i].x + smooth[i + 1].x) / 2;
        const my = (smooth[i].y + smooth[i + 1].y) / 2;
        ctx.quadraticCurveTo(smooth[i].x, smooth[i].y, mx, my);
      }
      const last = smooth[smooth.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function redrawMainCanvas() {
    if (!mainCtx || !mainCanvas) return;
    const dpr = getDpr();
    const p = curPage();
    const dim = pageDim();
    mainCtx.save();
    mainCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    mainCtx.clearRect(0, 0, viewport.clientWidth, viewport.clientHeight);
    mainCtx.translate(renderPanX, renderPanY);
    mainCtx.scale(renderZoom, renderZoom);

    mainCtx.shadowColor = 'rgba(0,0,0,0.12)';
    mainCtx.shadowBlur = 14;
    mainCtx.shadowOffsetY = 4;
    mainCtx.fillStyle = '#FFFFFF';
    mainCtx.fillRect(0, 0, dim.w, dim.h);
    mainCtx.shadowColor = 'transparent';

    drawTemplate(mainCtx, p, dim);
    for (const st of p.strokes) {
      drawStrokePath(mainCtx, st, selectedIds.has(st.id));
    }
    mainCtx.restore();
  }

  function redrawLiveCanvas() {
    if (!liveCtx || !liveCanvas) return;
    const dpr = getDpr();
    liveCtx.save();
    liveCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    liveCtx.clearRect(0, 0, viewport.clientWidth, viewport.clientHeight);
    liveCtx.translate(renderPanX, renderPanY);
    liveCtx.scale(renderZoom, renderZoom);

    if (activeStroke) drawStrokePath(liveCtx, activeStroke, false);
    if (lassoPath && lassoPath.length > 1) {
      liveCtx.save();
      liveCtx.strokeStyle = '#4F6E57';
      liveCtx.setLineDash([5, 4]);
      liveCtx.lineWidth = 1.4 / renderZoom;
      liveCtx.beginPath();
      liveCtx.moveTo(lassoPath[0].x, lassoPath[0].y);
      for (const pt of lassoPath) liveCtx.lineTo(pt.x, pt.y);
      liveCtx.closePath();
      liveCtx.stroke();
      liveCtx.restore();
    }
    if (cropRect) {
      liveCtx.save();
      liveCtx.fillStyle = 'rgba(79,110,87,0.14)';
      liveCtx.strokeStyle = '#4F6E57';
      liveCtx.setLineDash([6, 4]);
      liveCtx.lineWidth = 1.5 / renderZoom;
      liveCtx.fillRect(cropRect.x, cropRect.y, cropRect.w, cropRect.h);
      liveCtx.strokeRect(cropRect.x, cropRect.y, cropRect.w, cropRect.h);
      liveCtx.restore();
    }
    liveCtx.restore();
  }

  function pushUndo() {
    const p = curPage();
    undoStack.push(JSON.stringify({ strokes: p.strokes, texts: p.texts }));
    if (undoStack.length > 40) undoStack.shift();
    redoStack = [];
  }

  function eraseAt(pt) {
    const p = curPage();
    const r = Math.max(8, currentWidth * 2.5);
    const before = p.strokes.length;
    p.strokes = p.strokes.filter((st) => {
      if (eraserMode === 'stroke') {
        return !st.pts.some((q) => Math.hypot(q.x - pt.x, q.y - pt.y) < r + st.width / 2);
      }
      return true;
    });
    if (eraserMode === 'precision') {
      const next = [];
      for (const st of p.strokes) {
        if (st.kind === 'shape') {
          if (!st.pts.some((q) => Math.hypot(q.x - pt.x, q.y - pt.y) < r)) next.push(st);
          continue;
        }
        let seg = [];
        for (const q of st.pts) {
          if (Math.hypot(q.x - pt.x, q.y - pt.y) < r) {
            if (seg.length > 1) next.push({ ...st, id: st.id + '_' + Math.random().toString(36).slice(2, 6), pts: seg });
            seg = [];
          } else seg.push(q);
        }
        if (seg.length > 1) next.push({ ...st, id: st.id + '_' + Math.random().toString(36).slice(2, 6), pts: seg });
      }
      p.strokes = next;
    }
    if (p.strokes.length !== before || eraserMode === 'precision') {
      redrawMainCanvas();
      hooks.onSave();
    }
  }

  function pointInPoly(pt, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i].x, yi = poly[i].y, xj = poly[j].x, yj = poly[j].y;
      const intersect = ((yi > pt.y) !== (yj > pt.y)) && (pt.x < (xj - xi) * (pt.y - yi) / (yj - yi + 1e-6) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function stopMomentum() {
    if (momentumRaf) { cancelAnimationFrame(momentumRaf); momentumRaf = null; }
  }

  function startMomentum() {
    stopMomentum();
    const step = () => {
      if (Math.hypot(velX, velY) < 0.25) { momentumRaf = null; commitCameraNow(); return; }
      panX += velX;
      panY += velY;
      velX *= 0.92;
      velY *= 0.92;
      applyStagePreviewTransform();
      momentumRaf = requestAnimationFrame(step);
    };
    momentumRaf = requestAnimationFrame(step);
  }

  function isPalm(e) {
    if (e.pointerType === 'pen') {
      activePenId = e.pointerId;
      lastPenTime = performance.now();
      return false;
    }
    if (e.pointerType === 'touch') {
      // Nur echte Handballen (sehr große Fläche) blockieren, damit Finger-Zoom immer funktioniert
      if (e.width > 95 || e.height > 95) return true;
      if (activePenId !== null && performance.now() - lastPenTime < 350) return true;
    }
    return false;
  }

  /* ---------------------------------------------------------------------
   * 100 % durchsichtige, zweistufige Textfelder
   * --------------------------------------------------------------------- */
  function renderTextLayer() {
    if (!textLayer) return;
    const p = curPage();
    textLayer.innerHTML = '';
    textLayer.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${zoom})`;

    for (const t of p.texts) {
      const box = document.createElement('div');
      box.className = 'nb-textbox' + (selectedTextId === t.id ? ' selected' : '') + (editingTextId === t.id ? ' editing' : '');
      box.style.left = `${t.x}px`;
      box.style.top = `${t.y}px`;
      box.style.color = t.color || '#232A24';
      box.style.background = 'transparent';
      box.style.backgroundColor = 'transparent';
      box.style.fontFamily = `'${t.font || defaultFont}', 'Bubblegum Sans', sans-serif`;
      box.style.fontSize = `${t.size || 20}px`;

      if (selectedTextId === t.id && editingTextId !== t.id) {
        const mini = document.createElement('div');
        mini.className = 'nb-textbox-mini';
        const btnEdit = document.createElement('button');
        btnEdit.textContent = 'Bearbeiten';
        btnEdit.onclick = (ev) => { ev.stopPropagation(); editingTextId = t.id; renderTextLayer(); focusText(t.id); };
        const btnDel = document.createElement('button');
        btnDel.textContent = 'Löschen';
        btnDel.onclick = (ev) => {
          ev.stopPropagation();
          pushUndo();
          p.texts = p.texts.filter((x) => x.id !== t.id);
          selectedTextId = null; editingTextId = null;
          renderTextLayer(); hooks.onSave();
        };
        mini.append(btnEdit, btnDel);
        box.appendChild(mini);
      }

      const content = document.createElement('div');
      content.className = 'nb-textbox-content';
      content.style.background = 'transparent';
      content.style.backgroundColor = 'transparent';
      content.dataset.tid = t.id;
      content.contentEditable = editingTextId === t.id ? 'true' : 'false';
      content.textContent = t.text || '';
      content.oninput = () => { t.text = content.textContent; hooks.onSave(); };
      box.appendChild(content);

      // 1× Klick = Auswählen & Verschieben, 2× Klick = Bearbeiten
      let dragState = null;
      box.onpointerdown = (ev) => {
        if (editingTextId === t.id) return;
        ev.stopPropagation();
        if (selectedTextId === t.id && ev.detail === 2) {
          editingTextId = t.id;
          renderTextLayer();
          focusText(t.id);
          return;
        }
        selectedTextId = t.id;
        dragState = { x: ev.clientX, y: ev.clientY, ox: t.x, oy: t.y };
        try { box.setPointerCapture(ev.pointerId); } catch {}
        renderTextLayer();
      };
      box.onpointermove = (ev) => {
        if (!dragState) return;
        t.x = dragState.ox + (ev.clientX - dragState.x) / zoom;
        t.y = dragState.oy + (ev.clientY - dragState.y) / zoom;
        box.style.left = `${t.x}px`;
        box.style.top = `${t.y}px`;
      };
      box.onpointerup = () => {
        if (dragState) { dragState = null; hooks.onSave(); }
      };
      box.ondblclick = (ev) => {
        ev.stopPropagation();
        selectedTextId = t.id;
        editingTextId = t.id;
        renderTextLayer();
        focusText(t.id);
      };

      textLayer.appendChild(box);
    }
  }

  function focusText(id) {
    setTimeout(() => {
      const el = textLayer?.querySelector(`[data-tid="${id}"]`);
      if (el) el.focus();
    }, 20);
  }

  /* ---------------------------------------------------------------------
   * Pointer-, Pinch- & 1-Finger-Scroll-Events
   * --------------------------------------------------------------------- */
  function bindViewportEvents() {
    let gestureBaseZoom = null;
    let gestureBasePanX = 0, gestureBasePanY = 0, gestureMidX = 0, gestureMidY = 0;
    viewport.addEventListener('gesturestart', (e) => {
      e.preventDefault();
      stopMomentum();
      const rect = viewport.getBoundingClientRect();
      gestureBaseZoom = zoom;
      gestureMidX = (e.clientX || rect.left + rect.width / 2) - rect.left;
      gestureMidY = (e.clientY || rect.top + rect.height / 2) - rect.top;
      gestureBasePanX = panX;
      gestureBasePanY = panY;
    }, { passive: false });
    viewport.addEventListener('gesturechange', (e) => {
      e.preventDefault();
      if (gestureBaseZoom === null || pointers.size >= 2) return;
      const wx = (gestureMidX - gestureBasePanX) / gestureBaseZoom;
      const wy = (gestureMidY - gestureBasePanY) / gestureBaseZoom;
      zoom = clamp(gestureBaseZoom * (e.scale || 1), 0.5, 7.0);
      panX = gestureMidX - wx * zoom;
      panY = gestureMidY - wy * zoom;
      applyStagePreviewTransform();
      scheduleCommit(80);
    }, { passive: false });
    viewport.addEventListener('gestureend', (e) => {
      e.preventDefault();
      gestureBaseZoom = null;
      scheduleCommit(90);
    }, { passive: false });

    viewport.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        zoomAt(e.deltaY < 0 ? 1.12 : 0.89, e.clientX, e.clientY);
      } else {
        panX -= e.deltaX;
        panY -= e.deltaY;
        applyStagePreviewTransform();
        scheduleCommit(100);
      }
    }, { passive: false });

    viewport.addEventListener('pointerdown', (e) => {
      stopMomentum();
      if (isPalm(e)) return;
      if (e.pointerType === 'touch') {
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        try { viewport.setPointerCapture(e.pointerId); } catch {}
        if (pointers.size === 2) {
          const [a, b] = [...pointers.values()];
          const dist = Math.hypot(b.x - a.x, b.y - a.y) || 1;
          const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
          const rect = viewport.getBoundingClientRect();
          pinchStart = {
            dist, zoom,
            wx: (mid.x - rect.left - panX) / zoom,
            wy: (mid.y - rect.top - panY) / zoom
          };
          oneFingerPan = null;
          isDrawing = false;
          return;
        }
        if (pencilOnly) {
          oneFingerPan = { x: e.clientX, y: e.clientY, px: panX, py: panY, t: performance.now() };
          velX = 0; velY = 0;
          return;
        }
      }

      if (editingTextId || selectedTextId) {
        selectedTextId = null; editingTextId = null; renderTextLayer();
        if (tool !== 'text') return;
      }

      const pt = screenToWorld(e.clientX, e.clientY);
      if (tool === 'text') {
        pushUndo();
        const t = { id: 't_' + Date.now(), x: pt.x, y: pt.y, text: '', font: defaultFont, size: 22, color: penColor };
        curPage().texts.push(t);
        selectedTextId = t.id;
        editingTextId = t.id;
        renderTextLayer();
        focusText(t.id);
        hooks.onSave();
        return;
      }

      try { viewport.setPointerCapture(e.pointerId); } catch {}
      isDrawing = true;

      if (tool === 'pen' || tool === 'ballpoint' || tool === 'highlighter' || tool === 'laser') {
        if (tool !== 'laser') pushUndo();
        activeStroke = {
          id: 's_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          tool,
          kind: 'free',
          color: tool === 'highlighter' ? hlColor : (tool === 'laser' ? '#D9534F' : penColor),
          width: tool === 'highlighter' ? Math.max(10, currentWidth * 3.5) : currentWidth,
          isBallpoint: tool === 'ballpoint',
          pts: [pt]
        };
      } else if (tool === 'shape') {
        pushUndo();
        shapeStart = pt;
        activeStroke = { id: 'sh_' + Date.now(), tool: 'pen', kind: 'shape', shapeType, color: penColor, width: currentWidth, pts: [pt, pt] };
      } else if (tool === 'eraser') {
        pushUndo();
        eraseAt(pt);
      } else if (tool === 'lasso') {
        if (selectedIds.size) {
          dragLassoStart = pt;
        } else {
          lassoPath = [pt];
        }
      } else if (tool === 'crop') {
        cropRect = { x: pt.x, y: pt.y, w: 0, h: 0, sx: pt.x, sy: pt.y };
      }
      redrawLiveCanvas();
    });

    viewport.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') {
        if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.size === 2 && pinchStart) {
          const [a, b] = [...pointers.values()];
          const dist = Math.hypot(b.x - a.x, b.y - a.y) || 1;
          const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
          const rect = viewport.getBoundingClientRect();
          zoom = clamp(pinchStart.zoom * (dist / pinchStart.dist), 0.5, 7.0);
          panX = (mid.x - rect.left) - pinchStart.wx * zoom;
          panY = (mid.y - rect.top) - pinchStart.wy * zoom;
          applyStagePreviewTransform();
          scheduleCommit(90);
          return;
        }
        if (oneFingerPan && pencilOnly) {
          const now = performance.now();
          const nx = oneFingerPan.px + (e.clientX - oneFingerPan.x);
          const ny = oneFingerPan.py + (e.clientY - oneFingerPan.y);
          velX = (nx - panX) * 0.7;
          velY = (ny - panY) * 0.7;
          panX = nx; panY = ny;
          oneFingerPan.t = now;
          applyStagePreviewTransform();
          return;
        }
      }

      if (!isDrawing) return;
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      for (const ce of evs) {
        const pt = screenToWorld(ce.clientX, ce.clientY);
        if (activeStroke && (tool === 'pen' || tool === 'ballpoint' || tool === 'highlighter' || tool === 'laser')) {
          activeStroke.pts.push(pt);
        } else if (activeStroke && tool === 'shape') {
          activeStroke.pts = [shapeStart, pt];
        } else if (tool === 'eraser') {
          eraseAt(pt);
        } else if (tool === 'lasso') {
          if (dragLassoStart) {
            const dx = pt.x - dragLassoStart.x, dy = pt.y - dragLassoStart.y;
            dragLassoStart = pt;
            for (const st of curPage().strokes) {
              if (selectedIds.has(st.id)) st.pts = st.pts.map((q) => ({ x: q.x + dx, y: q.y + dy }));
            }
            redrawMainCanvas();
          } else if (lassoPath) lassoPath.push(pt);
        } else if (tool === 'crop' && cropRect) {
          cropRect.x = Math.min(cropRect.sx, pt.x);
          cropRect.y = Math.min(cropRect.sy, pt.y);
          cropRect.w = Math.abs(pt.x - cropRect.sx);
          cropRect.h = Math.abs(pt.y - cropRect.sy);
        }
      }
      redrawLiveCanvas();
    });

    const finishPointer = (e) => {
      if (e.pointerType === 'pen' && activePenId === e.pointerId) {
        activePenId = null;
        lastPenTime = performance.now();
      }
      if (e.pointerType === 'touch') {
        pointers.delete(e.pointerId);
        if (pointers.size < 2 && pinchStart) {
          pinchStart = null;
          scheduleCommit(90);
        }
        if (oneFingerPan && pencilOnly && pointers.size === 0) {
          oneFingerPan = null;
          startMomentum();
          return;
        }
      }
      if (!isDrawing) return;
      isDrawing = false;

      if (activeStroke && tool !== 'laser') {
        curPage().strokes.push(activeStroke);
        hooks.onSave();
        redrawMainCanvas();
      } else if (tool === 'lasso') {
        if (lassoPath && lassoPath.length > 2) {
          selectedIds = new Set();
          for (const st of curPage().strokes) {
            if (st.pts.some((q) => pointInPoly(q, lassoPath))) selectedIds.add(st.id);
          }
          redrawMainCanvas();
        }
        dragLassoStart = null;
        lassoPath = null;
      } else if (tool === 'crop' && cropRect && cropRect.w > 12 && cropRect.h > 12) {
        const img = renderCropDataUrl(cropRect);
        cropRect = null;
        redrawLiveCanvas();
        hooks.onExportImage(img);
      }
      activeStroke = null;
      shapeStart = null;
      cropRect = null;
      redrawLiveCanvas();
    };
    viewport.addEventListener('pointerup', finishPointer);
    viewport.addEventListener('pointercancel', finishPointer);
  }

  function renderPageDataUrl() {
    const p = curPage();
    const dim = pageDim();
    const c = document.createElement('canvas');
    c.width = dim.w * 2; c.height = dim.h * 2;
    const ctx = c.getContext('2d');
    ctx.scale(2, 2);
    drawTemplate(ctx, p, dim);
    for (const st of p.strokes) drawStrokePath(ctx, st, false);
    for (const t of p.texts) {
      ctx.fillStyle = t.color || '#232A24';
      ctx.font = `${t.size || 20}px '${t.font || defaultFont}', 'Bubblegum Sans', sans-serif`;
      ctx.fillText(t.text || '', t.x + 6, t.y + (t.size || 20) + 4);
    }
    return c.toDataURL('image/png');
  }

  function renderCropDataUrl(rect) {
    const p = curPage();
    const dim = pageDim();
    const c = document.createElement('canvas');
    c.width = Math.max(10, Math.round(rect.w * 2));
    c.height = Math.max(10, Math.round(rect.h * 2));
    const ctx = c.getContext('2d');
    ctx.scale(2, 2);
    ctx.translate(-rect.x, -rect.y);
    drawTemplate(ctx, p, dim);
    for (const st of p.strokes) drawStrokePath(ctx, st, false);
    return c.toDataURL('image/png');
  }

  function updateToolbarUI() {
    document.querySelectorAll('[data-nb-tool]').forEach((b) => {
      b.classList.toggle('active', b.dataset.nbTool === tool);
    });
    const pencilBtn = document.getElementById('nbPencilBtn');
    if (pencilBtn) pencilBtn.classList.toggle('active', pencilOnly);
    const pLabel = document.getElementById('nbPageLabel');
    if (pLabel) pLabel.textContent = `Seite ${pageIndex + 1} / ${nbRef.pages.length}`;
    const slotWrap = document.getElementById('nbWidthSlots');
    if (slotWrap) {
      slotWrap.innerHTML = widthSlots.map((w, i) =>
        `<button class="nb-width-slot ${i === activeSlot ? 'active' : ''}" data-slot="${i}">${fmtPt(w)}</button>`
      ).join('');
      slotWrap.querySelectorAll('[data-slot]').forEach((b) => {
        b.onclick = () => {
          activeSlot = Number(b.dataset.slot);
          currentWidth = widthSlots[activeSlot];
          syncWidthInputs();
          updateToolbarUI();
        };
      });
    }
    const swWrap = document.getElementById('nbQuickColors');
    if (swWrap) {
      swWrap.innerHTML = savedColors.slice(0, 6).map((c) =>
        `<button class="nb-swatch ${c.toLowerCase() === penColor.toLowerCase() ? 'active' : ''}" style="background:${c}" data-color="${c}" title="${c}"></button>`
      ).join('');
      swWrap.querySelectorAll('[data-color]').forEach((b) => {
        b.onclick = () => { penColor = b.dataset.color; updateToolbarUI(); };
      });
    }
  }

  function syncWidthInputs() {
    const sl = document.getElementById('nbWidthSlider');
    const num = document.getElementById('nbWidthNum');
    const lbl = document.getElementById('nbWidthLabel');
    if (sl) sl.value = currentWidth;
    if (num) num.value = currentWidth.toFixed(1);
    if (lbl) lbl.textContent = fmtPt(currentWidth);
  }

  function saveSettings() {
    hooks.onSaveSettings({ widthSlots, applePencilMode: pencilOnly, savedColors, defaultFont, customFonts });
  }

  function setExactWidth(v) {
    currentWidth = clamp(Math.round(Number(v) * 10) / 10, 0.5, 10.0);
    widthSlots[activeSlot] = currentWidth;
    syncWidthInputs();
    updateToolbarUI();
    saveSettings();
  }

  /* ---------------------------------------------------------------------
   * Präziser 2D-HSV/RGB/HEX-Farbwähler mit Fadenkreuz & Rückwärts-Sync
   * --------------------------------------------------------------------- */
  function hsvToHex(h, s, v) {
    const f = (n) => {
      const k = (n + h / 60) % 6;
      const val = v - v * s * Math.max(Math.min(k, 4 - k, 1), 0);
      return Math.round(val * 255).toString(16).padStart(2, '0');
    };
    return `#${f(5)}${f(3)}${f(1)}`;
  }
  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return { r: 35, g: 42, b: 36 };
    return { r: parseInt(clean.slice(0, 2), 16), g: parseInt(clean.slice(2, 4), 16), b: parseInt(clean.slice(4, 6), 16) };
  }
  function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map((n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0')).join('');
  }
  function rgbToHsv(r, g, b) {
    const rn = r / 255, gn = g / 255, bn = b / 255;
    const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn), d = max - min;
    let h = 0;
    if (d !== 0) {
      if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
      else if (max === gn) h = ((bn - rn) / d + 2) * 60;
      else h = ((rn - gn) / d + 4) * 60;
    }
    const s = max === 0 ? 0 : d / max;
    return { h, s, v: max };
  }

  function drawSvSpectrum() {
    const c = document.getElementById('nbSvCanvas');
    if (!c) return;
    const ctx = c.getContext('2d');
    ctx.fillStyle = `hsl(${hsv.h}, 100%, 50%)`;
    ctx.fillRect(0, 0, c.width, c.height);
    const wg = ctx.createLinearGradient(0, 0, c.width, 0);
    wg.addColorStop(0, '#FFF'); wg.addColorStop(1, 'transparent');
    ctx.fillStyle = wg; ctx.fillRect(0, 0, c.width, c.height);
    const bg = ctx.createLinearGradient(0, 0, 0, c.height);
    bg.addColorStop(0, 'transparent'); bg.addColorStop(1, '#000');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, c.width, c.height);

    // Sichtbares Auswahl-Fadenkreuz
    const cx = hsv.s * c.width;
    const cy = (1 - hsv.v) * c.height;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 8.5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(0,0,0,0.45)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  function syncColorModalInputs(hex) {
    const rgb = hexToRgb(hex);
    const hIn = document.getElementById('nbHexInput');
    const hueSl = document.getElementById('nbHueSlider');
    const rN = document.getElementById('nbRNum'), gN = document.getElementById('nbGNum'), bN = document.getElementById('nbBNum');
    const pv = document.getElementById('nbColorPreview');
    if (hIn) hIn.value = hex.toUpperCase();
    if (hueSl) hueSl.value = Math.round(hsv.h);
    if (rN) rN.value = rgb.r; if (gN) gN.value = rgb.g; if (bN) bN.value = rgb.b;
    if (pv) pv.style.background = hex;
    const nat = document.getElementById('nbNativeColorInput');
    if (nat && /^#[0-9a-fA-F]{6}$/.test(hex)) nat.value = hex;
  }

  /* ---------------------------------------------------------------------
   * Dauerhafter Font-Import (Geräte-Dateien als Data-URL + iFont-Namen)
   * --------------------------------------------------------------------- */
  function fontNameOf(entry) { return typeof entry === 'string' ? entry : entry?.name; }

  async function ensureCustomFontsLoaded() {
    for (const entry of customFonts) {
      if (entry && typeof entry === 'object' && entry.name && entry.dataUrl && !loadedFontNames.has(entry.name)) {
        try {
          const ff = new FontFace(entry.name, `url(${entry.dataUrl})`);
          await ff.load();
          document.fonts.add(ff);
          loadedFontNames.add(entry.name);
        } catch {}
      }
    }
  }

  function refreshFontSelect() {
    const sel = document.getElementById('nbFontSel');
    if (!sel) return;
    const base = ['Bubblegum Sans', 'Source Serif 4', 'Cormorant Garamond', 'Georgia', 'Arial'];
    const names = [...base];
    for (const entry of customFonts) {
      const n = fontNameOf(entry);
      if (n && !names.includes(n)) names.push(n);
    }
    sel.innerHTML = names.map((f) => `<option value="${f}" ${f === defaultFont ? 'selected' : ''}>${f}</option>`).join('');
  }

  function togglePopover(id) {
    document.querySelectorAll('.nb-popover').forEach((p) => {
      if (p.id === id) p.classList.toggle('hidden');
      else p.classList.add('hidden');
    });
  }

  function bindStaticControls() {
    if (viewport.dataset.bound) return;
    viewport.dataset.bound = '1';
    bindViewportEvents();

    document.getElementById('nbCloseBtn').onclick = () => {
      document.getElementById('nbOverlay').classList.add('hidden');
      hooks.onClose();
    };
    document.querySelectorAll('[data-nb-tool]').forEach((b) => {
      b.onclick = () => {
        const next = b.dataset.nbTool;
        if (tool === next && (next === 'pen' || next === 'ballpoint' || next === 'eraser' || next === 'shape' || next === 'text')) {
          togglePopover((next === 'pen' || next === 'ballpoint') ? 'nbPenPop' : next === 'eraser' ? 'nbEraserPop' : next === 'shape' ? 'nbShapePop' : 'nbFontPop');
        } else {
          tool = next;
          selectedIds.clear();
          document.querySelectorAll('.nb-popover').forEach((p) => p.classList.add('hidden'));
        }
        updateToolbarUI();
      };
    });
    document.getElementById('nbUndoBtn').onclick = () => {
      if (!undoStack.length) return;
      const p = curPage();
      redoStack.push(JSON.stringify({ strokes: p.strokes, texts: p.texts }));
      const snap = JSON.parse(undoStack.pop());
      p.strokes = snap.strokes; p.texts = snap.texts;
      redrawMainCanvas(); renderTextLayer(); hooks.onSave();
    };
    document.getElementById('nbRedoBtn').onclick = () => {
      if (!redoStack.length) return;
      const p = curPage();
      undoStack.push(JSON.stringify({ strokes: p.strokes, texts: p.texts }));
      const snap = JSON.parse(redoStack.pop());
      p.strokes = snap.strokes; p.texts = snap.texts;
      redrawMainCanvas(); renderTextLayer(); hooks.onSave();
    };
    document.getElementById('nbPencilBtn').onclick = () => {
      pencilOnly = !pencilOnly;
      updateToolbarUI();
      saveSettings();
    };
    document.getElementById('nbZoomInBtn').onclick = () => {
      const r = viewport.getBoundingClientRect();
      zoomAt(1.2, r.left + r.width / 2, r.top + r.height / 2);
    };
    document.getElementById('nbZoomOutBtn').onclick = () => {
      const r = viewport.getBoundingClientRect();
      zoomAt(0.83, r.left + r.width / 2, r.top + r.height / 2);
    };
    document.getElementById('nbFitBtn').onclick = fitPageToViewport;

    document.getElementById('nbPrevPage').onclick = () => { if (pageIndex > 0) { pageIndex--; renderTextLayer(); redrawMainCanvas(); updateToolbarUI(); } };
    document.getElementById('nbNextPage').onclick = () => {
      if (pageIndex < nbRef.pages.length - 1) pageIndex++;
      else {
        nbRef.pages.push({ id: 'p_' + Date.now(), template: curPage().template, size: curPage().size, strokes: [], texts: [] });
        pageIndex = nbRef.pages.length - 1;
      }
      renderTextLayer(); redrawMainCanvas(); updateToolbarUI(); hooks.onSave();
    };
    document.getElementById('nbAddPageBtn').onclick = () => {
      nbRef.pages.push({ id: 'p_' + Date.now(), template: curPage().template, size: curPage().size, strokes: [], texts: [] });
      pageIndex = nbRef.pages.length - 1;
      renderTextLayer(); redrawMainCanvas(); updateToolbarUI(); hooks.onSave();
    };
    document.getElementById('nbPageToCardBtn').onclick = () => hooks.onExportImage(renderPageDataUrl());
    document.getElementById('nbExportPngBtn').onclick = () => {
      const a = document.createElement('a');
      a.href = renderPageDataUrl();
      a.download = `ratio-legis-seite-${pageIndex + 1}.png`;
      a.click();
    };

    // Template & size popover
    document.getElementById('nbTemplateBtn').onclick = () => {
      const selT = document.getElementById('nbTemplateSel');
      const selS = document.getElementById('nbSizeSel');
      selT.innerHTML = TEMPLATES.map((t) => `<option value="${t.id}" ${t.id === curPage().template ? 'selected' : ''}>${t.label}</option>`).join('');
      selS.innerHTML = Object.entries(PAGE_SIZES).map(([k, v]) => `<option value="${k}" ${k === curPage().size ? 'selected' : ''}>${v.label}</option>`).join('');
      togglePopover('nbTemplatePop');
    };
    document.getElementById('nbTemplateSel').onchange = (e) => { curPage().template = e.target.value; redrawMainCanvas(); hooks.onSave(); };
    document.getElementById('nbSizeSel').onchange = (e) => { curPage().size = e.target.value; fitPageToViewport(); hooks.onSave(); };

    // Exact width 0.5 – 10.0 pt
    document.getElementById('nbWidthSlider').oninput = (e) => setExactWidth(e.target.value);
    document.getElementById('nbWidthNum').onchange = (e) => setExactWidth(e.target.value);
    document.getElementById('nbWidthMinus').onclick = () => setExactWidth(currentWidth - 0.1);
    document.getElementById('nbWidthPlus').onclick = () => setExactWidth(currentWidth + 0.1);

    // Eraser / Shape
    document.getElementById('nbEraserMode').onchange = (e) => { eraserMode = e.target.value; };
    document.getElementById('nbShapeType').onchange = (e) => { shapeType = e.target.value; };

    // Free Color Picker
    const openColor = () => {
      const rgb = hexToRgb(penColor);
      hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
      document.getElementById('nbColorModal').classList.remove('hidden');
      drawSvSpectrum();
      syncColorModalInputs(penColor);
    };
    document.getElementById('nbOpenColorBtn').onclick = openColor;
    document.getElementById('nbPenColorBtn').onclick = openColor;
    document.getElementById('nbColorCloseBtn').onclick = () => document.getElementById('nbColorModal').classList.add('hidden');
    document.getElementById('nbHueSlider').oninput = (e) => {
      hsv.h = Number(e.target.value);
      penColor = hsvToHex(hsv.h, hsv.s, hsv.v);
      drawSvSpectrum();
      syncColorModalInputs(penColor);
    };
    const sv = document.getElementById('nbSvCanvas');
    const pickSv = (e) => {
      const r = sv.getBoundingClientRect();
      hsv.s = clamp((e.clientX - r.left) / r.width, 0, 1);
      hsv.v = 1 - clamp((e.clientY - r.top) / r.height, 0, 1);
      penColor = hsvToHex(hsv.h, hsv.s, hsv.v);
      drawSvSpectrum();
      syncColorModalInputs(penColor);
    };
    sv.onpointerdown = (e) => { isColorPicking = true; try { sv.setPointerCapture(e.pointerId); } catch {} pickSv(e); };
    sv.onpointermove = (e) => { if (isColorPicking) pickSv(e); };
    sv.onpointerup = () => { isColorPicking = false; };
    document.getElementById('nbHexInput').onchange = (e) => {
      let val = e.target.value.trim();
      if (!val.startsWith('#')) val = '#' + val;
      if (/^#[0-9a-fA-F]{6}$/.test(val)) {
        penColor = val;
        const rgb = hexToRgb(val);
        hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
        drawSvSpectrum();
        syncColorModalInputs(penColor);
      }
    };
    ['nbRNum', 'nbGNum', 'nbBNum'].forEach((id) => {
      document.getElementById(id).oninput = () => {
        const r = clamp(Number(document.getElementById('nbRNum').value) || 0, 0, 255);
        const g = clamp(Number(document.getElementById('nbGNum').value) || 0, 0, 255);
        const b = clamp(Number(document.getElementById('nbBNum').value) || 0, 0, 255);
        penColor = rgbToHex(r, g, b);
        hsv = rgbToHsv(r, g, b);
        drawSvSpectrum();
        syncColorModalInputs(penColor);
      };
    });
    document.getElementById('nbSaveColorBtn').onclick = () => {
      savedColors = [penColor, ...savedColors.filter((c) => c.toLowerCase() !== penColor.toLowerCase())].slice(0, 12);
      updateToolbarUI();
      saveSettings();
      document.getElementById('nbColorModal').classList.add('hidden');
    };

    // Font selector + iFont + dauerhafter Geräte-Datei-Import
    document.getElementById('nbFontSel').onchange = (e) => {
      defaultFont = e.target.value;
      saveSettings();
    };
    document.getElementById('nbAddIfonBtn').onclick = () => {
      const name = document.getElementById('nbIfonInput').value.trim();
      if (!name) return;
      if (!customFonts.some((f) => fontNameOf(f) === name)) customFonts.push(name);
      defaultFont = name;
      document.getElementById('nbIfonInput').value = '';
      refreshFontSelect();
      saveSettings();
    };
    document.getElementById('nbFontFile').onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const name = file.name.replace(/\.(ttf|otf|woff2?)$/i, '').trim() || 'EigeneSchrift';
      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = reader.result;
        try {
          const ff = new FontFace(name, `url(${dataUrl})`);
          await ff.load();
          document.fonts.add(ff);
          loadedFontNames.add(name);
          customFonts = customFonts.filter((f) => fontNameOf(f) !== name);
          customFonts.push({ name, dataUrl });
          defaultFont = name;
          refreshFontSelect();
          saveSettings();
          if (selectedTextId) {
            const t = curPage().texts.find((x) => x.id === selectedTextId);
            if (t) { t.font = name; renderTextLayer(); hooks.onSave(); }
          }
        } catch {
          alert('Die Schriftdatei konnte nicht geladen werden (.ttf, .otf, .woff oder .woff2 nutzen).');
        }
        e.target.value = '';
      };
      reader.readAsDataURL(file);
    };
    document.getElementById('nbFontBtn').onclick = () => { refreshFontSelect(); togglePopover('nbFontPop'); };
    document.getElementById('nbDeleteLassoBtn').onclick = () => {
      if (!selectedIds.size) return;
      pushUndo();
      curPage().strokes = curPage().strokes.filter((s) => !selectedIds.has(s.id));
      selectedIds.clear();
      redrawMainCanvas(); hooks.onSave();
    };
    window.addEventListener('resize', () => {
      if (!document.getElementById('nbOverlay').classList.contains('hidden')) commitCameraNow();
    });
  }

  function open(nb, settings, callbackHooks) {
    nbRef = nb;
    hooks = callbackHooks;
    pageIndex = 0;
    undoStack = []; redoStack = []; selectedIds.clear(); selectedTextId = null; editingTextId = null;
    if (settings) {
      if (Array.isArray(settings.widthSlots)) widthSlots = settings.widthSlots;
      if (typeof settings.applePencilMode === 'boolean') pencilOnly = settings.applePencilMode;
      if (Array.isArray(settings.savedColors)) savedColors = settings.savedColors;
      if (settings.defaultFont) defaultFont = settings.defaultFont;
      if (Array.isArray(settings.customFonts)) customFonts = settings.customFonts;
    }
    currentWidth = widthSlots[activeSlot] || 1.5;

    viewport = document.getElementById('nbViewport');
    stage = document.getElementById('nbStage');
    mainCanvas = document.getElementById('nbMainCanvas');
    liveCanvas = document.getElementById('nbLiveCanvas');
    textLayer = document.getElementById('nbTextLayer');
    mainCtx = mainCanvas.getContext('2d');
    liveCtx = liveCanvas.getContext('2d');

    document.getElementById('nbDocTitle').textContent = nb.title || 'Notizbuch';
    document.getElementById('nbOverlay').classList.remove('hidden');
    bindStaticControls();
    ensureCustomFontsLoaded().then(() => { refreshFontSelect(); renderTextLayer(); });
    syncWidthInputs();
    updateToolbarUI();
    fitPageToViewport();
    renderTextLayer();
  }

  return { open, isBusy };
})();
