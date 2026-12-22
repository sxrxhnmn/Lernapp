/* =====================================================================
 * Ratio Legis — GoodNotes-5 Vektor-Notizbuch (Kompletter Neuaufbau)
 * - Sprungfreier 700-%-Zoom & strikte Blattrand-Begrenzung
 * - 120Hz/240Hz Apple-Pencil-Engine (Kugelschreiber + drucksensitiver Füller)
 * - Hold-to-Shape (gerade Linie bei Halten) & seidige Bézier-Glättung
 * - GoodNotes-5 Farb-Slots (Stift & Textmarker getrennt) + Farbkreis
 * - 3 visuelle Strichstärken-Slots (0,5 – 10,0 pt exakt einstellbar)
 * - 100 % durchsichtige 2-Stufen-Textfelder + dauerhafter Font-Import
 * - Seitenübersicht-Grid & sauberes Aufräumen beim Schließen
 * ===================================================================== */
window.RLNotebook = (function () {
  const KARO_GRID = 22;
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
  const DEFAULT_PRESETS = [
    '#232A24', '#5A625B', '#FFFFFF', '#4F6E57', '#7B9B82',
    '#A87C7A', '#C0392B', '#D97757', '#E6A23C', '#E7D36C',
    '#6B859E', '#3A5FCD', '#5B7DB1', '#8E6FA8', '#C47E9A',
    '#F5DF6C', '#A8DFB8', '#F7B7B7', '#B8D4F2', '#D8C2F0'
  ];

  let hooks = {};
  let nbRef = null;
  let pageIndex = 0;

  // DOM & Contexts
  let viewport, stage, mainCanvas, liveCanvas, textLayer, mainCtx, liveCtx;

  // Werkzeuge & Stil
  let tool = 'pen'; // pen | eraser | highlighter | shape | lasso | text | crop | laser
  let penKind = 'ballpoint'; // ballpoint | fountain
  let eraserMode = 'stroke'; // stroke | precision
  let shapeType = 'rect'; // rect | ellipse | line | arrow
  let widthSlots = [1.5, 3.0, 5.5];
  let activeWidthSlot = 0;
  let currentWidth = 1.5;
  let pencilOnly = true;

  // GoodNotes-5 Farbslots (getrennt für Stift & Textmarker)
  let penColorSlots = ['#232A24', '#4F6E57', '#C0392B'];
  let activePenSlot = 0;
  let hlColorSlots = ['#F5DF6C', '#A8DFB8', '#F7B7B7'];
  let activeHlSlot = 0;
  let customPresets = [];
  let editingPresetsMode = false;
  let hsv = { h: 135, s: 0.28, v: 0.43 };
  let isWheelDragging = false;
  let wheelBaseCanvas = null;

  // Text & Fonts
  let defaultFont = 'Bubblegum Sans';
  let defaultFontSize = 22;
  let customFonts = [];
  let loadedFontNames = new Set();
  let selectedTextId = null;
  let editingTextId = null;

  // Kamera (eine einzige saubere Wahrheitsquelle)
  let zoom = 1, panX = 0, panY = 0;
  let renderZoom = 1, renderPanX = 0, renderPanY = 0;
  let commitTimer = null;
  let momentumRaf = null;
  let velX = 0, velY = 0;

  // Eingabe, Palm Rejection & 240Hz-Strichaufnahme
  let activePenId = null;
  let drawingPointerId = null;
  let lastPenTime = 0;
  let isDrawing = false;
  let activeStroke = null;
  let holdTimer = null;
  let holdSnapped = false;
  let laserFadeTimer = null;
  let liveRaf = null;
  let saveTimer = null;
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

  function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }
  function fmtPt(n) { return `${Number(n).toFixed(1).replace('.', ',')} pt`; }
  function getDpr() { return Math.min(window.devicePixelRatio || 1, 3); }
  function getPenColor() { return penColorSlots[activePenSlot] || '#232A24'; }
  function getHlColor() { return hlColorSlots[activeHlSlot] || '#F5DF6C'; }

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

  /* =====================================================================
   * 1. Kamera & sprungfreier 700-%-Zoom (strikt am Blattrand begrenzt)
   * ===================================================================== */
  function getMinZoom() {
    if (!viewport) return 0.5;
    const dim = pageDim();
    const vw = Math.max(1, viewport.clientWidth);
    const vh = Math.max(1, viewport.clientHeight);
    return clamp(Math.min(vw / dim.w, vh / dim.h), 0.25, 4.0);
  }

  function clampCamera() {
    if (!viewport) return;
    const dim = pageDim();
    const vw = Math.max(1, viewport.clientWidth);
    const vh = Math.max(1, viewport.clientHeight);
    const minZ = getMinZoom();
    if (!Number.isFinite(zoom) || zoom <= 0) zoom = minZ;
    zoom = clamp(zoom, minZ, 7.0);
    const pw = dim.w * zoom;
    const ph = dim.h * zoom;

    panX = pw <= vw ? (vw - pw) / 2 : clamp(panX, vw - pw, 0);
    panY = ph <= vh ? (vh - ph) / 2 : clamp(panY, vh - ph, 0);
    if (!Number.isFinite(panX)) panX = 0;
    if (!Number.isFinite(panY)) panY = 0;
  }

  function updateZoomLabel() {
    const zEl = document.getElementById('nbZoomLabel');
    if (zEl) zEl.textContent = `${Math.round(zoom * 100)}%`;
  }

  // GPU-Vorschau ohne Neu-Rasterung (120 FPS, Textlayer innerhalb #nbStage automatisch synchron)
  function applyStagePreview() {
    if (!stage) return;
    clampCamera();
    const scale = zoom / (renderZoom || 1);
    const tx = panX - renderPanX * scale;
    const ty = panY - renderPanY * scale;
    stage.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
    updateZoomLabel();
  }

  function scheduleCommit(delay = 110) {
    clearTimeout(commitTimer);
    commitTimer = setTimeout(() => {
      if (pointers.size > 0 || isDrawing) return;
      commitCameraNow();
    }, delay);
  }

  function commitCameraNow() {
    if (!viewport || !mainCanvas || !liveCanvas) return;
    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;
    if (vw < 10 || vh < 10) return;

    const dpr = getDpr();
    const pw = Math.round(vw * dpr);
    const ph = Math.round(vh * dpr);

    if (mainCanvas.width !== pw || mainCanvas.height !== ph) {
      mainCanvas.width = pw;
      mainCanvas.height = ph;
      mainCanvas.style.width = `${vw}px`;
      mainCanvas.style.height = `${vh}px`;
    }
    if (liveCanvas.width !== pw || liveCanvas.height !== ph) {
      liveCanvas.width = pw;
      liveCanvas.height = ph;
      liveCanvas.style.width = `${vw}px`;
      liveCanvas.style.height = `${vh}px`;
    }

    clampCamera();
    renderZoom = zoom;
    renderPanX = panX;
    renderPanY = panY;
    stage.style.transform = 'translate3d(0px, 0px, 0) scale(1)';

    if (textLayer) {
      textLayer.style.transform = `translate3d(${renderPanX}px, ${renderPanY}px, 0) scale(${renderZoom})`;
    }
    redrawMainCanvas();
    updateZoomLabel();
  }

  function zoomAt(factor, clientX, clientY) {
    if (!viewport) return;
    const rect = viewport.getBoundingClientRect();
    const sx = clientX - rect.left;
    const sy = clientY - rect.top;
    const wx = (sx - panX) / zoom;
    const wy = (sy - panY) / zoom;
    zoom = clamp(zoom * factor, getMinZoom(), 7.0);
    panX = sx - wx * zoom;
    panY = sy - wy * zoom;
    applyStagePreview();
    scheduleCommit(80);
  }

  function fitPageToViewport() {
    if (!viewport) return;
    if (viewport.clientWidth < 10 || viewport.clientHeight < 10) {
      requestAnimationFrame(fitPageToViewport);
      return;
    }
    zoom = getMinZoom();
    clampCamera();
    commitCameraNow();
  }

  function screenToWorld(clientX, clientY) {
    const rect = viewport.getBoundingClientRect();
    return {
      x: (clientX - rect.left - panX) / zoom,
      y: (clientY - rect.top - panY) / zoom
    };
  }

  function stopMomentum() {
    if (momentumRaf) { cancelAnimationFrame(momentumRaf); momentumRaf = null; }
  }

  function startMomentum() {
    stopMomentum();
    const step = () => {
      if (Math.hypot(velX, velY) < 0.25) { momentumRaf = null; commitCameraNow(); return; }
      const prevX = panX, prevY = panY;
      panX += velX;
      panY += velY;
      clampCamera();
      if (Math.abs(panX - prevX) < 0.05) velX = 0;
      if (Math.abs(panY - prevY) < 0.05) velY = 0;
      velX *= 0.89;
      velY *= 0.89;
      applyStagePreview();
      if (Math.hypot(velX, velY) < 0.25) { momentumRaf = null; commitCameraNow(); return; }
      momentumRaf = requestAnimationFrame(step);
    };
    momentumRaf = requestAnimationFrame(step);
  }

  /* =====================================================================
   * 2. Papiervorlagen & GoodNotes-5 Vektor-Renderer (Kuli + Füller)
   * ===================================================================== */
  function drawTemplate(ctx, p, dim) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, dim.w, dim.h);
    ctx.strokeStyle = '#E5EBE6';
    ctx.fillStyle = '#C6D1C8';
    ctx.lineWidth = 0.75;

    if (p.template === 'liniert_karo') {
      ctx.beginPath();
      for (let y = KARO_GRID; y < dim.h; y += KARO_GRID) {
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
      for (let x = KARO_GRID; x < dim.w; x += KARO_GRID) {
        ctx.moveTo(x, 0); ctx.lineTo(x, dim.h);
      }
      for (let y = KARO_GRID; y < dim.h; y += KARO_GRID) {
        ctx.moveTo(0, y); ctx.lineTo(dim.w, y);
      }
      ctx.stroke();
    } else if (p.template === 'punktraster') {
      for (let y = KARO_GRID; y < dim.h; y += KARO_GRID) {
        for (let x = KARO_GRID; x < dim.w; x += KARO_GRID) {
          ctx.beginPath();
          ctx.arc(x, y, 1.05, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (p.template === 'cornell') {
      ctx.strokeStyle = '#D2DDD5';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(140, 0); ctx.lineTo(140, dim.h - 110);
      ctx.moveTo(0, dim.h - 110); ctx.lineTo(dim.w, dim.h - 110);
      ctx.stroke();
    }
  }

  function chaikinSmooth(pts) {
    if (!pts || pts.length < 3) return pts;
    const out = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const pa = a.p ?? 0.5, pb = b.p ?? 0.5;
      out.push({ x: 0.75 * a.x + 0.25 * b.x, y: 0.75 * a.y + 0.25 * b.y, p: 0.75 * pa + 0.25 * pb });
      out.push({ x: 0.25 * a.x + 0.75 * b.x, y: 0.25 * a.y + 0.75 * b.y, p: 0.25 * pa + 0.75 * pb });
    }
    out.push(pts[pts.length - 1]);
    return out;
  }

  function drawArrowHead(ctx, from, to, width) {
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    const len = Math.max(10, width * 4.2);
    ctx.beginPath();
    ctx.moveTo(to.x, to.y);
    ctx.lineTo(to.x - len * Math.cos(angle - Math.PI / 6), to.y - len * Math.sin(angle - Math.PI / 6));
    ctx.moveTo(to.x, to.y);
    ctx.lineTo(to.x - len * Math.cos(angle + Math.PI / 6), to.y - len * Math.sin(angle + Math.PI / 6));
    ctx.stroke();
  }

  function drawStrokePath(ctx, st, isSelected) {
    if (!st.pts || !st.pts.length) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const isHl = st.tool === 'highlighter';
    ctx.globalAlpha = isHl ? 0.34 : 1;
    if (isHl) ctx.globalCompositeOperation = 'multiply';
    const col = isSelected ? '#4F6E57' : st.color;
    ctx.strokeStyle = col;
    ctx.fillStyle = col;
    ctx.lineWidth = st.width;

    if (st.kind === 'shape') {
      const a = st.pts[0], b = st.pts[st.pts.length - 1];
      ctx.beginPath();
      if (st.shapeType === 'line' || st.shapeType === 'arrow') {
        ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
        ctx.stroke();
        if (st.shapeType === 'arrow') drawArrowHead(ctx, a, b, st.width);
      } else if (st.shapeType === 'ellipse') {
        ctx.ellipse((a.x + b.x) / 2, (a.y + b.y) / 2, Math.abs(b.x - a.x) / 2, Math.abs(b.y - a.y) / 2, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.rect(Math.min(a.x, b.x), Math.min(a.y, b.y), Math.abs(b.x - a.x), Math.abs(b.y - a.y));
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    if (st.pts.length === 1) {
      ctx.beginPath();
      ctx.arc(st.pts[0].x, st.pts[0].y, st.width / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    if (st.pts.length === 2) {
      ctx.beginPath();
      ctx.moveTo(st.pts[0].x, st.pts[0].y);
      ctx.lineTo(st.pts[1].x, st.pts[1].y);
      ctx.stroke();
      ctx.restore();
      return;
    }

    const smooth = chaikinSmooth(st.pts);
    // Füller: druck- & flussabhängige Kalligrafie
    if (st.penKind === 'fountain' && st.tool === 'pen') {
      for (let i = 1; i < smooth.length - 1; i++) {
        const prev = smooth[i - 1];
        const curr = smooth[i];
        const next = smooth[i + 1];
        const mx1 = (prev.x + curr.x) / 2, my1 = (prev.y + curr.y) / 2;
        const mx2 = (curr.x + next.x) / 2, my2 = (curr.y + next.y) / 2;
        const p = clamp(curr.p ?? 0.5, 0.15, 1.0);
        ctx.lineWidth = Math.max(0.4, st.width * (0.55 + p * 0.85));
        ctx.beginPath();
        ctx.moveTo(mx1, my1);
        ctx.quadraticCurveTo(curr.x, curr.y, mx2, my2);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    // Kugelschreiber / Textmarker / Laser: seidige durchgehende Bézier-Kurve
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

    // Realistischer Buchseiten-Schatten
    mainCtx.shadowColor = 'rgba(22, 32, 24, 0.14)';
    mainCtx.shadowBlur = 20;
    mainCtx.shadowOffsetY = 6;
    mainCtx.fillStyle = '#FFFFFF';
    mainCtx.fillRect(0, 0, dim.w, dim.h);
    mainCtx.shadowColor = 'transparent';

    drawTemplate(mainCtx, p, dim);

    // Strikt auf das Blatt zuschneiden (niemals auf dem grünen Hintergrund)
    mainCtx.save();
    mainCtx.beginPath();
    mainCtx.rect(0, 0, dim.w, dim.h);
    mainCtx.clip();
    for (const st of p.strokes) {
      drawStrokePath(mainCtx, st, selectedIds.has(st.id));
    }
    mainCtx.restore();
    mainCtx.restore();
  }

  function drawSingleStrokeToMain(st) {
    if (!mainCtx || !mainCanvas || !st) return;
    const dpr = getDpr();
    const dim = pageDim();
    mainCtx.save();
    mainCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    mainCtx.translate(renderPanX, renderPanY);
    mainCtx.scale(renderZoom, renderZoom);
    mainCtx.beginPath();
    mainCtx.rect(0, 0, dim.w, dim.h);
    mainCtx.clip();
    drawStrokePath(mainCtx, st, false);
    mainCtx.restore();
  }

  function redrawLiveCanvas() {
    if (!liveCtx || !liveCanvas) return;
    const dpr = getDpr();
    const dim = pageDim();
    liveCtx.save();
    liveCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    liveCtx.clearRect(0, 0, viewport.clientWidth, viewport.clientHeight);
    liveCtx.translate(renderPanX, renderPanY);
    liveCtx.scale(renderZoom, renderZoom);
    liveCtx.beginPath();
    liveCtx.rect(0, 0, dim.w, dim.h);
    liveCtx.clip();

    if (activeStroke) drawStrokePath(liveCtx, activeStroke, false);
    if (lassoPath && lassoPath.length > 1) {
      liveCtx.save();
      liveCtx.strokeStyle = '#4F6E57';
      liveCtx.fillStyle = 'rgba(79, 110, 87, 0.08)';
      liveCtx.setLineDash([5, 4]);
      liveCtx.lineWidth = 1.4 / renderZoom;
      liveCtx.beginPath();
      liveCtx.moveTo(lassoPath[0].x, lassoPath[0].y);
      for (const pt of lassoPath) liveCtx.lineTo(pt.x, pt.y);
      liveCtx.closePath();
      liveCtx.fill();
      liveCtx.stroke();
      liveCtx.restore();
    }
    if (cropRect) {
      liveCtx.save();
      liveCtx.fillStyle = 'rgba(79, 110, 87, 0.14)';
      liveCtx.strokeStyle = '#4F6E57';
      liveCtx.setLineDash([6, 4]);
      liveCtx.lineWidth = 1.6 / renderZoom;
      liveCtx.fillRect(cropRect.x, cropRect.y, cropRect.w, cropRect.h);
      liveCtx.strokeRect(cropRect.x, cropRect.y, cropRect.w, cropRect.h);
      liveCtx.restore();
    }
    liveCtx.restore();
  }

  function scheduleLiveRedraw() {
    if (liveRaf) return;
    liveRaf = requestAnimationFrame(() => {
      liveRaf = null;
      redrawLiveCanvas();
    });
  }

  function drawStrokePreview() {
    const c = document.getElementById('nbStrokePreview');
    if (!c) return;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      pts.push({
        x: 16 + t * (c.width - 32),
        y: c.height / 2 + Math.sin(t * Math.PI * 2) * 8,
        p: 0.35 + Math.sin(t * Math.PI) * 0.6
      });
    }
    drawStrokePath(ctx, {
      tool: 'pen',
      kind: 'free',
      penKind,
      color: getPenColor(),
      width: clamp(currentWidth * 1.4, 0.8, 12),
      pts
    }, false);
  }

  /* =====================================================================
   * 3. Undo / Redo, Speichern, Radieren & Lasso
   * ===================================================================== */
  function scheduleSave(delay = 350) {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      saveTimer = null;
      if (hooks.onSave) hooks.onSave();
    }, delay);
  }

  function flushSave() {
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
      if (hooks.onSave) hooks.onSave();
    }
  }

  function saveSettings() {
    if (hooks.onSaveSettings) {
      hooks.onSaveSettings({
        widthSlots,
        applePencilMode: pencilOnly,
        penColorSlots,
        activePenSlot,
        hlColorSlots,
        activeHlSlot,
        customPresets,
        defaultFont,
        defaultFontSize,
        customFonts,
        penKind
      });
    }
  }

  function pushUndo() {
    const p = curPage();
    undoStack.push(JSON.stringify({ strokes: p.strokes, texts: p.texts }));
    if (undoStack.length > 50) undoStack.shift();
    redoStack = [];
    updateUndoRedoButtons();
  }

  function updateUndoRedoButtons() {
    const u = document.getElementById('nbUndoBtn');
    const r = document.getElementById('nbRedoBtn');
    if (u) u.disabled = undoStack.length === 0;
    if (r) r.disabled = redoStack.length === 0;
    const del = document.getElementById('nbDeleteLassoBtn');
    if (del) del.classList.toggle('hidden', selectedIds.size === 0);
  }

  function eraseAt(pt) {
    const p = curPage();
    const r = Math.max(9, currentWidth * 2.6);
    const before = p.strokes.length;
    if (eraserMode === 'stroke') {
      p.strokes = p.strokes.filter((st) =>
        !st.pts.some((q) => Math.hypot(q.x - pt.x, q.y - pt.y) < r + st.width / 2)
      );
      if (p.strokes.length !== before) {
        redrawMainCanvas();
        scheduleSave(300);
      }
      return;
    }
    let changed = false;
    const next = [];
    for (const st of p.strokes) {
      if (st.kind === 'shape') {
        if (!st.pts.some((q) => Math.hypot(q.x - pt.x, q.y - pt.y) < r)) next.push(st);
        else changed = true;
        continue;
      }
      let seg = [];
      for (const q of st.pts) {
        if (Math.hypot(q.x - pt.x, q.y - pt.y) < r) {
          changed = true;
          if (seg.length > 1) next.push({ ...st, id: st.id + '_' + Math.random().toString(36).slice(2, 6), pts: seg });
          seg = [];
        } else seg.push(q);
      }
      if (seg.length > 1) next.push({ ...st, id: st.id + '_' + Math.random().toString(36).slice(2, 6), pts: seg });
    }
    if (changed) {
      p.strokes = next;
      redrawMainCanvas();
      scheduleSave(300);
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

  /* =====================================================================
   * 4. 100 % durchsichtige, zweistufige Textfelder
   * ===================================================================== */
  function renderTextLayer() {
    if (!textLayer) return;
    const p = curPage();
    textLayer.innerHTML = '';
    textLayer.style.transform = `translate3d(${renderPanX}px, ${renderPanY}px, 0) scale(${renderZoom})`;

    for (const t of p.texts) {
      const box = document.createElement('div');
      box.className = 'nb-textbox' + (selectedTextId === t.id ? ' selected' : '') + (editingTextId === t.id ? ' editing' : '');
      box.style.left = `${t.x}px`;
      box.style.top = `${t.y}px`;
      box.style.color = t.color || '#232A24';
      box.style.fontFamily = `'${t.font || defaultFont}', 'Bubblegum Sans', sans-serif`;
      box.style.fontSize = `${t.size || defaultFontSize}px`;

      if (selectedTextId === t.id && editingTextId !== t.id) {
        const mini = document.createElement('div');
        mini.className = 'nb-textbox-mini';

        const btnSmaller = document.createElement('button');
        btnSmaller.textContent = 'A−';
        btnSmaller.onclick = (ev) => {
          ev.stopPropagation();
          t.size = clamp((t.size || defaultFontSize) - 2, 10, 72);
          renderTextLayer(); scheduleSave(200);
        };
        const btnLarger = document.createElement('button');
        btnLarger.textContent = 'A+';
        btnLarger.onclick = (ev) => {
          ev.stopPropagation();
          t.size = clamp((t.size || defaultFontSize) + 2, 10, 72);
          renderTextLayer(); scheduleSave(200);
        };
        const btnEdit = document.createElement('button');
        btnEdit.textContent = 'Bearbeiten';
        btnEdit.onclick = (ev) => {
          ev.stopPropagation();
          editingTextId = t.id;
          renderTextLayer();
          focusText(t.id);
        };
        const btnDel = document.createElement('button');
        btnDel.textContent = 'Löschen';
        btnDel.onclick = (ev) => {
          ev.stopPropagation();
          pushUndo();
          p.texts = p.texts.filter((x) => x.id !== t.id);
          selectedTextId = null; editingTextId = null;
          renderTextLayer(); scheduleSave(100);
        };
        mini.append(btnSmaller, btnLarger, btnEdit, btnDel);
        box.appendChild(mini);
      }

      const content = document.createElement('div');
      content.className = 'nb-textbox-content';
      content.dataset.tid = t.id;
      content.contentEditable = editingTextId === t.id ? 'true' : 'false';
      content.textContent = t.text || '';
      content.oninput = () => { t.text = content.textContent; scheduleSave(300); };
      box.appendChild(content);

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
        const dim = pageDim();
        t.x = clamp(dragState.ox + (ev.clientX - dragState.x) / zoom, 0, dim.w - 40);
        t.y = clamp(dragState.oy + (ev.clientY - dragState.y) / zoom, 0, dim.h - 24);
        box.style.left = `${t.x}px`;
        box.style.top = `${t.y}px`;
      };
      box.onpointerup = () => {
        if (dragState) { dragState = null; scheduleSave(200); }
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
    }, 25);
  }

  /* =====================================================================
   * 5. 120Hz/240Hz Apple-Pencil-, Pinch- & 1-Finger-Scroll-Events
   * ===================================================================== */
  function isPalm(e) {
    if (e.pointerType === 'pen') {
      activePenId = e.pointerId;
      lastPenTime = performance.now();
      return false;
    }
    if (e.pointerType === 'touch') {
      if (e.width > 95 || e.height > 95) return true;
      if (activePenId !== null || performance.now() - lastPenTime < 340) return true;
    }
    return false;
  }

  function clearHoldTimer() {
    if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
  }

  function bindViewportEvents() {
    // System-Pinch-Zoom von Safari auf dem Viewport deaktivieren (Pointer-Events übernehmen 100 % exakt)
    ['gesturestart', 'gesturechange', 'gestureend'].forEach((evName) => {
      viewport.addEventListener(evName, (e) => e.preventDefault(), { passive: false });
    });

    // Verhindert Safari-Textauswahl / Scroll-Verzögerungen bei schnellem Schreiben
    viewport.addEventListener('touchstart', (e) => {
      if (e.target && e.target.closest && (e.target.closest('.nb-textbox') || e.target.closest('.nb-floating-bar'))) return;
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
    viewport.addEventListener('touchmove', (e) => {
      if (e.target && e.target.closest && (e.target.closest('.nb-textbox') || e.target.closest('.nb-floating-bar'))) return;
      if (e.cancelable) e.preventDefault();
    }, { passive: false });

    viewport.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        zoomAt(e.deltaY < 0 ? 1.12 : 0.89, e.clientX, e.clientY);
      } else {
        panX -= e.deltaX;
        panY -= e.deltaY;
        applyStagePreview();
        scheduleCommit(100);
      }
    }, { passive: false });

    function commitActiveStrokeNow() {
      clearHoldTimer();
      if (!isDrawing) return;
      isDrawing = false;
      drawingPointerId = null;

      if (activeStroke && tool === 'laser') {
        clearTimeout(laserFadeTimer);
        laserFadeTimer = setTimeout(() => {
          activeStroke = null;
          redrawLiveCanvas();
        }, 650);
        return;
      }

      if (activeStroke) {
        curPage().strokes.push(activeStroke);
        drawSingleStrokeToMain(activeStroke);
        scheduleSave(350);
      } else if (tool === 'lasso') {
        if (lassoPath && lassoPath.length > 2) {
          selectedIds = new Set();
          for (const st of curPage().strokes) {
            if (st.pts.some((q) => pointInPoly(q, lassoPath))) selectedIds.add(st.id);
          }
          updateUndoRedoButtons();
          redrawMainCanvas();
        }
        dragLassoStart = null;
        lassoPath = null;
      } else if (tool === 'crop' && cropRect && cropRect.w > 12 && cropRect.h > 12) {
        const img = renderCropDataUrl(cropRect);
        cropRect = null;
        redrawLiveCanvas();
        if (hooks.onExportImage) hooks.onExportImage(img);
      }

      activeStroke = null;
      shapeStart = null;
      cropRect = null;
      holdSnapped = false;
      if (liveRaf) { cancelAnimationFrame(liveRaf); liveRaf = null; }
      redrawLiveCanvas();
    }

    function armHoldToShape() {
      clearHoldTimer();
      if (holdSnapped || !activeStroke || (tool !== 'pen' && tool !== 'highlighter')) return;
      holdTimer = setTimeout(() => {
        if (!isDrawing || !activeStroke || activeStroke.pts.length < 6) return;
        const first = activeStroke.pts[0];
        const last = activeStroke.pts[activeStroke.pts.length - 1];
        if (Math.hypot(last.x - first.x, last.y - first.y) > 22) {
          holdSnapped = true;
          activeStroke.pts = [first, last];
          scheduleLiveRedraw();
        }
      }, 420);
    }

    function appendDrawingEvent(ev) {
      const evs = ev.getCoalescedEvents ? ev.getCoalescedEvents() : [ev];
      const list = evs && evs.length ? evs : [ev];
      const dim = pageDim();
      for (const ce of list) {
        const raw = screenToWorld(ce.clientX, ce.clientY);
        const pt = {
          x: clamp(raw.x, 0, dim.w),
          y: clamp(raw.y, 0, dim.h),
          p: ce.pointerType === 'pen' && ce.pressure > 0 ? ce.pressure : 0.5
        };
        if (activeStroke && (tool === 'pen' || tool === 'highlighter' || tool === 'laser')) {
          if (holdSnapped) {
            activeStroke.pts[1] = pt;
          } else {
            activeStroke.pts.push(pt);
            armHoldToShape();
          }
        } else if (activeStroke && tool === 'shape') {
          activeStroke.pts = [shapeStart, pt];
        } else if (tool === 'eraser') {
          eraseAt(pt);
        } else if (tool === 'lasso') {
          if (dragLassoStart) {
            const dx = pt.x - dragLassoStart.x, dy = pt.y - dragLassoStart.y;
            dragLassoStart = pt;
            for (const st of curPage().strokes) {
              if (selectedIds.has(st.id)) {
                st.pts = st.pts.map((q) => ({ ...q, x: clamp(q.x + dx, 0, dim.w), y: clamp(q.y + dy, 0, dim.h) }));
              }
            }
            redrawMainCanvas();
          } else if (lassoPath) {
            lassoPath.push(pt);
          }
        } else if (tool === 'crop' && cropRect) {
          cropRect.x = Math.min(cropRect.sx, pt.x);
          cropRect.y = Math.min(cropRect.sy, pt.y);
          cropRect.w = Math.abs(pt.x - cropRect.sx);
          cropRect.h = Math.abs(pt.y - cropRect.sy);
        }
      }
      scheduleLiveRedraw();
    }

    viewport.addEventListener('pointerdown', (e) => {
      if (e.target && e.target.closest && e.target.closest('.nb-floating-bar')) return;
      hideAllPopovers();
      stopMomentum();

      // Apple Pencil hat immer Vorrang und bricht laufende Touch-Gesten sofort ab
      if (e.pointerType === 'pen') {
        activePenId = e.pointerId;
        lastPenTime = performance.now();
        pointers.clear();
        pinchStart = null;
        oneFingerPan = null;
      } else if (isPalm(e)) {
        return;
      }

      if (e.pointerType === 'touch') {
        if (isDrawing && activePenId !== null) return;
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.size === 2) {
          const [a, b] = [...pointers.values()];
          const dist = Math.hypot(b.x - a.x, b.y - a.y) || 1;
          const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
          const rect = viewport.getBoundingClientRect();
          pinchStart = {
            dist,
            zoom,
            wx: (mid.x - rect.left - panX) / zoom,
            wy: (mid.y - rect.top - panY) / zoom
          };
          oneFingerPan = null;
          return;
        }
        if (pencilOnly) {
          oneFingerPan = { x: e.clientX, y: e.clientY, px: panX, py: panY };
          velX = 0; velY = 0;
          return;
        }
      }

      // Falls noch ein vorheriger schneller Strich aktiv war, sauber abschließen
      if (isDrawing) commitActiveStrokeNow();
      // Kamera vor dem Schreiben 100 % synchronisieren
      if (zoom !== renderZoom || panX !== renderPanX || panY !== renderPanY) {
        clearTimeout(commitTimer);
        commitCameraNow();
      }

      if (editingTextId || selectedTextId) {
        selectedTextId = null; editingTextId = null; renderTextLayer();
        if (tool !== 'text') return;
      }

      const raw = screenToWorld(e.clientX, e.clientY);
      const dim = pageDim();
      const insidePage = raw.x >= 0 && raw.x <= dim.w && raw.y >= 0 && raw.y <= dim.h;
      if (!insidePage && tool !== 'lasso') return;

      const pt = {
        x: clamp(raw.x, 0, dim.w),
        y: clamp(raw.y, 0, dim.h),
        p: e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 0.5
      };

      if (tool === 'text') {
        pushUndo();
        const t = {
          id: 't_' + Date.now(),
          x: clamp(pt.x, 4, dim.w - 80),
          y: clamp(pt.y, 4, dim.h - 32),
          text: '',
          font: defaultFont,
          size: defaultFontSize,
          color: getPenColor()
        };
        curPage().texts.push(t);
        selectedTextId = t.id;
        editingTextId = t.id;
        renderTextLayer();
        focusText(t.id);
        scheduleSave(200);
        return;
      }

      try { viewport.setPointerCapture(e.pointerId); } catch {}
      isDrawing = true;
      drawingPointerId = e.pointerId;
      holdSnapped = false;

      if (tool === 'pen' || tool === 'highlighter' || tool === 'laser') {
        clearTimeout(laserFadeTimer);
        if (tool !== 'laser') pushUndo();
        activeStroke = {
          id: 's_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          tool,
          kind: 'free',
          penKind: tool === 'pen' ? penKind : 'ballpoint',
          color: tool === 'highlighter' ? getHlColor() : (tool === 'laser' ? '#D9534F' : getPenColor()),
          width: tool === 'highlighter' ? Math.max(11, currentWidth * 3.8) : currentWidth,
          pts: [pt]
        };
      } else if (tool === 'shape') {
        pushUndo();
        shapeStart = pt;
        activeStroke = {
          id: 'sh_' + Date.now(),
          tool: 'pen',
          kind: 'shape',
          shapeType,
          color: getPenColor(),
          width: currentWidth,
          pts: [pt, pt]
        };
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
      scheduleLiveRedraw();
    });

    viewport.addEventListener('pointermove', (e) => {
      if (isDrawing && e.pointerId === drawingPointerId) {
        appendDrawingEvent(e);
        return;
      }
      if (e.pointerType === 'touch') {
        if (!pointers.has(e.pointerId)) return;
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (pointers.size === 2 && pinchStart) {
          const [a, b] = [...pointers.values()];
          const dist = Math.hypot(b.x - a.x, b.y - a.y) || 1;
          const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
          const rect = viewport.getBoundingClientRect();
          zoom = clamp(pinchStart.zoom * (dist / pinchStart.dist), getMinZoom(), 7.0);
          panX = (mid.x - rect.left) - pinchStart.wx * zoom;
          panY = (mid.y - rect.top) - pinchStart.wy * zoom;
          applyStagePreview();
          return;
        }
        if (oneFingerPan && pencilOnly && pointers.size === 1) {
          const nx = oneFingerPan.px + (e.clientX - oneFingerPan.x);
          const ny = oneFingerPan.py + (e.clientY - oneFingerPan.y);
          velX = (nx - panX) * 0.65;
          velY = (ny - panY) * 0.65;
          panX = nx; panY = ny;
          applyStagePreview();
        }
      }
    });

    viewport.addEventListener('pointerrawupdate', (e) => {
      if (isDrawing && e.pointerId === drawingPointerId) {
        appendDrawingEvent(e);
      }
    });

    const finishPointer = (e) => {
      if (e.pointerType === 'pen' && activePenId === e.pointerId) {
        activePenId = null;
        lastPenTime = performance.now();
      }
      if (e.pointerType === 'touch') {
        pointers.delete(e.pointerId);
        if (pinchStart && pointers.size < 2) {
          pinchStart = null;
          oneFingerPan = null; // Verhindert Sprung beim Loslassen eines von zwei Fingern!
          if (pointers.size === 0) scheduleCommit(70);
        } else if (oneFingerPan && pencilOnly && pointers.size === 0) {
          oneFingerPan = null;
          startMomentum();
        }
      }

      if (!isDrawing || e.pointerId !== drawingPointerId) return;
      if (activeStroke && (tool === 'pen' || tool === 'highlighter' || tool === 'laser') && !holdSnapped) {
        const dim = pageDim();
        const raw = screenToWorld(e.clientX, e.clientY);
        const endPt = {
          x: clamp(raw.x, 0, dim.w),
          y: clamp(raw.y, 0, dim.h),
          p: e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 0.5
        };
        const last = activeStroke.pts[activeStroke.pts.length - 1];
        if (!last || Math.hypot(endPt.x - last.x, endPt.y - last.y) > 0.2) {
          activeStroke.pts.push(endPt);
        }
      }
      commitActiveStrokeNow();
    };

    viewport.addEventListener('pointerup', finishPointer);
    viewport.addEventListener('pointercancel', finishPointer);
    viewport.addEventListener('lostpointercapture', (e) => {
      if (isDrawing && e.pointerId === drawingPointerId) commitActiveStrokeNow();
    });
  }

  /* =====================================================================
   * 6. Export, Thumbnails & Seitenübersicht
   * ===================================================================== */
  function renderPageDataUrl(targetIndex = pageIndex, scale = 2) {
    const p = nbRef.pages[targetIndex] || curPage();
    const dim = PAGE_SIZES[p.size] || PAGE_SIZES.a4_p;
    const c = document.createElement('canvas');
    c.width = Math.round(dim.w * scale);
    c.height = Math.round(dim.h * scale);
    const ctx = c.getContext('2d');
    ctx.scale(scale, scale);
    drawTemplate(ctx, p, dim);
    for (const st of p.strokes) drawStrokePath(ctx, st, false);
    for (const t of p.texts) {
      ctx.fillStyle = t.color || '#232A24';
      ctx.font = `${t.size || defaultFontSize}px '${t.font || defaultFont}', 'Bubblegum Sans', sans-serif`;
      ctx.fillText(t.text || '', t.x + 6, t.y + (t.size || defaultFontSize) + 4);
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

  function openThumbsModal() {
    hideAllPopovers();
    const grid = document.getElementById('nbThumbsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    nbRef.pages.forEach((p, idx) => {
      const card = document.createElement('div');
      card.className = 'nb-thumb' + (idx === pageIndex ? ' active' : '');
      const img = document.createElement('img');
      img.src = renderPageDataUrl(idx, 0.45);
      img.alt = `Seite ${idx + 1}`;
      const lbl = document.createElement('span');
      lbl.textContent = `Seite ${idx + 1}`;
      card.append(img, lbl);

      if (nbRef.pages.length > 1) {
        const del = document.createElement('button');
        del.className = 'nb-thumb-del';
        del.textContent = '×';
        del.title = 'Seite löschen';
        del.onclick = (ev) => {
          ev.stopPropagation();
          nbRef.pages.splice(idx, 1);
          pageIndex = clamp(pageIndex, 0, nbRef.pages.length - 1);
          scheduleSave(100);
          fitPageToViewport();
          renderTextLayer();
          updateToolbarUI();
          openThumbsModal();
        };
        card.appendChild(del);
      }

      card.onclick = () => {
        flushSave();
        pageIndex = idx;
        undoStack = []; redoStack = []; selectedIds.clear();
        document.getElementById('nbThumbsModal').classList.add('hidden');
        fitPageToViewport();
        renderTextLayer();
        updateToolbarUI();
      };
      grid.appendChild(card);
    });
    document.getElementById('nbThumbsModal').classList.remove('hidden');
  }

  /* =====================================================================
   * 7. GoodNotes-5 Farbauswahl (3 editierbare Slots + Farbkreis)
   * ===================================================================== */
  function getActiveSlotColor() {
    return tool === 'highlighter' ? getHlColor() : getPenColor();
  }
  function setActiveSlotColor(hex, shouldSave = false) {
    if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return;
    const clean = hex.toUpperCase();
    if (tool === 'highlighter') hlColorSlots[activeHlSlot] = clean;
    else penColorSlots[activePenSlot] = clean;
    updateToolbarUI();
    drawStrokePreview();
    if (shouldSave) saveSettings();
  }

  function hsvToHex(h, s, v) {
    const f = (n) => {
      const k = (n + h / 60) % 6;
      const val = v - v * s * Math.max(Math.min(k, 4 - k, 1), 0);
      return Math.round(val * 255).toString(16).padStart(2, '0');
    };
    return `#${f(5)}${f(3)}${f(1)}`.toUpperCase();
  }
  function hexToRgb(hex) {
    const clean = (hex || '').replace('#', '');
    if (clean.length !== 6) return { r: 35, g: 42, b: 36 };
    return { r: parseInt(clean.slice(0, 2), 16), g: parseInt(clean.slice(2, 4), 16), b: parseInt(clean.slice(4, 6), 16) };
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
    return { h, s: max === 0 ? 0 : d / max, v: max };
  }

  function buildWheelBase(size) {
    const off = document.createElement('canvas');
    off.width = size; off.height = size;
    const ctx = off.getContext('2d');
    const r = size / 2;
    const img = ctx.createImageData(size, size);
    const data = img.data;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = x - r, dy = y - r;
        const dist = Math.hypot(dx, dy);
        const idx = (y * size + x) * 4;
        if (dist <= r) {
          let deg = (Math.atan2(dy, dx) * 180) / Math.PI;
          if (deg < 0) deg += 360;
          const sat = Math.min(1, dist / r);
          const f = (n) => {
            const k = (n + deg / 60) % 6;
            return Math.round((1 - sat * Math.max(Math.min(k, 4 - k, 1), 0)) * 255);
          };
          data[idx] = f(5); data[idx + 1] = f(3); data[idx + 2] = f(1);
          data[idx + 3] = dist > r - 1.5 ? Math.max(0, Math.round((r - dist) / 1.5 * 255)) : 255;
        }
      }
    }
    ctx.putImageData(img, 0, 0);
    return off;
  }

  function drawColorWheel() {
    const c = document.getElementById('nbWheelCanvas');
    if (!c) return;
    const size = c.width, r = size / 2;
    if (!wheelBaseCanvas || wheelBaseCanvas.width !== size) wheelBaseCanvas = buildWheelBase(size);
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(wheelBaseCanvas, 0, 0);

    if (hsv.v < 1) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(r, r, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,0,0,${(1 - hsv.v).toFixed(3)})`;
      ctx.fill();
      ctx.restore();
    }

    const rad = (hsv.h * Math.PI) / 180;
    const dist = clamp(hsv.s, 0, 1) * (r - 12);
    const cx = r + Math.cos(rad) * dist;
    const cy = r + Math.sin(rad) * dist;
    const curHex = hsvToHex(hsv.h, hsv.s, hsv.v);

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx.fillStyle = curHex;
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 16.5, 0, Math.PI * 2);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    ctx.stroke();
    ctx.restore();
  }

  function renderPresetsGrid() {
    const grid = document.getElementById('gnPresetsGrid');
    if (!grid) return;
    const cur = getActiveSlotColor().toUpperCase();
    const list = [...DEFAULT_PRESETS, ...customPresets.filter((c) => !DEFAULT_PRESETS.includes(c.toUpperCase()))];
    grid.innerHTML = list.map((hex) => {
      const isCustom = !DEFAULT_PRESETS.includes(hex.toUpperCase());
      const active = hex.toUpperCase() === cur;
      return `<button class="gn-preset-dot ${active ? 'active' : ''}" style="background:${hex}" data-preset="${hex}" title="${hex}">
        ${editingPresetsMode && isCustom ? `<span class="gn-preset-del" data-del-preset="${hex}">×</span>` : ''}
      </button>`;
    }).join('');

    grid.querySelectorAll('[data-del-preset]').forEach((del) => {
      del.onclick = (ev) => {
        ev.stopPropagation();
        const hex = del.dataset.delPreset.toUpperCase();
        customPresets = customPresets.filter((c) => c.toUpperCase() !== hex);
        saveSettings();
        renderPresetsGrid();
      };
    });
    grid.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.onclick = () => {
        const hex = btn.dataset.preset.toUpperCase();
        const rgb = hexToRgb(hex);
        hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
        setActiveSlotColor(hex, true);
        syncColorModalUI(hex);
        renderPresetsGrid();
      };
    });
  }

  function syncColorModalUI(hex) {
    const pv = document.getElementById('nbColorPreview');
    const hIn = document.getElementById('nbHexInput');
    const bSl = document.getElementById('nbBrightSlider');
    const title = document.getElementById('nbColorSlotTitle');
    if (pv) pv.style.background = hex;
    if (hIn) hIn.value = hex.toUpperCase();
    if (bSl) {
      bSl.value = Math.round(hsv.v * 100);
      const pure = hsvToHex(hsv.h, hsv.s, 1);
      bSl.style.background = `linear-gradient(90deg, #000000, ${pure})`;
    }
    if (title) {
      const isHl = tool === 'highlighter';
      const idx = (isHl ? activeHlSlot : activePenSlot) + 1;
      title.textContent = `${isHl ? 'Textmarker' : 'Stift'} · Slot ${idx}`;
    }
    drawColorWheel();
  }

  function switchColorTab(tab) {
    document.getElementById('gnTabPresets')?.classList.toggle('active', tab === 'presets');
    document.getElementById('gnTabCustom')?.classList.toggle('active', tab === 'custom');
    document.getElementById('gnPanelPresets')?.classList.toggle('hidden', tab !== 'presets');
    document.getElementById('gnPanelCustom')?.classList.toggle('hidden', tab !== 'custom');
    if (tab === 'custom') drawColorWheel();
    else renderPresetsGrid();
  }

  function openColorPicker(forceTab) {
    hideAllPopovers();
    const cur = getActiveSlotColor();
    const rgb = hexToRgb(cur);
    hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
    editingPresetsMode = false;
    const editBtn = document.getElementById('gnEditPresetsBtn');
    if (editBtn) editBtn.textContent = 'Bearbeiten';
    document.getElementById('nbColorModal').classList.remove('hidden');
    syncColorModalUI(cur);
    renderPresetsGrid();
    switchColorTab(forceTab || 'presets');
  }

  /* =====================================================================
   * 8. Toolbar-UI, Popovers & Fonts
   * ===================================================================== */
  function hideAllPopovers() {
    document.querySelectorAll('.nb-popover').forEach((p) => p.classList.add('hidden'));
    document.getElementById('nbColorModal')?.classList.add('hidden');
    document.getElementById('nbThumbsModal')?.classList.add('hidden');
  }

  function togglePopover(id) {
    document.querySelectorAll('.nb-popover').forEach((p) => {
      if (p.id === id) p.classList.toggle('hidden');
      else p.classList.add('hidden');
    });
    document.getElementById('nbColorModal')?.classList.add('hidden');
    document.getElementById('nbThumbsModal')?.classList.add('hidden');
    if (id === 'nbPenPop') drawStrokePreview();
  }

  function updateToolbarUI() {
    document.querySelectorAll('[data-nb-tool]').forEach((b) => {
      b.classList.toggle('active', b.dataset.nbTool === tool);
    });
    const penAcc = document.getElementById('nbPenAccent');
    if (penAcc) penAcc.style.background = getPenColor();
    const hlAcc = document.getElementById('nbHlAccent');
    if (hlAcc) hlAcc.style.background = getHlColor();

    const pencilBtn = document.getElementById('nbPencilBtn');
    if (pencilBtn) pencilBtn.classList.toggle('active', pencilOnly);

    const pLabel = document.getElementById('nbPageLabel');
    if (pLabel) pLabel.textContent = `${pageIndex + 1} / ${nbRef.pages.length}`;

    // 3 visuelle Strichstärken-Slots (wie GoodNotes 5)
    const slotWrap = document.getElementById('nbWidthSlots');
    if (slotWrap) {
      slotWrap.innerHTML = widthSlots.map((w, i) => {
        const dotPx = Math.round(clamp(4 + w * 1.5, 5, 19));
        return `<button class="nb-width-slot ${i === activeWidthSlot ? 'active' : ''}" data-wslot="${i}" title="${fmtPt(w)} (erneut tippen zum Anpassen)">
          <span class="nb-width-dot" style="width:${dotPx}px;height:${dotPx}px"></span>
        </button>`;
      }).join('');
      slotWrap.querySelectorAll('[data-wslot]').forEach((b) => {
        b.onclick = () => {
          const idx = Number(b.dataset.wslot);
          if (activeWidthSlot === idx) {
            togglePopover('nbPenPop');
          } else {
            activeWidthSlot = idx;
            currentWidth = widthSlots[idx];
            syncWidthInputs();
            updateToolbarUI();
            saveSettings();
          }
        };
      });
    }

    // 3 editierbare Farbslots (getrennt für Stift & Textmarker)
    const swWrap = document.getElementById('nbQuickColors');
    if (swWrap) {
      const isHl = tool === 'highlighter';
      const slots = isHl ? hlColorSlots : penColorSlots;
      const actIdx = isHl ? activeHlSlot : activePenSlot;
      swWrap.innerHTML = slots.map((c, idx) =>
        `<button class="nb-swatch ${idx === actIdx ? 'active' : ''}" style="background:${c}" data-cslot="${idx}" title="Farbslot ${idx + 1} (erneut tippen zum Ändern)"></button>`
      ).join('');
      swWrap.querySelectorAll('[data-cslot]').forEach((b) => {
        b.onclick = () => {
          const idx = Number(b.dataset.cslot);
          if (isHl) {
            if (activeHlSlot === idx) openColorPicker('presets');
            else { activeHlSlot = idx; saveSettings(); updateToolbarUI(); }
          } else {
            if (activePenSlot === idx) openColorPicker('presets');
            else { activePenSlot = idx; saveSettings(); updateToolbarUI(); }
          }
        };
      });
    }

    // Segment-Buttons im Stift-, Radier- & Formen-Popover synchron halten
    document.querySelectorAll('[data-pen-kind]').forEach((b) => b.classList.toggle('active', b.dataset.penKind === penKind));
    document.querySelectorAll('[data-eraser-mode]').forEach((b) => b.classList.toggle('active', b.dataset.eraserMode === eraserMode));
    document.querySelectorAll('[data-shape-opt]').forEach((b) => b.classList.toggle('active', b.dataset.shapeOpt === shapeType));
    updateUndoRedoButtons();
  }

  function syncWidthInputs() {
    const sl = document.getElementById('nbWidthSlider');
    const num = document.getElementById('nbWidthNum');
    const lbl = document.getElementById('nbWidthLabel');
    if (sl) sl.value = currentWidth;
    if (num) num.value = currentWidth.toFixed(1);
    if (lbl) lbl.textContent = fmtPt(currentWidth);
    drawStrokePreview();
  }

  function setExactWidth(v) {
    currentWidth = clamp(Math.round(Number(v) * 10) / 10, 0.5, 10.0);
    widthSlots[activeWidthSlot] = currentWidth;
    syncWidthInputs();
    updateToolbarUI();
    saveSettings();
  }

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
    const fsLbl = document.getElementById('nbFontSizeLabel');
    if (fsLbl) fsLbl.textContent = `${defaultFontSize} px`;
  }

  function bindStaticControls() {
    if (viewport.dataset.bound) return;
    viewport.dataset.bound = '1';
    bindViewportEvents();

    document.getElementById('nbCloseBtn').onclick = () => {
      stopMomentum();
      clearTimeout(commitTimer);
      clearHoldTimer();
      isDrawing = false;
      activeStroke = null;
      selectedTextId = null;
      editingTextId = null;
      flushSave();
      hideAllPopovers();
      document.getElementById('nbOverlay').classList.add('hidden');
      if (hooks.onClose) hooks.onClose();
    };

    document.getElementById('nbThumbsBtn').onclick = openThumbsModal;
    document.getElementById('nbThumbsCloseBtn').onclick = () => document.getElementById('nbThumbsModal').classList.add('hidden');
    document.getElementById('nbThumbsModal').onclick = (e) => {
      if (e.target.id === 'nbThumbsModal') document.getElementById('nbThumbsModal').classList.add('hidden');
    };
    document.getElementById('nbThumbsAddBtn').onclick = () => {
      nbRef.pages.push({ id: 'p_' + Date.now(), template: curPage().template, size: curPage().size, strokes: [], texts: [] });
      pageIndex = nbRef.pages.length - 1;
      scheduleSave(100);
      openThumbsModal();
      fitPageToViewport();
      renderTextLayer();
      updateToolbarUI();
    };

    document.querySelectorAll('[data-nb-tool]').forEach((b) => {
      b.onclick = () => {
        const next = b.dataset.nbTool;
        if (tool === next && (next === 'pen' || next === 'eraser' || next === 'shape' || next === 'text')) {
          togglePopover(next === 'pen' ? 'nbPenPop' : next === 'eraser' ? 'nbEraserPop' : next === 'shape' ? 'nbShapePop' : 'nbFontPop');
        } else {
          tool = next;
          selectedIds.clear();
          hideAllPopovers();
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
      redrawMainCanvas(); renderTextLayer(); updateUndoRedoButtons(); scheduleSave(200);
    };
    document.getElementById('nbRedoBtn').onclick = () => {
      if (!redoStack.length) return;
      const p = curPage();
      undoStack.push(JSON.stringify({ strokes: p.strokes, texts: p.texts }));
      const snap = JSON.parse(redoStack.pop());
      p.strokes = snap.strokes; p.texts = snap.texts;
      redrawMainCanvas(); renderTextLayer(); updateUndoRedoButtons(); scheduleSave(200);
    };

    document.getElementById('nbPencilBtn').onclick = () => {
      pencilOnly = !pencilOnly;
      updateToolbarUI();
      saveSettings();
    };

    document.getElementById('nbZoomInBtn').onclick = () => {
      const r = viewport.getBoundingClientRect();
      zoomAt(1.25, r.left + r.width / 2, r.top + r.height / 2);
    };
    document.getElementById('nbZoomOutBtn').onclick = () => {
      const r = viewport.getBoundingClientRect();
      zoomAt(0.8, r.left + r.width / 2, r.top + r.height / 2);
    };
    document.getElementById('nbFitBtn').onclick = fitPageToViewport;

    document.getElementById('nbPrevPage').onclick = () => {
      flushSave();
      if (pageIndex > 0) {
        pageIndex--; undoStack = []; redoStack = []; selectedIds.clear();
        fitPageToViewport(); renderTextLayer(); updateToolbarUI();
      }
    };
    document.getElementById('nbNextPage').onclick = () => {
      flushSave();
      if (pageIndex < nbRef.pages.length - 1) {
        pageIndex++;
      } else {
        nbRef.pages.push({ id: 'p_' + Date.now(), template: curPage().template, size: curPage().size, strokes: [], texts: [] });
        pageIndex = nbRef.pages.length - 1;
        scheduleSave(100);
      }
      undoStack = []; redoStack = []; selectedIds.clear();
      fitPageToViewport(); renderTextLayer(); updateToolbarUI();
    };
    document.getElementById('nbAddPageBtn').onclick = () => {
      flushSave();
      nbRef.pages.push({ id: 'p_' + Date.now(), template: curPage().template, size: curPage().size, strokes: [], texts: [] });
      pageIndex = nbRef.pages.length - 1;
      undoStack = []; redoStack = []; selectedIds.clear();
      fitPageToViewport(); renderTextLayer(); updateToolbarUI(); scheduleSave(100);
    };

    document.getElementById('nbPageToCardBtn').onclick = () => {
      flushSave();
      if (hooks.onExportImage) hooks.onExportImage(renderPageDataUrl());
    };
    document.getElementById('nbExportPngBtn').onclick = () => {
      const a = document.createElement('a');
      a.href = renderPageDataUrl();
      a.download = `ratio-legis-seite-${pageIndex + 1}.png`;
      a.click();
    };

    // Vorlage & Größe
    document.getElementById('nbTemplateBtn').onclick = () => {
      const selT = document.getElementById('nbTemplateSel');
      const selS = document.getElementById('nbSizeSel');
      selT.innerHTML = TEMPLATES.map((t) => `<option value="${t.id}" ${t.id === curPage().template ? 'selected' : ''}>${t.label}</option>`).join('');
      selS.innerHTML = Object.entries(PAGE_SIZES).map(([k, v]) => `<option value="${k}" ${k === curPage().size ? 'selected' : ''}>${v.label}</option>`).join('');
      togglePopover('nbTemplatePop');
    };
    document.getElementById('nbTemplateSel').onchange = (e) => { curPage().template = e.target.value; redrawMainCanvas(); scheduleSave(150); };
    document.getElementById('nbSizeSel').onchange = (e) => { curPage().size = e.target.value; fitPageToViewport(); scheduleSave(150); };

    // Stiftart & exakte Breite (0,5 – 10,0 pt)
    document.querySelectorAll('[data-pen-kind]').forEach((b) => {
      b.onclick = () => {
        penKind = b.dataset.penKind;
        updateToolbarUI();
        drawStrokePreview();
        saveSettings();
      };
    });
    document.getElementById('nbWidthSlider').oninput = (e) => setExactWidth(e.target.value);
    document.getElementById('nbWidthNum').onchange = (e) => setExactWidth(e.target.value);
    document.getElementById('nbWidthMinus').onclick = () => setExactWidth(currentWidth - 0.1);
    document.getElementById('nbWidthPlus').onclick = () => setExactWidth(currentWidth + 0.1);

    // Radiergummi & Seite leeren
    document.querySelectorAll('[data-eraser-mode]').forEach((b) => {
      b.onclick = () => { eraserMode = b.dataset.eraserMode; updateToolbarUI(); };
    });
    document.getElementById('nbClearPageBtn').onclick = () => {
      pushUndo();
      curPage().strokes = [];
      curPage().texts = [];
      selectedIds.clear();
      hideAllPopovers();
      redrawMainCanvas();
      renderTextLayer();
      scheduleSave(100);
    };

    // Formen
    document.querySelectorAll('[data-shape-opt]').forEach((b) => {
      b.onclick = () => {
        shapeType = b.dataset.shapeOpt;
        updateToolbarUI();
        hideAllPopovers();
      };
    });

    // GoodNotes-5 Farbauswahl
    document.getElementById('nbOpenColorBtn').onclick = () => openColorPicker('presets');
    document.getElementById('nbColorCloseBtn').onclick = () => {
      document.getElementById('nbColorModal').classList.add('hidden');
      saveSettings();
    };
    document.getElementById('nbColorModal').onclick = (e) => {
      if (e.target.id === 'nbColorModal') {
        document.getElementById('nbColorModal').classList.add('hidden');
        saveSettings();
      }
    };
    document.getElementById('gnTabPresets').onclick = () => switchColorTab('presets');
    document.getElementById('gnTabCustom').onclick = () => switchColorTab('custom');
    document.getElementById('gnGoCustomBtn').onclick = () => switchColorTab('custom');
    document.getElementById('gnEditPresetsBtn').onclick = () => {
      editingPresetsMode = !editingPresetsMode;
      document.getElementById('gnEditPresetsBtn').textContent = editingPresetsMode ? 'Fertig' : 'Bearbeiten';
      renderPresetsGrid();
    };

    const wheel = document.getElementById('nbWheelCanvas');
    const pickWheel = (e) => {
      const rect = wheel.getBoundingClientRect();
      const cx = rect.width / 2, cy = rect.height / 2;
      const dx = (e.clientX - rect.left) - cx;
      const dy = (e.clientY - rect.top) - cy;
      let deg = (Math.atan2(dy, dx) * 180) / Math.PI;
      if (deg < 0) deg += 360;
      hsv.h = deg;
      hsv.s = clamp(Math.hypot(dx, dy) / cx, 0, 1);
      if (hsv.v < 0.05) hsv.v = 1;
      const hex = hsvToHex(hsv.h, hsv.s, hsv.v);
      setActiveSlotColor(hex, false);
      syncColorModalUI(hex);
    };
    wheel.onpointerdown = (e) => {
      isWheelDragging = true;
      try { wheel.setPointerCapture(e.pointerId); } catch {}
      pickWheel(e);
    };
    wheel.onpointermove = (e) => { if (isWheelDragging) pickWheel(e); };
    wheel.onpointerup = () => { if (isWheelDragging) { isWheelDragging = false; saveSettings(); } };
    wheel.onpointercancel = () => { isWheelDragging = false; };

    document.getElementById('nbBrightSlider').oninput = (e) => {
      hsv.v = clamp(Number(e.target.value) / 100, 0, 1);
      const hex = hsvToHex(hsv.h, hsv.s, hsv.v);
      setActiveSlotColor(hex, false);
      syncColorModalUI(hex);
    };
    document.getElementById('nbBrightSlider').onchange = () => saveSettings();

    document.getElementById('nbHexInput').onchange = (e) => {
      let val = e.target.value.trim();
      if (!val.startsWith('#')) val = '#' + val;
      if (/^#[0-9a-fA-F]{6}$/.test(val)) {
        const rgb = hexToRgb(val);
        hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
        setActiveSlotColor(val, true);
        syncColorModalUI(val);
      }
    };
    document.getElementById('gnAddPresetBtn').onclick = () => {
      const hex = getActiveSlotColor().toUpperCase();
      if (!DEFAULT_PRESETS.includes(hex) && !customPresets.includes(hex)) {
        customPresets.push(hex);
        saveSettings();
      }
      switchColorTab('presets');
    };

    // Schriftart, Größe & Import
    document.getElementById('nbFontBtn').onclick = () => { refreshFontSelect(); togglePopover('nbFontPop'); };
    document.getElementById('nbFontSel').onchange = (e) => {
      defaultFont = e.target.value;
      saveSettings();
    };
    document.getElementById('nbFontSizeMinus').onclick = () => {
      defaultFontSize = clamp(defaultFontSize - 2, 10, 72);
      refreshFontSelect(); saveSettings();
    };
    document.getElementById('nbFontSizePlus').onclick = () => {
      defaultFontSize = clamp(defaultFontSize + 2, 10, 72);
      refreshFontSelect(); saveSettings();
    };
    document.getElementById('nbAddIfonBtn').onclick = () => {
      const name = document.getElementById('nbIfonInput').value.trim();
      if (!name) return;
      if (!customFonts.some((f) => fontNameOf(f) === name)) customFonts.push(name);
      defaultFont = name;
      document.getElementById('nbIfonInput').value = '';
      refreshFontSelect(); saveSettings();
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
            if (t) { t.font = name; renderTextLayer(); scheduleSave(150); }
          }
        } catch {
          alert('Die Schriftdatei konnte nicht geladen werden (.ttf, .otf, .woff oder .woff2 nutzen).');
        }
        e.target.value = '';
      };
      reader.readAsDataURL(file);
    };

    document.getElementById('nbDeleteLassoBtn').onclick = () => {
      if (!selectedIds.size) return;
      pushUndo();
      curPage().strokes = curPage().strokes.filter((s) => !selectedIds.has(s.id));
      selectedIds.clear();
      updateUndoRedoButtons();
      redrawMainCanvas(); scheduleSave(150);
    };

    window.addEventListener('resize', () => {
      if (!document.getElementById('nbOverlay').classList.contains('hidden')) commitCameraNow();
    });
  }

  function open(nb, settings, callbackHooks) {
    nbRef = nb;
    hooks = callbackHooks || {};
    pageIndex = 0;
    undoStack = []; redoStack = [];
    selectedIds.clear();
    selectedTextId = null;
    editingTextId = null;
    pointers.clear();
    pinchStart = null;
    oneFingerPan = null;

    if (settings) {
      if (Array.isArray(settings.widthSlots) && settings.widthSlots.length === 3) widthSlots = [...settings.widthSlots];
      if (typeof settings.applePencilMode === 'boolean') pencilOnly = settings.applePencilMode;
      if (Array.isArray(settings.penColorSlots) && settings.penColorSlots.length === 3) penColorSlots = [...settings.penColorSlots];
      if (typeof settings.activePenSlot === 'number') activePenSlot = clamp(settings.activePenSlot, 0, 2);
      if (Array.isArray(settings.hlColorSlots) && settings.hlColorSlots.length === 3) hlColorSlots = [...settings.hlColorSlots];
      if (typeof settings.activeHlSlot === 'number') activeHlSlot = clamp(settings.activeHlSlot, 0, 2);
      if (Array.isArray(settings.customPresets)) customPresets = [...settings.customPresets];
      if (settings.defaultFont) defaultFont = settings.defaultFont;
      if (typeof settings.defaultFontSize === 'number') defaultFontSize = clamp(settings.defaultFontSize, 10, 72);
      if (settings.penKind) penKind = settings.penKind;
      if (Array.isArray(settings.customFonts)) customFonts = [...settings.customFonts];
    }
    currentWidth = widthSlots[activeWidthSlot] || 1.5;

    viewport = document.getElementById('nbViewport');
    stage = document.getElementById('nbStage');
    mainCanvas = document.getElementById('nbMainCanvas');
    liveCanvas = document.getElementById('nbLiveCanvas');
    textLayer = document.getElementById('nbTextLayer');
    mainCtx = mainCanvas.getContext('2d');
    liveCtx = liveCanvas.getContext('2d');

    document.getElementById('nbDocTitle').textContent = nb.title || 'Notizbuch';
    hideAllPopovers();
    document.getElementById('nbOverlay').classList.remove('hidden');

    bindStaticControls();
    ensureCustomFontsLoaded().then(() => { refreshFontSelect(); renderTextLayer(); });
    syncWidthInputs();
    updateToolbarUI();
    requestAnimationFrame(() => {
      fitPageToViewport();
      renderTextLayer();
    });
  }

  return { open, isBusy };
})();
