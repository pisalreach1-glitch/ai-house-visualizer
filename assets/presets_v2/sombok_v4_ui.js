const LOGO_DATA_URI = "https://pisalreach1-glitch.github.io/ai-house-visualizer/assets/presets_v2/sal_ai_logo_pro.webp";
    const ASSET_CDN = "https://pisalreach1-glitch.github.io/ai-house-visualizer/assets/presets/";
    const ASSET_CDN_V2 = "https://pisalreach1-glitch.github.io/ai-house-visualizer/assets/presets_v2/";
    const UNIQUE_V2_THUMBS = new Set(["2d_iso.webp", "2d_color.webp", "koh_rong.webp", "mountain_stream.webp", "lake_hillside.webp", "interior2.webp", "refine_mat2.webp", "townhouse2.webp", "master_2.webp", "master_4.webp", "real_estate2.webp", "real_estate3.webp", "real_estate4.webp"]);
    function getPresetImg(imgName) {
      return (UNIQUE_V2_THUMBS.has(imgName) ? ASSET_CDN_V2 : ASSET_CDN) + imgName + '?v=sal4';
    }

    const SB_ENGINE = window.__SAL_V4_ENGINE__ || {
      re: { PHOTOREALISTIC: 'Professional high-end DSLR architectural photography captured with a 35mm lens, f/8.0 aperture.', THREE_D_RENDER: 'Professional architectural visualization, 3D render style, V-Ray fidelity.', INTERIOR_PHOTO: 'Realistic DSLR 4K interior architectural photograph without altering layout or geometry.' },
      ie: { DEFAULT: 'CAMERA PERSPECTIVE LOCK: Maintain the exact camera viewpoint and perspective 1:1.' },
      q: {}, J: {}, Oe: {}, Ur: {}, Ms: {}, Ls: {}, Xe: {}, Vt: {}, Nt: {}, It: {}, yt: {},
      be: 'CGI look, 3d render, plastic, fake materials, flat lighting, black line, digital noise, watermark, text'
    };
    const ANTI_CGI_NEGATIVE = SB_ENGINE.be;
    const PRESETS_CATALOG = window.__SAL_V4_PRESETS__ || [];

    const SITE_CONTEXTS = [
      { id: 'original', label: 'ដើម (រក្សាទីតាំងដើម)', prompt: '' },
      { id: 'borey_pp', label: 'បុរីភ្នំពេញ (Borey)', prompt: 'Upscale Phnom Penh Borey residential community with paved stone streets, tropical palms, manicured lawns, and neighboring luxury villas.' },
      { id: 'koh_pich', label: 'កោះពេជ្រ (Koh Pich)', prompt: 'Koh Pich Diamond Island Phnom Penh riverside luxury urban district with wide boulevards and modern skyline.' },
      { id: 'mekong', label: 'មាត់ទន្លេមេគង្គ & ត្នោត', prompt: 'Cambodian Mekong riverside landscape with tall sugar palm trees, lush green riverbank, and calm shimmering water.' },
      { id: 'angkor_park', label: 'ឧទ្យានអង្គរ សៀមរាប', prompt: 'Siem Reap Angkor heritage zone surrounded by towering ancient dipterocarp forest trees, laterite stone paths, and warm tropical serenity.' },
      { id: 'rice_paddies', label: 'វាលស្រែខៀវស្រងាត់', prompt: 'Lush emerald-green Cambodian rice paddies stretching to distant misty mountains with tropical breeze and sugar palms.' },
      { id: 'koh_rong', label: 'ឆ្នេរកោះរ៉ុង (Koh Rong)', prompt: 'Pristine Koh Rong Island white-sand beachfront with crystal-clear turquoise ocean waves and leaning coconut palms.' },
      { id: 'kep_coast', label: 'ឆ្នេរកែប (Kep Coastal)', prompt: 'Kep coastal hillside overlooking the Gulf of Thailand with volcanic boulders, bougainvillea, and tropical sea breeze.' },
      { id: 'mondulkiri', label: 'ខ្ពង់រាបមណ្ឌលគិរី', prompt: 'Mondulkiri rolling pine-covered highland hills with cool morning mist, red basalt soil trails, and distant mountain valleys.' },
      { id: 'sihanouk', label: 'ក្រុងព្រះសីហនុ', prompt: 'Sihanoukville modern coastal boulevard with sea horizon, luxury beachfront landscaping, and tropical resort atmosphere.' },
      { id: 'metropolis', label: 'ទីក្រុងទំនើប (Urban)', prompt: 'Contemporary Southeast Asian urban city street with glass towers, clean sidewalks, street trees, and realistic parked vehicles.' },
      { id: 'mountain_villa', label: 'ជម្រាលភ្នំធម្មជាតិ', prompt: 'Dramatic lush tropical mountain slope with natural terraced boulders, dense canopy forest, and atmospheric valley mist.' }
    ];

    const SCENE_OBJECTS = [
      { id: 'pool', label: 'អាងហែលទឹក', prompt: 'crystal-clear infinity swimming pool with realistic water reflections' },
      { id: 'luxury_cars', label: 'ឡានប្រណិត', prompt: 'modern luxury SUV and sedan parked naturally in the driveway' },
      { id: 'sugar_palms', label: 'ដើមត្នោត & សួន', prompt: 'lush tropical garden with sugar palms, frangipani, and manicured shrubs' },
      { id: 'garden_lights', label: 'ភ្លើងសួន LED', prompt: 'warm architectural bollard lights and uplighting along garden pathways' },
      { id: 'outdoor_lounge', label: 'សាឡុងក្រៅផ្ទះ', prompt: 'luxury teak outdoor lounge furniture and sun loungers on the terrace' },
      { id: 'birds_sky', label: 'សត្វបក្សីលើមេឃ', prompt: 'a few distant silhouettes of birds gliding naturally across the sky' }
    ];

    const RENO_MODES = [
      { id: 'cabinet_synergy', label: 'Cabinet-to-Space Synergy (ទូ & ផ្ទៃក្នុង)', prompt: 'Transform the interior space with seamless bespoke architectural cabinetry, integrated warm LED strips, luxury stone countertops, and cohesive floor-to-ceiling materials while strictly preserving room dimensions and openings.' },
      { id: 'exterior_facade', label: 'កែលម្អផ្នែកខាងក្រៅ (Exterior Facade)', prompt: 'Modern luxury architectural facade renovation: upgrade cladding to natural travertine stone, warm teak timber louvers, frameless low-iron glass railings, and architectural LED grazing lights while preserving exact building structure and openings.' },
      { id: 'interior_reno', label: 'កែលម្អផ្នែកខាងក្នុង (Interior Renovation)', prompt: 'Complete high-end luxury interior renovation: refined marble or oak flooring, recessed cove ceiling lighting, custom wall paneling, and curated contemporary furniture while strictly locking wall/window geometry.' },
      { id: 'empty_room', label: 'ដកគ្រឿងសង្ហារិមចេញ (Empty Room)', prompt: 'Remove all loose furniture, decor, clutter, and personal items cleanly, leaving an empty, freshly renovated architectural room with pristine floors, walls, ceilings, and natural window daylight.' },
      { id: 'declutter', label: 'សម្អាតទីធ្លា (De-Clutter & Polish)', prompt: 'Clean and de-clutter the entire architectural scene: remove messy wires, trash, construction debris, and visual distractions while enhancing material realism and landscape neatness.' },
      { id: 'material_transfer', label: 'ប្តូរពណ៌ & សម្ភារៈ (Color & Material)', prompt: 'Upgrade all architectural surface materials and color palette to cohesive luxury travertine, brushed bronze metal, matte plaster, and natural wood with physically accurate PBR reflections.' }
    ];

    const VIDEO_MOTIONS = [
      { id: 'dolly_in', label: 'Dolly In (រំកិលចូល)', text: 'Smooth cinematic slow dolly-in forward toward the main architectural entrance' },
      { id: 'dolly_out', label: 'Dolly Out (ថយក្រោយ)', text: 'Grand slow dolly-out revealing the full building facade and surrounding landscape' },
      { id: 'orbit_left', label: 'Orbit Left (វិលឆ្វេង)', text: 'Silky 30-degree orbital arc sweeping smoothly to the left around the structure' },
      { id: 'orbit_right', label: 'Orbit Right (វិលស្តាំ)', text: 'Silky 30-degree orbital arc sweeping smoothly to the right around the structure' },
      { id: 'drone_rise', label: 'Crane / Drone Rise', text: 'Majestic vertical drone crane rise ascending from eye-level to an elevated aerial perspective' },
      { id: 'drone_flyover', label: 'Aerial Flyover', text: 'High-altitude smooth drone flyover gliding gracefully over the masterplan and rooflines' },
      { id: 'pan_left', label: 'Pan Left', text: 'Steady tripod horizontal pan scanning slowly from right to left' },
      { id: 'pan_right', label: 'Pan Right', text: 'Steady tripod horizontal pan scanning slowly from left to right' },
      { id: 'tilt_up', label: 'Tilt Up (ងើយឡើង)', text: 'Architectural tilt-up revealing the full vertical height and roofline against the sky' },
      { id: 'timelapse', label: 'Day-to-Night Timelapse', text: 'Locked-off hyper-realistic architectural timelapse transitioning smoothly from golden afternoon into glowing twilight night lights' },
      { id: 'walkthrough', label: 'Steadicam Walk-In', text: 'Eye-level stabilized gimbal architectural walkthrough gliding gently along the pathway' },
      { id: 'pano_360', label: '360° Equirectangular', text: 'Full 360-degree spherical architectural panorama view with crisp horizon continuity' }
    ];

    const AMBIENT_MOTIONS = [
      'ដើមឈើរង្គើតិចៗតាមខ្យល់', 'ទឹកអាងហែលទឹករលកស្រាលៗ', 'ពពករសាត់យឺតៗ',
      'ពន្លឺថ្ងៃចាំងផ្លាស់ប្តូរ', 'ភ្លើង LED ភ្លឺកក់ក្តៅ', 'មនុស្សដើរឆ្លងកាត់ធម្មជាតិ',
      'ឡានបើកឆ្លងកាត់យឺតៗ', 'សត្វបក្សីហើរឆ្ងាយៗ'
    ];

    const ZONES = [
      { id: 'A', color: '#ef4444', name: 'តំបន់ A (ក្រហម)', prompt: '' },
      { id: 'B', color: '#3b82f6', name: 'តំបន់ B (ខៀវ)', prompt: '' },
      { id: 'C', color: '#22c55e', name: 'តំបន់ C (បៃតង)', prompt: '' },
      { id: 'D', color: '#eab308', name: 'តំបន់ D (លឿង)', prompt: '' },
      { id: 'E', color: '#a855f7', name: 'តំបន់ E (ស្វាយ)', prompt: '' }
    ];

    const state = {
      module: 'render',
      engine: 'nano_banana',
      resolution: '4K',
      aspect: 'ដើម',
      renderStyle: 'exterior',
      imageCount: 1,
      presetId: 'sketchup_to_real',
      presetCat: 'all',
      cameraMode: 'lock',
      cameraAngle: 'eye_level',
      timeOfDay: 'midday',
      userTouchedTime: false,
      userTouchedWeather: false,
      userTouchedLight: false,
      userTouchedSite: false,
      userTouchedRenderStyle: false,
      weather: 'none',
      wind: 'calm',
      lightTone: 'warm',
      lightFixtures: new Set(),
      lightDir: 'auto',
      postFx: { dof: 'none', motion: 'none', caustics: 'none' },
      peopleCount: 'none',
      objects: new Set(),
      siteContext: 'original',
      consMode: 'multi_angle',
      renoMode: 'cabinet_synergy',
      mpMode: 'borey',
      upscaleMode: 'pbr_4k',
      videoMotion: 'dolly_in',
      ambientSet: new Set(['ដើមឈើរង្គើតិចៗតាមខ្យល់', 'ពពករសាត់យឺតៗ']),
      baseImage: null,
      consRefImage: null,
      currentOutput: null,
      history: [],
      viewMode: 'split',
      sliderPos: 50,
      isRendering: false,
      activeZone: 'A',
      drawTool: 'brush',
      drawHistory: [],
      polyPts: [],
      signEnabled: false,
      signX: 0.5,
      signY: 0.25,
      loupeActive: false,
      zoomShowBefore: false,
      rightCollapsed: false,
      lang: 'kh'
    };

    const IMG_PLACEHOLDER_SVG = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`;

    window.addEventListener('DOMContentLoaded', () => {
      try {
        const k = localStorage.getItem('sal_canvas_gemini_key');
        if (k) {
          document.getElementById('geminiKeyInput').value = k;
          document.getElementById('headerEngineLabel').textContent = 'Custom Key';
        }
      } catch {}
      renderMiniPresets();
      renderGalleryGrid();
      renderZoneCards();
      renderRenoModes();
      renderSiteContextGrid();
      renderObjectsGrid();
      renderVideoControls();
      initSunDomeDrag();
      initComparatorDrag();
      initDragDropAndPaste();
      initDrawCanvas();
      initSignCanvas();
      initLoupe();
      updateActivePresetBadge();
      document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); executeCurrentModule(); }
      });
    });

    function showToast(msg, type = 'info') {
      const reg = document.getElementById('toastRegion');
      const el = document.createElement('div');
      el.className = 'sb-toast ' + type;
      el.textContent = msg;
      reg.appendChild(el);
      setTimeout(() => el.remove(), 3600);
    }
    function openModal(id) { document.getElementById(id).classList.add('open'); }
    function closeModal(id) { document.getElementById(id).classList.remove('open'); }
    function toggleEl(id) { document.getElementById(id).classList.toggle('open'); }
    function toggleAcc(id) { document.getElementById(id).classList.toggle('open'); }
    function toggleAppPopover(force) {
      const pop = document.getElementById('appPopover');
      const btn = document.getElementById('appSwitcherBtn');
      const open = typeof force === 'boolean' ? force : !pop.classList.contains('open');
      pop.classList.toggle('open', open);
      btn.classList.toggle('apps-active', open);
    }
    function toggleRightPanel(collapse) {
      state.rightCollapsed = collapse;
      document.getElementById('mainWorkspace').classList.toggle('right-collapsed', collapse);
    }
    function saveApiKey() {
      const val = document.getElementById('geminiKeyInput').value.trim();
      try {
        if (val) localStorage.setItem('sal_canvas_gemini_key', val);
        else localStorage.removeItem('sal_canvas_gemini_key');
      } catch {}
      document.getElementById('headerEngineLabel').textContent = val ? 'Custom Key' : 'Gemini 4K';
      closeModal('settingsModal');
      showToast('បានរក្សាទុកការកំណត់រួចរាល់!', 'success');
    }

    const MODULE_TITLES = {
      render: ['Render V4', 'Render'],
      consistency: ['Consistency', 'Render តាមស្ទីលគំរូ'],
      editor: ['5-Zone Editor', 'អនុវត្តការកែ 5-Zone'],
      renovation: ['កែលម្អ (Renovation)', 'ចាប់ផ្តើម Renovation'],
      masterplan: ['ប្លង់មេ (Master Plan)', 'Render ប្លង់មេ 4K'],
      postprod: ['Post-Prod & 3D', 'ទាញយក 4K'],
      upscale: ['Upscale 4K', 'ពង្រីកគុណភាព 4K'],
      video: ['360° & Video', 'Render 360° / Preview']
    };
    function setModule(mod) {
      state.module = mod;
      document.querySelectorAll('.sb-app-tile').forEach(b => b.classList.toggle('active', b.dataset.tile === mod));
      document.querySelectorAll('.mod-pane').forEach(p => p.classList.toggle('active', p.id === 'pane-' + mod));
      const ws = document.getElementById('mainWorkspace');
      ws.classList.toggle('right-collapsed', mod !== 'render' || state.rightCollapsed);
      const [modName, btnTxt] = MODULE_TITLES[mod] || ['Render V4', 'Render'];
      document.getElementById('primaryRenderLabel').textContent = btnTxt;
      const pill = document.getElementById('activeModPill');
      pill.classList.toggle('visible', mod !== 'render');
      document.getElementById('activeModName').textContent = modName;

      const drawC = document.getElementById('drawCanvas');
      const signC = document.getElementById('signCanvas');
      drawC.classList.toggle('active', mod === 'editor' || mod === 'masterplan');
      signC.classList.toggle('active', mod === 'postprod' && state.signEnabled);
      if (mod === 'editor' || mod === 'masterplan') syncCanvasSizes();
      if (mod === 'postprod') { syncCanvasSizes(); renderSignage3D(); }
    }

    function renderMiniPresets() {
      const grid = document.getElementById('miniPresetGrid');
      const items = [{ id: 'none', title: 'គ្មាន (កំណត់ដោយខ្លួនឯង)', img: null }, ...PRESETS_CATALOG];
      grid.innerHTML = items.map(p => `
        <button type="button" class="sb-preset-card ${state.presetId === p.id ? 'active' : ''}" onclick="selectPreset('${p.id}')">
          ${p.img ? `<img class="sb-preset-thumb" loading="lazy" src="${getPresetImg(p.img)}" alt="${p.title}" />` : `<div class="sb-preset-none">${IMG_PLACEHOLDER_SVG}</div>`}
          <span class="sb-preset-check">✓</span>
          <div class="sb-preset-label">${p.title}</div>
        </button>
      `).join('');
    }

    function renderGalleryGrid() {
      const q = (document.getElementById('gallerySearch').value || '').toLowerCase();
      const grid = document.getElementById('galleryGrid');
      const all = [{ id: 'none', title: 'គ្មាន (កំណត់ដោយខ្លួនឯង)', cat: 'all', img: null }, ...PRESETS_CATALOG];
      const filtered = all.filter(p => {
        if (p.id === 'none') return state.presetCat === 'all' && !q;
        const catOk = state.presetCat === 'all' || p.cat === state.presetCat;
        const qOk = !q || (p.title || '').toLowerCase().includes(q) || p.id.toLowerCase().includes(q);
        return catOk && qOk;
      });
      grid.innerHTML = filtered.map(p => `
        <button type="button" class="sb-preset-card ${state.presetId === p.id ? 'active' : ''}" onclick="selectPreset('${p.id}');closeModal('galleryModal')">
          ${p.img ? `<img class="sb-preset-thumb" loading="lazy" src="${getPresetImg(p.img)}" alt="${p.title}" />` : `<div class="sb-preset-none">${IMG_PLACEHOLDER_SVG}</div>`}
          <span class="sb-preset-check">✓</span>
          <div class="sb-preset-label">${p.title}</div>
        </button>
      `).join('');
    }

    function setPresetCat(cat, btn) {
      state.presetCat = cat;
      document.querySelectorAll('.sb-cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGalleryGrid();
    }

    function selectPreset(id) {
      state.presetId = id;
      state.userTouchedTime = false;
      state.userTouchedWeather = false;
      state.userTouchedLight = false;
      state.userTouchedSite = false;
      state.userTouchedRenderStyle = false;
      const found = PRESETS_CATALOG.find(p => p.id === id);
      if (found) {
        // Sync Render Style pill to preset's authentic Sombok renderStyle
        let rsKey = 'exterior';
        if (found.sbRenderStyle === SB_ENGINE.re.INTERIOR_PHOTO) rsKey = 'interior';
        else if (found.sbRenderStyle === SB_ENGINE.re.THREE_D_RENDER) rsKey = '3d_render';
        state.renderStyle = rsKey;
        document.querySelectorAll('.sb-style-pill').forEach(b => b.classList.toggle('active', b.dataset.rstyle === rsKey));

        // Sync Sun Dome & Time-of-Day pill
        const map = {
          'q.DAWN': 'morning', 'q.MORNING': 'morning', 'q.DAY': 'midday',
          'q.LATE_AFTERNOON': 'afternoon', 'q.GOLDEN_HOUR': 'sunset',
          'q.PASTEL_SUNSET': 'sunset', 'q.OVERCAST': 'overcast', 'q.NIGHT': 'night',
          'q.BLUE_HOUR': 'blue_hour'
        };
        const t = map[found.day] || (found.sbDay ? 'midday' : 'none');
        const btn = document.querySelector(`[data-time="${t}"]`);
        if (btn) setTimeOfDay(t, btn, true);
      }
      renderMiniPresets();
      renderGalleryGrid();
      updateActivePresetBadge();
    }

    function updateActivePresetBadge() {
      const p = PRESETS_CATALOG.find(x => x.id === state.presetId);
      document.getElementById('activePresetBadge').textContent = p ? p.title : 'គ្មាន (Custom)';
    }

    function selectEngine(eng, btn) {
      state.engine = eng;
      document.querySelectorAll('.sb-engine-card').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
    function setRes(r, btn) {
      state.resolution = r;
      btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('resSummaryText').textContent = state.resolution + ' · ' + state.aspect;
    }
    function setAspect(a, btn) {
      state.aspect = a;
      btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('resSummaryText').textContent = state.resolution + ' · ' + state.aspect;
    }
    function setRenderStyle(s, btn) {
      state.renderStyle = s;
      state.userTouchedRenderStyle = true;
      document.querySelectorAll('.sb-style-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
    function setImageCount(n, btn) {
      state.imageCount = n;
      btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('batchHint').textContent = n + ' រូប';
    }
    function insertPromptPreset() {
      document.getElementById('promptInput').value = 'Ultra-photorealistic architectural photography, warm interior glow, lush Cambodian tropical garden, crisp shadows, natural sky reflection on low-iron glass.';
    }
    function setCameraMode(mode) {
      state.cameraMode = mode;
      document.getElementById('camLockBtn').classList.toggle('active', mode === 'lock');
      document.getElementById('camCustomBtn').classList.toggle('active', mode === 'custom');
      document.getElementById('camCustomPanel').classList.toggle('open', mode === 'custom');
    }
    function setCamAngle(ang, btn) {
      state.cameraAngle = ang;
      btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }

    const TIME_META = {
      none: ['គ្មាន', 0.5], morning: ['ព្រឹកព្រលឹម', 0.16], midday: ['ថ្ងៃត្រង់', 0.5],
      afternoon: ['រសៀល', 0.72], sunset: ['ថ្ងៃលិចមាស', 0.86], overcast: ['មេឃអាប់អួរ', 0.42],
      blue_hour: ['ម៉ោងខៀវ', 0.92], night: ['យប់ប្រណិត', 0.98]
    };
    function updateSunDomeVisual(tNorm, label) {
      const angle = Math.PI * (1 - tNorm);
      const cx = 120 + 96 * Math.cos(angle);
      const cy = 76 - 62 * Math.sin(angle);
      document.getElementById('sunGlowOrb').setAttribute('cx', cx.toFixed(1));
      document.getElementById('sunGlowOrb').setAttribute('cy', cy.toFixed(1));
      document.getElementById('sunCoreOrb').setAttribute('cx', cx.toFixed(1));
      document.getElementById('sunCoreOrb').setAttribute('cy', cy.toFixed(1));
      document.getElementById('sunDomeLabel').textContent = label;
    }
    function setTimeOfDay(val, btn, isAuto = false) {
      state.timeOfDay = val;
      if (!isAuto) state.userTouchedTime = true;
      document.querySelectorAll('[data-time]').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      const [lbl, pos] = TIME_META[val] || ['ថ្ងៃត្រង់', 0.5];
      updateSunDomeVisual(pos, lbl);
    }
    function initSunDomeDrag() {
      const dome = document.getElementById('sunDome');
      let dragging = false;
      const onMove = (clientX) => {
        const rect = dome.getBoundingClientRect();
        const t = Math.max(0.05, Math.min(0.95, (clientX - rect.left) / rect.width));
        let key = 'midday';
        if (t < 0.22) key = 'morning';
        else if (t < 0.62) key = 'midday';
        else if (t < 0.78) key = 'afternoon';
        else if (t < 0.89) key = 'sunset';
        else key = 'blue_hour';
        state.timeOfDay = key;
        document.querySelectorAll('[data-time]').forEach(b => b.classList.toggle('active', b.dataset.time === key));
        updateSunDomeVisual(t, TIME_META[key][0]);
      };
      dome.addEventListener('pointerdown', (e) => { dragging = true; dome.setPointerCapture(e.pointerId); onMove(e.clientX); });
      dome.addEventListener('pointermove', (e) => { if (dragging) onMove(e.clientX); });
      dome.addEventListener('pointerup', () => dragging = false);
    }
    function setWeather(w, btn) {
      state.weather = w;
      state.userTouchedWeather = true;
      document.querySelectorAll('[data-weather]').forEach(b => b.classList.remove('active-cyan'));
      btn.classList.add('active-cyan');
    }
    function setWind(w, btn) {
      state.wind = w;
      btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
    function setLightTone(t, btn) {
      state.lightTone = t;
      state.userTouchedLight = true;
      btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
    function toggleLightFix(f, btn) {
      if (state.lightFixtures.has(f)) { state.lightFixtures.delete(f); btn.classList.remove('active'); }
      else { state.lightFixtures.add(f); btn.classList.add('active'); }
    }
    function setLightDir(d, btn) {
      state.lightDir = d;
      btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
    function setPostFx(key, val, btn) {
      state.postFx[key] = val;
      btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active-purple'));
      btn.classList.add('active-purple');
    }

    function renderObjectsGrid() {
      document.getElementById('objectsToggleGrid').innerHTML = SCENE_OBJECTS.map(o => `<button class="sb-opt-btn" onclick="toggleSceneObj('${o.id}',this)">${o.label}</button>`).join('');
    }
    function setPeopleCount(v, btn) {
      state.peopleCount = v;
      btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateObjectsBadge();
    }
    function toggleSceneObj(id, btn) {
      if (state.objects.has(id)) { state.objects.delete(id); btn.classList.remove('active'); }
      else { state.objects.add(id); btn.classList.add('active'); }
      updateObjectsBadge();
    }
    function updateObjectsBadge() {
      const cnt = state.objects.size + (state.peopleCount !== 'none' ? 1 : 0);
      const b = document.getElementById('objectsBadge');
      b.style.display = cnt > 0 ? 'inline-block' : 'none';
      b.textContent = cnt;
    }
    function renderSiteContextGrid() {
      document.getElementById('siteContextGrid').innerHTML = SITE_CONTEXTS.map(s => `
        <button class="sb-opt-btn ${state.siteContext === s.id ? 'active' : ''}" style="padding:11px 8px;" onclick="selectSiteContext('${s.id}')">${s.label}</button>
      `).join('');
    }
    function selectSiteContext(id) {
      state.siteContext = id;
      state.userTouchedSite = true;
      renderSiteContextGrid();
      const s = SITE_CONTEXTS.find(x => x.id === id);
      const badge = document.getElementById('siteBadge');
      badge.style.display = id === 'original' ? 'none' : 'inline-block';
      badge.textContent = s ? s.label.slice(0, 12) : '';
      closeModal('siteContextModal');
      showToast('ទីតាំង៖ ' + (s ? s.label : id), 'success');
    }

    function renderZoneCards() {
      document.getElementById('zoneCardsList').innerHTML = ZONES.map(z => `
        <div class="sb-step-card" style="border-color:${state.activeZone===z.id ? z.color : 'rgba(255,255,255,0.08)'};" onclick="selectZone('${z.id}')">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <span style="display:flex;align-items:center;gap:7px;font-weight:700;font-size:12px;">
              <span style="width:11px;height:11px;border-radius:99px;background:${z.color};"></span>${z.name}
            </span>
            <span style="font-size:10.5px;color:#a1a1aa;">${state.activeZone===z.id ? 'កំពុងគូស' : 'ជ្រើស'}</span>
          </div>
          <input type="text" value="${z.prompt}" oninput="updateZonePrompt('${z.id}',this.value)" onclick="event.stopPropagation()" class="sb-textarea" style="min-height:0;padding:6px 9px;font-size:11.5px;" placeholder="ឧ. ប្តូរជញ្ជាំងនេះទៅជាថ្មម៉ាប..." />
        </div>
      `).join('');
    }
    function selectZone(id) { state.activeZone = id; renderZoneCards(); }
    function updateZonePrompt(id, val) { const z = ZONES.find(x => x.id === id); if (z) z.prompt = val; }

    function renderRenoModes() {
      document.getElementById('renoModesList').innerHTML = RENO_MODES.map(m => `
        <button class="sb-opt-btn ${state.renoMode===m.id?'active':''}" style="text-align:left;padding:9px 11px;" onclick="setRenoMode('${m.id}',this)">${m.label}</button>
      `).join('');
    }
    function setRenoMode(id, btn) {
      state.renoMode = id;
      btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
    function setConsMode(m, btn) {
      state.consMode = m;
      btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
    function setMpMode(m, btn) {
      state.mpMode = m;
      btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
    function setUpscaleMode(m, btn) {
      state.upscaleMode = m;
      btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }

    function renderVideoControls() {
      document.getElementById('videoMotionsGrid').innerHTML = VIDEO_MOTIONS.map(m => `
        <button class="sb-opt-btn ${state.videoMotion===m.id?'active':''}" onclick="selectVideoMotion('${m.id}',this)">${m.label}</button>
      `).join('');
      document.getElementById('ambientChips').innerHTML = AMBIENT_MOTIONS.map(a => `
        <button class="sb-chip-btn ${state.ambientSet.has(a)?'active':''}" style="font-size:10.5px;padding:4px 8px;" onclick="toggleAmbient('${a}',this)">${a}</button>
      `).join('');
      updateVideoPromptText();
    }
    function selectVideoMotion(id, btn) {
      state.videoMotion = id;
      btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateVideoPromptText();
    }
    function toggleAmbient(a, btn) {
      if (state.ambientSet.has(a)) { state.ambientSet.delete(a); btn.classList.remove('active'); }
      else { state.ambientSet.add(a); btn.classList.add('active'); }
      updateVideoPromptText();
    }
    function updateVideoPromptText() {
      const m = VIDEO_MOTIONS.find(x => x.id === state.videoMotion) || VIDEO_MOTIONS[0];
      const amb = Array.from(state.ambientSet).join(', ');
      document.getElementById('videoPromptOut').value =
        `Photorealistic architectural cinema shot. Camera motion: ${m.text}. Ambient life: ${amb || 'subtle natural atmosphere'}. 4K 24fps, physically accurate lighting, zero architectural warping.`;
    }
    function copyVideoPrompt() {
      navigator.clipboard.writeText(document.getElementById('videoPromptOut').value).then(() => showToast('បាន Copy Video Prompt រួចរាល់!', 'success'));
    }

    function readFileAsDataUrl(file, cb) {
      if (!file || !file.type.startsWith('image/')) return;
      const r = new FileReader();
      r.onload = () => cb(r.result);
      r.readAsDataURL(file);
    }
    function handleBaseUpload(file) { readFileAsDataUrl(file, (d) => setBaseImage(d)); }
    function handleConsRefUpload(file) {
      readFileAsDataUrl(file, (dataUrl) => {
        state.consRefImage = dataUrl;
        document.getElementById('consRefEmpty').style.display = 'none';
        const img = document.getElementById('consRefImg');
        img.src = dataUrl; img.style.display = 'block';
        showToast('បានបញ្ចូលរូបគំរូស្ទីល (Step 1)!', 'success');
      });
    }
    function useLatestAsConsRef() {
      const src = state.currentOutput || state.baseImage;
      if (!src) return showToast('មិនទាន់មានរូបភាពនៅឡើយទេ!', 'error');
      state.consRefImage = src;
      document.getElementById('consRefEmpty').style.display = 'none';
      const img = document.getElementById('consRefImg');
      img.src = src; img.style.display = 'block';
    }
    function setBaseImage(dataUrl) {
      state.baseImage = dataUrl;
      state.currentOutput = null;
      document.getElementById('baseEmptyHint').style.display = 'none';
      const thumb = document.getElementById('baseThumbImg');
      thumb.src = dataUrl; thumb.style.display = 'block';
      document.getElementById('baseRemoveBtn').style.display = 'block';
      document.getElementById('consTargetEmpty').style.display = 'none';
      const ct = document.getElementById('consTargetImg');
      ct.src = dataUrl; ct.style.display = 'block';

      document.getElementById('stageToolbar').classList.add('visible');
      document.getElementById('canvasStage').classList.add('has-image');
      document.getElementById('stageEmptyState').style.display = 'none';
      document.getElementById('comparatorBox').style.display = 'inline-flex';
      const beforeImg = document.getElementById('beforeImg');
      beforeImg.onload = () => { syncCanvasSizes(); renderSignage3D(); };
      beforeImg.src = dataUrl;
      document.getElementById('afterWrap').style.display = 'none';
      document.getElementById('sliderBar').style.display = 'none';
    }
    function clearBaseImage() {
      state.baseImage = null;
      state.currentOutput = null;
      document.getElementById('baseEmptyHint').style.display = 'flex';
      document.getElementById('baseThumbImg').style.display = 'none';
      document.getElementById('baseRemoveBtn').style.display = 'none';
      document.getElementById('stageToolbar').classList.remove('visible');
      document.getElementById('canvasStage').classList.remove('has-image');
      document.getElementById('stageEmptyState').style.display = 'flex';
      document.getElementById('comparatorBox').style.display = 'none';
    }
    function loadSampleVilla() {
      const url = getPresetImg('base_3d.webp');
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = img.naturalWidth; c.height = img.naturalHeight;
        c.getContext('2d').drawImage(img, 0, 0);
        try { setBaseImage(c.toDataURL('image/jpeg', 0.92)); }
        catch { setBaseImage(url); }
        showToast('បានផ្ទុកវីឡាគំរូរួចរាល់!', 'success');
      };
      img.onerror = () => { setBaseImage(url); };
      img.src = url;
    }
    function initDragDropAndPaste() {
      ['baseDropzone', 'stageEmptyState', 'canvasStage'].forEach(id => {
        const el = document.getElementById(id);
        el.addEventListener('dragover', (e) => { e.preventDefault(); el.classList.add('dragover'); });
        el.addEventListener('dragleave', () => el.classList.remove('dragover'));
        el.addEventListener('drop', (e) => {
          e.preventDefault(); el.classList.remove('dragover');
          if (e.dataTransfer.files && e.dataTransfer.files[0]) handleBaseUpload(e.dataTransfer.files[0]);
        });
      });
      window.addEventListener('paste', (e) => {
        const items = e.clipboardData?.items || [];
        for (const it of items) {
          if (it.type.startsWith('image/')) { handleBaseUpload(it.getAsFile()); break; }
        }
      });
    }

    function setViewMode(mode) {
      state.viewMode = mode;
      document.getElementById('viewSplitBtn').classList.toggle('active', mode === 'split');
      document.getElementById('viewAfterBtn').classList.toggle('active', mode === 'after');
      if (!state.currentOutput) return;
      const aw = document.getElementById('afterWrap');
      const sb = document.getElementById('sliderBar');
      aw.style.display = 'block';
      if (mode === 'after') {
        aw.style.clipPath = 'inset(0 0 0 0)';
        sb.style.display = 'none';
      } else {
        aw.style.clipPath = `inset(0 0 0 ${state.sliderPos}%)`;
        sb.style.display = 'block';
        sb.style.left = state.sliderPos + '%';
      }
    }
    function initComparatorDrag() {
      const bar = document.getElementById('sliderBar');
      const box = document.getElementById('comparatorBox');
      let dragging = false;
      const move = (clientX) => {
        const rect = box.getBoundingClientRect();
        state.sliderPos = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
        bar.style.left = state.sliderPos + '%';
        document.getElementById('afterWrap').style.clipPath = `inset(0 0 0 ${state.sliderPos}%)`;
      };
      bar.addEventListener('pointerdown', (e) => { dragging = true; bar.setPointerCapture(e.pointerId); });
      bar.addEventListener('pointermove', (e) => { if (dragging) move(e.clientX); });
      bar.addEventListener('pointerup', () => dragging = false);
    }
    function openZoomModal() {
      const src = state.currentOutput || state.baseImage;
      if (!src) return;
      state.zoomShowBefore = false;
      document.getElementById('zoomImg').src = src;
      openModal('zoomModal');
    }
    function toggleZoomBeforeAfter() {
      if (!state.baseImage || !state.currentOutput) return;
      state.zoomShowBefore = !state.zoomShowBefore;
      document.getElementById('zoomImg').src = state.zoomShowBefore ? state.baseImage : state.currentOutput;
    }
    function sendOutputToModule(mod) {
      if (state.currentOutput) setBaseImage(state.currentOutput);
      setModule(mod);
    }
    function toggleLoupe() {
      state.loupeActive = !state.loupeActive;
      document.getElementById('loupeToggleBtn').classList.toggle('active', state.loupeActive);
      document.getElementById('loupeLens').style.display = state.loupeActive ? 'block' : 'none';
    }
    function initLoupe() {
      const box = document.getElementById('comparatorBox');
      const lens = document.getElementById('loupeLens');
      box.addEventListener('mousemove', (e) => {
        if (!state.loupeActive) return;
        const src = state.currentOutput || state.baseImage;
        if (!src) return;
        const r = box.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        lens.style.display = 'block';
        lens.style.left = (x - 85) + 'px';
        lens.style.top = (y - 85) + 'px';
        lens.style.backgroundImage = `url("${src}")`;
        lens.style.backgroundSize = `${r.width * 3}px ${r.height * 3}px`;
        lens.style.backgroundPosition = `${-(x * 3 - 85)}px ${-(y * 3 - 85)}px`;
      });
      box.addEventListener('mouseleave', () => { lens.style.display = 'none'; });
    }

    function syncCanvasSizes() {
      const img = document.getElementById('beforeImg');
      if (!img || !img.clientWidth) return;
      ['drawCanvas', 'signCanvas'].forEach(id => {
        const c = document.getElementById(id);
        if (c.width !== img.clientWidth || c.height !== img.clientHeight) {
          c.width = img.clientWidth; c.height = img.clientHeight;
        }
      });
    }
    function setDrawTool(t, btn) {
      state.drawTool = t;
      ['toolBrush','toolRect','toolPoly','toolErase'].forEach(id => document.getElementById(id)?.classList.remove('active'));
      if (btn) btn.classList.add('active');
    }
    function startMasterPlanPoly() { state.drawTool = 'poly'; state.activeZone = 'A'; state.polyPts = []; showToast('ចុចលើរូបដើម្បីដាក់ចំណុចព្រំដែនក្រហម!', 'info'); }
    function clearDrawCanvas() {
      const c = document.getElementById('drawCanvas');
      c.getContext('2d').clearRect(0, 0, c.width, c.height);
      state.drawHistory = []; state.polyPts = [];
    }
    function undoDraw() {
      const c = document.getElementById('drawCanvas');
      const ctx = c.getContext('2d');
      state.drawHistory.pop();
      ctx.clearRect(0, 0, c.width, c.height);
      if (state.drawHistory.length) ctx.putImageData(state.drawHistory[state.drawHistory.length - 1], 0, 0);
    }
    function finishPolygon() {
      if (state.polyPts.length < 3) return;
      const c = document.getElementById('drawCanvas');
      const ctx = c.getContext('2d');
      const z = ZONES.find(x => x.id === state.activeZone) || ZONES[0];
      ctx.save();
      ctx.beginPath();
      state.polyPts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.closePath();
      ctx.fillStyle = z.color + '44'; ctx.strokeStyle = z.color; ctx.lineWidth = 3;
      ctx.fill(); ctx.stroke();
      ctx.restore();
      state.drawHistory.push(ctx.getImageData(0, 0, c.width, c.height));
      state.polyPts = [];
    }
    function initDrawCanvas() {
      const c = document.getElementById('drawCanvas');
      const ctx = c.getContext('2d');
      const range = document.getElementById('brushSizeRange');
      range.addEventListener('input', () => document.getElementById('brushSizeVal').textContent = range.value + 'px');
      let drawing = false, startX = 0, startY = 0, snap = null;
      const getPt = (e) => { const r = c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
      c.addEventListener('pointerdown', (e) => {
        syncCanvasSizes();
        const pt = getPt(e);
        const z = ZONES.find(x => x.id === state.activeZone) || ZONES[0];
        if (state.drawTool === 'poly') {
          state.polyPts.push(pt);
          ctx.fillStyle = z.color;
          ctx.beginPath(); ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2); ctx.fill();
          if (state.polyPts.length > 1) {
            const prev = state.polyPts[state.polyPts.length - 2];
            ctx.strokeStyle = z.color; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(pt.x, pt.y); ctx.stroke();
          }
          return;
        }
        drawing = true; startX = pt.x; startY = pt.y;
        snap = ctx.getImageData(0, 0, c.width, c.height);
        if (state.drawTool === 'brush' || state.drawTool === 'erase') { ctx.beginPath(); ctx.moveTo(pt.x, pt.y); }
      });
      c.addEventListener('pointermove', (e) => {
        if (!drawing) return;
        const pt = getPt(e);
        const z = ZONES.find(x => x.id === state.activeZone) || ZONES[0];
        const sz = parseInt(range.value, 10) || 28;
        if (state.drawTool === 'brush' || state.drawTool === 'erase') {
          ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = sz;
          ctx.globalCompositeOperation = state.drawTool === 'erase' ? 'destination-out' : 'source-over';
          ctx.strokeStyle = z.color + '88';
          ctx.lineTo(pt.x, pt.y); ctx.stroke();
        } else if (state.drawTool === 'rect') {
          ctx.putImageData(snap, 0, 0);
          ctx.globalCompositeOperation = 'source-over';
          ctx.fillStyle = z.color + '44'; ctx.strokeStyle = z.color; ctx.lineWidth = 2.5;
          ctx.fillRect(startX, startY, pt.x - startX, pt.y - startY);
          ctx.strokeRect(startX, startY, pt.x - startX, pt.y - startY);
        }
      });
      c.addEventListener('pointerup', () => {
        if (!drawing) return;
        drawing = false; ctx.globalCompositeOperation = 'source-over';
        state.drawHistory.push(ctx.getImageData(0, 0, c.width, c.height));
      });
      c.addEventListener('dblclick', () => { if (state.drawTool === 'poly') finishPolygon(); });
    }

    function applyPostProd() {
      const exp = document.getElementById('ppExposure').value;
      const con = document.getElementById('ppContrast').value;
      const sat = document.getElementById('ppSaturate').value;
      document.getElementById('valExp').textContent = exp + '%';
      document.getElementById('valCon').textContent = con + '%';
      document.getElementById('valSat').textContent = sat + '%';
      const f = `brightness(${exp}%) contrast(${con}%) saturate(${sat}%)`;
      document.getElementById('beforeImg').style.filter = f;
      document.getElementById('afterImg').style.filter = f;
    }
    function resetPostProd() {
      document.getElementById('ppExposure').value = 100;
      document.getElementById('ppContrast').value = 100;
      document.getElementById('ppSaturate').value = 100;
      applyPostProd();
    }
    function toggleSignage3D(on) {
      state.signEnabled = on;
      document.getElementById('signCanvas').classList.toggle('active', on && state.module === 'postprod');
      syncCanvasSizes();
      renderSignage3D();
    }
    const SIGN_STYLES = {
      horizon_gold: ['#fff7c2', '#f59e0b', '#78350f', 'rgba(251,191,36,0.75)'],
      royal_gold: ['#fef08a', '#eab308', '#713f12', 'rgba(250,204,21,0.7)'],
      rose_gold: ['#ffe4e6', '#fb7185', '#881337', 'rgba(251,113,133,0.65)'],
      black_ti: ['#94a3b8', '#1e293b', '#020617', 'rgba(255,255,255,0.45)'],
      steel: ['#f8fafc', '#94a3b8', '#334155', 'rgba(186,230,253,0.65)'],
      acrylic: ['#ffffff', '#e2e8f0', '#64748b', 'rgba(255,255,255,0.95)']
    };
    function drawSignageToCtx(ctx, w, h) {
      if (!state.signEnabled) return;
      const kh = document.getElementById('signTextKh').value || '';
      const en = document.getElementById('signTextEn').value || '';
      const mat = SIGN_STYLES[document.getElementById('signMat').value] || SIGN_STYLES.horizon_gold;
      const sz = parseInt(document.getElementById('signSize').value, 10) || 42;
      const depth = parseInt(document.getElementById('signDepth').value, 10) || 8;
      document.getElementById('valSignSize').textContent = sz + 'px';
      document.getElementById('valSignDepth').textContent = depth + 'px';
      const cx = w * state.signX, cy = h * state.signY;
      ctx.save();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.shadowColor = mat[3]; ctx.shadowBlur = 22;
      ctx.font = `800 ${sz}px "Kantumruy Pro", sans-serif`;
      for (let d = depth; d >= 1; d--) {
        ctx.fillStyle = mat[2];
        ctx.fillText(kh, cx + d * 0.6, cy + d * 0.8);
      }
      const grad = ctx.createLinearGradient(cx, cy - sz * 0.6, cx, cy + sz * 0.6);
      grad.addColorStop(0, mat[0]); grad.addColorStop(0.55, mat[1]); grad.addColorStop(1, mat[2]);
      ctx.fillStyle = grad;
      ctx.fillText(kh, cx, cy);
      if (en) {
        ctx.shadowBlur = 12;
        ctx.font = `700 ${Math.round(sz * 0.38)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillStyle = mat[0];
        ctx.fillText(en, cx, cy + sz * 0.82);
      }
      ctx.restore();
    }
    function renderSignage3D() {
      const c = document.getElementById('signCanvas');
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, c.width, c.height);
      drawSignageToCtx(ctx, c.width, c.height);
    }
    function initSignCanvas() {
      const c = document.getElementById('signCanvas');
      let dragging = false;
      c.addEventListener('pointerdown', (e) => { dragging = true; c.setPointerCapture(e.pointerId); });
      c.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const r = c.getBoundingClientRect();
        state.signX = Math.max(0.08, Math.min(0.92, (e.clientX - r.left) / r.width));
        state.signY = Math.max(0.08, Math.min(0.92, (e.clientY - r.top) / r.height));
        renderSignage3D();
      });
      c.addEventListener('pointerup', () => dragging = false);
    }

    function buildFullPrompt() {
      const userExtra = (document.getElementById('promptInput').value || '').trim();
      const N = [];
      if (state.module === 'render') {
        const preset = PRESETS_CATALOG.find(p => p.id === state.presetId);

        // 1. Render Style (EXACT Sombok AI optical photography directive!)
        const styleMap = {
          exterior: SB_ENGINE.re.PHOTOREALISTIC,
          '3d_render': SB_ENGINE.re.THREE_D_RENDER,
          interior: SB_ENGINE.re.INTERIOR_PHOTO
        };
        const renderStyleText = (!state.userTouchedRenderStyle && preset && preset.sbRenderStyle)
          ? preset.sbRenderStyle
          : (styleMap[state.renderStyle] || SB_ENGINE.re.PHOTOREALISTIC);
        if (renderStyleText) N.push(renderStyleText);

        // 2. Camera Perspective Lock (EXACT Sombok AI ie.DEFAULT!)
        if (state.cameraMode === 'lock') {
          const camLock = (preset && preset.sbCamera) ? preset.sbCamera : SB_ENGINE.ie.DEFAULT;
          if (camLock) N.push('Viewpoint: ' + camLock);
        } else {
          const camMap = {
            eye_level: 'Eye-Level architectural photography',
            low_hero: 'Low-Angle heroic upward architectural',
            drone_45: '45-degree aerial drone bird-eye',
            top_down: 'Top Down'
          };
          N.push('Viewpoint: Render from a ' + (camMap[state.cameraAngle] || state.cameraAngle) + ' perspective.');
        }

        // 3. Full Untruncated Sombok Preset Instructions (DNA)
        if (preset && preset.dna) N.push(preset.dna);

        // 4. Time of Day (EXACT Sombok AI q.* full photographic paragraph!)
        const timeMap = {
          none: '',
          morning: SB_ENGINE.q.MORNING,
          midday: SB_ENGINE.q.DAY,
          afternoon: SB_ENGINE.q.LATE_AFTERNOON,
          sunset: SB_ENGINE.q.GOLDEN_HOUR,
          overcast: SB_ENGINE.q.OVERCAST,
          blue_hour: SB_ENGINE.q.BLUE_HOUR,
          night: SB_ENGINE.q.NIGHT
        };
        const dayText = (!state.userTouchedTime && preset && preset.sbDay)
          ? preset.sbDay
          : (timeMap[state.timeOfDay] || '');
        if (dayText) N.push('Time: ' + dayText + '.');

        // 5. Weather Atmosphere (EXACT Sombok AI Xe.*)
        const weatherMap = {
          none: '',
          clear: SB_ENGINE.Xe.CLEAR_BLUE_SKY,
          after_rain: SB_ENGINE.Xe.AFTER_RAIN,
          partly_cloudy: SB_ENGINE.Xe.PARTLY_CLOUDY,
          mist: SB_ENGINE.Xe.FOGGY,
          light_rain: SB_ENGINE.Xe.LIGHT_RAIN
        };
        const weatherText = (!state.userTouchedWeather && preset && preset.sbWeather)
          ? preset.sbWeather
          : (weatherMap[state.weather] || '');
        if (weatherText) N.push('Atmosphere: ' + weatherText + '.');

        // 6. Wind Strength (EXACT Sombok AI Vt.*)
        if (state.wind === 'breeze') N.push(SB_ENGINE.Vt.LIGHT_BREEZE);
        else if (state.wind === 'windy') N.push(SB_ENGINE.Vt.STRONG_WIND);

        // 7. Lighting Control (EXACT Sombok AI J.WARM / NEUTRAL / COOL / OFF — 4200K CRI 90+ Fresnel Glass!)
        const lightMap = {
          warm: SB_ENGINE.J.WARM,
          neutral: SB_ENGINE.J.NEUTRAL,
          cool: SB_ENGINE.J.COOL
        };
        const lightText = (!state.userTouchedLight && preset && preset.sbLight)
          ? preset.sbLight
          : (lightMap[state.lightTone] || SB_ENGINE.J.WARM);
        if (lightText) N.push(lightText);

        // 8. Natural Light Direction (EXACT Sombok AI Oe.*)
        const dirMap = {
          front_window: SB_ENGINE.Oe.FRONT,
          left: SB_ENGINE.Oe.LEFT,
          right: SB_ENGINE.Oe.RIGHT
        };
        if (state.lightDir !== 'auto' && dirMap[state.lightDir]) {
          N.push('LIGHTING DIRECTION: ' + dirMap[state.lightDir]);
        }

        // 9. Fixtures (EXACT Sombok AI Ms / Ls / Ur — including preset defaults!)
        const useDownlight = state.lightFixtures.has('downlight') || (preset && preset.sbDownlight);
        const useCabLed = state.lightFixtures.has('cabinet_led') || (preset && preset.sbCabLed);
        const usePub = state.lightFixtures.has('pub_light') || (preset && preset.sbPubLight);
        const useProj = state.lightFixtures.has('projector');
        if (useDownlight) N.push(SB_ENGINE.Ms[state.lightTone] || SB_ENGINE.Ms.warm);
        if (useCabLed) N.push(SB_ENGINE.Ls[state.lightTone] || SB_ENGINE.Ls.warm);
        if (usePub) N.push(SB_ENGINE.Ur.PUB_LIGHT_ON);
        if (useProj) N.push(SB_ENGINE.Ur.PROJECTOR_LIGHT_ON);

        // 10. Post-FX (EXACT Sombok AI Nt DoF, It Motion Blur, yt Caustics!)
        const dofMap = { subtle: SB_ENGINE.Nt.SUBTLE, moderate: SB_ENGINE.Nt.MODERATE, strong: SB_ENGINE.Nt.STRONG };
        const motMap = { light: SB_ENGINE.It.LIGHT, medium: SB_ENGINE.It.MEDIUM, heavy: SB_ENGINE.It.HEAVY };
        const cauMap = { light: SB_ENGINE.yt.LIGHT_CAUSTIC, medium: SB_ENGINE.yt.DARK_BLUE_CAUSTIC, strong: SB_ENGINE.yt.DEEP_EMERALD_CAUSTIC };
        if (dofMap[state.postFx.dof]) N.push(dofMap[state.postFx.dof]);
        if (motMap[state.postFx.motion]) N.push(motMap[state.postFx.motion]);
        else if (preset && preset.sbMotion && preset.sbMotion !== 'None') N.push(preset.sbMotion);
        if (cauMap[state.postFx.caustics]) N.push(cauMap[state.postFx.caustics]);

        // 11. Site Context (EXACT Sombok AI Setting: W.* — preserves preset's native Cambodian/Borey/Interior site!)
        const sc = SITE_CONTEXTS.find(x => x.id === state.siteContext);
        const siteText = (state.userTouchedSite && sc && sc.prompt)
          ? sc.prompt
          : (!state.userTouchedSite && preset && preset.sbSite && preset.sbSite !== 'None' ? preset.sbSite : '');
        if (siteText) N.push('Setting: ' + siteText + '.');

        // 12. Add Objects + Preset native vehicles/objects
        const objs = [];
        if (preset && preset.sbObjects && preset.sbObjects.length) objs.push(...preset.sbObjects);
        if (preset && preset.sbCars && preset.sbCars.length) objs.push(...preset.sbCars);
        if (state.peopleCount === 'few') objs.push('2-3 natural scale people walking casually');
        else if (state.peopleCount === 'lively') objs.push('lively natural pedestrians');
        if (state.objects.size) {
          for (const id of state.objects) {
            const o = SCENE_OBJECTS.find(x => x.id === id);
            if (o) objs.push(o.prompt);
          }
        }
        if (objs.length) N.push('Add objects: ' + objs.join(', ') + '.');

        // 13. User Request Modifiers
        if (userExtra) N.push('User Request Modifiers: ' + userExtra);
      } else if (state.module === 'consistency') {
        N.push(SB_ENGINE.re.PHOTOREALISTIC);
        N.push('ARCHITECTURAL CONSISTENCY (' + state.consMode + '): Render Image 2 (target 3D view) matching 100% of the exact materials, color grading, sky lighting, foliage, and architectural mood of Image 1 (style reference), while strictly preserving Image 2 geometry and perspective 1:1.');
        const n = (document.getElementById('consNote').value || '').trim();
        if (n) N.push('User Request Modifiers: ' + n);
      } else if (state.module === 'editor') {
        const activeZ = ZONES.filter(z => z.prompt.trim()).map(z => `${z.name}: ${z.prompt.trim()}`);
        N.push(SB_ENGINE.re.PHOTOREALISTIC);
        N.push('5-ZONE ARCHITECTURAL INPAINTING: Image 1 is the clean original; Image 2 shows colored zone masks. Edit ONLY inside the colored mask regions as instructed, keeping everything outside 100% untouched.');
        N.push(activeZ.length ? activeZ.join(' | ') : 'Enhance photorealistic PBR materials inside the marked areas.');
      } else if (state.module === 'renovation') {
        const rm = RENO_MODES.find(x => x.id === state.renoMode) || RENO_MODES[0];
        N.push(SB_ENGINE.re.PHOTOREALISTIC);
        N.push(rm.prompt);
        const rp = (document.getElementById('renoPrompt').value || '').trim();
        if (rp) N.push('User Request Modifiers: ' + rp);
      } else if (state.module === 'masterplan') {
        N.push(SB_ENGINE.re.PHOTOREALISTIC);
        N.push('AERIAL MASTER PLAN INTEGRATION (' + state.mpMode + '): Transform the site inside the red boundary polygon into an ultra-realistic aerial drone masterplan photograph seamlessly blended into surrounding Cambodian roads, greenery, and waterways.');
        const mp = (document.getElementById('mpPrompt').value || '').trim();
        if (mp) N.push('User Request Modifiers: ' + mp);
      } else if (state.module === 'upscale') {
        N.push(SB_ENGINE.re.PHOTOREALISTIC);
        N.push('4K PBR ARCHITECTURAL UPSCALE (' + state.upscaleMode + '): Enhance micro-textures of stone, concrete, wood grain, glass reflections, and foliage to razor-sharp 4K architectural photography with zero geometry alteration.');
      } else if (state.module === 'video') {
        N.push(document.getElementById('videoPromptOut').value);
      }

      // Exact Sombok AI negative prompt format (`  Avoid : ...`)
      return N.filter(Boolean).join(' ') + '  Avoid : ' + ANTI_CGI_NEGATIVE;
    }

    // callGeminiImage is provided inline in HTML for Gemini Canvas auto-key injection

    function composeMaskOverlay() {
      const img = document.getElementById('beforeImg');
      const draw = document.getElementById('drawCanvas');
      const c = document.createElement('canvas');
      c.width = img.naturalWidth || draw.width;
      c.height = img.naturalHeight || draw.height;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, c.width, c.height);
      ctx.drawImage(draw, 0, 0, c.width, c.height);
      return c.toDataURL('image/png');
    }

    async function executeCurrentModule() {
      if (state.module === 'postprod') return downloadCurrentResult();
      if (!state.baseImage) return showToast('សូមជ្រើសរើសរូបភាព 3D ជាមុនសិន!', 'error');
      if (state.isRendering) return;

      state.isRendering = true;
      const btn = document.getElementById('primaryRenderBtn');
      btn.disabled = true;
      document.getElementById('stageLoader').classList.add('active');

      const prompt = buildFullPrompt();
      const imgs = [];
      if (state.module === 'consistency') {
        if (!state.consRefImage) {
          state.isRendering = false; btn.disabled = false;
          document.getElementById('stageLoader').classList.remove('active');
          return showToast('សូមដាក់រូបគំរូស្ទីល (Step 1) ជាមុនសិន!', 'error');
        }
        imgs.push(state.consRefImage, state.baseImage);
      } else if (state.module === 'editor' || state.module === 'masterplan') {
        imgs.push(state.baseImage, composeMaskOverlay());
      } else {
        imgs.push(state.baseImage);
      }

      const total = state.module === 'render' ? state.imageCount : 1;
      try {
        for (let i = 1; i <= total; i++) {
          document.getElementById('loaderTitle').textContent = total > 1
            ? `កំពុង Render រូបទី ${i} / ${total} (4K PBR)...`
            : 'កំពុង Render ស្ថាបត្យកម្ម 4K...';
          const outUrl = await window.callGeminiImage(prompt, imgs);
          applyRenderOutput(outUrl);
        }
        showToast(`Render បានជោគជ័យ (${total} រូប · ${state.lastUsedModel || 'Gemini'})!`, 'success');
      } catch (err) {
        showToast('កំហុស Render: ' + err.message, 'error');
      } finally {
        state.isRendering = false;
        btn.disabled = false;
        document.getElementById('stageLoader').classList.remove('active');
      }
    }

    function applyRenderOutput(url) {
      state.currentOutput = url;
      document.getElementById('afterImg').src = url;
      setViewMode(state.viewMode);
      state.history.unshift({ url, ts: new Date().toLocaleTimeString() });
      renderHistoryBar();
    }

    function renderHistoryBar() {
      const bar = document.getElementById('historyBar');
      bar.classList.toggle('visible', state.history.length > 0);
      if (!state.history.length) return;
      bar.innerHTML = state.history.map((h, i) => `
        <div class="sb-hist-thumb ${h.url === state.currentOutput ? 'active' : ''}" onclick="selectHistory(${i})" title="Render #${state.history.length - i} (${h.ts})">
          <img src="${h.url}" alt="History" />
        </div>
      `).join('');
    }
    function selectHistory(idx) {
      const h = state.history[idx];
      if (!h) return;
      state.currentOutput = h.url;
      document.getElementById('afterImg').src = h.url;
      setViewMode(state.viewMode);
      renderHistoryBar();
    }

    function downloadCurrentResult() {
      const src = state.currentOutput || state.baseImage;
      if (!src) return showToast('មិនទាន់មានរូបភាពសម្រាប់ទាញយកទេ!', 'error');
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = img.naturalWidth; c.height = img.naturalHeight;
        const ctx = c.getContext('2d');
        const exp = document.getElementById('ppExposure').value;
        const con = document.getElementById('ppContrast').value;
        const sat = document.getElementById('ppSaturate').value;
        ctx.filter = `brightness(${exp}%) contrast(${con}%) saturate(${sat}%)`;
        ctx.drawImage(img, 0, 0);
        ctx.filter = 'none';
        if (state.signEnabled) drawSignageToCtx(ctx, c.width, c.height);

        const finish = () => {
          const a = document.createElement('a');
          a.href = c.toDataURL('image/png');
          a.download = `SAL_AI_STUDIO_V4_${Date.now()}.png`;
          document.body.appendChild(a); a.click(); a.remove();
          showToast('បានទាញយករូបភាព Full Resolution រួចរាល់!', 'success');
        };

        if (document.getElementById('watermarkToggle').checked) {
          const logoImg = new Image();
          logoImg.crossOrigin = 'anonymous';
          logoImg.onload = () => {
            const pad = Math.max(16, Math.round(c.width * 0.018));
            const h = Math.max(30, Math.round(c.height * 0.042));
            const txt = 'SAL AI STUDIO V4';
            ctx.font = `700 ${Math.round(h * 0.48)}px "Plus Jakarta Sans", sans-serif`;
            const w = h + ctx.measureText(txt).width + pad;
            const bx = c.width - w - pad, by = c.height - h - pad;
            ctx.fillStyle = 'rgba(9,10,14,0.72)';
            ctx.fillRect(bx, by, w, h);
            ctx.drawImage(logoImg, bx + h * 0.14, by + h * 0.14, h * 0.72, h * 0.72);
            ctx.fillStyle = '#fafafa';
            ctx.fillText(txt, bx + h * 0.96, by + h * 0.66);
            finish();
          };
          logoImg.onerror = finish;
          logoImg.src = LOGO_DATA_URI;
        } else finish();
      };
      img.onerror = () => {
        const a = document.createElement('a'); a.href = src; a.download = `SAL_AI_STUDIO_V4_${Date.now()}.png`;
        document.body.appendChild(a); a.click(); a.remove();
      };
      img.src = src;
    }

    const I18N = {
      kh: { settingsLabel: 'ការកំណត់', baseImage: 'រូបភាពមូលដ្ឋាន', selectImage: 'ជ្រើសរើសរូបភាព', addInstructions: 'ការណែនាំបន្ថែម', renderStyle: 'រចនាប័ទ្ម RENDER', numImages: 'ចំនួនរូបភាព', rightSettings: 'ការកំណត់', cameraControl: 'គ្រប់គ្រងកាមេរ៉ា', environment: 'បរិស្ថាន', timeOfDay: 'ពេលវេលា', weather: 'អាកាសធាតុ', wind: 'កម្លាំងខ្យល់', lighting: 'ពន្លឺ', addObjects: 'បន្ថែមវត្ថុ', siteContext: 'បរិបទទីតាំង' },
      en: { settingsLabel: 'Settings', baseImage: 'Base Image', selectImage: 'Select Image', addInstructions: 'Additional Prompt', renderStyle: 'RENDER STYLE', numImages: 'Number of Images', rightSettings: 'Settings', cameraControl: 'Camera Control', environment: 'Environment', timeOfDay: 'Time of Day', weather: 'Weather', wind: 'Wind Strength', lighting: 'Lighting', addObjects: 'Add Objects', siteContext: 'Site Context' }
    };
    function setLang(lang) {
      state.lang = lang;
      document.getElementById('langEnBtn').classList.toggle('active', lang === 'en');
      document.getElementById('langKhBtn').classList.toggle('active', lang === 'kh');
      const dict = I18N[lang] || I18N.kh;
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const k = el.getAttribute('data-i18n');
        if (dict[k]) el.textContent = dict[k];
      });
    }
