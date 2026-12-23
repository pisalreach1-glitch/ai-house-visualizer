/* ============================================================
   SAL AI STUDIO V5 — FLOATING GLASS ATELIER (CONCEPT 1 · APPLE × KREA)
   SAL AI STUDIO V5 PRO RENDER ENGINE · FULL-BLEED GLASS ISLANDS
   ============================================================ */
(function () {
  'use strict';

  const CDN = 'https://pisalreach1-glitch.github.io/ai-house-visualizer/assets/presets_v5/';
  const CDN_V5 = 'https://pisalreach1-glitch.github.io/ai-house-visualizer/assets/presets_v5/';
  const PRESETS_RAW = window.__SAL_PRESETS__ || [];
  const SAL_ENGINE = window.__SAL_ENGINE__ || { re: {}, ie: {}, q: {}, Xe: {}, Vt: {}, J: {}, Oe: {}, Ms: {}, Ls: {}, Ur: {}, Nt: {}, It: {}, yt: {}, be: '' };
  const ANTI_CGI_NEGATIVE = SAL_ENGINE.be || 'cartoon, 3D render look, CGI, plastic, fake materials, flat lighting, black line, digital noise, watermark, text';
  const VIDEO_DB = window.__SAL_VIDEO__ || { ambient: [], transitions: [], staging: [], motionGraphics: [] };

  const PRESETS = [
    { id: 'none', cat: 'exterior', title: 'កំណត់សេរី (ផ្ទាល់ខ្លួន)', img: '', dna: '' },
    ...PRESETS_RAW
  ];

  const CAT_LABELS = {
    all: 'ទាំងអស់',
    exterior: 'ស្នូល 3D & បុរី',
    villa: 'វីឡា & លំហែ',
    shophouse: 'ផ្ទះល្វែង & ហាង',
    commercial: 'អគារពាណិជ្ជកម្ម',
    interior: 'ក្នុងផ្ទះ',
    masterplan: 'ប្លង់មេ',
    diagram: 'ប្លង់ 2D/3D',
    atmosphere: 'ពន្លឺ & មេឃ'
  };

  // Interactive Sun Dome points along quadratic Bezier M 16 74 Q 145 -8 274 74
  const TIME_OPTIONS = [
    { key: 'NONE', label: 'តាមស្ទីលដើម', t: 0.50 },
    { key: 'MORNING', label: 'ព្រឹកព្រលឹម', t: 0.14 },
    { key: 'DAY', label: 'ថ្ងៃត្រង់', t: 0.42 },
    { key: 'LATE_AFTERNOON', label: 'រសៀល', t: 0.62 },
    { key: 'GOLDEN_HOUR', label: 'ល្ងាចមាស', t: 0.76 },
    { key: 'OVERCAST', label: 'មេឃអាប់អួរ', t: 0.30 },
    { key: 'BLUE_HOUR', label: 'ម៉ោងខៀវ', t: 0.87 },
    { key: 'NIGHT', label: 'យប់ភ្លឺភ្លើង', t: 0.95 }
  ];

  function sunArcXY(t) {
    // Quadratic Bezier P0=(16,72), P1=(145,-6), P2=(274,72)
    const u = 1 - t;
    const x = u * u * 16 + 2 * u * t * 145 + t * t * 274;
    const y = u * u * 72 + 2 * u * t * (-6) + t * t * 72;
    return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
  }

  const WEATHER_OPTIONS = [
    { key: 'NONE', label: 'តាមស្ទីលដើម' },
    { key: 'CLEAR_BLUE_SKY', label: 'ស្រឡះល្អ' },
    { key: 'AFTER_RAIN', label: 'ក្រោយភ្លៀង' },
    { key: 'PARTLY_CLOUDY', label: 'ពពកស្រាល' },
    { key: 'FOGGY', label: 'អ័ព្ទស្រាល' },
    { key: 'LIGHT_RAIN', label: 'ភ្លៀងស្រទន់' }
  ];

  const LIGHT_TOGGLES = [
    { key: 'downlight', label: 'ភ្លើងពិដាន' },
    { key: 'cabinet_led', label: 'LED ទូ/ជញ្ជាំង' },
    { key: 'exterior_led', label: 'LED មុខផ្ទះ' },
    { key: 'tree_light', label: 'ភ្លើងដើមឈើ' },
    { key: 'classic_light', label: 'ភ្លើងក្លាស៊ីក' },
    { key: 'pub_light', label: 'ភ្លើងបារ/ហាង' },
    { key: 'projector', label: 'ភ្លើងបាញ់ជញ្ជាំង' }
  ];

  const SITE_OPTIONS = [
    { id: 'original', label: 'តាមស្ទីលដើម (ណែនាំ)', prompt: '' },
    { id: 'borey_pp', label: 'បុរីភ្នំពេញ (Borey)', prompt: 'Upscale Phnom Penh Borey residential community with paved stone streets, tropical palms, manicured lawns, and neighboring luxury villas.' },
    { id: 'koh_pich', label: 'កោះពេជ្រ (Koh Pich)', prompt: 'Koh Pich Diamond Island Phnom Penh riverside luxury urban district with wide boulevards and modern skyline.' },
    { id: 'mekong', label: 'មាត់ទន្លេមេគង្គ & ដើមត្នោត', prompt: 'Cambodian Mekong riverside landscape with tall sugar palm trees, lush green riverbank, and calm shimmering water.' },
    { id: 'angkor_park', label: 'បរិយាកាសសៀមរាបបៃតង', prompt: 'Siem Reap Angkor heritage zone surrounded by towering ancient dipterocarp forest trees, laterite stone paths, and warm tropical serenity.' },
    { id: 'rice_paddies', label: 'វាលស្រែខៀវស្រងាត់', prompt: 'Lush emerald-green Cambodian rice paddies stretching to distant misty mountains with tropical breeze and sugar palms.' }
  ];

  const CAMERA_OPTIONS = [
    { key: 'lock', label: 'ចាក់សោមុំដើម (1:1)' },
    { key: 'eye_level', label: 'កម្រិតភ្នែកមនុស្ស' },
    { key: 'low_hero', label: 'មុំទាបអង់អាច' },
    { key: 'drone_45', label: 'មុំដ្រូន 45°' },
    { key: 'top_down', label: 'មុំពីលើ' }
  ];

  function createStarterCompare() {
    return {
      projectTitle: 'គម្រោងស្ថាបត្យកម្ម SAL AI',
      sourceImg: '',
      sourceCustom: false,
      batchBusy: false,
      nextId: 3,
      options: [
        { id: 'opt_1', title: 'Option A · ស្ថាបត្យកម្មស្តង់ដារ 4K', presetId: 'sketchup_to_real', timeKey: 'NONE', userTouchedTime: false, prompt: '', img: '', approved: false, busy: false },
        { id: 'opt_2', title: 'Option B · លម្អិតសាច់សម្ភារៈ', presetId: 'realistic_material_refinement', timeKey: 'NONE', userTouchedTime: false, prompt: '', img: '', approved: false, busy: false }
      ]
    };
  }

  const state = {
    mainTab: 'create',      // create | edit | video | compare
    railTool: 'render',     // render | consistency | inpaint | upscale | masterplan
    editSub: 'inpaint',     // inpaint | renovate | postfx | upscale
    openLightDrawer: '',    // '' | 'time' | 'lights'
    presetId: 'sketchup_to_real',
    galCat: 'all',
    galQuery: '',
    renderStyle: 'exterior',
    resolution: '4K',
    aspect: 'ដើម',
    imageCount: 1,
    consMode: 'multi_angle',
    consNote: '',
    mpMode: 'borey',
    mpNote: '',
    mpPolyPts: [],
    mpPolyClosed: false,
    upscaleMode: 'pbr_4k',
    userTouchedRenderStyle: false,
    userTouchedTime: false,
    userTouchedWeather: false,
    userTouchedLight: false,
    userTouchedSite: false,
    timeKey: 'NONE',
    weatherKey: 'NONE',
    lightTone: 'warm',
    cameraKey: 'lock',
    siteId: 'original',
    lights: new Set(),
    baseImg: '',
    refImg: '',
    resultImg: '',
    viewMode: 'split',
    sliderPos: 50,
    isBusy: false,
    history: [],
    activeHistIdx: -1,
    fx: { brightness: 100, contrast: 104, saturate: 104, warmth: 0, addLogo: false },
    brushSize: 32,
    hasMask: false,
    vidCat: 'all',
    vidPresetId: 'auto_detect_transition',
    vidStartImg: '',
    vidEndImg: '',
    vidDuration: 5,
    vidAspect: '16:9',
    vidResultUrl: '',
    compare: createStarterCompare(),
    lightbox: { optId: null, showOriginal: false }
  };

  function getPresetThumb(img) { return img ? `${CDN_V5}${img}?v=60` : ''; }
  function getPresetFull(img) { return img ? `${CDN_V5}full/${img}?v=60` : ''; }
  function getActivePreset() { return PRESETS.find(p => p.id === state.presetId) || PRESETS[1]; }

  function getAllVideoPresets() {
    const out = [];
    [['ambient', 'ចលនាធម្មជាតិ'], ['transitions', 'ប្លង់កាមេរ៉ា'], ['staging', 'រៀបចំដេគ័រ'], ['motionGraphics', 'Motion FX']].forEach(([k, catLabel]) => {
      (VIDEO_DB[k] || []).forEach(v => out.push({ ...v, cat: k, catLabel }));
    });
    return out;
  }

  function safeGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch {} }

  // ============================================================
  // BUILD FLOATING GLASS ATELIER DOM SHELL (CONCEPT 1!)
  // ============================================================
  const BODY_HTML = `
  <div class="v5-app">
    <!-- FULL-BLEED EDGE-TO-EDGE CANVAS STAGE -->
    <main class="v5-stage" id="v5Stage">
      <div class="v5-monument-layer" aria-hidden="true">
        <div class="v5-twilight-aura"></div>
        <div class="v5-photo-wrap">
          <img class="v5-photo-bg" src="${CDN}vimean_ekareach_twilight_bg.webp?v=26" alt="" />
        </div>
        <div class="v5-motes">
          <span class="v5-mote" style="left:26%;bottom:18%;--d:13s;--dl:-1s;--s:3px;"></span>
          <span class="v5-mote" style="left:35%;bottom:26%;--d:16s;--dl:-5s;--s:2.5px;"></span>
          <span class="v5-mote" style="left:43%;bottom:14%;--d:14s;--dl:-9s;--s:3.5px;"></span>
          <span class="v5-mote" style="left:49%;bottom:30%;--d:17s;--dl:-3s;--s:3px;"></span>
          <span class="v5-mote" style="left:55%;bottom:18%;--d:15s;--dl:-7s;--s:3.5px;"></span>
          <span class="v5-mote" style="left:62%;bottom:24%;--d:18s;--dl:-11s;--s:2.5px;"></span>
          <span class="v5-mote" style="left:68%;bottom:18%;--d:14s;--dl:-4s;--s:3px;"></span>
        </div>
      </div>

      <!-- FLOATING ACTION PILLS WHEN IMAGE LOADED -->
      <div class="v5-stage-bar" id="v5StageBar">
        <div class="v5-bar-group">
          <button type="button" class="v5-chip active" id="v5BtnSplit" onclick="salV5.setViewMode('split')">ប្រៀបធៀប</button>
          <button type="button" class="v5-chip" id="v5BtnResult" onclick="salV5.setViewMode('result')">លទ្ធផល</button>
          <button type="button" class="v5-chip" id="v5BtnLoupe" onclick="salV5.setViewMode('loupe')">ពង្រីក</button>
          <button type="button" class="v5-chip" onclick="salV5.sendResultToCompare()">→ ប្រៀបធៀប</button>
          <button type="button" class="v5-chip cta" onclick="salV5.downloadResult()">↓ ទាញយក 4K</button>
        </div>
      </div>

      <!-- BEFORE/AFTER COMPARATOR + INPAINT MASK + LOUPE -->
      <div class="v5-comparator" id="v5Comparator">
        <img id="v5BeforeImg" alt="Base 3D" />
        <div class="v5-after-wrap" id="v5AfterWrap" style="display:none;">
          <img id="v5AfterImg" alt="Rendered 4K" />
        </div>
        <div class="v5-slider-bar" id="v5SliderBar" style="display:none;">
          <div class="v5-slider-knob">⇄</div>
        </div>
        <canvas class="v5-mask-canvas" id="v5MaskCanvas"></canvas>
        <div class="v5-loupe" id="v5Loupe"></div>
      </div>

      <!-- VIDEO PREVIEW BOX -->
      <div class="v5-video-box" id="v5VideoBox">
        <video id="v5VideoPlayer" controls autoplay loop playsinline></video>
        <div style="display:flex;gap:8px;">
          <button type="button" class="v5-btn-white" onclick="salV5.downloadVideo()">ទាញយកវីដេអូ MP4</button>
          <button type="button" class="v5-btn-ghost" onclick="salV5.closeVideoPreview()">ត្រឡប់ទៅរូបភាព</button>
        </div>
      </div>

      <!-- FLOATING EMPTY DROP PILL -->
      <div class="v5-empty-pill" id="v5EmptyPill">
        <span>អូសទម្លាក់រូប 3D SketchUp / Revit ទីនេះ</span>
        <button type="button" class="v5-btn-white" onclick="document.getElementById('v5BaseFile').click()">↑ បញ្ចូលរូប 3D</button>
      </div>
    </main>

    <!-- ISLAND 1: FLOATING TOP FROSTED GLASS HEADER -->
    <header class="v5-topbar">
      <a class="v5-brand" href="#" onclick="salV5.setMainTab('create');return false;">
        <span class="v5-logo-wrap"><img src="${CDN}sal_ai_logo_pro.webp" alt="SAL AI" /></span>
        <span>SAL<span class="gold">AI</span>STUDIO</span>
      </a>

      <nav class="v5-main-tabs" role="tablist">
        <button type="button" class="v5-tab-btn active" data-tab="create" onclick="salV5.setMainTab('create')">បង្កើត</button>
        <button type="button" class="v5-tab-btn" data-tab="edit" onclick="salV5.setMainTab('edit')">កែសម្រួល</button>
        <button type="button" class="v5-tab-btn" data-tab="video" onclick="salV5.setMainTab('video')">វីដេអូ</button>
        <button type="button" class="v5-tab-btn" data-tab="compare" onclick="salV5.setMainTab('compare')">ប្រៀបធៀប</button>
      </nav>

      <div class="v5-top-right">
        <button type="button" class="v5-pro-pill" onclick="salV5.openModal('settingsModal')">4K PRO</button>
        <a class="v5-avatar-btn" href="https://t.me/Reachpisal" target="_blank" rel="noopener" title="Telegram @Reachpisal">RP</a>
      </div>
    </header>

    <!-- ISLAND 2: FLOATING LEFT VERTICAL GLASS TOOL RAIL (6 TOOLS · CONCEPT 1) -->
    <aside class="v5-left-rail" id="v5LeftRail">
      <button type="button" class="v5-rail-btn active" data-rail="render" onclick="salV5.selectRailTool('render')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>
        <span>Render</span>
      </button>
      <button type="button" class="v5-rail-btn" data-rail="consistency" onclick="salV5.selectRailTool('consistency')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
        <span>មុំដូចគ្នា</span>
      </button>
      <button type="button" class="v5-rail-btn" data-rail="inpaint" onclick="salV5.selectRailTool('inpaint')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/></svg>
        <span>លាបកែ</span>
      </button>
      <button type="button" class="v5-rail-btn" data-rail="upscale" onclick="salV5.selectRailTool('upscale')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
        <span>ពង្រីក 4K</span>
      </button>
      <button type="button" class="v5-rail-btn" data-rail="masterplan" onclick="salV5.selectRailTool('masterplan')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
        <span>ប្លង់មេ</span>
      </button>
      <button type="button" class="v5-rail-btn" data-rail="history" onclick="salV5.openModal('historyModal')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>
        <span>ប្រវត្តិ</span>
        <span class="v5-rail-badge" id="v5HistBadge" style="display:none;">0</span>
      </button>
    </aside>

    <!-- ISLAND 3: FLOATING RIGHT FROSTED GLASS INSPECTOR CARD (CONCEPT 1) -->
    <aside class="v5-right-card" id="v5RightCard">
      <div class="v5-rc-scroll" id="v5RcScroll"></div>
      <div class="v5-rc-foot" id="v5RcFoot"></div>
    </aside>

    <!-- ISLAND 4: FLOATING BOTTOM PROMPT PILL (CONCEPT 1) -->
    <div class="v5-bottom-prompt" id="v5BottomPrompt">
      <input type="text" class="v5-bp-input" id="v5PromptInput" placeholder="វាយការណែនាំបន្ថែម (ទុកទំនេរ = រូបមន្ត SAL 4K 100%)..." />
      <button type="button" class="v5-bp-chip on" data-qtime="NONE" onclick="salV5.quickTime('NONE')">តាមស្ទីល</button>
      <button type="button" class="v5-bp-chip" data-qtime="GOLDEN_HOUR" onclick="salV5.quickTime('GOLDEN_HOUR')">ល្ងាចមាស</button>
      <button type="button" class="v5-bp-magic" title="ពង្រីក Prompt 4K" onclick="salV5.enhancePrompt()">✨</button>
    </div>

    <!-- FLOATING GLASS COMPARE OVERLAY (TAB 4: ប្រៀបធៀប) -->
    <section class="v5-compare-overlay" id="v5CompareOverlay">
      <div class="v5-cb-head" id="v5CbHead"></div>
      <div class="v5-cb-body">
        <div class="v5-cb-grid" id="v5CbGrid"></div>
      </div>
    </section>

    <!-- RENDER LOADER -->
    <div class="v5-loader" id="v5Loader">
      <div class="v5-spinner"></div>
      <div class="v5-loader-text" id="v5LoaderText">កំពុង Render ស្ថាបត្យកម្ម 4K...</div>
    </div>

    <!-- HIDDEN FILE INPUTS -->
    <input type="file" id="v5BaseFile" accept="image/*" style="display:none;" onchange="salV5.onFileUpload(event,'base')" />
    <input type="file" id="v5RefFile" accept="image/*" style="display:none;" onchange="salV5.onFileUpload(event,'ref')" />
    <input type="file" id="v5VidStartFile" accept="image/*" style="display:none;" onchange="salV5.onFileUpload(event,'vidStart')" />
    <input type="file" id="v5VidEndFile" accept="image/*" style="display:none;" onchange="salV5.onFileUpload(event,'vidEnd')" />
    <input type="file" id="v5CompareFile" accept="image/*" style="display:none;" onchange="salV5.onCompareSourceUpload(event)" />

    <!-- FULL UNCROPED FLOATING HOVER PREVIEW -->
    <div class="v5-hover-preview" id="v5HoverFloat" aria-hidden="true">
      <img id="v5HoverImg" alt="Preview" />
      <div class="v5-hover-meta">
        <div class="v5-hover-title" id="v5HoverTitle"></div>
        <div class="v5-hover-sub">
          <span id="v5HoverCat"></span>
          <span class="v5-hover-tag">SAL AI · V4 4K DNA</span>
        </div>
      </div>
    </div>

    <!-- MODAL: 41 SAL STYLE GALLERY -->
    <div class="v5-modal-bg" id="galleryModal" onclick="if(event.target===this)salV5.closeModal('galleryModal')">
      <div class="v5-modal">
        <div class="v5-modal-hd">
          <div>
            <strong style="font-size:15px;">កម្រងស្ទីល SAL AI STUDIO (${PRESETS_RAW.length} ស្ទីល)</strong>
            <div style="font-size:11.5px;color:#a1a1aa;">រូបមន្ត SAL 4K 1:1 · ដាក់ Mouse លើកាតដើម្បីមើលរូបពេញ</div>
          </div>
          <button type="button" class="v5-icon-btn" onclick="salV5.closeModal('galleryModal')">✕</button>
        </div>
        <div class="v5-modal-body">
          <div class="v5-cat-bar" id="v5GalCats"></div>
          <div class="v5-gal-grid" id="v5GalGrid"></div>
        </div>
      </div>
    </div>

    <!-- MODAL: RENDER HISTORY -->
    <div class="v5-modal-bg" id="historyModal" onclick="if(event.target===this)salV5.closeModal('historyModal')">
      <div class="v5-modal">
        <div class="v5-modal-hd">
          <strong style="font-size:15px;">ប្រវត្តិរូប Render ថ្មីៗ</strong>
          <button type="button" class="v5-icon-btn" onclick="salV5.closeModal('historyModal')">✕</button>
        </div>
        <div class="v5-modal-body">
          <div class="v5-gal-grid" id="v5HistoryGrid"></div>
        </div>
      </div>
    </div>

    <!-- MODAL: FULLSCREEN 4K LIGHTBOX -->
    <div class="v5-modal-bg" id="lightboxModal" onclick="if(event.target===this)salV5.closeModal('lightboxModal')">
      <div class="v5-modal">
        <div class="v5-modal-hd">
          <strong style="font-size:15px;" id="v5LbTitle">មើលរូបពេញ 4K</strong>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="v5-cb-btn soft" id="v5LbToggle" onclick="salV5.toggleLightboxBefore()">⇄ មើលរូបដើម 3D</button>
            <button type="button" class="v5-cb-btn gold" onclick="salV5.downloadLightboxImg()">↓ ទាញយក 4K</button>
            <button type="button" class="v5-icon-btn" onclick="salV5.closeModal('lightboxModal')">✕</button>
          </div>
        </div>
        <div class="v5-modal-body">
          <img class="v5-lightbox-img" id="v5LbImg" alt="4K Preview" />
        </div>
      </div>
    </div>

    <!-- MODAL: API SETTINGS -->
    <div class="v5-modal-bg" id="settingsModal" onclick="if(event.target===this)salV5.closeModal('settingsModal')">
      <div class="v5-modal sm">
        <div class="v5-modal-hd">
          <strong style="font-size:14.5px;">ការកំណត់ Gemini 4K PRO</strong>
          <button type="button" class="v5-icon-btn" onclick="salV5.closeModal('settingsModal')">✕</button>
        </div>
        <div class="v5-modal-body">
          <div style="font-size:12px;color:#a1a1aa;line-height:1.5;">
            ក្នុង <b>Gemini Canvas</b> មិនបាច់បញ្ចូល API Key ទេ (ប្រើ Key ស្វ័យប្រវត្តិ)។ បើប្រើក្រៅ Canvas អាចបញ្ចូល Key ផ្ទាល់ខ្លួនខាងក្រោម៖
          </div>
          <input type="password" id="v5ApiKeyInput" class="v5-search" style="width:100%;" placeholder="AIzaSy... (ទុកទំនេរដើម្បីប្រើ Key ស្វ័យប្រវត្តិ)" />
          <div style="display:flex;gap:8px;justify-content:flex-end;">
            <button type="button" class="v5-btn-ghost" onclick="salV5.clearApiKey()">លុប Key</button>
            <button type="button" class="v5-btn-white" onclick="salV5.saveApiKey()">រក្សាទុក</button>
          </div>
        </div>
      </div>
    </div>

    <div class="v5-toasts" id="v5Toasts"></div>
  </div>`;

  const root = document.getElementById('salAppRoot');
  if (root) root.innerHTML = BODY_HTML;

  // ============================================================
  // TOASTS & MODALS
  // ============================================================
  function toast(msg, type = 'info') {
    const region = document.getElementById('v5Toasts');
    if (!region) return;
    const el = document.createElement('div');
    el.className = `v5-toast ${type}`;
    el.textContent = msg;
    region.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 220); }, 3600);
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    if (id === 'galleryModal') renderGallery();
    if (id === 'historyModal') renderHistoryModal();
    if (id === 'settingsModal') {
      const inp = document.getElementById('v5ApiKeyInput');
      if (inp) inp.value = safeGet('sal_canvas_gemini_key') || '';
    }
  }
  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
    hideHover();
  }

  // ============================================================
  // FULL UNCROPED FLOATING HOVER PREVIEW
  // ============================================================
  let _hoverTarget = null, _hoverSrc = 'right';
  function positionHover(cardEl, source) {
    const box = document.getElementById('v5HoverFloat');
    if (!box || !cardEl) return;
    const r = cardEl.getBoundingClientRect();
    const br = box.getBoundingClientRect();
    const w = Math.max(260, br.width || 380);
    const h = Math.max(220, br.height || 380);
    const pad = 16;
    let left;
    if (source === 'right') {
      const panel = document.getElementById('v5RightCard');
      left = (panel ? panel.getBoundingClientRect().left : r.left) - w - pad;
    } else {
      left = r.right + pad;
      if (left + w > window.innerWidth - 14) left = r.left - w - pad;
    }
    left = Math.max(14, Math.min(window.innerWidth - w - 14, left));
    let top = r.top + (r.height / 2) - (h / 2);
    top = Math.max(76, Math.min(window.innerHeight - h - 18, top));
    box.style.left = Math.round(left) + 'px';
    box.style.top = Math.round(top) + 'px';
  }
  function showHover(cardEl, source) {
    if (window.innerWidth < 860) return;
    const pid = cardEl && cardEl.getAttribute('data-pid');
    if (!pid || pid === 'none') return hideHover();
    const p = PRESETS.find(x => x.id === pid);
    if (!p || !p.img) return hideHover();
    const box = document.getElementById('v5HoverFloat');
    const img = document.getElementById('v5HoverImg');
    if (!box || !img) return;
    _hoverTarget = cardEl;
    _hoverSrc = source || 'right';
    document.getElementById('v5HoverTitle').textContent = p.title;
    document.getElementById('v5HoverCat').textContent = CAT_LABELS[p.cat] || 'ស្ថាបត្យកម្ម';
    const fullUrl = getPresetFull(p.img);
    img.onerror = () => { img.onerror = null; img.src = getPresetThumb(p.img); };
    img.onload = () => { if (_hoverTarget === cardEl && box.classList.contains('show')) positionHover(cardEl, _hoverSrc); };
    if (img.getAttribute('src') !== fullUrl) img.src = fullUrl;
    box.classList.add('show');
    positionHover(cardEl, _hoverSrc);
    requestAnimationFrame(() => positionHover(cardEl, _hoverSrc));
  }
  function hideHover() {
    _hoverTarget = null;
    const box = document.getElementById('v5HoverFloat');
    if (box) box.classList.remove('show');
  }
  window.addEventListener('scroll', hideHover, true);

  // ============================================================
  // SAL AI STUDIO V5 RENDER PROMPT ENGINE
  // ============================================================
  function buildSalRenderPrompt(opts) {
    const o = opts || {};
    const pid = o.presetId || state.presetId;
    const preset = PRESETS.find(p => p.id === pid);
    const userExtra = (o.userExtra || '').trim();
    const userTouchedTime = o.userTouchedTime != null ? o.userTouchedTime : state.userTouchedTime;
    const timeKey = o.timeKey != null ? o.timeKey : state.timeKey;
    const userTouchedWeather = o.userTouchedWeather != null ? o.userTouchedWeather : state.userTouchedWeather;
    const weatherKey = o.weatherKey != null ? o.weatherKey : state.weatherKey;
    const userTouchedLight = o.userTouchedLight != null ? o.userTouchedLight : state.userTouchedLight;
    const lightTone = o.lightTone || state.lightTone;
    const userTouchedSite = o.userTouchedSite != null ? o.userTouchedSite : state.userTouchedSite;
    const siteId = o.siteId || state.siteId;
    const userTouchedRenderStyle = o.userTouchedRenderStyle != null ? o.userTouchedRenderStyle : state.userTouchedRenderStyle;
    const renderStyle = o.renderStyle || state.renderStyle;
    const cameraKey = o.cameraKey || state.cameraKey;
    const fixtures = o.lights || state.lights;

    const N = [];
    const styleMap = {
      exterior: SAL_ENGINE.re.PHOTOREALISTIC,
      '3d_render': SAL_ENGINE.re.THREE_D_RENDER,
      interior: SAL_ENGINE.re.INTERIOR_PHOTO
    };
    const renderStyleText = (!userTouchedRenderStyle && preset && preset.salRenderStyle)
      ? preset.salRenderStyle
      : (styleMap[renderStyle] || SAL_ENGINE.re.PHOTOREALISTIC);
    if (renderStyleText) N.push(renderStyleText);

    if (cameraKey === 'lock') {
      const camLock = (preset && preset.salCamera) ? preset.salCamera : SAL_ENGINE.ie.DEFAULT;
      if (camLock) N.push('Viewpoint: ' + camLock);
    } else {
      const camMap = {
        eye_level: 'Eye-Level architectural photography',
        low_hero: 'Low-Angle heroic upward architectural',
        drone_45: '45-degree aerial drone bird-eye',
        top_down: 'Top Down'
      };
      N.push('Viewpoint: Render from a ' + (camMap[cameraKey] || cameraKey) + ' perspective.');
    }

    if (preset && preset.dna) N.push(preset.dna);

    const dayText = (!userTouchedTime && preset && preset.salDay)
      ? preset.salDay
      : (timeKey && timeKey !== 'NONE' && SAL_ENGINE.q ? (SAL_ENGINE.q[timeKey] || '') : '');
    if (dayText) N.push('Time: ' + dayText + '.');

    const weatherText = (!userTouchedWeather && preset && preset.salWeather)
      ? preset.salWeather
      : (weatherKey && weatherKey !== 'NONE' && SAL_ENGINE.Xe ? (SAL_ENGINE.Xe[weatherKey] || '') : '');
    if (weatherText) N.push('Atmosphere: ' + weatherText + '.');

    const lightMap = {
      warm: SAL_ENGINE.J && SAL_ENGINE.J.WARM,
      neutral: SAL_ENGINE.J && SAL_ENGINE.J.NEUTRAL,
      cool: SAL_ENGINE.J && SAL_ENGINE.J.COOL
    };
    const lightText = (!userTouchedLight && preset && preset.salLight)
      ? preset.salLight
      : (lightMap[lightTone] || (SAL_ENGINE.J && SAL_ENGINE.J.WARM));
    if (lightText) N.push(lightText);

    const useDownlight = fixtures.has('downlight') || (preset && preset.salDownlight);
    const useCabLed = fixtures.has('cabinet_led') || (preset && preset.salCabLed);
    const usePub = fixtures.has('pub_light') || (preset && preset.salPubLight);
    const useProj = fixtures.has('projector');
    const useTree = fixtures.has('tree_light') || (preset && preset.salTreeLight);
    const useExtLed = fixtures.has('exterior_led') || (preset && preset.salExteriorLed);
    const useClassic = fixtures.has('classic_light') || (preset && preset.salClassicLight);
    if (useDownlight && SAL_ENGINE.Ms) N.push(SAL_ENGINE.Ms[lightTone] || SAL_ENGINE.Ms.warm);
    if (useCabLed && SAL_ENGINE.Ls) N.push(SAL_ENGINE.Ls[lightTone] || SAL_ENGINE.Ls.warm);
    if (usePub && SAL_ENGINE.Ur && SAL_ENGINE.Ur.PUB_LIGHT_ON) N.push(SAL_ENGINE.Ur.PUB_LIGHT_ON);
    if (useProj && SAL_ENGINE.Ur && SAL_ENGINE.Ur.PROJECTOR_LIGHT_ON) N.push(SAL_ENGINE.Ur.PROJECTOR_LIGHT_ON);
    if (useTree && SAL_ENGINE.Ur && SAL_ENGINE.Ur.TREE_LIGHT_ON) N.push(SAL_ENGINE.Ur.TREE_LIGHT_ON);
    if (useExtLed && SAL_ENGINE.Ur && SAL_ENGINE.Ur.EXTERIOR_LED_STRIP_ON) N.push(SAL_ENGINE.Ur.EXTERIOR_LED_STRIP_ON);
    if (useClassic && SAL_ENGINE.Ur && SAL_ENGINE.Ur.CLASSIC_VILLA_LIGHT_ON) N.push(SAL_ENGINE.Ur.CLASSIC_VILLA_LIGHT_ON);

    if (preset && preset.salMotion && preset.salMotion !== 'None') N.push(preset.salMotion);

    const sc = SITE_OPTIONS.find(x => x.id === siteId);
    const siteText = (userTouchedSite && sc && sc.prompt)
      ? sc.prompt
      : (!userTouchedSite && preset && preset.salSite && preset.salSite !== 'None' ? preset.salSite : '');
    if (siteText) N.push('Setting: ' + siteText + '.');

    const objs = [];
    if (preset && preset.salObjects && preset.salObjects.length) objs.push(...preset.salObjects);
    if (preset && preset.salCars && preset.salCars.length) objs.push(...preset.salCars);
    if (objs.length) N.push('Add objects: ' + objs.join(', ') + '.');

    if (userExtra) N.push('User Request Modifiers: ' + userExtra);

    return N.filter(Boolean).join(' ') + '  Avoid : ' + ANTI_CGI_NEGATIVE;
  }

  // ============================================================
  // BULLETPROOF BASE64 IMAGE FETCHER
  // ============================================================
  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const rd = new FileReader();
      rd.onload = () => resolve(rd.result);
      rd.onerror = () => reject(new Error('FileReader failed'));
      rd.readAsDataURL(blob);
    });
  }

  async function ensureDataUrl(src) {
    if (!src) throw new Error('មិនទាន់មានរូបភាពមូលដ្ឋានទេ!');
    if (/^data:image\/[a-zA-Z0-9.+-]+;base64,/.test(src)) return src;
    try {
      const res = await fetch(src, { mode: 'cors' });
      if (res.ok) {
        const blob = await res.blob();
        const d = await blobToDataUrl(blob);
        if (/^data:image\/[a-zA-Z0-9.+-]+;base64,/.test(d)) return d;
      }
    } catch {}
    const canvasData = await new Promise((resolve) => {
      const im = new Image();
      im.crossOrigin = 'anonymous';
      im.onload = () => {
        try {
          const c = document.createElement('canvas');
          c.width = im.naturalWidth; c.height = im.naturalHeight;
          c.getContext('2d').drawImage(im, 0, 0);
          resolve(c.toDataURL('image/jpeg', 0.94));
        } catch { resolve(''); }
      };
      im.onerror = () => resolve('');
      im.src = src;
    });
    if (/^data:image\/[a-zA-Z0-9.+-]+;base64,/.test(canvasData)) return canvasData;
    throw new Error('មិនអាចអានរូបភាព 3D បានទេ — សូមចុច «ប្តូររូប» ដើម្បីផ្ទុករូបពីកុំព្យូទ័ររបស់បង!');
  }

  // ============================================================
  // NAVIGATION & FLOATING RIGHT GLASS INSPECTOR RENDERER
  // ============================================================
  function setMainTab(tab) {
    state.mainTab = tab;
    if (tab === 'create' && (state.railTool === 'inpaint' || state.railTool === 'upscale')) state.railTool = 'render';
    if (tab === 'edit' && (state.railTool !== 'inpaint' && state.railTool !== 'upscale')) state.railTool = state.editSub === 'upscale' ? 'upscale' : 'inpaint';
    syncNavUI();
    renderRightCard();
    if (tab === 'compare') renderCompareBoard();
    updateMaskVisibility();
  }

  function selectRailTool(tool) {
    state.railTool = tool;
    if (tool === 'render' || tool === 'consistency' || tool === 'masterplan') {
      state.mainTab = 'create';
    } else if (tool === 'inpaint') {
      state.mainTab = 'edit';
      state.editSub = 'inpaint';
    } else if (tool === 'upscale') {
      state.mainTab = 'edit';
      state.editSub = 'upscale';
    }
    syncNavUI();
    renderRightCard();
    updateMaskVisibility();
  }

  function syncNavUI() {
    document.querySelectorAll('.v5-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === state.mainTab));
    document.querySelectorAll('.v5-rail-btn[data-rail]').forEach(b => b.classList.toggle('active', b.dataset.rail === state.railTool && state.mainTab !== 'compare' && state.mainTab !== 'video'));
    const isCompare = state.mainTab === 'compare';
    document.getElementById('v5CompareOverlay').classList.toggle('active', isCompare);
    document.getElementById('v5LeftRail').style.display = isCompare ? 'none' : 'flex';
    document.getElementById('v5RightCard').style.display = isCompare ? 'none' : 'flex';
    const hidePrompt = isCompare || state.mainTab === 'video' || (state.mainTab === 'create' && (state.railTool === 'consistency' || state.railTool === 'masterplan'));
    document.getElementById('v5BottomPrompt').style.display = hidePrompt ? 'none' : 'flex';
  }

  function renderRightCard() {
    if (state.mainTab === 'compare') return;
    const scEl = document.getElementById('v5RcScroll');
    const ftEl = document.getElementById('v5RcFoot');

    if (state.mainTab === 'create' && state.railTool === 'consistency') {
      scEl.innerHTML = `
        <div class="v5-rc-sec-hd"><span>⬡ មុំដូចគ្នា (Consistency · ៣ ជំហាន)</span></div>

        <div class="v5-step-card">
          <div class="v5-step-hd">
            <span><span class="v5-step-num">1</span>រូបភាពគំរូស្ទីល</span>
            <button type="button" class="v5-link" onclick="salV5.useLatestAsConsRef()">យកលទ្ធផលចុងក្រោយ</button>
          </div>
          <div class="v5-step-drop" onclick="document.getElementById('v5RefFile').click()">
            ${state.refImg ? `<img src="${state.refImg}" alt="Style Ref" />` : `<div class="v5-base-empty">+ ដាក់រូប Render គំរូពណ៌ &amp; សម្ភារៈ</div>`}
          </div>
        </div>

        <div class="v5-step-card">
          <div class="v5-step-hd">
            <span><span class="v5-step-num">2</span>មុំ 3D ថ្មីត្រូវ Render</span>
            <button type="button" class="v5-link" onclick="document.getElementById('v5BaseFile').click()">+ មុំ 3D បន្ទាប់</button>
          </div>
          <div class="v5-step-drop" onclick="document.getElementById('v5BaseFile').click()">
            ${state.baseImg ? `<img src="${state.baseImg}" alt="Target 3D" />` : `<div class="v5-base-empty">+ ដាក់មុំ SketchUp / 3D ផ្សេងទៀត</div>`}
          </div>
        </div>

        <div class="v5-step-card">
          <div class="v5-step-hd"><span><span class="v5-step-num">3</span>ម៉ូដរក្សាភាពដូចគ្នា</span></div>
          <div class="v5-opt-grid">
            ${[['multi_angle','មុំដទៃដូចគ្នា'],['material_lock','ចាក់សោសម្ភារៈ'],['lighting_match','ដូចពន្លឺ & មេឃ'],['series_interior','ផ្ទៃក្នុងឈុតតែមួយ']].map(([k,l]) =>
              `<button type="button" class="v5-opt-btn ${state.consMode === k ? 'active' : ''}" onclick="salV5.setConsMode('${k}')">${l}</button>`
            ).join('')}
          </div>
          <textarea class="v5-textarea" style="min-height:56px;" placeholder="កំណត់ចំណាំបន្ថែម (ស្រេចចិត្ត)..." oninput="salV5.setConsNote(this.value)">${state.consNote || ''}</textarea>
        </div>`;

      ftEl.innerHTML = `
        <div class="v5-meta-row">
          <span>រូបមន្ត៖ <b style="color:#6ee7b7;">SAL Consistency 1:1</b></span>
          <span>
            <select class="v5-mini-sel" onchange="salV5.setResolution(this.value)">
              <option value="2K" ${state.resolution === '2K' ? 'selected' : ''}>2K</option>
              <option value="4K" ${state.resolution === '4K' ? 'selected' : ''}>4K</option>
            </select>
            <select class="v5-mini-sel" onchange="salV5.setAspect(this.value)">
              ${['ដើម', '16:9', '4:3', '1:1', '9:16'].map(a => `<option value="${a}" ${state.aspect === a ? 'selected' : ''}>${a}</option>`).join('')}
            </select>
          </span>
        </div>
        <button type="button" class="v5-render-cta" ${state.isBusy ? 'disabled' : ''} onclick="salV5.runStudioAction()">
          ✦ Render តាមស្ទីលគំរូ
        </button>`;
      return;
    }

    if (state.mainTab === 'create' && state.railTool === 'masterplan') {
      scEl.innerHTML = `
        <div class="v5-rc-sec-hd"><span>⊞ ប្លង់មេ (Master Plan · ៣ ជំហាន)</span></div>

        <div class="v5-step-card">
          <div class="v5-step-hd">
            <span><span class="v5-step-num">1</span>រូបប្លង់ដី 2D / ដ្រូន</span>
            <button type="button" class="v5-link" onclick="document.getElementById('v5BaseFile').click()">↑ ប្តូររូប</button>
          </div>
          <div class="v5-step-drop" onclick="document.getElementById('v5BaseFile').click()">
            ${state.baseImg ? `<img src="${state.baseImg}" alt="Site" />` : `<div class="v5-base-empty">+ បញ្ចូលរូបដ្រូន ឬប្លង់ដីគម្រោង</div>`}
          </div>
        </div>

        <div class="v5-step-card">
          <div class="v5-step-hd"><span><span class="v5-step-num">2</span>គូសព្រំដែនក្រហម (Polygon)</span><span style="font-size:10px;color:#ebd19a;">${state.mpPolyPts.length} ចំណុច</span></div>
          <div style="font-size:11px;color:#a1a1aa;line-height:1.45;">ចុចលើរូបកណ្តាលដើម្បីគូសព្រំដែនក្រហមជុំវិញដីគម្រោង រួចចុច «បិទព្រំដែន»។</div>
          <div class="v5-opt-grid">
            <button type="button" class="v5-opt-btn active" onclick="salV5.finishMasterPlanPoly()">បិទព្រំដែន</button>
            <button type="button" class="v5-opt-btn" onclick="salV5.clearMask()">លុបព្រំដែន</button>
          </div>
        </div>

        <div class="v5-step-card">
          <div class="v5-step-hd"><span><span class="v5-step-num">3</span>ម៉ូដប្លង់មេ</span></div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${[['borey','បុរី & វីឡាទំនើបកម្ពុជា'],['resort','រីសតអេកូ & បឹងធម្មជាតិ'],['commercial','មជ្ឈមណ្ឌលពាណិជ្ជកម្ម & ផ្លូវធំ']].map(([k,l]) =>
              `<button type="button" class="v5-opt-btn ${state.mpMode === k ? 'active' : ''}" onclick="salV5.setMpMode('${k}')">${l}</button>`
            ).join('')}
          </div>
          <textarea class="v5-textarea" style="min-height:54px;" placeholder="បន្ថែមលក្ខខណ្ឌផ្លូវ សួនច្បារ បឹង ឬអគារ..." oninput="salV5.setMpNote(this.value)">${state.mpNote || ''}</textarea>
        </div>`;

      ftEl.innerHTML = `
        <div class="v5-meta-row">
          <span>រូបមន្ត៖ <b style="color:#6ee7b7;">SAL Master Plan</b></span>
          <select class="v5-mini-sel" onchange="salV5.setResolution(this.value)">
            <option value="2K" ${state.resolution === '2K' ? 'selected' : ''}>2K</option>
            <option value="4K" ${state.resolution === '4K' ? 'selected' : ''}>4K</option>
          </select>
        </div>
        <button type="button" class="v5-render-cta" ${state.isBusy ? 'disabled' : ''} onclick="salV5.runStudioAction()">
          ✦ Render ប្លង់មេ 4K
        </button>`;
      return;
    }

    if (state.mainTab === 'create') {
      const activeP = getActivePreset();
      // Exact Concept 1: crisp 2x2 visual architectural style thumbnails!
      const grid4 = [PRESETS[1], PRESETS[2], PRESETS[3], PRESETS[4]].filter(Boolean);
      if (activeP && activeP.id !== 'none' && !grid4.some(x => x.id === activeP.id)) grid4[3] = activeP;

      const timeObj = TIME_OPTIONS.find(t => t.key === state.timeKey) || TIME_OPTIONS[0];
      const sunPt = sunArcXY(state.userTouchedTime ? timeObj.t : 0.72);
      const extraRefHtml = '';

      let drawerHtml = '';
      if (state.openLightDrawer === 'time') {
        drawerHtml = `
          <div class="v5-sub-drawer">
            <div style="font-size:10.5px;font-weight:800;color:#a1a1aa;">ពេលវេលាពន្លឺ</div>
            <div class="v5-opt-grid cols3">
              ${TIME_OPTIONS.map(t => `<button type="button" class="v5-opt-btn ${state.timeKey === t.key ? 'active' : ''}" onclick="salV5.quickTime('${t.key}')">${t.label}</button>`).join('')}
            </div>
            <div style="font-size:10.5px;font-weight:800;color:#a1a1aa;">អាកាសធាតុ</div>
            <div class="v5-opt-grid cols3">
              ${WEATHER_OPTIONS.map(w => `<button type="button" class="v5-opt-btn ${state.weatherKey === w.key ? 'active' : ''}" onclick="salV5.setWeather('${w.key}')">${w.label}</button>`).join('')}
            </div>
          </div>`;
      } else if (state.openLightDrawer === 'lights') {
        drawerHtml = `
          <div class="v5-sub-drawer">
            <div style="font-size:10.5px;font-weight:800;color:#a1a1aa;">ពណ៌ភ្លើង &amp; ប្រភេទភ្លើង (7)</div>
            <div class="v5-opt-grid cols3">
              ${[['warm','កក់ក្តៅ'],['neutral','ធម្មជាតិ'],['cool','សត្រជាក់']].map(([k,l]) => `<button type="button" class="v5-opt-btn ${state.lightTone === k ? 'active' : ''}" onclick="salV5.setLightTone('${k}')">${l}</button>`).join('')}
            </div>
            <div class="v5-opt-grid">
              ${LIGHT_TOGGLES.map(l => `<button type="button" class="v5-opt-btn ${state.lights.has(l.key) ? 'active' : ''}" onclick="salV5.toggleLight('${l.key}')">${l.label}</button>`).join('')}
            </div>
            <div style="font-size:10.5px;font-weight:800;color:#a1a1aa;">កាមេរ៉ា &amp; ទីតាំងខ្មែរ</div>
            <div class="v5-opt-grid">
              ${CAMERA_OPTIONS.slice(0, 4).map(c => `<button type="button" class="v5-opt-btn ${state.cameraKey === c.key ? 'active' : ''}" onclick="salV5.setCamera('${c.key}')">${c.label}</button>`).join('')}
            </div>
            <select class="v5-select" onchange="salV5.setSite(this.value)">
              ${SITE_OPTIONS.map(s => `<option value="${s.id}" ${state.siteId === s.id ? 'selected' : ''}>${s.label}</option>`).join('')}
            </select>
          </div>`;
      }

      scEl.innerHTML = `
        <div class="v5-rc-sec-hd"><span>រូប 3D ដើម</span>${state.baseImg ? `<button type="button" class="v5-link" style="color:#fca5a5;" onclick="salV5.clearBaseImage()">លុប</button>` : ''}</div>
        ${state.baseImg ? `
        <div class="v5-base-row">
          <div class="v5-base-thumb-box" onclick="document.getElementById('v5BaseFile').click()">
            <img src="${state.baseImg}" alt="3D Base" />
          </div>
          <div class="v5-base-btns">
            <button type="button" class="v5-glass-pill-btn" onclick="document.getElementById('v5BaseFile').click()">↑ ប្តូររូប 3D</button>
            <button type="button" class="v5-glass-pill-btn" onclick="salV5.sendResultToCompare()">→ ប្រៀបធៀប</button>
          </div>
        </div>` : `
        <div class="v5-step-drop" onclick="document.getElementById('v5BaseFile').click()">
          <div class="v5-base-empty">↑ ជ្រើសរូប 3D ឬទម្លាក់ចូលទីនេះ</div>
        </div>`}
        ${extraRefHtml}

        <div class="v5-rc-divider"></div>
        <div class="v5-rc-sec-hd">
          <span>ស្ទីល SAL</span>
          <button type="button" class="v5-link" onclick="salV5.openModal('galleryModal')">ទាំង ${PRESETS_RAW.length} →</button>
        </div>
        <div class="v5-style-grid">
          ${grid4.map(p => `
            <button type="button" class="v5-style-card ${state.presetId === p.id ? 'active' : ''}" data-pid="${p.id}"
              onmouseenter="salV5.showHover(this,'right')" onmouseleave="salV5.hideHover()"
              onclick="salV5.hideHover();salV5.selectPreset('${p.id}')">
              <img loading="lazy" src="${getPresetThumb(p.img)}" alt="${p.title}" />
              <div class="v5-style-grad"></div>
              <span class="v5-style-check">✓</span>
              <span class="v5-style-title">${p.title}</span>
            </button>`).join('')}
        </div>

        <div class="v5-rc-divider"></div>
        <div class="v5-rc-sec-hd"><span>ពន្លឺ &amp; បរិស្ថាន</span><span style="font-size:10.5px;color:#ebd19a;font-weight:700;">${state.userTouchedTime ? timeObj.label : 'តាមស្ទីលដើម'}</span></div>

        <!-- GLOWING GOLDEN SUN DOME ARC (EXACT CONCEPT 1) -->
        <div class="v5-sun-widget" id="v5SunDome" onpointerdown="salV5.startSunDrag(event)">
          <svg class="v5-sun-svg" viewBox="0 0 290 86" preserveAspectRatio="none">
            <defs>
              <linearGradient id="salArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#ebd19a" stop-opacity="0.15"/>
                <stop offset="50%" stop-color="#fae8be" stop-opacity="0.95"/>
                <stop offset="100%" stop-color="#ebd19a" stop-opacity="0.15"/>
              </linearGradient>
              <radialGradient id="salOrbGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#fffdf4" stop-opacity="1"/>
                <stop offset="38%" stop-color="#fae09e" stop-opacity="0.95"/>
                <stop offset="70%" stop-color="#d4a045" stop-opacity="0.35"/>
                <stop offset="100%" stop-color="#d4a045" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <path d="M 16 72 Q 145 -6 274 72" fill="none" stroke="url(#salArcGrad)" stroke-width="2" stroke-linecap="round"/>
            <circle cx="${sunPt.x}" cy="${sunPt.y}" r="20" fill="url(#salOrbGlow)"/>
            <circle cx="${sunPt.x}" cy="${sunPt.y}" r="7.5" fill="#fff7dc" stroke="#ebd19a" stroke-width="1.5"/>
          </svg>
          <div class="v5-sun-caption">${state.userTouchedTime ? timeObj.label : 'អូសដូរពន្លឺ · ឬទុកតាមស្ទីល'}</div>
        </div>

        <div class="v5-light-pills">
          <button type="button" class="v5-light-pill ${state.openLightDrawer === 'time' ? 'open' : ''}" onclick="salV5.toggleLightDrawer('time')">
            🕒 ពេលវេលា
          </button>
          <button type="button" class="v5-light-pill ${state.openLightDrawer === 'lights' ? 'open' : ''}" onclick="salV5.toggleLightDrawer('lights')">
            💡 ភ្លើង${state.lights.size ? ` (${state.lights.size})` : ''}
          </button>
        </div>
        ${drawerHtml}`;

      ftEl.innerHTML = `
        <div class="v5-meta-row">
          <span>រូបមន្ត៖ <b style="color:#6ee7b7;">SAL 1:1 Pro</b></span>
          <span>
            <select class="v5-mini-sel" onchange="salV5.setImageCount(this.value)" title="ចំនួនរូប">
              <option value="1" ${state.imageCount == 1 ? 'selected' : ''}>1 រូប</option>
              <option value="2" ${state.imageCount == 2 ? 'selected' : ''}>2 រូប</option>
              <option value="3" ${state.imageCount == 3 ? 'selected' : ''}>3 រូប</option>
              <option value="4" ${state.imageCount == 4 ? 'selected' : ''}>4 រូប</option>
            </select>
            <select class="v5-mini-sel" onchange="salV5.setResolution(this.value)">
              <option value="2K" ${state.resolution === '2K' ? 'selected' : ''}>2K</option>
              <option value="4K" ${state.resolution === '4K' ? 'selected' : ''}>4K</option>
            </select>
            <select class="v5-mini-sel" onchange="salV5.setAspect(this.value)">
              ${['ដើម', '16:9', '4:3', '1:1', '9:16'].map(a => `<option value="${a}" ${state.aspect === a ? 'selected' : ''}>${a}</option>`).join('')}
            </select>
          </span>
        </div>
        <button type="button" class="v5-render-cta" ${state.isBusy ? 'disabled' : ''} onclick="salV5.runStudioAction()">
          ✦ Render 4K${state.imageCount > 1 ? ` (${state.imageCount} រូប)` : ''}
        </button>`;
    }

    else if (state.mainTab === 'edit') {
      const subBtns = `
        <div class="v5-opt-grid">
          ${[['inpaint','លាបកែតំបន់'],['renovate','ជួសជុល'],['postfx','កែពណ៌ & Logo'],['upscale','ពង្រីក 4K']].map(([k,l]) =>
            `<button type="button" class="v5-opt-btn ${state.editSub === k ? 'active' : ''}" onclick="salV5.setEditSub('${k}')">${l}</button>`
          ).join('')}
        </div>`;

      let body = '';
      if (state.editSub === 'inpaint') {
        body = `
          <div style="font-size:11.5px;color:#b4b4bd;line-height:1.5;">លាបពណ៌ក្រហមលើតំបន់ដែលចង់កែលើរូបកណ្តាល រួចវាយប្រាប់អ្វីដែលចង់ប្តូរ។</div>
          <div class="v5-sl-row"><span>ទំហំជក់</span><b id="v5BrushVal">${state.brushSize}px</b></div>
          <input type="range" class="v5-range" min="10" max="80" value="${state.brushSize}" oninput="salV5.setBrushSize(this.value)" />
          <div class="v5-opt-grid">
            <button type="button" class="v5-opt-btn" onclick="salV5.clearMask()">សម្អាតស្នាមលាប</button>
            <button type="button" class="v5-opt-btn" onclick="document.getElementById('v5BaseFile').click()">ដូររូបភាព</button>
          </div>
          <textarea class="v5-textarea" id="v5EditPrompt" placeholder="ឧ. ប្តូរជញ្ជាំងជាថ្មក្រានីត ឬបន្ថែមឡានស..."></textarea>`;
      } else if (state.editSub === 'renovate') {
        body = `
          <div style="font-size:11.5px;color:#b4b4bd;line-height:1.5;">ជួសជុលមុខអគារចាស់ទៅជារចនាប័ទ្មថ្មីប្រណិត ដោយរក្សាគ្រោងសំណង់ដើម។</div>
          <textarea class="v5-textarea" id="v5EditPrompt" placeholder="ឧ. ជួសជុលទៅជា Modern Tropical ឈើក្លែងក្លាយ កញ្ចក់ខ្មៅ និងភ្លើងមាស..."></textarea>`;
      } else if (state.editSub === 'postfx') {
        body = `
          <div class="v5-sl-row"><span>ពន្លឺ (Exposure)</span><b id="fxBrVal">${state.fx.brightness}%</b></div>
          <input type="range" class="v5-range" min="70" max="135" value="${state.fx.brightness}" oninput="salV5.setFx('brightness',this.value)" />
          <div class="v5-sl-row"><span>កម្រិតច្បាស់ (Contrast)</span><b id="fxCtVal">${state.fx.contrast}%</b></div>
          <input type="range" class="v5-range" min="75" max="140" value="${state.fx.contrast}" oninput="salV5.setFx('contrast',this.value)" />
          <div class="v5-sl-row"><span>ពណ៌ស្រស់</span><b id="fxStVal">${state.fx.saturate}%</b></div>
          <input type="range" class="v5-range" min="60" max="150" value="${state.fx.saturate}" oninput="salV5.setFx('saturate',this.value)" />
          <div class="v5-sl-row"><span>ពណ៌កក់ក្តៅ</span><b id="fxWmVal">${state.fx.warmth}%</b></div>
          <input type="range" class="v5-range" min="0" max="35" value="${state.fx.warmth}" oninput="salV5.setFx('warmth',this.value)" />
          <button type="button" class="v5-glass-pill-btn ${state.fx.addLogo ? 'active' : ''}" onclick="salV5.toggleFxLogo()">✦ ដាក់ត្រា SAL AI STUDIO</button>
          <button type="button" class="v5-glass-pill-btn" onclick="salV5.resetFx()">កំណត់ដើមវិញ</button>`;
      } else {
        body = `
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${[['pbr_4k','4K Ultra PBR (រក្សាដើម 100%)'],['material_micro','បង្កើនសាច់ថ្ម ឈើ & កញ្ចក់'],['foliage_real','បង្កើនស្លឹកឈើ & ស្មៅធម្មជាតិ'],['denoise_sharp','លុប Noise & បង្កើនភាពមុត']].map(([k,l]) =>
              `<button type="button" class="v5-opt-btn ${state.upscaleMode === k ? 'active' : ''}" onclick="salV5.setUpscaleMode('${k}')">${l}</button>`
            ).join('')}
          </div>
          <button type="button" class="v5-glass-pill-btn ${state.viewMode === 'loupe' ? 'active' : ''}" onclick="salV5.setViewMode(salV5.getViewMode()==='loupe'?'split':'loupe')">🔍 បើក/បិទ កែវពង្រីក 3× Loupe</button>`;
      }

      scEl.innerHTML = `<div class="v5-rc-sec-hd"><span>កែសម្រួលរូបភាព</span></div>${subBtns}<div class="v5-rc-divider"></div>${body}`;
      ftEl.innerHTML = state.editSub === 'postfx'
        ? `<button type="button" class="v5-render-cta" onclick="salV5.downloadPostFx()">↓ រក្សាទុករូប 4K</button>`
        : `<button type="button" class="v5-render-cta" ${state.isBusy ? 'disabled' : ''} onclick="salV5.runEditAction()">✦ ${state.editSub === 'upscale' ? 'ពង្រីកច្បាស់ 4K' : 'អនុវត្តកែសម្រួល 4K'}</button>`;
    }

    else if (state.mainTab === 'video') {
      const allVids = getAllVideoPresets().filter(v => state.vidCat === 'all' || v.cat === state.vidCat);
      const curVid = getAllVideoPresets().find(v => v.id === state.vidPresetId) || allVids[0];
      scEl.innerHTML = `
        <div class="v5-rc-sec-hd"><span>វីដេអូ AI (Veo 3 · 56 ស្ទីល)</span></div>
        <div class="v5-opt-grid">
          <div class="v5-base-thumb-box" style="width:100%;height:68px;" onclick="document.getElementById('v5VidStartFile').click()">
            ${state.vidStartImg ? `<img src="${state.vidStartImg}" />` : `<div class="v5-base-empty">Start Frame</div>`}
          </div>
          <div class="v5-base-thumb-box" style="width:100%;height:68px;" onclick="document.getElementById('v5VidEndFile').click()">
            ${state.vidEndImg ? `<img src="${state.vidEndImg}" />` : `<div class="v5-base-empty">End Frame</div>`}
          </div>
        </div>
        <button type="button" class="v5-glass-pill-btn" onclick="salV5.grabCanvasToVideo()">↓ ទាញរូបពីអេក្រង់កណ្តាល</button>
        <div class="v5-opt-grid">
          ${[['all','ទាំង 56'],['transitions','កាមេរ៉ា'],['ambient','ធម្មជាតិ'],['staging','ដេគ័រ']].map(([k,l]) =>
            `<button type="button" class="v5-opt-btn ${state.vidCat === k ? 'active' : ''}" onclick="salV5.setVidCat('${k}')">${l}</button>`
          ).join('')}
        </div>
        <div class="v5-vid-grid">
          ${allVids.map(v => `<button type="button" class="v5-vid-item ${state.vidPresetId === v.id ? 'active' : ''}" onclick="salV5.selectVidPreset('${v.id}')"><span>${v.labelKh || v.label}</span></button>`).join('')}
        </div>
        <textarea class="v5-textarea" id="v5VidPrompt" style="min-height:54px;">${curVid ? (curVid.textKh || curVid.text) : ''}</textarea>`;

      ftEl.innerHTML = `
        <button type="button" class="v5-glass-pill-btn active" onclick="salV5.copyVideoPrompt()">📋 Copy Video Prompt (Gemini Plus)</button>
        <button type="button" class="v5-render-cta" ${state.isBusy ? 'disabled' : ''} onclick="salV5.runVideoAction()">▶ បង្កើតវីដេអូ Veo 3</button>`;
    }
  }

  // ============================================================
  // COMPARE BOARD (FLOATING GLASS OVERLAY)
  // ============================================================
  function renderCompareBoard() {
    const hd = document.getElementById('v5CbHead');
    const grid = document.getElementById('v5CbGrid');
    if (!hd || !grid) return;
    const c = state.compare;
    if (!c.sourceImg && state.baseImg) c.sourceImg = state.baseImg;
    const unrendered = c.options.filter(o => !o.img).length;

    hd.innerHTML = `
      <div class="v5-cb-source">
        ${c.sourceImg
          ? `<img class="v5-cb-src-thumb" src="${c.sourceImg}" alt="3D Source" onclick="document.getElementById('v5CompareFile').click()" />`
          : `<div class="v5-cb-src-thumb" style="display:grid;place-items:center;font-size:11px;font-weight:700;color:#ebd19a;background:rgba(235,209,154,0.08);border:1px dashed rgba(235,209,154,0.38);cursor:pointer;" onclick="document.getElementById('v5CompareFile').click()">↑ រូប 3D</div>`}
        <div>
          <input type="text" class="v5-cb-proj-inp" value="${c.projectTitle.replace(/"/g, '&quot;')}" oninput="salV5.setCompareProjectTitle(this.value)" />
          <div style="font-size:11px;color:#a1a1aa;margin-top:3px;">
            រូប 3D ដើម · <b style="color:#6ee7b7;">SAL 1:1 Pro</b> ·
            <button type="button" class="v5-link" onclick="document.getElementById('v5CompareFile').click()">${c.sourceImg ? '↑ ប្តូររូប 3D' : '↑ បញ្ចូលរូប 3D'}</button>
          </div>
        </div>
      </div>
      <div class="v5-cb-actions">
        <button type="button" class="v5-cb-btn" onclick="salV5.addCompareOption()">+ បន្ថែម Option</button>
        <button type="button" class="v5-cb-btn gold" ${c.batchBusy ? 'disabled' : ''} onclick="salV5.renderAllCompareOptions()">
          ▶ ${c.batchBusy ? 'កំពុង Render...' : (unrendered > 0 ? `Render ទាំងអស់ (${unrendered})` : 'Render ទាំងអស់')}
        </button>
        <button type="button" class="v5-cb-btn soft" onclick="salV5.exportCompareSheet()">⬇ ទាញយកតារាងផ្ញើភ្ញៀវ</button>
      </div>`;

    grid.innerHTML = c.options.map(opt => {
      const pObj = PRESETS.find(p => p.id === opt.presetId) || PRESETS[1];
      const pill = opt.approved ? '<span class="v5-oc-pill ok">✓ ភ្ញៀវជ្រើស</span>' : (opt.img ? '<span class="v5-oc-pill ready">4K រួចរាល់</span>' : '<span class="v5-oc-pill">រង់ចាំ</span>');
      return `
      <div class="v5-opt-card ${opt.approved ? 'approved' : ''}">
        <div class="v5-oc-top">
          <input type="text" class="v5-oc-title" value="${opt.title.replace(/"/g, '&quot;')}" oninput="salV5.updateCompareOpt('${opt.id}','title',this.value)" />
          ${pill}
          ${c.options.length > 1 ? `<button type="button" class="v5-icon-btn" style="width:24px;height:24px;font-size:11px;" onclick="salV5.removeCompareOption('${opt.id}')">✕</button>` : ''}
        </div>
        <div class="v5-oc-media">
          ${opt.img
            ? `<img class="v5-oc-res" src="${opt.img}" alt="${opt.title}" onclick="salV5.openLightbox('${opt.id}')" />`
            : `${pObj && pObj.img ? `<img class="v5-oc-ph-bg" src="${getPresetThumb(pObj.img)}" alt="" />` : ''}
               <div class="v5-oc-ph-inner">
                 <div style="font-size:12px;font-weight:800;color:#f4f4f5;">${pObj.title}</div>
                 <button type="button" class="v5-oc-big-run" onclick="salV5.renderCompareOption('${opt.id}')">▶ ចុច Render 4K</button>
               </div>`}
          ${opt.busy ? `<div class="v5-oc-busy"><div class="v5-spinner"></div><span>កំពុង Render 4K...</span></div>` : ''}
        </div>
        <div class="v5-oc-controls">
          <div class="v5-oc-row2">
            <select class="v5-select" onchange="salV5.updateCompareOpt('${opt.id}','presetId',this.value)">
              ${PRESETS.map(p => `<option value="${p.id}" ${opt.presetId === p.id ? 'selected' : ''}>${p.title}</option>`).join('')}
            </select>
            <select class="v5-select" onchange="salV5.updateCompareOpt('${opt.id}','timeKey',this.value)">
              ${TIME_OPTIONS.map(t => `<option value="${t.key}" ${opt.timeKey === t.key ? 'selected' : ''}>${t.label}</option>`).join('')}
            </select>
          </div>
          <input type="text" class="v5-oc-inp" value="${(opt.prompt || '').replace(/"/g, '&quot;')}" oninput="salV5.updateCompareOpt('${opt.id}','prompt',this.value)" placeholder="ការណែនាំបន្ថែម (ទុកទំនេរ = រូបមន្ត SAL 4K 100%)..." />
        </div>
        <div class="v5-oc-foot">
          <button type="button" class="v5-oc-act primary" ${opt.busy ? 'disabled' : ''} onclick="salV5.renderCompareOption('${opt.id}')">${opt.img ? '↻ ម្តងទៀត' : '▶ Render 4K'}</button>
          <button type="button" class="v5-oc-act ${opt.approved ? 'ok' : ''}" onclick="salV5.toggleApproveCompareOpt('${opt.id}')">✓ ${opt.approved ? 'Approved' : 'ជ្រើស'}</button>
          <button type="button" class="v5-oc-act" ${!opt.img ? 'disabled' : ''} onclick="salV5.editCompareOpt('${opt.id}')">→ កែបន្ត</button>
          <button type="button" class="v5-oc-act sq" ${!opt.img ? 'disabled' : ''} onclick="salV5.downloadCompareOpt('${opt.id}')">↓</button>
        </div>
      </div>`;
    }).join('');
  }

  function addCompareOption() {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const idx = state.compare.options.length;
    const letter = letters[idx % letters.length];
    const defaults = ['sketchup_to_real', 'realistic_material_refinement', 'sal_golden_villa', 'real_estate_photo'];
    const pid = defaults[idx % defaults.length];
    const pObj = PRESETS.find(p => p.id === pid) || PRESETS[1];
    state.compare.options.push({
      id: 'opt_' + (state.compare.nextId++),
      title: `Option ${letter} · ${pObj.title.split('·')[1]?.trim() || '4K'}`,
      presetId: pid, timeKey: 'NONE', userTouchedTime: false, prompt: '', img: '', approved: false, busy: false
    });
    renderCompareBoard();
  }

  async function renderCompareOption(optId) {
    const opt = state.compare.options.find(x => x.id === optId);
    if (!opt || opt.busy) return;
    if (!state.compare.sourceImg) {
      toast('សូមបញ្ចូលរូប 3D ដើមជាមុនសិន!', 'error');
      const fi = document.getElementById('v5CompareFile');
      if (fi) fi.click();
      return;
    }
    if (typeof window.callGeminiImage !== 'function') return toast('រកមិនឃើញម៉ាស៊ីន Gemini API ទេ', 'error');
    opt.busy = true; renderCompareBoard();
    try {
      const dataUrl = await ensureDataUrl(state.compare.sourceImg);
      const prompt = buildSalRenderPrompt({
        presetId: opt.presetId, userExtra: opt.prompt || '',
        userTouchedTime: !!opt.userTouchedTime && opt.timeKey !== 'NONE', timeKey: opt.timeKey,
        userTouchedWeather: false, userTouchedLight: false, userTouchedSite: false,
        userTouchedRenderStyle: false, cameraKey: 'lock', lights: new Set()
      });
      const res = await window.callGeminiImage(prompt, [dataUrl], { resolution: state.resolution || '4K', aspect: 'ដើម' });
      opt.img = res.dataUrl;
      state.history.unshift({ id: Date.now(), dataUrl: res.dataUrl, presetTitle: opt.title });
      updateHistoryBadge();
      toast(`Render «${opt.title}» ជោគជ័យ!`, 'success');
    } catch (e) {
      toast('មានបញ្ហា៖ ' + e.message, 'error');
    } finally {
      opt.busy = false; renderCompareBoard();
    }
  }

  async function renderAllCompareOptions() {
    if (state.compare.batchBusy) return;
    const targets = state.compare.options.filter(o => !o.img);
    const list = targets.length ? targets : state.compare.options;
    state.compare.batchBusy = true; renderCompareBoard();
    try { for (const opt of list) await renderCompareOption(opt.id); }
    finally { state.compare.batchBusy = false; renderCompareBoard(); }
  }

  async function exportCompareSheet() {
    const opts = state.compare.options;
    const cols = opts.length <= 2 ? 2 : (opts.length <= 4 ? 2 : 3);
    const rows = Math.ceil(opts.length / cols);
    const cardW = 720, cardH = 480, gap = 28, pad = 44, headerH = 112;
    const W = pad * 2 + cols * cardW + (cols - 1) * gap;
    const H = headerH + pad + rows * cardH + (rows - 1) * gap;
    toast('កំពុងបង្កើតតារាងផ្ញើភ្ញៀវ (PNG)...');
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#08090c'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#ebd19a'; ctx.font = 'bold 26px sans-serif';
    ctx.fillText(`✦ SAL AI STUDIO  —  ${state.compare.projectTitle}`, pad, 54);
    ctx.fillStyle = '#a1a1aa'; ctx.font = '600 15px sans-serif';
    ctx.fillText(`Client Architectural Options · ${opts.length} Options`, pad, 84);
    for (let i = 0; i < opts.length; i++) {
      const opt = opts[i];
      const x = pad + (i % cols) * (cardW + gap), y = headerH + Math.floor(i / cols) * (cardH + gap);
      ctx.fillStyle = '#12141d'; ctx.strokeStyle = opt.approved ? '#34d399' : 'rgba(235,209,154,0.45)';
      ctx.lineWidth = opt.approved ? 4 : 2; ctx.fillRect(x, y, cardW, cardH); ctx.strokeRect(x, y, cardW, cardH);
      if (opt.img) {
        try {
          const d = await ensureDataUrl(opt.img);
          const im = await new Promise((res, rej) => { const img = new Image(); img.onload = () => res(img); img.onerror = rej; img.src = d; });
          ctx.drawImage(im, x + 2, y + 2, cardW - 4, cardH - 64);
        } catch {}
      }
      ctx.fillStyle = '#f4f4f5'; ctx.font = 'bold 20px sans-serif'; ctx.fillText(opt.title, x + 18, y + cardH - 22);
      if (opt.approved) {
        ctx.fillStyle = '#34d399'; ctx.fillRect(x + cardW - 188, y + cardH - 46, 170, 32);
        ctx.fillStyle = '#052e16'; ctx.font = 'bold 14px sans-serif'; ctx.fillText('✓ APPROVED', x + cardW - 150, y + cardH - 25);
      }
    }
    const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = `SAL_AI_Client_Options_${Date.now()}.png`; a.click();
    toast('បានទាញយកតារាងផ្ញើភ្ញៀវរួចរាល់!', 'success');
  }

  function openLightbox(optId) {
    const opt = state.compare.options.find(x => x.id === optId);
    if (!opt || !opt.img) return;
    state.lightbox = { optId, showOriginal: false };
    updateLightboxUI(); openModal('lightboxModal');
  }
  function updateLightboxUI() {
    const opt = state.compare.options.find(x => x.id === state.lightbox.optId);
    if (!opt) return;
    const isOrig = state.lightbox.showOriginal;
    document.getElementById('v5LbTitle').textContent = isOrig ? `រូប 3D ដើម (${opt.title})` : `${opt.title} · 4K`;
    document.getElementById('v5LbImg').src = isOrig ? state.compare.sourceImg : opt.img;
    document.getElementById('v5LbToggle').textContent = isOrig ? '⇄ មើលរូប Render 4K' : '⇄ មើលរូបដើម 3D';
  }
  function toggleLightboxBefore() { state.lightbox.showOriginal = !state.lightbox.showOriginal; updateLightboxUI(); }
  function downloadLightboxImg() {
    const opt = state.compare.options.find(x => x.id === state.lightbox.optId);
    if (!opt || !opt.img) return;
    const a = document.createElement('a'); a.href = opt.img; a.download = `SAL_AI_${opt.id}_4K.png`; a.click();
  }

  // ============================================================
  // GALLERY & HISTORY
  // ============================================================
  function renderGallery() {
    const catBar = document.getElementById('v5GalCats');
    const grid = document.getElementById('v5GalGrid');
    if (!catBar || !grid) return;
    const cats = ['all', 'exterior', 'villa', 'shophouse', 'commercial', 'interior', 'masterplan', 'diagram', 'atmosphere'];
    catBar.innerHTML = `<input type="text" class="v5-search" placeholder="ស្វែងរកស្ទីល SAL..." value="${state.galQuery}" oninput="salV5.setGalQuery(this.value)" />` +
      cats.map(c => `<button type="button" class="v5-cat-btn ${state.galCat === c ? 'active' : ''}" onclick="salV5.setGalCat('${c}')">${CAT_LABELS[c]}</button>`).join('');

    const q = state.galQuery.trim().toLowerCase();
    const list = PRESETS.filter(p => {
      if (p.id === 'none') return state.galCat === 'all' && !q;
      return (state.galCat === 'all' || p.cat === state.galCat) && (!q || p.title.toLowerCase().includes(q) || p.id.toLowerCase().includes(q));
    });
    grid.innerHTML = list.map(p => `
      <button type="button" class="v5-gal-card ${state.presetId === p.id ? 'active' : ''}" data-pid="${p.id}"
        onmouseenter="salV5.showHover(this,'gallery')" onmouseleave="salV5.hideHover()"
        onclick="salV5.hideHover();salV5.selectPreset('${p.id}');salV5.closeModal('galleryModal')">
        ${p.img ? `<img loading="lazy" src="${getPresetThumb(p.img)}" alt="${p.title}" />` : `<div style="aspect-ratio:4/3;display:grid;place-items:center;background:#1e222e;color:#9ca3af;">✦</div>`}
        <div class="v5-gal-lbl">${p.title}</div>
      </button>`).join('');
  }

  function updateHistoryBadge() {
    const b = document.getElementById('v5HistBadge');
    if (!b) return;
    b.textContent = String(state.history.length);
    b.style.display = state.history.length ? 'grid' : 'none';
  }

  function renderHistoryModal() {
    const grid = document.getElementById('v5HistoryGrid');
    if (!grid) return;
    if (!state.history.length) {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:30px;color:#a1a1aa;">មិនទាន់មានប្រវត្តិរូប Render នៅឡើយទេ</div>';
      return;
    }
    grid.innerHTML = state.history.map((h, i) => `
      <button type="button" class="v5-gal-card ${state.activeHistIdx === i ? 'active' : ''}" onclick="salV5.loadHistoryItem(${i});salV5.closeModal('historyModal')">
        <img src="${h.dataUrl}" alt="${h.presetTitle}" />
        <div class="v5-gal-lbl">V${state.history.length - i} · ${h.presetTitle}</div>
      </button>`).join('');
  }

  // ============================================================
  // IMAGE LOADING, COMPARATOR, LOUPE, MASK & GEMINI ACTIONS
  // ============================================================
  function setBaseImage(dataUrl) {
    state.baseImg = dataUrl;
    const st = document.getElementById('v5Stage');
    const comp = document.getElementById('v5Comparator');
    const before = document.getElementById('v5BeforeImg');
    const empty = document.getElementById('v5EmptyPill');
    const bar = document.getElementById('v5StageBar');
    if (st) st.classList.add('has-image');
    if (before) before.src = dataUrl;
    if (comp) comp.style.display = 'inline-flex';
    if (empty) empty.style.display = 'none';
    if (bar) bar.classList.add('visible');
    document.getElementById('v5VideoBox').style.display = 'none';
    before.onload = () => resizeMaskCanvas();
    if (!state.compare.sourceCustom) state.compare.sourceImg = dataUrl;
    renderRightCard();
  }

  function setResultImage(dataUrl, label) {
    state.resultImg = dataUrl;
    const after = document.getElementById('v5AfterImg');
    const wrap = document.getElementById('v5AfterWrap');
    const bar = document.getElementById('v5SliderBar');
    if (after) after.src = dataUrl;
    if (wrap) wrap.style.display = 'block';
    if (bar) bar.style.display = state.viewMode === 'split' ? 'block' : 'none';
    applyViewMode(); applyLivePostFx();
    state.history.unshift({ id: Date.now(), dataUrl, presetTitle: label || getActivePreset().title });
    if (state.history.length > 20) state.history.pop();
    state.activeHistIdx = 0;
    updateHistoryBadge();
  }

  function loadHistoryItem(idx) {
    const h = state.history[idx]; if (!h) return;
    state.activeHistIdx = idx; state.resultImg = h.dataUrl;
    document.getElementById('v5AfterImg').src = h.dataUrl;
    document.getElementById('v5AfterWrap').style.display = 'block';
    applyViewMode();
  }

  async function loadSampleVilla() {
    try {
      const dataUrl = await ensureDataUrl(CDN + 'sample_villa_3d.webp?v=29');
      setBaseImage(dataUrl);
      toast('បានផ្ទុកវីឡាគំរូ 3D រួចរាល់! ចុច ✦ Render 4K បានភ្លាម', 'success');
    } catch (e) { toast(e.message, 'error'); }
  }

  function onFileUpload(ev, target) {
    const f = ev.target.files && ev.target.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      if (target === 'base') setBaseImage(rd.result);
      else if (target === 'ref') { state.refImg = rd.result; renderRightCard(); }
      else if (target === 'vidStart') { state.vidStartImg = rd.result; renderRightCard(); }
      else if (target === 'vidEnd') { state.vidEndImg = rd.result; renderRightCard(); }
    };
    rd.readAsDataURL(f); ev.target.value = '';
  }

  function onCompareSourceUpload(ev) {
    const f = ev.target.files && ev.target.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      state.compare.sourceImg = rd.result; state.compare.sourceCustom = true;
      renderCompareBoard();
      toast('បានប្តូររូប 3D ដើមរួចរាល់!', 'success');
    };
    rd.readAsDataURL(f); ev.target.value = '';
  }

  function setViewMode(mode) {
    state.viewMode = mode;
    ['split', 'result', 'loupe'].forEach(m => {
      const b = document.getElementById('v5Btn' + m[0].toUpperCase() + m.slice(1));
      if (b) b.classList.toggle('active', m === mode);
    });
    applyViewMode();
  }

  function applyViewMode() {
    const wrap = document.getElementById('v5AfterWrap');
    const bar = document.getElementById('v5SliderBar');
    const loupe = document.getElementById('v5Loupe');
    if (!state.resultImg) return;
    if (state.viewMode === 'split') {
      wrap.style.clipPath = `inset(0 0 0 ${state.sliderPos}%)`;
      bar.style.display = 'block'; bar.style.left = state.sliderPos + '%';
      loupe.style.display = 'none';
    } else {
      wrap.style.clipPath = 'inset(0 0 0 0)'; bar.style.display = 'none';
      if (state.viewMode !== 'loupe') loupe.style.display = 'none';
    }
  }

  function applyLivePostFx() {
    const img = document.getElementById('v5AfterImg'); if (!img) return;
    const f = state.fx;
    img.style.filter = `brightness(${f.brightness}%) contrast(${f.contrast}%) saturate(${f.saturate}%) sepia(${f.warmth}%)`;
  }

  function resizeMaskCanvas() {
    const c = document.getElementById('v5MaskCanvas'), b = document.getElementById('v5BeforeImg');
    if (!c || !b || !b.clientWidth) return;
    c.width = b.clientWidth; c.height = b.clientHeight;
  }
  function updateMaskVisibility() {
    const c = document.getElementById('v5MaskCanvas'); if (!c) return;
    const isMp = state.mainTab === 'create' && state.railTool === 'masterplan';
    const show = ((state.mainTab === 'edit' && state.editSub === 'inpaint') || isMp) && !!state.baseImg;
    c.style.display = show ? 'block' : 'none';
    if (show) resizeMaskCanvas();
  }
  function clearMask() {
    const c = document.getElementById('v5MaskCanvas'); if (!c) return;
    c.getContext('2d').clearRect(0, 0, c.width, c.height);
    state.hasMask = false; state.mpPolyPts = []; state.mpPolyClosed = false;
    if (state.railTool === 'masterplan') renderRightCard();
  }
  function redrawMasterPlanPoly() {
    const c = document.getElementById('v5MaskCanvas'); if (!c) return;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    const pts = state.mpPolyPts; if (!pts.length) return;
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3; ctx.fillStyle = 'rgba(239,68,68,0.22)';
    ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    if (state.mpPolyClosed && pts.length >= 3) { ctx.closePath(); ctx.fill(); }
    ctx.stroke();
    pts.forEach(p => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
    state.hasMask = true;
  }

  function enhancePrompt() {
    const inp = document.getElementById('v5PromptInput'); if (!inp) return;
    const raw = (inp.value || '').trim();
    const khDict = [
      ['ឡានស', 'sleek white luxury SUV parked cleanly on the driveway'],
      ['ឡាន', 'modern luxury car parked naturally in the driveway'],
      ['ភ្លើងមាស', 'warm 3000K golden architectural uplighting'],
      ['ល្ងាចមាស', 'cinematic golden-hour sunset sky'],
      ['យប់', 'deep blue-hour twilight sky with warm glowing interiors'],
      ['ថ្មក្រានីត', 'natural honed granite stone cladding'],
      ['ឈើ', 'warm natural teak wood louvers and soffits'],
      ['ដើមត្នោត', 'graceful Cambodian sugar palm trees'],
      ['ដើមឈើ', 'lush mature tropical courtyard landscaping']
    ];
    const add = [];
    khDict.forEach(([k, en]) => { if (raw.includes(k)) add.push(en); });
    if (!add.length) add.push('natural realistic tropical foliage, subtle warm interior glow, crisp glass reflections');
    inp.value = raw ? `${raw} — ${add.join(', ')}` : add[0];
    toast('✨ បានពង្រីកការណែនាំរួចរាល់!', 'success');
  }

  function setLoading(on, text) {
    state.isBusy = on;
    const ld = document.getElementById('v5Loader'), tx = document.getElementById('v5LoaderText');
    if (ld) ld.classList.toggle('show', on);
    if (tx && text) tx.textContent = text;
    renderRightCard();
  }

  async function runStudioAction() {
    if (!state.baseImg) return toast(state.railTool === 'consistency' ? 'សូមដាក់មុំ 3D ថ្មី (ជំហាន ២) ជាមុនសិន!' : 'សូមបញ្ចូលរូប 3D ជាមុនសិន!', 'error');
    if (typeof window.callGeminiImage !== 'function') return toast('រកមិនឃើញម៉ាស៊ីន Gemini API ទេ', 'error');
    const userTxt = (document.getElementById('v5PromptInput')?.value || '').trim();
    const total = state.railTool === 'render' ? Math.max(1, +state.imageCount || 1) : 1;
    setLoading(true, total > 1 ? `កំពុង Render រូបទី 1 / ${total}...` : `កំពុង Render ${state.resolution}...`);
    try {
      const baseDataUrl = await ensureDataUrl(state.baseImg);
      const imgs = []; let prompt = '';
      if (state.railTool === 'consistency') {
        if (!state.refImg) throw new Error('សូមដាក់រូបភាពគំរូស្ទីល (ជំហាន ១) ជាមុនសិន!');
        imgs.push(await ensureDataUrl(state.refImg), baseDataUrl);
        prompt = [
          SAL_ENGINE.re.PHOTOREALISTIC,
          'ARCHITECTURAL CONSISTENCY (' + state.consMode + '): Render Image 2 (target 3D view) matching 100% of the exact materials, color grading, sky lighting, foliage, and architectural mood of Image 1 (style reference), while strictly preserving Image 2 geometry and perspective 1:1.',
          (state.consNote || '').trim() ? 'User Request Modifiers: ' + state.consNote.trim() : ''
        ].filter(Boolean).join(' ') + '  Avoid : ' + ANTI_CGI_NEGATIVE;
      } else if (state.railTool === 'masterplan') {
        imgs.push(baseDataUrl);
        if (state.hasMask) {
          const c = document.getElementById('v5MaskCanvas'), b = document.getElementById('v5BeforeImg');
          const comp = document.createElement('canvas');
          comp.width = b.naturalWidth || c.width; comp.height = b.naturalHeight || c.height;
          const ctx = comp.getContext('2d'); ctx.drawImage(b, 0, 0, comp.width, comp.height); ctx.drawImage(c, 0, 0, comp.width, comp.height);
          imgs.push(comp.toDataURL('image/png'));
        }
        prompt = [
          SAL_ENGINE.re.PHOTOREALISTIC,
          'AERIAL MASTER PLAN INTEGRATION (' + state.mpMode + '): Transform the site inside the red boundary polygon into an ultra-realistic aerial drone masterplan photograph seamlessly blended into surrounding Cambodian roads, greenery, and waterways.',
          (state.mpNote || '').trim() ? 'User Request Modifiers: ' + state.mpNote.trim() : ''
        ].filter(Boolean).join(' ') + '  Avoid : ' + ANTI_CGI_NEGATIVE;
      } else {
        imgs.push(baseDataUrl);
        prompt = buildSalRenderPrompt({ userExtra: userTxt });
      }
      let lastModel = '';
      for (let i = 1; i <= total; i++) {
        if (total > 1) { const tx = document.getElementById('v5LoaderText'); if (tx) tx.textContent = `កំពុង Render រូបទី ${i} / ${total} (${state.resolution})...`; }
        const res = await window.callGeminiImage(prompt, imgs, { resolution: state.resolution, aspect: state.aspect });
        lastModel = res.model;
        setResultImage(res.dataUrl, state.railTool === 'consistency' ? 'Consistency 4K' : state.railTool === 'masterplan' ? 'Master Plan 4K' : getActivePreset().title);
      }
      toast(`Render ជោគជ័យ (${total} រូប · ${lastModel})!`, 'success');
    } catch (e) { toast('Render មានបញ្ហា៖ ' + e.message, 'error'); }
    finally { setLoading(false); }
  }

  async function runEditAction() {
    const src = state.resultImg || state.baseImg;
    if (!src) return toast('សូមបញ្ចូលរូបភាពជាមុនសិន!', 'error');
    const editNote = (document.getElementById('v5EditPrompt')?.value || document.getElementById('v5PromptInput')?.value || '').trim();
    setLoading(true, 'កំពុងកែសម្រួល 4K...');
    try {
      const imgs = [await ensureDataUrl(src)]; let prompt = '';
      if (state.editSub === 'inpaint') {
        if (state.hasMask) {
          const c = document.getElementById('v5MaskCanvas'), b = document.getElementById('v5BeforeImg');
          const comp = document.createElement('canvas');
          comp.width = b.naturalWidth || c.width; comp.height = b.naturalHeight || c.height;
          const ctx = comp.getContext('2d'); ctx.drawImage(b, 0, 0, comp.width, comp.height); ctx.drawImage(c, 0, 0, comp.width, comp.height);
          imgs.push(comp.toDataURL('image/png'));
        }
        prompt = SAL_ENGINE.re.PHOTOREALISTIC + ' 5-ZONE ARCHITECTURAL INPAINTING: Image 1 is the clean original; Image 2 shows the red mask. Edit ONLY inside the red mask region as instructed, keeping everything outside 100% untouched. ' + (editNote || 'Enhance photorealistic PBR materials inside the marked area.') + '  Avoid : ' + ANTI_CGI_NEGATIVE;
      } else if (state.editSub === 'renovate') {
        prompt = SAL_ENGINE.re.PHOTOREALISTIC + ' ARCHITECTURAL RENOVATION: Preserve structural massing and proportions while renovating the facade and materials into: ' + (editNote || 'modern tropical luxury architecture with warm teak wood, dark aluminum glazing, and warm 3000K lighting') + '  Avoid : ' + ANTI_CGI_NEGATIVE;
      } else {
        prompt = SAL_ENGINE.re.PHOTOREALISTIC + ' 4K PBR ARCHITECTURAL UPSCALE (' + state.upscaleMode + '): Enhance micro-textures of stone, concrete, wood grain, glass reflections, and foliage to razor-sharp 4K architectural photography with zero geometry alteration.  Avoid : ' + ANTI_CGI_NEGATIVE;
      }
      const res = await window.callGeminiImage(prompt, imgs, { resolution: '4K', aspect: state.aspect });
      setResultImage(res.dataUrl, state.editSub === 'upscale' ? 'Upscale 4K' : 'កែសម្រួល 4K');
      toast('កែសម្រួលជោគជ័យ 100%!', 'success');
    } catch (e) { toast('មានបញ្ហា៖ ' + e.message, 'error'); }
    finally { setLoading(false); }
  }

  async function runVideoAction() {
    const startImg = state.vidStartImg || state.resultImg || state.baseImg;
    if (!startImg) return toast('សូមបញ្ចូល Start Frame ជាមុនសិន!', 'error');
    const curVid = getAllVideoPresets().find(v => v.id === state.vidPresetId);
    const custom = (document.getElementById('v5VidPrompt')?.value || '').trim();
    const prompt = `Photorealistic 4K architectural cinema video. ${(curVid && curVid.text) || ''} ${custom}. Maintain 100% consistent building architecture, steady gimbal motion, natural lighting.`;
    setLoading(true, 'កំពុងបង្កើតវីដេអូ AI (Veo 3)...');
    try {
      const startData = await ensureDataUrl(startImg);
      const endData = state.vidEndImg ? await ensureDataUrl(state.vidEndImg) : '';
      const res = await window.callGeminiVideo(prompt, startData, endData, { duration: state.vidDuration, aspectRatio: state.vidAspect }, (st) => {
        const tx = document.getElementById('v5LoaderText'); if (tx) tx.textContent = st;
      });
      state.vidResultUrl = res.videoUrl;
      document.getElementById('v5VideoPlayer').src = res.videoUrl;
      document.getElementById('v5VideoBox').style.display = 'flex';
      document.getElementById('v5Comparator').style.display = 'none';
      document.getElementById('v5EmptyPill').style.display = 'none';
      toast('បង្កើតវីដេអូ AI ជោគជ័យ!', 'success');
    } catch (e) { toast('Veo API៖ ' + e.message, 'error'); }
    finally { setLoading(false); }
  }

  function copyVideoPrompt() {
    const curVid = getAllVideoPresets().find(v => v.id === state.vidPresetId);
    const custom = (document.getElementById('v5VidPrompt')?.value || '').trim();
    const full = `Architectural cinema video (4K photorealistic, steady camera): ${(curVid && curVid.text) || ''} ${custom}`.trim();
    navigator.clipboard?.writeText(full).then(() => toast('បានចម្លង Video Prompt រួចរាល់!', 'success'), () => toast(full));
  }

  // ============================================================
  // WIRE INTERACTIONS
  // ============================================================
  function initInteractions() {
    const bar = document.getElementById('v5SliderBar'), comp = document.getElementById('v5Comparator');
    let sliding = false;
    bar?.addEventListener('pointerdown', (e) => { sliding = true; e.preventDefault(); });
    window.addEventListener('pointermove', (e) => {
      if (!sliding || !comp) return;
      const r = comp.getBoundingClientRect();
      state.sliderPos = Math.max(2, Math.min(98, ((e.clientX - r.left) / r.width) * 100));
      applyViewMode();
    });
    window.addEventListener('pointerup', () => { sliding = false; });

    comp?.addEventListener('pointermove', (e) => {
      const loupe = document.getElementById('v5Loupe');
      if (state.viewMode !== 'loupe' || !state.resultImg || !loupe) return;
      const r = comp.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      loupe.style.display = 'block';
      loupe.style.left = (x - 88) + 'px'; loupe.style.top = (y - 88) + 'px';
      loupe.style.backgroundImage = `url("${state.resultImg}")`;
      loupe.style.backgroundSize = `${r.width * 2.5}px ${r.height * 2.5}px`;
      loupe.style.backgroundPosition = `${-x * 2.5 + 88}px ${-y * 2.5 + 88}px`;
    });
    comp?.addEventListener('pointerleave', () => { const l = document.getElementById('v5Loupe'); if (l) l.style.display = 'none'; });

    const mc = document.getElementById('v5MaskCanvas');
    let painting = false;
    const paintAt = (e) => {
      if (!mc) return;
      const r = mc.getBoundingClientRect(), ctx = mc.getContext('2d');
      ctx.fillStyle = 'rgba(239, 68, 68, 0.52)';
      ctx.beginPath(); ctx.arc(e.clientX - r.left, e.clientY - r.top, state.brushSize / 2, 0, Math.PI * 2); ctx.fill();
      state.hasMask = true;
    };
    mc?.addEventListener('pointerdown', (e) => {
      if (state.mainTab === 'create' && state.railTool === 'masterplan') {
        const r = mc.getBoundingClientRect();
        state.mpPolyPts.push({ x: e.clientX - r.left, y: e.clientY - r.top });
        state.mpPolyClosed = false;
        redrawMasterPlanPoly();
        renderRightCard();
        return;
      }
      painting = true; paintAt(e);
    });
    mc?.addEventListener('pointermove', (e) => { if (painting) paintAt(e); });
    window.addEventListener('pointerup', () => { painting = false; });

    const st = document.getElementById('v5Stage');
    st?.addEventListener('dragover', (e) => { e.preventDefault(); st.classList.add('dragover'); });
    st?.addEventListener('dragleave', () => st.classList.remove('dragover'));
    st?.addEventListener('drop', (e) => {
      e.preventDefault(); st.classList.remove('dragover');
      const f = e.dataTransfer?.files?.[0];
      if (f && f.type.startsWith('image/')) { const rd = new FileReader(); rd.onload = () => setBaseImage(rd.result); rd.readAsDataURL(f); }
    });
    window.addEventListener('paste', (e) => {
      for (const it of (e.clipboardData?.items || [])) {
        if (it.type.startsWith('image/')) { const rd = new FileReader(); rd.onload = () => { setBaseImage(rd.result); toast('បានបញ្ចូលរូប (Ctrl+V)', 'success'); }; rd.readAsDataURL(it.getAsFile()); break; }
      }
    });
    document.getElementById('v5PromptInput')?.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runStudioAction(); }
    });
  }

  // ============================================================
  // PUBLIC API
  // ============================================================
  window.salV5 = {
    setMainTab, selectRailTool, openModal, closeModal, showHover, hideHover,
    loadSampleVilla, onFileUpload, onCompareSourceUpload, setViewMode, loadHistoryItem,
    enhancePrompt, runStudioAction, runEditAction, runVideoAction, copyVideoPrompt,
    clearMask, addCompareOption, renderCompareOption, renderAllCompareOptions, exportCompareSheet,
    openLightbox, toggleLightboxBefore, downloadLightboxImg, buildSalRenderPrompt,

    setEditSub(s) { state.editSub = s; state.railTool = s === 'upscale' ? 'upscale' : 'inpaint'; syncNavUI(); updateMaskVisibility(); applyLivePostFx(); renderRightCard(); },
    getViewMode() { return state.viewMode; },
    setImageCount(v) { state.imageCount = Math.max(1, Math.min(4, +v || 1)); renderRightCard(); },
    setConsMode(m) { state.consMode = m; renderRightCard(); },
    setConsNote(v) { state.consNote = v; },
    useLatestAsConsRef() {
      const latest = state.resultImg || (state.history[0] && state.history[0].dataUrl);
      if (!latest) return toast('មិនទាន់មានរូបលទ្ធផល Render ទេ — សូម Render ១ រូបជាមុនសិន ឬចុចដាក់រូបគំរូ!', 'error');
      state.refImg = latest; renderRightCard(); toast('បានយកលទ្ធផល Render ចុងក្រោយជាគំរូស្ទីល (ជំហាន ១) រួចរាល់!', 'success');
    },
    setMpMode(m) { state.mpMode = m; renderRightCard(); },
    setMpNote(v) { state.mpNote = v; },
    finishMasterPlanPoly() {
      if (state.mpPolyPts.length < 3) return toast('សូមចុចលើរូបកណ្តាលយ៉ាងតិច ៣ ចំណុចដើម្បីបង្កើតព្រំដែនក្រហម!', 'error');
      state.mpPolyClosed = true; redrawMasterPlanPoly(); toast('បានបិទព្រំដែនក្រហម Polygon រួចរាល់!', 'success');
    },
    setUpscaleMode(m) { state.upscaleMode = m; renderRightCard(); },
    toggleLightDrawer(d) { state.openLightDrawer = state.openLightDrawer === d ? '' : d; renderRightCard(); },
    selectPreset(pid) {
      state.presetId = pid;
      state.userTouchedTime = false; state.userTouchedWeather = false;
      state.userTouchedLight = false; state.userTouchedSite = false; state.userTouchedRenderStyle = false;
      state.timeKey = 'NONE'; state.weatherKey = 'NONE'; state.siteId = 'original';
      document.querySelectorAll('[data-qtime]').forEach(b => b.classList.toggle('on', b.dataset.qtime === 'NONE'));
      renderRightCard();
    },
    setGalCat(c) { state.galCat = c; renderGallery(); },
    setGalQuery(q) { state.galQuery = q; renderGallery(); },
    quickTime(k) {
      state.timeKey = k; state.userTouchedTime = (k !== 'NONE');
      document.querySelectorAll('[data-qtime]').forEach(b => b.classList.toggle('on', b.dataset.qtime === k));
      renderRightCard();
    },
    setWeather(k) { state.weatherKey = k; state.userTouchedWeather = (k !== 'NONE'); renderRightCard(); },
    setLightTone(t) { state.lightTone = t; state.userTouchedLight = true; renderRightCard(); },
    setCamera(k) { state.cameraKey = k; renderRightCard(); },
    setSite(id) { state.siteId = id; state.userTouchedSite = (id !== 'original'); renderRightCard(); },
    toggleLight(k) { if (state.lights.has(k)) state.lights.delete(k); else state.lights.add(k); renderRightCard(); },
    setResolution(v) { state.resolution = v; },
    setAspect(v) { state.aspect = v; },
    setBrushSize(v) { state.brushSize = +v; const el = document.getElementById('v5BrushVal'); if (el) el.textContent = v + 'px'; },
    setFx(k, v) {
      state.fx[k] = +v;
      const map = { brightness: 'fxBrVal', contrast: 'fxCtVal', saturate: 'fxStVal', warmth: 'fxWmVal' };
      const el = document.getElementById(map[k]); if (el) el.textContent = v + '%';
      applyLivePostFx();
    },
    toggleFxLogo() { state.fx.addLogo = !state.fx.addLogo; renderRightCard(); },
    resetFx() { state.fx = { brightness: 100, contrast: 104, saturate: 104, warmth: 0, addLogo: false }; applyLivePostFx(); renderRightCard(); },
    setVidCat(c) { state.vidCat = c; renderRightCard(); },
    selectVidPreset(id) { state.vidPresetId = id; renderRightCard(); },
    grabCanvasToVideo() {
      const src = state.resultImg || state.baseImg;
      if (!src) return toast('មិនទាន់មានរូបភាពទេ', 'error');
      state.vidStartImg = src; renderRightCard(); toast('បានទាញរូបជា Start Frame រួចរាល់!', 'success');
    },
    closeVideoPreview() {
      document.getElementById('v5VideoBox').style.display = 'none';
      if (state.baseImg) document.getElementById('v5Comparator').style.display = 'inline-flex';
      else document.getElementById('v5EmptyPill').style.display = 'inline-flex';
    },
    clearBaseImage() {
      state.baseImg = ''; state.resultImg = '';
      document.getElementById('v5Stage').classList.remove('has-image');
      document.getElementById('v5Comparator').style.display = 'none';
      document.getElementById('v5EmptyPill').style.display = 'inline-flex';
      document.getElementById('v5StageBar').classList.remove('visible');
      renderRightCard();
    },
    clearRefImage() { state.refImg = ''; renderRightCard(); },
    sendResultToCompare() {
      if (state.baseImg) { state.compare.sourceImg = state.baseImg; state.compare.sourceCustom = true; }
      if (state.resultImg) {
        const emptySlot = state.compare.options.find(o => !o.img);
        if (emptySlot) { emptySlot.img = state.resultImg; emptySlot.presetId = state.presetId; }
        else {
          state.compare.options.push({ id: 'opt_' + (state.compare.nextId++), title: `Option ${String.fromCharCode(65 + state.compare.options.length)} · 4K`, presetId: state.presetId, timeKey: state.timeKey, userTouchedTime: state.userTouchedTime, prompt: '', img: state.resultImg, approved: false, busy: false });
        }
      }
      setMainTab('compare');
    },
    setCompareProjectTitle(v) { state.compare.projectTitle = v; },
    updateCompareOpt(id, key, val) {
      const opt = state.compare.options.find(x => x.id === id); if (!opt) return;
      opt[key] = val;
      if (key === 'timeKey') opt.userTouchedTime = (val !== 'NONE');
      if (key === 'presetId') { opt.timeKey = 'NONE'; opt.userTouchedTime = false; renderCompareBoard(); }
    },
    toggleApproveCompareOpt(id) { const opt = state.compare.options.find(x => x.id === id); if (opt) { opt.approved = !opt.approved; renderCompareBoard(); } },
    removeCompareOption(id) { if (state.compare.options.length > 1) { state.compare.options = state.compare.options.filter(x => x.id !== id); renderCompareBoard(); } },
    editCompareOpt(id) { const opt = state.compare.options.find(x => x.id === id); if (opt && opt.img) { setBaseImage(opt.img); setMainTab('edit'); } },
    downloadCompareOpt(id) { const opt = state.compare.options.find(x => x.id === id); if (opt && opt.img) { const a = document.createElement('a'); a.href = opt.img; a.download = `SAL_AI_${opt.id}_4K.png`; a.click(); } },
    downloadResult() { const url = state.resultImg || state.baseImg; if (!url) return toast('មិនទាន់មានរូបទេ', 'error'); const a = document.createElement('a'); a.href = url; a.download = `SAL_AI_4K_${Date.now()}.png`; a.click(); },
    downloadPostFx() {
      const url = state.resultImg || state.baseImg; if (!url) return;
      const im = new Image(); im.crossOrigin = 'anonymous';
      im.onload = () => {
        const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
        const ctx = c.getContext('2d'); const f = state.fx;
        ctx.filter = `brightness(${f.brightness}%) contrast(${f.contrast}%) saturate(${f.saturate}%) sepia(${f.warmth}%)`;
        ctx.drawImage(im, 0, 0);
        if (f.addLogo) { ctx.filter = 'none'; ctx.fillStyle = 'rgba(10,12,18,0.72)'; ctx.fillRect(c.width - 226, c.height - 44, 210, 30); ctx.fillStyle = '#ebd19a'; ctx.font = 'bold 14px sans-serif'; ctx.fillText('✦ SAL AI STUDIO', c.width - 208, c.height - 24); }
        const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = `SAL_AI_PostFX_${Date.now()}.png`; a.click();
      };
      im.src = url;
    },
    downloadVideo() { if (!state.vidResultUrl) return; const a = document.createElement('a'); a.href = state.vidResultUrl; a.download = `SAL_AI_Video_${Date.now()}.mp4`; a.click(); },
    startSunDrag(ev) {
      const dome = document.getElementById('v5SunDome'); if (!dome) return;
      const dragList = ['MORNING', 'OVERCAST', 'DAY', 'LATE_AFTERNOON', 'GOLDEN_HOUR', 'BLUE_HOUR', 'NIGHT'];
      const pick = (e) => {
        const r = dome.getBoundingClientRect();
        const pct = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
        const idx = Math.min(dragList.length - 1, Math.round(pct * (dragList.length - 1)));
        salV5.quickTime(dragList[idx]);
      };
      pick(ev);
      const mv = (e) => pick(e);
      const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); };
      window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
    },
    saveApiKey() {
      const v = (document.getElementById('v5ApiKeyInput')?.value || '').trim();
      safeSet('sal_canvas_gemini_key', v); closeModal('settingsModal');
      toast(v ? 'បានរក្សាទុក API Key!' : 'បានប្តូរទៅ Key ស្វ័យប្រវត្តិ Gemini Canvas', 'success');
    },
    clearApiKey() { safeSet('sal_canvas_gemini_key', ''); const inp = document.getElementById('v5ApiKeyInput'); if (inp) inp.value = ''; toast('បានលុប API Key'); }
  };

  syncNavUI();
  renderRightCard();
  initInteractions();
})();
