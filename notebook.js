/* =====================================================================
 * Ratio Legis — GoodNotes-5 Vektor-Notizbuch (iPadOS 120Hz/240Hz Engine)
 * - Zuverlässiger 2-Finger-Pinch-Zoom (Live-Vektor-rAF: kein Abschneiden,
 *   kein Springen, kein Verschwinden der halben Seite, strikte Blattrand-Grenze)
 * - Seidige Handschrift-Glättung (Jitter-Filter + 2× Glättung + Bézier)
 * - Lasso: Tippen außerhalb hebt Auswahl auf, Ziehen außerhalb startet neu
 * - Textfelder: komplett ohne Rand nach Bearbeitung; 1. Tipp daneben beendet,
 *   2. Tipp erstellt neues Textfeld; Textfarbe direkt in Leiste & Popover;
 *   funktionierende Schriftart-Auswahl (sofort live & dauerhaft gespeichert)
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
    '#29171B', '#7C646A', '#FFFFFF', '#7A1C2E', '#9E3B4E',
    '#A87C7A', '#C0392B', '#D97757', '#E6A23C', '#E7D36C',
    '#6B859E', '#3A5FCD', '#5B7DB1', '#8E6FA8', '#C47E9A',
    '#F5DF6C', '#A8DFB8', '#F7B7B7', '#B8D4F2', '#D8C2F0'
  ];
  const BASE_FONTS = [
    'Bubblegum Sans',
    'Source Serif 4',
    'Cormorant Garamond',
    'Caveat',
    'Patrick Hand',
    'Inter',
    'Georgia',
    'Arial'
  ];

  let hooks = {};
  let nbRef = null;
  let pageIndex = 0;

  // DOM & Contexts
  let viewport, stage, mainCanvas, crispCanvas, liveCanvas, textLayer, mainCtx, crispCtx, liveCtx;
  let backingScale = 2.4;
  let crispTimer = null;
  let crispVisible = false;
  const smoothCache = new WeakMap();

  // Werkzeuge & Stil
  let tool = 'pen'; // pen | eraser | highlighter | shape | lasso | text | crop | laser
  let penKind = 'ballpoint'; // ballpoint | fountain
  let eraserMode = 'stroke'; // stroke | precision
  let shapeType = 'rect'; // rect | ellipse | line | arrow
  let widthSlots = [1.5, 3.0, 5.5];
  let activeWidthSlot = 0;
  let currentWidth = 1.5;
  let pencilOnly = true;

  // GoodNotes-5 Farbslots (getrennt für Stift, Textmarker & Textfeld)
  let penColorSlots = ['#29171B', '#7A1C2E', '#C0392B'];
  let activePenSlot = 0;
  let hlColorSlots = ['#F5DF6C', '#A8DFB8', '#F7B7B7'];
  let activeHlSlot = 0;
  let textColorSlots = ['#29171B', '#7A1C2E', '#C0392B'];
  let activeTextSlot = 0;
  let colorTargetOverride = null; // null (folgt aktivem Tool) | 'text'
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
  let activeTextDrag = null;
  let lastTextTap = { id: null, time: 0 };

  // Kamera (eine einzige Wahrheitsquelle — live per rAF gezeichnet, kein Abschneiden!)
  let zoom = 1, panX = 0, panY = 0;
  let cameraRaf = null;
  let momentumRaf = null;
  let velX = 0, velY = 0;

  // Touch-Gesten (2-Finger-Pinch & 1-Finger-Scroll separat von Apple Pencil)
  let touchPinch = null;
  let touchPan = null;
  let isTouchGesturing = false;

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
  let lassoOutsideTap = null;
  let cropRect = null;
  let undoStack = [];
  let redoStack = [];

  function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }
  function fmtPt(n) { return `${Number(n).toFixed(1).replace('.', ',')} pt`; }
  function getDpr() { return Math.min(window.devicePixelRatio || 1, 3); }
  function getPenColor() { return penColorSlots[activePenSlot] || '#29171B'; }
  function getHlColor() { return hlColorSlots[activeHlSlot] || '#F5DF6C'; }
  function getTextColor() { return textColorSlots[activeTextSlot] || '#29171B'; }

  function getEffectiveColorMode() {
    if (colorTargetOverride === 'text') return 'text';
    if (tool === 'highlighter') return 'highlighter';
    if (tool === 'text') return 'text';
    return 'pen';
  }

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
   * 1. 120Hz Pure-GPU-Zoom (Full-Page Backing + Crisp High-Zoom Overlay)
   *    - Während Pinch/Scroll: NUR CSS translate3d + scale -> 0 ms Lag,
   *      kein Abschneiden, weil #nbMainCanvas immer das ganze Blatt enthält.
   *    - Nach dem Loslassen bei hohem Zoom (>180 %): Vektor-Crisp-Overlay.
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

  function ensureViewportCanvases() {
    if (!viewport || !liveCanvas || !crispCanvas) return false;
    const vw = viewport.clientWidth;
    const vh = viewport.clientHeight;
    if (vw < 10 || vh < 10) return false;
    const dpr = getDpr();
    const pw = Math.round(vw * dpr);
    const ph = Math.round(vh * dpr);

    if (liveCanvas.width !== pw || liveCanvas.height !== ph) {
      liveCanvas.width = pw;
      liveCanvas.height = ph;
      liveCanvas.style.width = `${vw}px`;
      liveCanvas.style.height = `${vh}px`;
    }
    if (crispCanvas.width !== pw || crispCanvas.height !== ph) {
      crispCanvas.width = pw;
      crispCanvas.height = ph;
      crispCanvas.style.width = `${vw}px`;
      crispCanvas.style.height = `${vh}px`;
    }
    return true;
  }

  function ensureMainBackingSize() {
    if (!stage || !mainCanvas) return false;
    const dim = pageDim();
    backingScale = clamp(2600 / Math.max(dim.w, dim.h), 2.0, 3.0);
    const bw = Math.round(dim.w * backingScale);
    const bh = Math.round(dim.h * backingScale);

    stage.style.width = `${dim.w}px`;
    stage.style.height = `${dim.h}px`;
    if (mainCanvas.width !== bw || mainCanvas.height !== bh) {
      mainCanvas.width = bw;
      mainCanvas.height = bh;
    }
    return true;
  }

  function hideCrispOverlay() {
    clearTimeout(crispTimer);
    if (crispVisible && crispCanvas) {
      crispCanvas.style.opacity = '0';
      crispVisible = false;
    }
  }

  function needsCrispOverlay() {
    return true;
  }

  function scheduleCrispOverlay(delay = 50) {
    clearTimeout(crispTimer);
    if (!needsCrispOverlay()) {
      hideCrispOverlay();
      return;
    }
    crispTimer = setTimeout(() => {
      if (touchPinch || touchPan || momentumRaf || isDrawing) return;
      renderCrispOverlayNow();
    }, delay);
  }

  function renderCrispOverlayNow() {
    if (!crispCtx || !crispCanvas || !ensureViewportCanvases()) return;
    if (!needsCrispOverlay()) {
      hideCrispOverlay();
      return;
    }
    const dpr = getDpr();
    const p = curPage();
    const dim = pageDim();
    crispCtx.save();
    crispCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    crispCtx.clearRect(0, 0, viewport.clientWidth, viewport.clientHeight);
    crispCtx.translate(panX, panY);
    crispCtx.scale(zoom, zoom);

    crispCtx.beginPath();
    crispCtx.rect(0, 0, dim.w, dim.h);
    crispCtx.clip();

    drawTemplate(crispCtx, p, dim);
    for (const st of p.strokes) {
      drawStrokePath(crispCtx, st, selectedIds.has(st.id));
    }
    const selBox = getSelectionBounds();
    if (selBox) drawSelectionBox(crispCtx, selBox);

    crispCtx.restore();
    crispCanvas.style.opacity = '1';
    crispVisible = true;
  }

  function updateTextLayerLayout() {
    if (!textLayer) return;
    const dim = pageDim();
    textLayer.style.transform = 'none';
    textLayer.style.left = `${panX}px`;
    textLayer.style.top = `${panY}px`;
    textLayer.style.width = `${dim.w * zoom}px`;
    textLayer.style.height = `${dim.h * zoom}px`;
    textLayer.style.overflow = 'hidden';

    const p = curPage();
    if (!p.texts.length) return;
    const map = new Map(p.texts.map((t) => [t.id, t]));
    textLayer.querySelectorAll('.nb-textbox').forEach((box) => {
      const t = map.get(box.dataset.boxId);
      if (!t) return;
      box.style.left = `${t.x * zoom}px`;
      box.style.top = `${t.y * zoom}px`;
      box.style.fontSize = `${(t.size || defaultFontSize) * zoom}px`;
      box.style.padding = `${Math.max(2, 4 * zoom)}px ${Math.max(3, 6 * zoom)}px`;
    });
  }

  // Ultraleichtes 120Hz-GPU-Update (KEIN Canvas-Redraw während der Geste!)
  function applyGpuCameraNow() {
    cameraRaf = null;
    if (!stage || !viewport) return;
    clampCamera();
    stage.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${zoom})`;
    updateTextLayerLayout();
    const zEl = document.getElementById('nbZoomLabel');
    if (zEl) zEl.textContent = `${Math.round(zoom * 100)}%`;
  }

  function requestCameraRender() {
    hideCrispOverlay();
    if (cameraRaf) return;
    cameraRaf = requestAnimationFrame(applyGpuCameraNow);
  }

  function renderCameraNow() {
    ensureMainBackingSize();
    ensureViewportCanvases();
    applyGpuCameraNow();
    if (needsCrispOverlay() && !touchPinch && !touchPan && !momentumRaf) {
      renderCrispOverlayNow();
    } else {
      hideCrispOverlay();
    }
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
    requestCameraRender();
    scheduleCrispOverlay(50);
  }

  function fitPageToViewport() {
    if (!viewport) return;
    if (viewport.clientWidth < 10 || viewport.clientHeight < 10) {
      requestAnimationFrame(fitPageToViewport);
      return;
    }
    ensureMainBackingSize();
    ensureViewportCanvases();
    zoom = getMinZoom();
    clampCamera();
    redrawMainCanvas();
    applyGpuCameraNow();
    if (needsCrispOverlay()) renderCrispOverlayNow();
    else hideCrispOverlay();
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
      if (Math.hypot(velX, velY) < 0.3) {
        momentumRaf = null;
        scheduleCrispOverlay(40);
        return;
      }
      const prevX = panX, prevY = panY;
      panX += velX;
      panY += velY;
      clampCamera();
      if (Math.abs(panX - prevX) < 0.05) velX = 0;
      if (Math.abs(panY - prevY) < 0.05) velY = 0;
      velX *= 0.89;
      velY *= 0.89;
      applyGpuCameraNow();
      if (Math.hypot(velX, velY) < 0.3) {
        momentumRaf = null;
        scheduleCrispOverlay(40);
        return;
      }
      momentumRaf = requestAnimationFrame(step);
    };
    momentumRaf = requestAnimationFrame(step);
  }

  /* =====================================================================
   * 2. Papiervorlagen & seidige GoodNotes-5 Handschrift-Glättung
   * ===================================================================== */
  function drawTemplate(ctx, p, dim) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, dim.w, dim.h);
    ctx.strokeStyle = '#F2E7E9';
    ctx.fillStyle = '#E2D0D4';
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
      ctx.strokeStyle = '#E8D9DC';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(140, 0); ctx.lineTo(140, dim.h - 110);
      ctx.moveTo(0, dim.h - 110); ctx.lineTo(dim.w, dim.h - 110);
      ctx.stroke();
    }
  }

  // Mehrstufige Glättung (Gewichteter Mittelwert + Chaikin) gegen holprige Linien
  function smoothPoints(pts) {
    if (!pts || pts.length < 3) return pts;
    // Schritt 1: 2 Durchgänge gewichtete Glättung (behält Start- & Endpunkt exakt bei)
    let cur = pts;
    for (let pass = 0; pass < 2; pass++) {
      const next = [cur[0]];
      for (let i = 1; i < cur.length - 1; i++) {
        const a = cur[i - 1], b = cur[i], c = cur[i + 1];
        next.push({
          x: 0.25 * a.x + 0.5 * b.x + 0.25 * c.x,
          y: 0.25 * a.y + 0.5 * b.y + 0.25 * c.y,
          p: 0.25 * (a.p ?? 0.5) + 0.5 * (b.p ?? 0.5) + 0.25 * (c.p ?? 0.5)
        });
      }
      next.push(cur[cur.length - 1]);
      cur = next;
    }
    // Schritt 2: 1× Chaikin-Subdivision für runde Bögen
    const out = [cur[0]];
    for (let i = 0; i < cur.length - 1; i++) {
      const a = cur[i], b = cur[i + 1];
      const pa = a.p ?? 0.5, pb = b.p ?? 0.5;
      out.push({ x: 0.75 * a.x + 0.25 * b.x, y: 0.75 * a.y + 0.25 * b.y, p: 0.75 * pa + 0.25 * pb });
      out.push({ x: 0.25 * a.x + 0.75 * b.x, y: 0.25 * a.y + 0.75 * b.y, p: 0.25 * pa + 0.75 * pb });
    }
    out.push(cur[cur.length - 1]);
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
    const col = isSelected ? '#7A1C2E' : st.color;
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

    let smooth = smoothCache.get(st);
    if (!smooth || smooth._srcLen !== st.pts.length) {
      smooth = smoothPoints(st.pts);
      smooth._srcLen = st.pts.length;
      smoothCache.set(st, smooth);
    }
    if (st.penKind === 'fountain' && st.tool === 'pen') {
      for (let i = 1; i < smooth.length - 1; i++) {
        const prev = smooth[i - 1], curr = smooth[i], next = smooth[i + 1];
        const mx1 = (prev.x + curr.x) / 2, my1 = (prev.y + curr.y) / 2;
        const mx2 = (curr.x + next.x) / 2, my2 = (curr.y + next.y) / 2;
        const p = clamp(curr.p ?? 0.5, 0.18, 1.0);
        ctx.lineWidth = Math.max(0.4, st.width * (0.6 + p * 0.78));
        ctx.beginPath();
        ctx.moveTo(mx1, my1);
        ctx.quadraticCurveTo(curr.x, curr.y, mx2, my2);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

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

  function getSelectionBounds() {
    if (!selectedIds.size) return null;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const st of curPage().strokes) {
      if (!selectedIds.has(st.id)) continue;
      for (const q of st.pts) {
        if (q.x < minX) minX = q.x;
        if (q.y < minY) minY = q.y;
        if (q.x > maxX) maxX = q.x;
        if (q.y > maxY) maxY = q.y;
      }
    }
    if (!Number.isFinite(minX)) return null;
    const pad = Math.max(10, 14 / zoom);
    return { minX: minX - pad, minY: minY - pad, maxX: maxX + pad, maxY: maxY + pad };
  }

  function drawSelectionBox(ctx, selBox) {
    ctx.save();
    ctx.strokeStyle = '#7A1C2E';
    ctx.fillStyle = 'rgba(79, 110, 87, 0.06)';
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.4;
    ctx.fillRect(selBox.minX, selBox.minY, selBox.maxX - selBox.minX, selBox.maxY - selBox.minY);
    ctx.strokeRect(selBox.minX, selBox.minY, selBox.maxX - selBox.minX, selBox.maxY - selBox.minY);
    ctx.restore();
  }

  function redrawMainCanvas() {
    if (!mainCtx || !mainCanvas || !ensureMainBackingSize()) return;
    const p = curPage();
    const dim = pageDim();
    mainCtx.save();
    mainCtx.setTransform(backingScale, 0, 0, backingScale, 0, 0);
    mainCtx.clearRect(0, 0, dim.w, dim.h);

    drawTemplate(mainCtx, p, dim);

    mainCtx.save();
    mainCtx.beginPath();
    mainCtx.rect(0, 0, dim.w, dim.h);
    mainCtx.clip();
    for (const st of p.strokes) {
      drawStrokePath(mainCtx, st, selectedIds.has(st.id));
    }
    const selBox = getSelectionBounds();
    if (selBox) drawSelectionBox(mainCtx, selBox);
    mainCtx.restore();
    mainCtx.restore();

    if (crispVisible) renderCrispOverlayNow();
  }

  function drawSingleStrokeToMain(st) {
    if (!mainCtx || !mainCanvas || !st) return;
    const dim = pageDim();
    mainCtx.save();
    mainCtx.setTransform(backingScale, 0, 0, backingScale, 0, 0);
    mainCtx.beginPath();
    mainCtx.rect(0, 0, dim.w, dim.h);
    mainCtx.clip();
    drawStrokePath(mainCtx, st, false);
    mainCtx.restore();

    if (crispVisible && crispCtx && crispCanvas) {
      const dpr = getDpr();
      crispCtx.save();
      crispCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      crispCtx.translate(panX, panY);
      crispCtx.scale(zoom, zoom);
      crispCtx.beginPath();
      crispCtx.rect(0, 0, dim.w, dim.h);
      crispCtx.clip();
      drawStrokePath(crispCtx, st, false);
      crispCtx.restore();
    }
  }

  function redrawLiveCanvas() {
    if (!liveCtx || !liveCanvas) return;
    const dpr = getDpr();
    const dim = pageDim();
    liveCtx.save();
    liveCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    liveCtx.clearRect(0, 0, viewport.clientWidth, viewport.clientHeight);
    liveCtx.translate(panX, panY);
    liveCtx.scale(zoom, zoom);
    liveCtx.beginPath();
    liveCtx.rect(0, 0, dim.w, dim.h);
    liveCtx.clip();

    if (activeStroke) drawStrokePath(liveCtx, activeStroke, false);
    if (lassoPath && lassoPath.length > 1) {
      liveCtx.save();
      liveCtx.strokeStyle = '#7A1C2E';
      liveCtx.fillStyle = 'rgba(79, 110, 87, 0.08)';
      liveCtx.setLineDash([5 / zoom, 4 / zoom]);
      liveCtx.lineWidth = 1.4 / zoom;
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
      liveCtx.strokeStyle = '#7A1C2E';
      liveCtx.setLineDash([6 / zoom, 4 / zoom]);
      liveCtx.lineWidth = 1.6 / zoom;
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
        textColorSlots,
        activeTextSlot,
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
   * 4. 100 % durchsichtige Textfelder (kein Rand nach Bearbeitung)
   * ===================================================================== */
  function cleanupEmptyTextBoxes() {
    const p = curPage();
    const before = p.texts.length;
    p.texts = p.texts.filter((t) => (t.text || '').trim().length > 0);
    if (p.texts.length !== before) scheduleSave(150);
  }

  function getActiveTextObj() {
    const id = editingTextId || selectedTextId;
    if (!id) return null;
    return curPage().texts.find((x) => x.id === id) || null;
  }

  function finishTextEditing() {
    if (!editingTextId && !selectedTextId) return false;
    if (document.activeElement && textLayer && textLayer.contains(document.activeElement)) {
      try { document.activeElement.blur(); } catch {}
    }
    cleanupEmptyTextBoxes();
    selectedTextId = null;
    editingTextId = null;
    renderTextLayer();
    scheduleSave(150);
    return true;
  }

  function createTextBoxAt(clientX, clientY) {
    const raw = screenToWorld(clientX, clientY);
    const dim = pageDim();
    if (raw.x < 0 || raw.x > dim.w || raw.y < 0 || raw.y > dim.h) return false;
    pushUndo();
    const t = {
      id: 't_' + Date.now(),
      x: clamp(raw.x, 4, dim.w - 80),
      y: clamp(raw.y, 4, dim.h - 32),
      text: '',
      font: defaultFont,
      size: defaultFontSize,
      color: getTextColor()
    };
    curPage().texts.push(t);
    selectedTextId = t.id;
    editingTextId = t.id;
    renderTextLayer();
    focusText(t.id);
    scheduleSave(200);
    return true;
  }

  function renderTextLayer() {
    if (!textLayer) return;
    const p = curPage();
    textLayer.innerHTML = '';

    for (const t of p.texts) {
      const isEditing = editingTextId === t.id;
      const isSelected = selectedTextId === t.id && !isEditing;
      const box = document.createElement('div');
      box.dataset.boxId = t.id;
      box.className = 'nb-textbox' + (isSelected ? ' selected' : '') + (isEditing ? ' editing' : '');
      box.style.left = `${t.x * zoom}px`;
      box.style.top = `${t.y * zoom}px`;
      box.style.color = t.color || getTextColor();
      box.style.fontFamily = `'${t.font || defaultFont}', 'Bubblegum Sans', sans-serif`;
      box.style.fontSize = `${(t.size || defaultFontSize) * zoom}px`;
      box.style.padding = `${Math.max(2, 4 * zoom)}px ${Math.max(3, 6 * zoom)}px`;

      if (isSelected) {
        const mini = document.createElement('div');
        mini.className = 'nb-textbox-mini';
        mini.onpointerdown = (ev) => ev.stopPropagation();
        mini.addEventListener('touchstart', (ev) => ev.stopPropagation(), { passive: true });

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
          selectedTextId = t.id;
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
      content.contentEditable = isEditing ? 'true' : 'false';
      content.textContent = t.text || '';
      content.oninput = () => { t.text = content.textContent; scheduleSave(300); };
      box.appendChild(content);

      box.addEventListener('touchstart', (ev) => {
        if (editingTextId === t.id) {
          ev.stopPropagation();
          return;
        }
        // Bei 2 Fingern Pinch-Zoom an den Viewport durchreichen
        if (ev.touches && ev.touches.length >= 2) return;
        ev.stopPropagation();
        if (ev.cancelable) ev.preventDefault();
      }, { passive: false });

      box.onpointerdown = (ev) => {
        if (editingTextId === t.id) {
          ev.stopPropagation();
          return;
        }
        ev.stopPropagation();
        if (ev.cancelable) ev.preventDefault();
        hideAllPopovers();
        selectedTextId = t.id;
        editingTextId = null;
        // WICHTIG: Nicht renderTextLayer() aufrufen, damit `box` im DOM bleibt und sofort verschoben werden kann!
        textLayer.querySelectorAll('.nb-textbox').forEach((el) => {
          el.classList.toggle('selected', el.dataset.boxId === t.id);
        });
        activeTextDrag = {
          id: t.id,
          pointerId: ev.pointerId,
          boxEl: box,
          startX: ev.clientX,
          startY: ev.clientY,
          ox: t.x,
          oy: t.y,
          moved: false
        };
        try { box.setPointerCapture(ev.pointerId); } catch {}
      };
      box.ondblclick = (ev) => {
        ev.stopPropagation();
        activeTextDrag = null;
        selectedTextId = t.id;
        editingTextId = t.id;
        renderTextLayer();
        focusText(t.id);
      };

      textLayer.appendChild(box);
    }
    updateTextLayerLayout();
  }

  function focusText(id) {
    setTimeout(() => {
      const el = textLayer?.querySelector(`[data-tid="${id}"]`);
      if (el) {
        el.focus();
        // Cursor ans Ende setzen
        try {
          const range = document.createRange();
          const sel = window.getSelection();
          range.selectNodeContents(el);
          range.collapse(false);
          sel.removeAllRanges();
          sel.addRange(range);
        } catch {}
      }
    }, 25);
  }

  /* =====================================================================
   * 5. Touch-Gesten (2-Finger-Zoom & 1-Finger-Pan) + 240Hz Apple Pencil
   * ===================================================================== */
  function clearHoldTimer() {
    if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
  }

  function isPalmTouch(t) {
    if (t.touchType === 'stylus') return false;
    if ((t.radiusX && t.radiusX > 48) || (t.radiusY && t.radiusY > 48)) return true;
    return false;
  }

  function bindViewportEvents() {
    // Safari-eigenen Seiten-Zoom unterdrücken
    ['gesturestart', 'gesturechange', 'gestureend'].forEach((evName) => {
      viewport.addEventListener(evName, (e) => e.preventDefault(), { passive: false });
    });

    // --- 2-Finger-Pinch-Zoom & 1-Finger-Scroll direkt über TouchEvents (100 % stabil auf iPadOS) ---
    viewport.addEventListener('touchstart', (e) => {
      if (e.target && e.target.closest && (e.target.closest('.nb-floating-bar') || (e.target.closest('.nb-textbox') && (!e.touches || e.touches.length < 2)))) return;
      const nonStylus = [...e.touches].filter((t) => t.touchType !== 'stylus');
      // Bei 2+ Fingern keinen Finger wegen radiusX verwerfen (verhindert Hängen beim Pinch-Zoom!)
      const fingers = nonStylus.length >= 2 ? nonStylus : nonStylus.filter((t) => !isPalmTouch(t));

      if (fingers.length >= 2) {
        e.preventDefault();
        stopMomentum();
        isTouchGesturing = true;
        touchPan = null;
        const a = fingers[0], b = fingers[1];
        const dist = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY) || 1;
        const midX = (a.clientX + b.clientX) / 2;
        const midY = (a.clientY + b.clientY) / 2;
        const rect = viewport.getBoundingClientRect();
        touchPinch = {
          dist,
          zoom,
          wx: (midX - rect.left - panX) / zoom,
          wy: (midY - rect.top - panY) / zoom
        };
        return;
      }

      if (fingers.length === 1 && pencilOnly && !isDrawing && activePenId === null && performance.now() - lastPenTime > 300) {
        e.preventDefault();
        stopMomentum();
        isTouchGesturing = true;
        touchPinch = null;
        touchPan = { x: fingers[0].clientX, y: fingers[0].clientY, px: panX, py: panY, moved: false };
        velX = 0; velY = 0;
        return;
      }

      // Bei Apple Pencil (stylus) Browser-Standard unterdrücken, damit kein Scribble/Scroll dazwischenfunkt
      if (e.cancelable) e.preventDefault();
    }, { passive: false });

    viewport.addEventListener('touchmove', (e) => {
      if (e.target && e.target.closest && (e.target.closest('.nb-floating-bar') || (e.target.closest('.nb-textbox') && (!e.touches || e.touches.length < 2)))) return;
      const nonStylus = [...e.touches].filter((t) => t.touchType !== 'stylus');
      // Bei 2+ Fingern keinen Finger wegen radiusX verwerfen (verhindert Hängen beim Pinch-Zoom!)
      const fingers = nonStylus.length >= 2 ? nonStylus : nonStylus.filter((t) => !isPalmTouch(t));

      if (fingers.length >= 2 && touchPinch) {
        e.preventDefault();
        const a = fingers[0], b = fingers[1];
        const dist = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY) || 1;
        const midX = (a.clientX + b.clientX) / 2;
        const midY = (a.clientY + b.clientY) / 2;
        const rect = viewport.getBoundingClientRect();
        zoom = clamp(touchPinch.zoom * (dist / touchPinch.dist), getMinZoom(), 7.0);
        panX = (midX - rect.left) - touchPinch.wx * zoom;
        panY = (midY - rect.top) - touchPinch.wy * zoom;
        requestCameraRender();
        clearTimeout(crispTimer);
        crispTimer = setTimeout(() => {
          if (!momentumRaf && !isDrawing) renderCrispOverlayNow();
        }, 140);
        return;
      }

      if (fingers.length === 1 && touchPan && pencilOnly && !isDrawing) {
        e.preventDefault();
        const dx = fingers[0].clientX - touchPan.x;
        const dy = fingers[0].clientY - touchPan.y;
        if (Math.hypot(dx, dy) > 4) touchPan.moved = true;
        const nx = touchPan.px + dx;
        const ny = touchPan.py + dy;
        velX = (nx - panX) * 0.65;
        velY = (ny - panY) * 0.65;
        panX = nx; panY = ny;
        requestCameraRender();
        return;
      }

      if (e.cancelable) e.preventDefault();
    }, { passive: false });

    const onTouchEnd = (e) => {
      const nonStylus = [...e.touches].filter((t) => t.touchType !== 'stylus');
      // Bei 2+ Fingern keinen Finger wegen radiusX verwerfen (verhindert Hängen beim Pinch-Zoom!)
      const fingers = nonStylus.length >= 2 ? nonStylus : nonStylus.filter((t) => !isPalmTouch(t));
      if (touchPinch && fingers.length < 2) {
        touchPinch = null;
        touchPan = null; // Kein Sprung beim Loslassen eines von 2 Fingern!
        if (fingers.length === 0) {
          isTouchGesturing = false;
          requestAnimationFrame(() => {
            if (!touchPinch && !touchPan && !momentumRaf) renderCrispOverlayNow();
          });
          scheduleCrispOverlay(50);
        }
        return;
      }
      if (touchPan && fingers.length === 0) {
        const wasTap = !touchPan.moved;
        const tapX = touchPan.x, tapY = touchPan.y;
        touchPan = null;
        isTouchGesturing = false;
        if (wasTap) {
          hideAllPopovers();
          if (editingTextId || selectedTextId) {
            // 1. Tipp daneben -> Textfeld schließen & Rand ausblenden
            finishTextEditing();
          } else if (tool === 'text') {
            // 2. Tipp (kein Textfeld mehr offen) -> neues Textfeld öffnen
            createTextBoxAt(tapX, tapY);
          }
        } else {
          startMomentum();
        }
      } else if (fingers.length === 0) {
        isTouchGesturing = false;
        requestAnimationFrame(() => {
          if (!touchPinch && !touchPan && !momentumRaf) renderCrispOverlayNow();
        });
        scheduleCrispOverlay(50);
      }
    };
    viewport.addEventListener('touchend', onTouchEnd, { passive: true });
    viewport.addEventListener('touchcancel', onTouchEnd, { passive: true });

    // Mausrad / Trackpad-Zoom (Desktop & iPad Magic Keyboard)
    viewport.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        zoomAt(e.deltaY < 0 ? 1.12 : 0.89, e.clientX, e.clientY);
      } else {
        panX -= e.deltaX;
        panY -= e.deltaY;
        requestCameraRender();
        scheduleCrispOverlay(50);
      }
    }, { passive: false });

    // --- Apple Pencil & Maus Zeichen-Engine ---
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
        if (lassoOutsideTap && !lassoOutsideTap.dragged) {
          // Tipp außerhalb des Lassos -> Auswahl loslassen!
          selectedIds.clear();
          updateUndoRedoButtons();
          redrawMainCanvas();
        } else if (lassoPath && lassoPath.length > 2) {
          selectedIds = new Set();
          for (const st of curPage().strokes) {
            if (st.pts.some((q) => pointInPoly(q, lassoPath))) selectedIds.add(st.id);
          }
          updateUndoRedoButtons();
          redrawMainCanvas();
        }
        lassoOutsideTap = null;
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
      if (!crispVisible && !touchPinch && !touchPan && !momentumRaf) {
        scheduleCrispOverlay(30);
      }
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
      const minStep = Math.max(0.45, 0.9 / zoom);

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
            const prev = activeStroke.pts[activeStroke.pts.length - 1];
            const dist = prev ? Math.hypot(pt.x - prev.x, pt.y - prev.y) : 999;
            if (dist >= minStep) {
              // Sanftes EMA-Glätten für ruhigere Kurven ohne Verzögerung
              const alpha = 0.62;
              const smoothed = prev
                ? { x: prev.x + (pt.x - prev.x) * alpha, y: prev.y + (pt.y - prev.y) * alpha, p: prev.p + (pt.p - prev.p) * 0.5 }
                : pt;
              activeStroke.pts.push(smoothed);
              armHoldToShape();
            }
          }
        } else if (activeStroke && tool === 'shape') {
          activeStroke.pts = [shapeStart, pt];
        } else if (tool === 'eraser') {
          eraseAt(pt);
        } else if (tool === 'lasso') {
          if (lassoOutsideTap) {
            if (Math.hypot(ce.clientX - lassoOutsideTap.sx, ce.clientY - lassoOutsideTap.sy) > 8) {
              // Benutzer zieht außerhalb -> neues Lasso starten
              lassoOutsideTap.dragged = true;
              selectedIds.clear();
              updateUndoRedoButtons();
              redrawMainCanvas();
              lassoPath = [lassoOutsideTap.startPt, pt];
              lassoOutsideTap = null;
            }
          } else if (dragLassoStart) {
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

      if (e.pointerType === 'pen') {
        activePenId = e.pointerId;
        lastPenTime = performance.now();
        touchPinch = null;
        touchPan = null;
        isTouchGesturing = false;
      } else if (e.pointerType === 'touch') {
        // Im Apple-Pencil-Modus oder während 2-Finger-Zoom nie per Touch zeichnen
        if (pencilOnly || isTouchGesturing || touchPinch || activePenId !== null || performance.now() - lastPenTime < 340) {
          return;
        }
        if (e.width > 95 || e.height > 95) return;
      }

      if (isDrawing) commitActiveStrokeNow();

      // KRITISCH: Beim 1. Tipp neben das aktive Textfeld NUR Bearbeitung beenden (kein neues Textfeld öffnen!)
      if (editingTextId || selectedTextId) {
        finishTextEditing();
        return;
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

      // 2. Tipp (wenn kein Textfeld mehr aktiv ist) -> neues Textfeld öffnen
      if (tool === 'text') {
        createTextBoxAt(e.clientX, e.clientY);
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
          const box = getSelectionBounds();
          const inBox = box && pt.x >= box.minX && pt.x <= box.maxX && pt.y >= box.minY && pt.y <= box.maxY;
          if (inBox) {
            dragLassoStart = pt;
          } else {
            // Außerhalb getippt: bei kurzem Tipp loslassen, bei Ziehen neues Lasso!
            lassoOutsideTap = { sx: e.clientX, sy: e.clientY, startPt: pt, dragged: false };
          }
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
      ctx.fillStyle = t.color || '#29171B';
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
        selectedTextId = null; editingTextId = null;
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
   * 7. GoodNotes-5 Farbauswahl (Stift, Textmarker & Textfeld getrennt)
   * ===================================================================== */
  function getActiveSlotColor() {
    const mode = getEffectiveColorMode();
    if (mode === 'highlighter') return getHlColor();
    if (mode === 'text') return getTextColor();
    return getPenColor();
  }

  function setActiveSlotColor(hex, shouldSave = false) {
    if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return;
    const clean = hex.toUpperCase();
    const mode = getEffectiveColorMode();
    if (mode === 'highlighter') {
      hlColorSlots[activeHlSlot] = clean;
    } else if (mode === 'text') {
      textColorSlots[activeTextSlot] = clean;
      const activeText = getActiveTextObj();
      if (activeText) {
        activeText.color = clean;
        renderTextLayer();
        scheduleSave(150);
      }
    } else {
      penColorSlots[activePenSlot] = clean;
    }
    updateToolbarUI();
    refreshFontPopoverColorSlots();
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
      const mode = getEffectiveColorMode();
      const label = mode === 'highlighter' ? 'Textmarker' : mode === 'text' ? 'Textfarbe' : 'Stift';
      const idx = (mode === 'highlighter' ? activeHlSlot : mode === 'text' ? activeTextSlot : activePenSlot) + 1;
      title.textContent = `${label} · Slot ${idx}`;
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

  function openColorPicker(forceTab, overrideMode = null) {
    hideAllPopovers();
    colorTargetOverride = overrideMode;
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
   * 8. Toolbar-UI, Popovers & funktionierende Schriftart-Auswahl
   * ===================================================================== */
  function hideAllPopovers() {
    document.querySelectorAll('.nb-popover').forEach((p) => p.classList.add('hidden'));
    document.getElementById('nbColorModal')?.classList.add('hidden');
    document.getElementById('nbThumbsModal')?.classList.add('hidden');
    colorTargetOverride = null;
  }

  function togglePopover(id) {
    const target = document.getElementById(id);
    const willOpen = target && target.classList.contains('hidden');
    document.querySelectorAll('.nb-popover').forEach((p) => p.classList.add('hidden'));
    document.getElementById('nbColorModal')?.classList.add('hidden');
    document.getElementById('nbThumbsModal')?.classList.add('hidden');
    colorTargetOverride = null;
    if (willOpen && target) {
      target.classList.remove('hidden');
      if (id === 'nbPenPop') drawStrokePreview();
      if (id === 'nbFontPop') {
        refreshFontSelect();
        refreshFontPopoverColorSlots();
      }
    }
  }

  function refreshFontPopoverColorSlots() {
    const wrap = document.getElementById('nbFontColorSlots');
    if (!wrap) return;
    wrap.innerHTML = textColorSlots.map((c, idx) =>
      `<button class="nb-swatch ${idx === activeTextSlot ? 'active' : ''}" style="background:${c}" data-tcslot="${idx}" title="Textfarbe ${idx + 1} (erneut tippen zum Ändern)"></button>`
    ).join('');
    wrap.querySelectorAll('[data-tcslot]').forEach((b) => {
      b.onclick = () => {
        const idx = Number(b.dataset.tcslot);
        if (activeTextSlot === idx) {
          openColorPicker('presets', 'text');
        } else {
          activeTextSlot = idx;
          const col = getTextColor();
          const activeText = getActiveTextObj();
          if (activeText) {
            activeText.color = col;
            renderTextLayer();
            scheduleSave(150);
          }
          saveSettings();
          updateToolbarUI();
          refreshFontPopoverColorSlots();
        }
      };
    });
    const prev = document.getElementById('nbFontPreview');
    if (prev) prev.style.color = getTextColor();
  }

  function updateToolbarUI() {
    document.querySelectorAll('[data-nb-tool]').forEach((b) => {
      b.classList.toggle('active', b.dataset.nbTool === tool);
    });
    const penAcc = document.getElementById('nbPenAccent');
    if (penAcc) penAcc.style.background = getPenColor();
    const hlAcc = document.getElementById('nbHlAccent');
    if (hlAcc) hlAcc.style.background = getHlColor();
    const txtAcc = document.getElementById('nbTextAccent');
    if (txtAcc) txtAcc.style.background = getTextColor();

    const pencilBtn = document.getElementById('nbPencilBtn');
    if (pencilBtn) pencilBtn.classList.toggle('active', pencilOnly);

    const pLabel = document.getElementById('nbPageLabel');
    if (pLabel) pLabel.textContent = `${pageIndex + 1} / ${nbRef.pages.length}`;

    // 3 visuelle Strichstärken-Slots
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

    // 3 editierbare Farbslots (folgen Stift, Textmarker oder Textfeld!)
    const swWrap = document.getElementById('nbQuickColors');
    if (swWrap) {
      const mode = tool === 'highlighter' ? 'highlighter' : tool === 'text' ? 'text' : 'pen';
      const slots = mode === 'highlighter' ? hlColorSlots : mode === 'text' ? textColorSlots : penColorSlots;
      const actIdx = mode === 'highlighter' ? activeHlSlot : mode === 'text' ? activeTextSlot : activePenSlot;
      swWrap.innerHTML = slots.map((c, idx) =>
        `<button class="nb-swatch ${idx === actIdx ? 'active' : ''}" style="background:${c}" data-cslot="${idx}" title="Farbslot ${idx + 1} (erneut tippen zum Ändern)"></button>`
      ).join('');
      swWrap.querySelectorAll('[data-cslot]').forEach((b) => {
        b.onclick = () => {
          const idx = Number(b.dataset.cslot);
          if (mode === 'highlighter') {
            if (activeHlSlot === idx) openColorPicker('presets');
            else { activeHlSlot = idx; saveSettings(); updateToolbarUI(); }
          } else if (mode === 'text') {
            if (activeTextSlot === idx) {
              openColorPicker('presets', 'text');
            } else {
              activeTextSlot = idx;
              const activeText = getActiveTextObj();
              if (activeText) {
                activeText.color = getTextColor();
                renderTextLayer();
                scheduleSave(150);
              }
              saveSettings();
              updateToolbarUI();
              refreshFontPopoverColorSlots();
            }
          } else {
            if (activePenSlot === idx) openColorPicker('presets');
            else { activePenSlot = idx; saveSettings(); updateToolbarUI(); }
          }
        };
      });
    }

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
    const activeText = getActiveTextObj();
    const activeFont = (activeText && activeText.font) ? activeText.font : defaultFont;
    const activeSize = (activeText && activeText.size) ? activeText.size : defaultFontSize;

    if (sel) {
      const names = [...BASE_FONTS];
      for (const entry of customFonts) {
        const n = fontNameOf(entry);
        if (n && !names.includes(n)) names.push(n);
      }
      if (activeFont && !names.includes(activeFont)) names.push(activeFont);
      sel.innerHTML = names.map((f) => `<option value="${f}" ${f === activeFont ? 'selected' : ''}>${f}</option>`).join('');
      sel.value = activeFont;
    }
    const prev = document.getElementById('nbFontPreview');
    if (prev) {
      prev.style.fontFamily = `'${activeFont}', 'Bubblegum Sans', sans-serif`;
      prev.style.color = (activeText && activeText.color) ? activeText.color : getTextColor();
    }
    const fsLbl = document.getElementById('nbFontSizeLabel');
    if (fsLbl) fsLbl.textContent = `${activeSize} px`;
  }

  function applySelectedFont(fontName) {
    if (!fontName) return;
    defaultFont = fontName;
    const activeText = getActiveTextObj();
    if (activeText) {
      activeText.font = fontName;
      renderTextLayer();
      scheduleSave(150);
    }
    refreshFontSelect();
    saveSettings();
  }

  function bindStaticControls() {
    if (viewport.dataset.bound) return;
    viewport.dataset.bound = '1';
    bindViewportEvents();

    document.getElementById('nbCloseBtn').onclick = () => {
      stopMomentum();
      clearHoldTimer();
      isDrawing = false;
      activeStroke = null;
      cleanupEmptyTextBoxes();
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
          if (next !== 'text' && (editingTextId || selectedTextId)) {
            finishTextEditing();
          }
          tool = next;
          selectedIds.clear();
          hideAllPopovers();
          redrawMainCanvas();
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
      finishTextEditing();
      flushSave();
      if (pageIndex > 0) {
        pageIndex--; undoStack = []; redoStack = []; selectedIds.clear();
        fitPageToViewport(); renderTextLayer(); updateToolbarUI();
      }
    };
    document.getElementById('nbNextPage').onclick = () => {
      finishTextEditing();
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
      finishTextEditing();
      flushSave();
      nbRef.pages.push({ id: 'p_' + Date.now(), template: curPage().template, size: curPage().size, strokes: [], texts: [] });
      pageIndex = nbRef.pages.length - 1;
      undoStack = []; redoStack = []; selectedIds.clear();
      fitPageToViewport(); renderTextLayer(); updateToolbarUI(); scheduleSave(100);
    };

    document.getElementById('nbPageToCardBtn').onclick = () => {
      finishTextEditing();
      flushSave();
      if (hooks.onExportImage) hooks.onExportImage(renderPageDataUrl());
    };
    document.getElementById('nbExportPngBtn').onclick = () => {
      finishTextEditing();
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

    // Stiftart & exakte Breite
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
      selectedTextId = null;
      editingTextId = null;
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
    document.getElementById('nbFontColorWheelBtn').onclick = () => openColorPicker('presets', 'text');
    document.getElementById('nbColorCloseBtn').onclick = () => {
      document.getElementById('nbColorModal').classList.add('hidden');
      colorTargetOverride = null;
      saveSettings();
    };
    document.getElementById('nbColorModal').onclick = (e) => {
      if (e.target.id === 'nbColorModal') {
        document.getElementById('nbColorModal').classList.add('hidden');
        colorTargetOverride = null;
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

    // Schriftart, Größe & Import (sofort live für aktives Textfeld + Standard)
    document.getElementById('nbFontBtn').onclick = () => togglePopover('nbFontPop');
    const fontSel = document.getElementById('nbFontSel');
    fontSel.onchange = (e) => applySelectedFont(e.target.value);
    fontSel.oninput = (e) => applySelectedFont(e.target.value);

    document.getElementById('nbFontSizeMinus').onclick = () => {
      const activeText = getActiveTextObj();
      if (activeText) {
        activeText.size = clamp((activeText.size || defaultFontSize) - 2, 10, 72);
        defaultFontSize = activeText.size;
        renderTextLayer();
        scheduleSave(150);
      } else {
        defaultFontSize = clamp(defaultFontSize - 2, 10, 72);
      }
      refreshFontSelect();
      saveSettings();
    };
    document.getElementById('nbFontSizePlus').onclick = () => {
      const activeText = getActiveTextObj();
      if (activeText) {
        activeText.size = clamp((activeText.size || defaultFontSize) + 2, 10, 72);
        defaultFontSize = activeText.size;
        renderTextLayer();
        scheduleSave(150);
      } else {
        defaultFontSize = clamp(defaultFontSize + 2, 10, 72);
      }
      refreshFontSelect();
      saveSettings();
    };
    document.getElementById('nbAddIfonBtn').onclick = () => {
      const name = document.getElementById('nbIfonInput').value.trim();
      if (!name) return;
      if (!customFonts.some((f) => fontNameOf(f) === name)) customFonts.push(name);
      document.getElementById('nbIfonInput').value = '';
      applySelectedFont(name);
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
          applySelectedFont(name);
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

    window.addEventListener('pointermove', (ev) => {
      if (!activeTextDrag || ev.pointerId !== activeTextDrag.pointerId) return;
      const dx = ev.clientX - activeTextDrag.startX;
      const dy = ev.clientY - activeTextDrag.startY;
      if (Math.hypot(dx, dy) > 3) activeTextDrag.moved = true;
      const t = curPage().texts.find((x) => x.id === activeTextDrag.id);
      if (!t) return;
      const dim = pageDim();
      t.x = clamp(activeTextDrag.ox + dx / zoom, 0, Math.max(0, dim.w - 40));
      t.y = clamp(activeTextDrag.oy + dy / zoom, 0, Math.max(0, dim.h - 24));
      if (activeTextDrag.boxEl) {
        activeTextDrag.boxEl.style.left = `${t.x * zoom}px`;
        activeTextDrag.boxEl.style.top = `${t.y * zoom}px`;
      }
    });

    const finishTextDrag = (ev) => {
      if (!activeTextDrag || ev.pointerId !== activeTextDrag.pointerId) return;
      const drag = activeTextDrag;
      activeTextDrag = null;
      if (drag.moved) {
        lastTextTap = { id: null, time: 0 };
        renderTextLayer();
        scheduleSave(150);
      } else {
        const now = performance.now();
        if (lastTextTap.id === drag.id && now - lastTextTap.time < 360) {
          lastTextTap = { id: null, time: 0 };
          selectedTextId = drag.id;
          editingTextId = drag.id;
          renderTextLayer();
          focusText(drag.id);
        } else {
          lastTextTap = { id: drag.id, time: now };
          renderTextLayer();
        }
      }
    };
    window.addEventListener('pointerup', finishTextDrag);
    window.addEventListener('pointercancel', finishTextDrag);

    window.addEventListener('resize', () => {
      if (!document.getElementById('nbOverlay').classList.contains('hidden')) renderCameraNow();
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
    activeTextDrag = null;
    touchPinch = null;
    touchPan = null;
    isTouchGesturing = false;

    if (settings) {
      if (Array.isArray(settings.widthSlots) && settings.widthSlots.length === 3) widthSlots = [...settings.widthSlots];
      if (typeof settings.applePencilMode === 'boolean') pencilOnly = settings.applePencilMode;
      if (Array.isArray(settings.penColorSlots) && settings.penColorSlots.length === 3) penColorSlots = [...settings.penColorSlots];
      if (typeof settings.activePenSlot === 'number') activePenSlot = clamp(settings.activePenSlot, 0, 2);
      if (Array.isArray(settings.hlColorSlots) && settings.hlColorSlots.length === 3) hlColorSlots = [...settings.hlColorSlots];
      if (typeof settings.activeHlSlot === 'number') activeHlSlot = clamp(settings.activeHlSlot, 0, 2);
      if (Array.isArray(settings.textColorSlots) && settings.textColorSlots.length === 3) textColorSlots = [...settings.textColorSlots];
      if (typeof settings.activeTextSlot === 'number') activeTextSlot = clamp(settings.activeTextSlot, 0, 2);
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
    crispCanvas = document.getElementById('nbCrispCanvas');
    liveCanvas = document.getElementById('nbLiveCanvas');
    textLayer = document.getElementById('nbTextLayer');
    mainCtx = mainCanvas.getContext('2d');
    crispCtx = crispCanvas.getContext('2d');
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
