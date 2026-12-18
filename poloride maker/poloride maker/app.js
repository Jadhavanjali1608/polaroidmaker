/* ===================================================================
   POLAROID MAKER & AESTHETIC COLLAGE STUDIO
   Gen-Z Pinterest Aesthetic Edition — Canvas Engine & Prototype Logic
   =================================================================== */

(function () {
  'use strict';

  // Available Stickers per Category
  const STICKER_DATA = {
    cute: ['🎀', '🧸', '💗', '✨', '🐻', '🌷', '🍰', '💌', '🍓', '🍒', '🫧', '🪞'],
    genz: ['💅', '🫶', '😭', '🤍', '💋', '⭐', '🪩', '🦋', '⚡', '🗝️', '🖤', '🔥'],
    travel: ['✈️', '🌍', '☀️', '🌊', '🗺️', '🌴', '🐚', '📸', '🚗', '⛺', '🌅', '🕶️'],
    scrapbook: ['🏷️', '📌', '🌸', '🌼', '🌟', '✂️', '🎀', '📜', '🧵', '🧷', '🔖', '🌿'],
    retro: ['📼', '📻', '💿', '🛹', '✌️', '🕶️', '🎞️', '🌻', '☕', '🎟️', '🕯️', '🪄']
  };

  // Preset Configurations for Single Polaroid
  const POLAROID_PRESETS = {
    'vintage-girl': { filter: 'vintage-film', frame: 'frame-cream', font: 'font-handwritten', caption: 'vintage soul 🌾', brightness: 104, contrast: 98, washi: true },
    'coquette': { filter: 'soft-pink', frame: 'frame-pink', font: 'font-handwritten', caption: 'little moments 🎀', brightness: 108, contrast: 96, washi: false },
    'film-diary': { filter: 'golden-hour', frame: 'frame-scrapbook', font: 'font-serif', caption: 'core memory 🎞️', brightness: 102, contrast: 105, washi: true },
    'sunset-lover': { filter: 'retro-sunset', frame: 'frame-classic', font: 'font-sans', caption: 'the long way home 🌅', brightness: 100, contrast: 110, washi: false },
    'soft-life': { filter: 'dreamy-fade', frame: 'frame-cream', font: 'font-serif', caption: 'soft days ☁️', brightness: 110, contrast: 92, washi: false }
  };

  const RANDOM_CAPTIONS = [
    'the long way home — \'24',
    'little moments 💗',
    'main character energy ✨',
    'core memory 🫶',
    'just us 🎞️',
    'golden days ☀️',
    'wish you were here 💌',
    'soft life & sweet tea ☁️',
    'pov: purest happiness 🌷',
    'made to last forever 🧸'
  ];

  // Sample Photos Catalog
  const SAMPLE_IMAGES = [
    { id: 'roadtrip', name: 'Roadtrip Highway', src: 'assets/sample_roadtrip.jpg' },
    { id: 'cafe', name: 'Parisian Cafe', src: 'assets/sample_cafe.jpg' },
    { id: 'friends', name: 'Picnic Besties', src: 'assets/sample_friends.jpg' },
    { id: 'sunset', name: 'Beach Sunset', src: 'assets/sample_sunset.jpg' },
    { id: 'flower', name: 'Garden Roses', src: 'assets/sample_flower.jpg' }
  ];

  // ===================================================================
  // 12 AESTHETIC COLLAGE TEMPLATES DEFINITIONS
  // ===================================================================
  const COLLAGE_TEMPLATES = [
    {
      id: 'pinterest-memories',
      name: 'Pinterest Memories',
      emoji: '🌸',
      category: 'vintage',
      tags: ['VINTAGE', 'SCRAPBOOK'],
      desc: 'Elegant cream frame with 6 masonry photo slots, soft shadows, and delicate floral accents.',
      slotsCount: 6,
      frameMaterial: 'natural-oak',
      bgColor: '#FAF7F2',
      title: 'Our Favorite Moments',
      subtitle: 'PINTEREST MEMORIES • 2026',
      titleFont: 'serif',
      layout: [
        { x: 5, y: 5, w: 42, h: 42 },
        { x: 53, y: 5, w: 42, h: 26 },
        { x: 53, y: 35, w: 42, h: 32 },
        { x: 5, y: 51, w: 42, h: 28 },
        { x: 5, y: 83, w: 42, h: 12 },
        { x: 53, y: 71, w: 42, h: 24 }
      ]
    },
    {
      id: 'vintage-film-wall',
      name: 'Vintage Film Wall',
      emoji: '🎞️',
      category: 'vintage',
      tags: ['VINTAGE'],
      desc: 'Multiple photographs arranged like retro 35mm film prints with warm nostalgic tones.',
      slotsCount: 5,
      frameMaterial: 'scrapbook-kraft',
      bgColor: '#F4EFE6',
      title: '35mm Film Archives',
      subtitle: 'KODAK PORTRA • FILM DIARY',
      titleFont: 'hand',
      layout: [
        { x: 6, y: 6, w: 41, h: 38 },
        { x: 53, y: 6, w: 41, h: 38 },
        { x: 6, y: 48, w: 26, h: 34 },
        { x: 37, y: 48, w: 26, h: 34 },
        { x: 68, y: 48, w: 26, h: 34 }
      ]
    },
    {
      id: 'coquette-collage',
      name: 'Coquette Collage',
      emoji: '🎀',
      category: 'cute',
      tags: ['CUTE', 'COQUETTE'],
      desc: 'Blush pink frame with 4 photo slots, satin ribbons, tiny hearts, and delicate bows.',
      slotsCount: 4,
      frameMaterial: 'coquette-blush',
      bgColor: '#FCEEF1',
      title: 'pure sweetness 🎀',
      subtitle: 'LITTLE TREASURES • WITH LOVE',
      titleFont: 'hand',
      layout: [
        { x: 8, y: 8, w: 38, h: 38 },
        { x: 54, y: 8, w: 38, h: 38 },
        { x: 8, y: 50, w: 38, h: 38 },
        { x: 54, y: 50, w: 38, h: 38 }
      ]
    },
    {
      id: 'minimal-gallery',
      name: 'Minimal Gallery Wall',
      emoji: '🤎',
      category: 'minimal',
      tags: ['MINIMAL'],
      desc: 'Thin wooden or black frame with 9 neatly arranged square photographs and a clean background.',
      slotsCount: 9,
      frameMaterial: 'modern-black',
      bgColor: '#FFFFFF',
      title: 'The Quiet Collection',
      subtitle: 'STUDIO GALLERY • NO. 09',
      titleFont: 'sans',
      layout: [
        { x: 6, y: 6, w: 26, h: 26 },
        { x: 37, y: 6, w: 26, h: 26 },
        { x: 68, y: 6, w: 26, h: 26 },
        { x: 6, y: 35, w: 26, h: 26 },
        { x: 37, y: 35, w: 26, h: 26 },
        { x: 68, y: 35, w: 26, h: 26 },
        { x: 6, y: 64, w: 26, h: 26 },
        { x: 37, y: 64, w: 26, h: 26 },
        { x: 68, y: 64, w: 26, h: 26 }
      ]
    },
    {
      id: 'scrapbook-memories',
      name: 'Scrapbook Memories',
      emoji: '💌',
      category: 'scrapbook',
      tags: ['SCRAPBOOK'],
      desc: 'Layered-looking photo prints, paper textures, washi tape, and cute doodle stickers.',
      slotsCount: 5,
      frameMaterial: 'scrapbook-kraft',
      bgColor: '#FAF7EE',
      title: 'our scrapbook diary',
      subtitle: 'TORN EDGES & WASHI TAPE',
      titleFont: 'hand',
      layout: [
        { x: 8, y: 6, w: 48, h: 42, tilt: -2 },
        { x: 52, y: 12, w: 40, h: 36, tilt: 3 },
        { x: 6, y: 52, w: 38, h: 36, tilt: 2 },
        { x: 48, y: 52, w: 46, h: 38, tilt: -1.5 },
        { x: 26, y: 40, w: 48, h: 24, tilt: 0 }
      ]
    },
    {
      id: 'bff-forever',
      name: 'Best Friends Forever',
      emoji: '🫶',
      category: 'friends',
      tags: ['FRIENDS', 'CUTE'],
      desc: 'Multiple photo slots, friendship heart badges, playful captions, and sweetest memories.',
      slotsCount: 6,
      frameMaterial: 'coquette-blush',
      bgColor: '#FDF4F6',
      title: 'partners in crime 🫶',
      subtitle: 'BEST FRIENDS FOREVER • \'26',
      titleFont: 'hand',
      layout: [
        { x: 6, y: 6, w: 41, h: 36 },
        { x: 53, y: 6, w: 41, h: 36 },
        { x: 6, y: 46, w: 26, h: 38 },
        { x: 37, y: 46, w: 26, h: 38 },
        { x: 68, y: 46, w: 26, h: 38 },
        { x: 20, y: 88, w: 60, h: 8 }
      ]
    },
    {
      id: 'travel-diary',
      name: 'Travel Diary',
      emoji: '🌅',
      category: 'travel',
      tags: ['TRAVEL'],
      desc: 'Travel snapshots arranged in a balanced grid with postage stamps and location labels.',
      slotsCount: 5,
      frameMaterial: 'natural-oak',
      bgColor: '#F4EFE6',
      title: 'wanderlust days ✈️',
      subtitle: 'PASSPORT TO PARADISE • 2026',
      titleFont: 'serif',
      layout: [
        { x: 6, y: 6, w: 56, h: 46 },
        { x: 66, y: 6, w: 28, h: 46 },
        { x: 6, y: 56, w: 26, h: 34 },
        { x: 36, y: 56, w: 26, h: 34 },
        { x: 66, y: 56, w: 28, h: 34 }
      ]
    },
    {
      id: 'soft-sage',
      name: 'Soft Sage Collage',
      emoji: '🌿',
      category: 'minimal',
      tags: ['MINIMAL', 'VINTAGE'],
      desc: 'Muted sage-green borders, botanical details, and a natural calming aesthetic.',
      slotsCount: 6,
      frameMaterial: 'vintage-cream',
      bgColor: '#EBF2EB',
      title: 'Botanical Calm 🌿',
      subtitle: 'EARTH & LIGHT • NO. 04',
      titleFont: 'serif',
      layout: [
        { x: 6, y: 6, w: 41, h: 26 },
        { x: 53, y: 6, w: 41, h: 26 },
        { x: 6, y: 36, w: 41, h: 26 },
        { x: 53, y: 36, w: 41, h: 26 },
        { x: 6, y: 66, w: 41, h: 26 },
        { x: 53, y: 66, w: 41, h: 26 }
      ]
    },
    {
      id: 'classic-black',
      name: 'Classic Black Frame',
      emoji: '🖤',
      category: 'minimal',
      tags: ['MINIMAL'],
      desc: 'Sophisticated museum-grade black frame with generous white mat spacing for 8 photos.',
      slotsCount: 8,
      frameMaterial: 'modern-black',
      bgColor: '#FFFFFF',
      title: 'Monochrome & Light',
      subtitle: 'FINE ART EXHIBITION • 2026',
      titleFont: 'serif',
      layout: [
        { x: 6, y: 6, w: 41, h: 40 },
        { x: 53, y: 6, w: 18, h: 18 },
        { x: 76, y: 6, w: 18, h: 18 },
        { x: 53, y: 28, w: 18, h: 18 },
        { x: 76, y: 28, w: 18, h: 18 },
        { x: 6, y: 52, w: 26, h: 36 },
        { x: 37, y: 52, w: 26, h: 36 },
        { x: 68, y: 52, w: 26, h: 36 }
      ]
    },
    {
      id: 'dreamy-polaroids',
      name: 'Dreamy Polaroid Wall',
      emoji: '☁️',
      category: 'scrapbook',
      tags: ['SCRAPBOOK', 'VINTAGE'],
      desc: 'Multiple individual tilted Polaroid photos arranged together with soft shadows and notes.',
      slotsCount: 6,
      frameMaterial: 'vintage-cream',
      bgColor: '#F8F5EE',
      title: 'our instant memories',
      subtitle: 'CAUGHT ON FILM • 2026',
      titleFont: 'hand',
      layout: [
        { x: 6, y: 6, w: 38, h: 38, isPolaroid: true, tilt: -3 },
        { x: 54, y: 6, w: 38, h: 38, isPolaroid: true, tilt: 2.5 },
        { x: 6, y: 48, w: 38, h: 38, isPolaroid: true, tilt: 1.8 },
        { x: 54, y: 48, w: 38, h: 38, isPolaroid: true, tilt: -2.2 },
        { x: 18, y: 32, w: 30, h: 28, isPolaroid: true, tilt: 0 },
        { x: 52, y: 32, w: 30, h: 28, isPolaroid: true, tilt: 3 }
      ]
    },
    {
      id: 'heart-collage',
      name: 'Heart Photo Collage',
      emoji: '💗',
      category: 'cute',
      tags: ['CUTE', 'FRIENDS'],
      desc: 'Photos arranged in a sweet heart-inspired composition inside a simple outer frame.',
      slotsCount: 9,
      frameMaterial: 'coquette-blush',
      bgColor: '#FAF4F6',
      title: 'from the heart 💗',
      subtitle: 'SURROUNDED BY LOVE • \'26',
      titleFont: 'hand',
      layout: [
        { x: 22, y: 6, w: 24, h: 24 },
        { x: 54, y: 6, w: 24, h: 24 },
        { x: 6, y: 34, w: 24, h: 24 },
        { x: 38, y: 34, w: 24, h: 24 },
        { x: 70, y: 34, w: 24, h: 24 },
        { x: 22, y: 62, w: 24, h: 24 },
        { x: 54, y: 62, w: 24, h: 24 },
        { x: 38, y: 76, w: 24, h: 18 },
        { x: 38, y: 20, w: 24, h: 10 }
      ]
    },
    {
      id: 'y2k-memory',
      name: 'Y2K Memory Board',
      emoji: '✨',
      category: 'cute',
      tags: ['CUTE', 'SCRAPBOOK'],
      desc: 'Playful retro details, stars, sparkles, and colorful photo arrangements.',
      slotsCount: 5,
      frameMaterial: 'vintage-cream',
      bgColor: '#F0EAF8',
      title: 'main character energy ✨',
      subtitle: 'Y2K DIGITAL MEMORIES',
      titleFont: 'sans',
      layout: [
        { x: 6, y: 6, w: 46, h: 44, tilt: -1 },
        { x: 56, y: 8, w: 38, h: 36, tilt: 2 },
        { x: 6, y: 54, w: 38, h: 38, tilt: 1 },
        { x: 48, y: 48, w: 46, h: 44, tilt: -2 },
        { x: 30, y: 36, w: 40, h: 26, tilt: 0 }
      ]
    }
  ];

  // ===================================================================
  // APPLICATION STATE
  // ===================================================================
  const state = {
    appMode: 'polaroid', // 'polaroid' or 'collage'
    currentScreen: 'screen-welcome',

    // Polaroid State
    imageLoaded: false,
    imageElement: null,
    activeFilter: 'original',
    filterIntensity: 100,
    brightness: 100,
    contrast: 100,
    rotation: 0,
    imageFit: 'cover',
    frameStyle: 'frame-classic',
    showWashiTape: false,
    tiltActive: true,
    captionText: 'the long way home — \'24',
    captionFont: 'font-handwritten',
    captionColor: '#2D231E',
    captionAlign: 'center',
    showDate: true,
    dateText: '23 OCT 2026',
    exportFormat: 'png',
    favoriteFilters: new Set(['golden-hour', 'vintage-film']),
    stickers: [],
    selectedStickerId: null,
    historyStack: [],
    historyIndex: -1,
    isComparing: false,

    // Collage State
    activeCollageTemplateId: 'pinterest-memories',
    collageCategoryFilter: 'all',
    collageSearchQuery: '',
    collageSlotImages: {}, // slotIndex -> HTMLImageElement
    selectedCollageSlotIdx: 0,
    collageFrameMaterial: 'natural-oak',
    collageGap: 12,
    collageMatPadding: 24,
    collageCornerRadius: 6,
    collageBgColor: '#FAF7F2',
    collageTitle: 'Our Favorite Moments',
    collageSubtitle: 'PINTEREST MEMORIES • 2026',
    collageTitleFont: 'serif',
    collageShowTitle: true,
    collageShowFlowers: true,
    collageShowBows: false,
    collageShowWashi: true,
    collageShowStamps: false,
    collageExportFormat: 'png'
  };

  // Image cache
  const loadedSampleCache = {};

  // Preload sample images
  function preloadSampleImages() {
    SAMPLE_IMAGES.forEach(s => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => { loadedSampleCache[s.id] = img; };
      img.src = s.src;
    });
  }

  // ===================================================================
  // DOM REFERENCES
  // ===================================================================
  let DOM = {};

  function cacheDOM() {
    DOM = {
      // Nav & Mode
      btnModeSingle: document.getElementById('btn-mode-single'),
      btnModeCollage: document.getElementById('btn-mode-collage'),
      polaroidNavJourney: document.getElementById('polaroid-nav-journey'),
      collageNavJourney: document.getElementById('collage-nav-journey'),
      stepWelcome: document.getElementById('step-btn-welcome'),
      stepEditor: document.getElementById('step-btn-editor'),
      stepPreview: document.getElementById('step-btn-preview'),
      cstepGallery: document.getElementById('cstep-btn-gallery'),
      cstepEditor: document.getElementById('cstep-btn-editor'),
      cstepPreview: document.getElementById('cstep-btn-preview'),
      themeMenuBtn: document.getElementById('theme-menu-btn'),
      themeMenu: document.getElementById('theme-menu'),
      currentThemeName: document.getElementById('current-theme-name'),
      navTrySampleBtn: document.getElementById('nav-try-sample-btn'),
      navPreviewBtn: document.getElementById('nav-preview-btn'),

      // Screens
      screenWelcome: document.getElementById('screen-welcome'),
      screenEditor: document.getElementById('screen-editor'),
      screenPreview: document.getElementById('screen-preview'),
      screenCollageGallery: document.getElementById('screen-collage-gallery'),
      screenCollageEditor: document.getElementById('screen-collage-editor'),
      screenCollagePreview: document.getElementById('screen-collage-preview'),

      // Welcome Screen
      fileInput: document.getElementById('file-input'),
      collageSlotFileInput: document.getElementById('collage-slot-file-input'),
      welcomeDropzone: document.getElementById('welcome-dropzone'),
      btnChoosePhoto: document.getElementById('btn-choose-photo'),
      btnTrySampleHero: document.getElementById('btn-try-sample-hero'),
      btnWelcomeToCollages: document.getElementById('btn-welcome-to-collages'),
      bannerExploreCollages: document.getElementById('banner-explore-collages'),

      // Polaroid Editor
      tabButtons: document.querySelectorAll('.panel-tab'),
      tabPanes: document.querySelectorAll('.tab-pane'),
      presetCards: document.querySelectorAll('.preset-card'),
      btnRandomizeVibe: document.getElementById('btn-randomize-vibe'),
      filtersGallery: document.getElementById('filters-gallery'),
      filterItems: document.querySelectorAll('.filter-item'),
      sliderFilterIntensity: document.getElementById('filter-intensity'),
      valFilterIntensity: document.getElementById('filter-intensity-val'),
      btnResetFilter: document.getElementById('btn-reset-filter'),
      stickerCatPills: document.querySelectorAll('.scat-pill'),
      stickersGrid: document.getElementById('stickers-grid'),
      stickersCanvasLayer: document.getElementById('stickers-canvas-layer'),
      activeStickerControls: document.getElementById('active-sticker-controls'),
      stickerSizeSlider: document.getElementById('sticker-size-slider'),
      stickerRotSlider: document.getElementById('sticker-rot-slider'),
      btnDeleteSelectedSticker: document.getElementById('btn-delete-selected-sticker'),
      btnClearStickers: document.getElementById('btn-clear-stickers'),
      captionInput: document.getElementById('caption-input'),
      captionCharCount: document.getElementById('caption-char-count'),
      btnRandomCaption: document.getElementById('btn-random-caption'),
      suggestionChips: document.querySelectorAll('.chip-caption'),
      fontPills: document.querySelectorAll('.font-pill'),
      swatchBtns: document.querySelectorAll('.swatch-btn'),
      alignBtns: document.querySelectorAll('.align-btn'),
      toggleDate: document.getElementById('toggle-date'),
      customDateInput: document.getElementById('custom-date-input'),
      mainPhotoCanvas: document.getElementById('main-photo-canvas'),
      polaroidCanvasItem: document.getElementById('polaroid-canvas-item'),
      polaroidCard: document.getElementById('polaroid-card'),
      washiTapeAccent: document.getElementById('washi-tape-accent'),
      canvasCaptionText: document.getElementById('canvas-caption-text'),
      canvasDateStamp: document.getElementById('canvas-date-stamp'),
      btnToggleTilt: document.getElementById('btn-toggle-tilt'),
      tiltStatus: document.getElementById('tilt-status'),
      sliderBrightness: document.getElementById('slider-brightness'),
      valBrightness: document.getElementById('val-brightness'),
      sliderContrast: document.getElementById('slider-contrast'),
      valContrast: document.getElementById('val-contrast'),
      btnRotateLeft: document.getElementById('btn-rotate-left'),
      btnRotateRight: document.getElementById('btn-rotate-right'),
      frameCards: document.querySelectorAll('.frame-card'),
      btnFitFill: document.getElementById('btn-fit-fill'),
      btnFitContain: document.getElementById('btn-fit-contain'),
      btnChangePhoto: document.getElementById('btn-change-photo'),
      btnResetEdits: document.getElementById('btn-reset-edits'),
      btnGotoPreview: document.getElementById('btn-goto-preview'),
      btnUndo: document.getElementById('btn-undo'),
      btnRedo: document.getElementById('btn-redo'),
      btnResetEverything: document.getElementById('btn-reset-everything'),
      btnBeforeAfter: document.getElementById('btn-before-after'),
      btnQuickPreview: document.getElementById('btn-quick-preview'),

      // Polaroid Preview
      finalExportCanvas: document.getElementById('final-export-canvas'),
      summaryFilter: document.getElementById('summary-filter'),
      summaryFrame: document.getElementById('summary-frame'),
      summaryCaption: document.getElementById('summary-caption'),
      summaryStickers: document.getElementById('summary-stickers'),
      formatPills: document.querySelectorAll('.format-pill'),
      btnDownloadPolaroid: document.getElementById('btn-download-polaroid'),
      btnEditAgain: document.getElementById('btn-edit-again'),
      btnCreateAnother: document.getElementById('btn-create-another'),

      // Collage Gallery
      collageSearchInput: document.getElementById('collage-search-input'),
      collageCatPills: document.querySelectorAll('.cat-pill'),
      collageTemplatesGrid: document.getElementById('collage-templates-grid'),

      // Collage Editor
      collagePanelTabs: document.querySelectorAll('.cpanel-tab'),
      collageTabPanes: document.querySelectorAll('.ctab-pane'),
      activeTemplateTitle: document.getElementById('active-template-title'),
      btnChangeLayout: document.getElementById('btn-change-layout'),
      btnChangeTemplateRight: document.getElementById('btn-change-template-right'),
      photoSlotsManager: document.getElementById('photo-slots-manager'),
      sampleThumbsRow: document.getElementById('sample-thumbs-row'),
      btnAddCustomPhoto: document.getElementById('btn-add-custom-photo'),
      btnShuffleCollagePhotos: document.getElementById('btn-shuffle-collage-photos'),
      materialBtns: document.querySelectorAll('.material-btn'),
      sliderCollageGap: document.getElementById('slider-collage-gap'),
      valCollageGap: document.getElementById('val-collage-gap'),
      sliderCollageMat: document.getElementById('slider-collage-mat'),
      valCollageMat: document.getElementById('val-collage-mat'),
      sliderCollageRadius: document.getElementById('slider-collage-radius'),
      valCollageRadius: document.getElementById('val-collage-radius'),
      cbgSwatches: document.querySelectorAll('.cbg-swatch'),
      chkCollageFlowers: document.getElementById('chk-collage-flowers'),
      chkCollageBows: document.getElementById('chk-collage-bows'),
      chkCollageWashi: document.getElementById('chk-collage-washi'),
      chkCollageStamps: document.getElementById('chk-collage-stamps'),
      collageTitleInput: document.getElementById('collage-title-input'),
      collageSubtitleInput: document.getElementById('collage-subtitle-input'),
      collageFontPills: document.querySelectorAll('[data-cfont]'),
      chkShowTitle: document.getElementById('chk-show-title'),
      collageRenderCanvas: document.getElementById('collage-render-canvas'),
      btnResetCollage: document.getElementById('btn-reset-collage'),
      collageCategoryTag: document.getElementById('collage-category-tag'),
      collageSummaryTitle: document.getElementById('collage-summary-title'),
      collageSummaryDesc: document.getElementById('collage-summary-desc'),
      summarySlotCount: document.getElementById('summary-slot-count'),
      summaryMatName: document.getElementById('summary-mat-name'),
      btnGotoCollagePreview: document.getElementById('btn-goto-collage-preview'),
      btnBackToGallery: document.getElementById('btn-back-to-gallery'),
      btnCollageShuffle: document.getElementById('btn-collage-shuffle'),
      btnSaveCollageQuick: document.getElementById('btn-save-collage-quick'),

      // Collage Preview
      collageFinalCanvas: document.getElementById('collage-final-canvas'),
      cpreviewTemplateName: document.getElementById('cpreview-template-name'),
      cpreviewPhotosCount: document.getElementById('cpreview-photos-count'),
      cpreviewFrameStyle: document.getElementById('cpreview-frame-style'),
      collageFormatPills: document.querySelectorAll('[data-cformat]'),
      btnDownloadCollage: document.getElementById('btn-download-collage'),
      btnCollageEditAgain: document.getElementById('btn-collage-edit-again'),
      btnCollageChooseAnother: document.getElementById('btn-collage-choose-another'),

      // Modal
      saveSuccessModal: document.getElementById('save-success-modal'),
      modalCelebrateTitle: document.getElementById('modal-celebrate-title'),
      modalCelebrateDesc: document.getElementById('modal-celebrate-desc'),
      modalBtnAnother: document.getElementById('modal-btn-another'),
      modalBtnClose: document.getElementById('modal-btn-close'),
      confettiContainer: document.getElementById('confetti-container')
    };
  }

  // ===================================================================
  // INITIALIZATION
  // ===================================================================
  function init() {
    cacheDOM();
    preloadSampleImages();
    setupEventListeners();
    setupThemeSelector();
    populateStickers('cute');
    renderCollageGallery();
    initCollageSlotManager();
    pushPolaroidHistoryState();

    // Default sample image for Single Polaroid
    loadSamplePhoto('assets/sample_roadtrip.jpg');
  }

  // ===================================================================
  // SCREEN & MODE NAVIGATION
  // ===================================================================
  function switchAppMode(mode) {
    state.appMode = mode;
    DOM.btnModeSingle.classList.toggle('active', mode === 'polaroid');
    DOM.btnModeCollage.classList.toggle('active', mode === 'collage');

    DOM.polaroidNavJourney.style.display = (mode === 'polaroid') ? 'flex' : 'none';
    DOM.collageNavJourney.style.display = (mode === 'collage') ? 'flex' : 'none';

    if (mode === 'polaroid') {
      navigateToScreen('screen-welcome');
    } else {
      navigateToScreen('screen-collage-gallery');
    }
  }

  function navigateToScreen(screenId) {
    state.currentScreen = screenId;

    const allScreens = [
      DOM.screenWelcome,
      DOM.screenEditor,
      DOM.screenPreview,
      DOM.screenCollageGallery,
      DOM.screenCollageEditor,
      DOM.screenCollagePreview
    ];

    allScreens.forEach(s => {
      if (s) s.classList.remove('active');
    });

    const activeEl = document.getElementById(screenId);
    if (activeEl) activeEl.classList.add('active');

    // Update Nav Journey steps
    if (screenId === 'screen-welcome') {
      setActiveJourneyStep(DOM.stepWelcome);
    } else if (screenId === 'screen-editor') {
      setActiveJourneyStep(DOM.stepEditor);
      renderMainCanvas();
    } else if (screenId === 'screen-preview') {
      setActiveJourneyStep(DOM.stepPreview);
      updatePolaroidSummary();
      renderFinalExportCanvas();
    } else if (screenId === 'screen-collage-gallery') {
      setActiveCollageStep(DOM.cstepGallery);
    } else if (screenId === 'screen-collage-editor') {
      setActiveCollageStep(DOM.cstepEditor);
      renderCollageCanvas();
    } else if (screenId === 'screen-collage-preview') {
      setActiveCollageStep(DOM.cstepPreview);
      renderCollagePreviewCanvas();
    }

    // Toggle quick export button
    DOM.navPreviewBtn.style.display = (screenId === 'screen-editor') ? 'inline-flex' : 'none';
  }

  function setActiveJourneyStep(stepBtn) {
    [DOM.stepWelcome, DOM.stepEditor, DOM.stepPreview].forEach(b => b.classList.remove('active'));
    if (stepBtn) stepBtn.classList.add('active');
  }

  function setActiveCollageStep(stepBtn) {
    [DOM.cstepGallery, DOM.cstepEditor, DOM.cstepPreview].forEach(b => b.classList.remove('active'));
    if (stepBtn) stepBtn.classList.add('active');
  }

  // ===================================================================
  // COLLAGE FRAMES GALLERY ENGINE (12 STYLES)
  // ===================================================================
  function renderCollageGallery() {
    DOM.collageTemplatesGrid.innerHTML = '';

    const query = state.collageSearchQuery.toLowerCase().trim();
    const cat = state.collageCategoryFilter;

    const filtered = COLLAGE_TEMPLATES.filter(tpl => {
      const matchCat = (cat === 'all' || tpl.category === cat || tpl.tags.some(t => t.toLowerCase() === cat));
      const matchQuery = !query || tpl.name.toLowerCase().includes(query) || tpl.desc.toLowerCase().includes(query);
      return matchCat && matchQuery;
    });

    if (filtered.length === 0) {
      DOM.collageTemplatesGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; color: var(--text-muted);">
          <span style="font-size: 36px; display: block; margin-bottom: 8px;">🔍</span>
          <strong>No collage templates found matching "${query}"</strong>
          <p style="font-size: 13px; margin-top: 4px;">Try searching for "vintage", "cute", "coquette", or "minimal".</p>
        </div>
      `;
      return;
    }

    filtered.forEach(tpl => {
      const card = document.createElement('div');
      card.className = `collage-card ${tpl.id === state.activeCollageTemplateId ? 'selected' : ''}`;
      card.id = `tpl-card-${tpl.id}`;

      card.innerHTML = `
        <div class="collage-card-thumb-wrap">
          <canvas class="collage-canvas-mini" width="340" height="390" id="mini-canvas-${tpl.id}"></canvas>
          <span class="collage-card-badge">${tpl.slotsCount} Photos</span>
        </div>
        <div class="collage-card-body">
          <div class="collage-card-meta">
            <span class="collage-tag">${tpl.tags[0] || 'VINTAGE'}</span>
            <span class="collage-slots-chip">${tpl.slotsCount} slots</span>
          </div>
          <h3 class="collage-card-title">${tpl.emoji} ${tpl.name}</h3>
          <p class="collage-card-desc">${tpl.desc}</p>
          <button class="btn-use-template" data-tpl-id="${tpl.id}">
            Use This Template ✨
          </button>
        </div>
      `;

      // Event listener to select template
      card.querySelector('.btn-use-template').addEventListener('click', () => {
        selectCollageTemplate(tpl.id);
      });
      card.addEventListener('click', (e) => {
        if (!e.target.classList.contains('btn-use-template')) {
          selectCollageTemplate(tpl.id);
        }
      });

      DOM.collageTemplatesGrid.appendChild(card);

      // Render thumbnail preview onto mini canvas
      setTimeout(() => {
        const miniCanvas = document.getElementById(`mini-canvas-${tpl.id}`);
        if (miniCanvas) {
          renderTemplateThumbnail(miniCanvas, tpl);
        }
      }, 50);
    });
  }

  function renderTemplateThumbnail(canvas, tpl) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    // Frame backdrop
    ctx.fillStyle = tpl.bgColor || '#FAF7F2';
    ctx.fillRect(0, 0, w, h);

    // Outer frame material stroke
    let frameColor = '#C8A165'; // Natural Oak
    if (tpl.frameMaterial === 'modern-black') frameColor = '#1C1A18';
    if (tpl.frameMaterial === 'coquette-blush') frameColor = '#F7D6D8';
    if (tpl.frameMaterial === 'scrapbook-kraft') frameColor = '#D9C3A1';
    if (tpl.frameMaterial === 'vintage-cream') frameColor = '#E6DFD5';

    ctx.strokeStyle = frameColor;
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, w - 14, h - 14);

    // Inner mat line
    ctx.strokeStyle = 'rgba(0,0,0,0.06)';
    ctx.lineWidth = 1;
    ctx.strokeRect(18, 18, w - 36, h - 36);

    // Render sample slots
    const innerW = w - 48;
    const innerH = h - 70;
    const offsetX = 24;
    const offsetY = 24;

    tpl.layout.forEach((slot, idx) => {
      const slotX = offsetX + (slot.x / 100) * innerW;
      const slotY = offsetY + (slot.y / 100) * innerH;
      const slotW = (slot.w / 100) * innerW;
      const slotH = (slot.h / 100) * innerH;

      ctx.save();
      if (slot.tilt) {
        ctx.translate(slotX + slotW / 2, slotY + slotH / 2);
        ctx.rotate((slot.tilt * Math.PI) / 180);
        ctx.translate(-(slotX + slotW / 2), -(slotY + slotH / 2));
      }

      // Drop shadow for Polaroid style
      if (slot.isPolaroid) {
        ctx.fillStyle = 'rgba(0,0,0,0.08)';
        ctx.fillRect(slotX + 2, slotY + 2, slotW, slotH);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(slotX, slotY, slotW, slotH);
      }

      // Draw photo or sample placeholder
      const sampleKey = SAMPLE_IMAGES[idx % SAMPLE_IMAGES.length].id;
      const sampleImg = loadedSampleCache[sampleKey];

      if (sampleImg && sampleImg.complete && sampleImg.naturalWidth > 0) {
        ctx.beginPath();
        ctx.roundRect(slotX, slotY, slotW, slot.isPolaroid ? slotH * 0.78 : slotH, 3);
        ctx.clip();
        ctx.drawImage(sampleImg, slotX, slotY, slotW, slot.isPolaroid ? slotH * 0.78 : slotH);
      } else {
        ctx.fillStyle = idx % 2 === 0 ? '#EAE3D7' : '#DED5C7';
        ctx.fillRect(slotX, slotY, slotW, slot.isPolaroid ? slotH * 0.78 : slotH);
      }
      ctx.restore();
    });

    // Title area at bottom
    ctx.fillStyle = 'rgba(45, 35, 30, 0.75)';
    ctx.font = '600 12px "Playfair Display", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(tpl.name, w / 2, h - 22);
  }

  function selectCollageTemplate(templateId) {
    state.activeCollageTemplateId = templateId;
    const tpl = COLLAGE_TEMPLATES.find(t => t.id === templateId) || COLLAGE_TEMPLATES[0];

    // Setup initial state for template
    state.collageFrameMaterial = tpl.frameMaterial;
    state.collageBgColor = tpl.bgColor;
    state.collageTitle = tpl.title;
    state.collageSubtitle = tpl.subtitle;
    state.collageTitleFont = tpl.titleFont;

    // Fill slots with diverse sample photos
    state.collageSlotImages = {};
    for (let i = 0; i < tpl.slotsCount; i++) {
      const sampleKey = SAMPLE_IMAGES[i % SAMPLE_IMAGES.length].id;
      state.collageSlotImages[i] = loadedSampleCache[sampleKey] || null;
    }

    updateCollageEditorControls(tpl);
    initCollageSlotManager();
    navigateToScreen('screen-collage-editor');
  }

  function updateCollageEditorControls(tpl) {
    DOM.activeTemplateTitle.textContent = tpl.name;
    DOM.collageSummaryTitle.textContent = tpl.name;
    DOM.collageSummaryDesc.textContent = tpl.desc;
    DOM.collageCategoryTag.textContent = tpl.tags.join(' • ');
    DOM.summarySlotCount.textContent = `${tpl.slotsCount} Photos`;

    const matNames = {
      'natural-oak': 'Natural Oak Wood',
      'modern-black': 'Modern Gallery Black',
      'vintage-cream': 'Cream Mat',
      'coquette-blush': 'Coquette Blush Pink',
      'scrapbook-kraft': 'Scrapbook Kraft'
    };
    DOM.summaryMatName.textContent = matNames[tpl.frameMaterial] || 'Custom Mat';

    DOM.collageTitleInput.value = tpl.title;
    DOM.collageSubtitleInput.value = tpl.subtitle;

    // Material button active
    DOM.materialBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.material === tpl.frameMaterial);
    });

    // Background swatch active
    DOM.cbgSwatches.forEach(swatch => {
      swatch.classList.toggle('active', swatch.dataset.bg.toLowerCase() === tpl.bgColor.toLowerCase());
    });

    // Font pills
    DOM.collageFontPills.forEach(p => {
      p.classList.toggle('active', p.dataset.cfont === tpl.titleFont);
    });
  }

  function initCollageSlotManager() {
    const tpl = COLLAGE_TEMPLATES.find(t => t.id === state.activeCollageTemplateId) || COLLAGE_TEMPLATES[0];
    DOM.photoSlotsManager.innerHTML = '';

    for (let i = 0; i < tpl.slotsCount; i++) {
      const card = document.createElement('div');
      card.className = `slot-item-card ${i === state.selectedCollageSlotIdx ? 'active' : ''}`;
      card.id = `slot-card-${i}`;

      const sampleImg = state.collageSlotImages[i];
      const imgSrc = sampleImg ? sampleImg.src : 'assets/sample_roadtrip.jpg';

      card.innerHTML = `
        <div class="slot-thumb-box">
          <img src="${imgSrc}" alt="Slot ${i + 1}" class="slot-thumb-img" id="slot-thumb-${i}">
        </div>
        <span class="slot-label">Photo Slot #${i + 1}</span>
        <button class="slot-replace-btn" data-slot-idx="${i}">Replace ↻</button>
      `;

      card.addEventListener('click', () => {
        selectCollageSlot(i);
      });

      DOM.photoSlotsManager.appendChild(card);
    }

    // Populate quick sample photos picker
    DOM.sampleThumbsRow.innerHTML = '';
    SAMPLE_IMAGES.forEach(s => {
      const btn = document.createElement('button');
      btn.className = 'sample-thumb-btn';
      btn.title = `Fill with ${s.name}`;
      btn.innerHTML = `<img src="${s.src}" alt="${s.name}">`;
      btn.addEventListener('click', () => {
        fillSelectedSlotWithSample(s.id);
      });
      DOM.sampleThumbsRow.appendChild(btn);
    });
  }

  function selectCollageSlot(slotIdx) {
    state.selectedCollageSlotIdx = slotIdx;
    document.querySelectorAll('.slot-item-card').forEach((c, idx) => {
      c.classList.toggle('active', idx === slotIdx);
    });
  }

  function fillSelectedSlotWithSample(sampleKey) {
    const img = loadedSampleCache[sampleKey];
    if (img) {
      state.collageSlotImages[state.selectedCollageSlotIdx] = img;
      const thumb = document.getElementById(`slot-thumb-${state.selectedCollageSlotIdx}`);
      if (thumb) thumb.src = img.src;
      renderCollageCanvas();
    }
  }

  function shuffleCollagePhotos() {
    const tpl = COLLAGE_TEMPLATES.find(t => t.id === state.activeCollageTemplateId) || COLLAGE_TEMPLATES[0];
    for (let i = 0; i < tpl.slotsCount; i++) {
      const randSample = SAMPLE_IMAGES[Math.floor(Math.random() * SAMPLE_IMAGES.length)].id;
      state.collageSlotImages[i] = loadedSampleCache[randSample] || null;
      const thumb = document.getElementById(`slot-thumb-${i}`);
      if (thumb && state.collageSlotImages[i]) thumb.src = state.collageSlotImages[i].src;
    }
    renderCollageCanvas();
  }

  // ===================================================================
  // COLLAGE RENDERING CANVAS ENGINE
  // ===================================================================
  function renderCollageCanvas() {
    const tpl = COLLAGE_TEMPLATES.find(t => t.id === state.activeCollageTemplateId) || COLLAGE_TEMPLATES[0];
    const canvas = DOM.collageRenderCanvas;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;  // 860
    const h = canvas.height; // 980

    ctx.clearRect(0, 0, w, h);

    // 1. Draw Outer Frame Material (Bevel & Texture)
    const frameThickness = 28;
    drawFrameMoulding(ctx, w, h, frameThickness, state.collageFrameMaterial);

    // 2. Draw Inner Mat Backdrop
    const matX = frameThickness;
    const matY = frameThickness;
    const matW = w - (frameThickness * 2);
    const matH = h - (frameThickness * 2);

    ctx.fillStyle = state.collageBgColor;
    ctx.fillRect(matX, matY, matW, matH);

    // Subtle mat bevel shadow
    ctx.strokeStyle = 'rgba(0,0,0,0.06)';
    ctx.lineWidth = 1;
    ctx.strokeRect(matX + 1, matY + 1, matW - 2, matH - 2);

    // Inner bevel indent
    ctx.strokeStyle = 'rgba(45,35,30,0.1)';
    ctx.lineWidth = 1;
    ctx.strokeRect(matX + 8, matY + 8, matW - 16, matH - 16);

    // 3. Calculate Layout Coordinates
    const padding = state.collageMatPadding;
    const bottomTitleSpace = state.collageShowTitle ? 80 : 20;

    const contentX = matX + padding;
    const contentY = matY + padding;
    const contentW = matW - (padding * 2);
    const contentH = matH - (padding * 2) - bottomTitleSpace;

    const gap = state.collageGap;
    const radius = state.collageCornerRadius;

    // 4. Render Photo Slots
    tpl.layout.forEach((slot, idx) => {
      const slotX = contentX + (slot.x / 100) * contentW;
      const slotY = contentY + (slot.y / 100) * contentH;
      const slotW = (slot.w / 100) * contentW - gap;
      const slotH = (slot.h / 100) * contentH - gap;

      ctx.save();

      // Apply natural tilt if template specifies
      if (slot.tilt) {
        ctx.translate(slotX + slotW / 2, slotY + slotH / 2);
        ctx.rotate((slot.tilt * Math.PI) / 180);
        ctx.translate(-(slotX + slotW / 2), -(slotY + slotH / 2));
      }

      // Draw Polaroid frame card if needed
      if (slot.isPolaroid) {
        // Polaroid paper background
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowColor = 'rgba(45, 35, 30, 0.14)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 4;
        ctx.fillRect(slotX, slotY, slotW, slotH);
        ctx.shadowColor = 'transparent';

        // Draw inner photo
        const pMargin = 8;
        const pPhotoW = slotW - (pMargin * 2);
        const pPhotoH = slotH - (pMargin * 2) - 18;

        const img = state.collageSlotImages[idx] || loadedSampleCache['roadtrip'];
        if (img && img.complete) {
          ctx.drawImage(img, slotX + pMargin, slotY + pMargin, pPhotoW, pPhotoH);
        } else {
          ctx.fillStyle = '#E5DFD7';
          ctx.fillRect(slotX + pMargin, slotY + pMargin, pPhotoW, pPhotoH);
        }

        // Faint bottom caption line
        ctx.fillStyle = '#B5A89B';
        ctx.font = '10px Caveat, cursive';
        ctx.textAlign = 'center';
        ctx.fillText('memory #' + (idx + 1), slotX + slotW / 2, slotY + slotH - 8);

      } else {
        // Standard slot with rounded corners & shadow
        ctx.shadowColor = 'rgba(45, 35, 30, 0.08)';
        ctx.shadowBlur = 6;
        ctx.shadowOffsetY = 2;

        ctx.beginPath();
        ctx.roundRect(slotX, slotY, slotW, slotH, radius);
        ctx.fillStyle = '#EFECE6';
        ctx.fill();
        ctx.shadowColor = 'transparent';

        // Draw clipped photo
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(slotX, slotY, slotW, slotH, radius);
        ctx.clip();

        const img = state.collageSlotImages[idx] || loadedSampleCache['roadtrip'];
        if (img && img.complete && img.naturalWidth > 0) {
          // Center crop cover
          const imgRatio = img.width / img.height;
          const slotRatio = slotW / slotH;
          let sw, sh, sx, sy;

          if (imgRatio > slotRatio) {
            sh = img.height;
            sw = img.height * slotRatio;
            sx = (img.width - sw) / 2;
            sy = 0;
          } else {
            sw = img.width;
            sh = img.width / slotRatio;
            sx = 0;
            sy = (img.height - sh) / 2;
          }

          ctx.drawImage(img, sx, sy, sw, sh, slotX, slotY, slotW, slotH);
        } else {
          ctx.fillStyle = '#DCD5C9';
          ctx.fillRect(slotX, slotY, slotW, slotH);
          ctx.fillStyle = '#8C7D73';
          ctx.font = '14px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`+ Add Photo #${idx + 1}`, slotX + slotW / 2, slotY + slotH / 2);
        }
        ctx.restore();

        // Highlight selected slot
        if (idx === state.selectedCollageSlotIdx) {
          ctx.strokeStyle = '#2D231E';
          ctx.lineWidth = 3;
          ctx.strokeRect(slotX, slotY, slotW, slotH);
        }
      }

      ctx.restore();
    });

    // 5. Draw Accents (Flowers, Bows, Washi Tape, Stamps)
    drawCollageAccents(ctx, matX, matY, matW, matH);

    // 6. Draw Title Plaque at bottom
    if (state.collageShowTitle && state.collageTitle) {
      const titleCenterY = h - frameThickness - 44;

      ctx.save();
      ctx.fillStyle = '#2D231E';
      ctx.textAlign = 'center';

      let fontSpec = '500 24px "Playfair Display", Georgia, serif';
      if (state.collageTitleFont === 'hand') {
        fontSpec = '600 30px "Caveat", cursive';
      } else if (state.collageTitleFont === 'sans') {
        fontSpec = '700 20px "Plus Jakarta Sans", sans-serif';
      }

      ctx.font = fontSpec;
      ctx.fillText(state.collageTitle, w / 2, titleCenterY);

      if (state.collageSubtitle) {
        ctx.font = '700 11px "Space Mono", monospace';
        ctx.fillStyle = '#9C8E82';
        ctx.letterSpacing = '2px';
        ctx.fillText(state.collageSubtitle, w / 2, titleCenterY + 22);
      }
      ctx.restore();
    }
  }

  // Draw realistic wood / black / coquette / kraft frame moulding
  function drawFrameMoulding(ctx, w, h, thickness, material) {
    if (material === 'modern-black') {
      // Sleek matte gallery black with beveled edges
      ctx.fillStyle = '#181615';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#2E2B28';
      ctx.lineWidth = 3;
      ctx.strokeRect(4, 4, w - 8, h - 8);
      ctx.strokeStyle = '#0D0C0B';
      ctx.lineWidth = 2;
      ctx.strokeRect(thickness - 2, thickness - 2, w - thickness * 2 + 4, h - thickness * 2 + 4);

    } else if (material === 'coquette-blush') {
      // Coquette blush pink frame with delicate white inner fillet
      ctx.fillStyle = '#FCEEF1';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#EAAAB3';
      ctx.lineWidth = 3;
      ctx.strokeRect(2, 2, w - 4, h - 4);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      ctx.strokeRect(thickness - 4, thickness - 4, w - thickness * 2 + 8, h - thickness * 2 + 8);

    } else if (material === 'scrapbook-kraft') {
      // Earthy textured kraft wood
      ctx.fillStyle = '#D9C3A1';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#BBA482';
      ctx.lineWidth = 4;
      ctx.strokeRect(3, 3, w - 6, h - 6);

    } else if (material === 'vintage-cream') {
      // Elegant off-white cream moulding
      ctx.fillStyle = '#F5EFE6';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#DFD6C7';
      ctx.lineWidth = 3;
      ctx.strokeRect(3, 3, w - 6, h - 6);

    } else {
      // Default: Natural Oak Wood
      ctx.fillStyle = '#C8A165';
      ctx.fillRect(0, 0, w, h);

      // Wood grain lines simulation
      ctx.save();
      ctx.strokeStyle = 'rgba(142, 109, 62, 0.25)';
      ctx.lineWidth = 1;
      for (let i = 4; i < thickness; i += 6) {
        ctx.strokeRect(i, i, w - i * 2, h - i * 2);
      }
      ctx.restore();

      ctx.strokeStyle = '#8E6D3E';
      ctx.lineWidth = 2;
      ctx.strokeRect(2, 2, w - 4, h - 4);
    }
  }

  function drawCollageAccents(ctx, matX, matY, matW, matH) {
    ctx.save();

    // Floral corners
    if (state.collageShowFlowers) {
      ctx.font = '24px "Segoe UI Emoji", sans-serif';
      ctx.fillText('🌸', matX + 16, matY + 32);
      ctx.fillText('🌿', matX + matW - 36, matY + 32);
    }

    // Coquette bows
    if (state.collageShowBows) {
      ctx.font = '28px "Segoe UI Emoji", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🎀', matX + matW / 2, matY + 28);
    }

    // Washi tape accent
    if (state.collageShowWashi) {
      ctx.fillStyle = 'rgba(235, 222, 198, 0.85)';
      ctx.save();
      ctx.translate(matX + 80, matY + 14);
      ctx.rotate(-0.04);
      ctx.fillRect(-40, -8, 80, 16);
      ctx.restore();
    }

    // Postage stamp
    if (state.collageShowStamps) {
      ctx.font = '26px "Segoe UI Emoji", sans-serif';
      ctx.fillText('🏷️', matX + matW - 48, matY + matH - 60);
    }

    ctx.restore();
  }

  function renderCollagePreviewCanvas() {
    renderCollageCanvas();
    const sourceCanvas = DOM.collageRenderCanvas;
    const destCanvas = DOM.collageFinalCanvas;
    const destCtx = destCanvas.getContext('2d');

    destCtx.clearRect(0, 0, destCanvas.width, destCanvas.height);
    destCtx.drawImage(sourceCanvas, 0, 0);

    const tpl = COLLAGE_TEMPLATES.find(t => t.id === state.activeCollageTemplateId) || COLLAGE_TEMPLATES[0];
    DOM.cpreviewTemplateName.textContent = tpl.name;
    DOM.cpreviewPhotosCount.textContent = `${tpl.slotsCount} Photos`;

    const matNames = {
      'natural-oak': 'Natural Oak Wood',
      'modern-black': 'Modern Gallery Black',
      'vintage-cream': 'Cream Mat',
      'coquette-blush': 'Coquette Blush Pink',
      'scrapbook-kraft': 'Scrapbook Kraft'
    };
    DOM.cpreviewFrameStyle.textContent = matNames[state.collageFrameMaterial] || state.collageFrameMaterial;
  }

  // ===================================================================
  // SINGLE POLAROID IMAGE PROCESSING & LOGIC
  // ===================================================================
  function loadSamplePhoto(src) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
      state.imageElement = img;
      state.imageLoaded = true;
      generateFilterThumbnails();
      renderMainCanvas();
    };
    img.src = src;
  }

  function handleFileUpload(file) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = new Image();
      img.onload = function () {
        state.imageElement = img;
        state.imageLoaded = true;
        generateFilterThumbnails();
        renderMainCanvas();
        navigateToScreen('screen-editor');
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  function handleCollageSlotUpload(file) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = new Image();
      img.onload = function () {
        state.collageSlotImages[state.selectedCollageSlotIdx] = img;
        const thumb = document.getElementById(`slot-thumb-${state.selectedCollageSlotIdx}`);
        if (thumb) thumb.src = img.src;
        renderCollageCanvas();
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  function renderMainCanvas() {
    if (!state.imageLoaded || !state.imageElement) return;

    const canvas = DOM.mainPhotoCanvas;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.rotate((state.rotation * Math.PI) / 180);

    const isRotated90 = (state.rotation % 180 !== 0);
    const targetW = isRotated90 ? height : width;
    const targetH = isRotated90 ? width : height;

    const img = state.imageElement;
    const imgRatio = img.width / img.height;
    const canvasRatio = targetW / targetH;

    let drawW, drawH;
    if (state.imageFit === 'cover') {
      if (imgRatio > canvasRatio) {
        drawH = targetH;
        drawW = targetH * imgRatio;
      } else {
        drawW = targetW;
        drawH = targetW / imgRatio;
      }
    } else {
      if (imgRatio > canvasRatio) {
        drawW = targetW;
        drawH = targetW / imgRatio;
      } else {
        drawH = targetH;
        drawW = targetH * imgRatio;
      }
    }

    if (state.isComparing) {
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();
      return;
    }

    const offCanvas = document.createElement('canvas');
    offCanvas.width = width;
    offCanvas.height = height;
    const offCtx = offCanvas.getContext('2d');

    offCtx.save();
    offCtx.translate(width / 2, height / 2);
    offCtx.rotate((state.rotation * Math.PI) / 180);
    offCtx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    offCtx.restore();

    applyFilterAndAdjustments(offCtx, width, height, state.activeFilter, state.filterIntensity, state.brightness, state.contrast);

    ctx.restore();
    ctx.drawImage(offCanvas, 0, 0);
  }

  function generateFilterThumbnails() {
    if (!state.imageLoaded || !state.imageElement) return;

    DOM.filterItems.forEach(item => {
      const filterKey = item.dataset.filter;
      const canvasThumb = item.querySelector('.filter-canvas-thumb');
      if (!canvasThumb) return;

      const ctx = canvasThumb.getContext('2d');
      const w = canvasThumb.width;
      const h = canvasThumb.height;

      ctx.clearRect(0, 0, w, h);

      const img = state.imageElement;
      const minDim = Math.min(img.width, img.height);
      const sx = (img.width - minDim) / 2;
      const sy = (img.height - minDim) / 2;

      ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, w, h);
      applyFilterAndAdjustments(ctx, w, h, filterKey, 100, 100, 100);
    });
  }

  function applyFilterAndAdjustments(ctx, width, height, filterName, intensityPct, brightness, contrast) {
    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;
    const totalPixels = data.length;
    const factor = intensityPct / 100;

    const cVal = (contrast - 100) * 1.5;
    const cFactor = (259 * (cVal + 255)) / (255 * (259 - cVal));
    const bOffset = (brightness - 100) * 1.3;

    for (let i = 0; i < totalPixels; i += 4) {
      let r = data[i];
      let g = data[i + 1];
      let b = data[i + 2];

      const origR = r;
      const origG = g;
      const origB = b;

      r = cFactor * (r - 128) + 128 + bOffset;
      g = cFactor * (g - 128) + 128 + bOffset;
      b = cFactor * (b - 128) + 128 + bOffset;

      switch (filterName) {
        case 'golden-hour':
          r = r * 1.14 + 18;
          g = g * 1.05 + 10;
          b = b * 0.88 - 5;
          break;
        case 'vintage-film':
          const avg = 0.299 * r + 0.587 * g + 0.114 * b;
          r = (r * 0.85 + avg * 0.15) * 1.06 + 22;
          g = (g * 0.85 + avg * 0.15) * 1.02 + 18;
          b = (b * 0.85 + avg * 0.15) * 0.92 + 16;
          break;
        case 'soft-pink':
          r = r * 1.12 + 20;
          g = g * 0.96 + 8;
          b = b * 1.04 + 14;
          break;
        case 'sage-dream':
          r = r * 0.90 + 10;
          g = g * 1.08 + 18;
          b = b * 0.94 + 12;
          break;
        case 'bw-classic':
          const luma = 0.299 * r + 0.587 * g + 0.114 * b;
          const tone = luma > 128 ? luma * 1.08 : luma * 0.92;
          r = tone; g = tone; b = tone;
          break;
        case 'retro-sunset':
          r = r * 1.20 + 24;
          g = g * 0.92 + 6;
          b = b * 0.98 + 18;
          break;
        case 'dreamy-fade':
          r = r * 0.84 + 40;
          g = g * 0.84 + 38;
          b = b * 0.82 + 36;
          break;
        default:
          break;
      }

      data[i] = Math.min(255, Math.max(0, origR + (r - origR) * factor));
      data[i + 1] = Math.min(255, Math.max(0, origG + (g - origG) * factor));
      data[i + 2] = Math.min(255, Math.max(0, origB + (b - origB) * factor));
    }

    if (['vintage-film', 'golden-hour', 'retro-sunset'].includes(filterName)) {
      for (let i = 0; i < totalPixels; i += 4) {
        const noise = (Math.random() - 0.5) * 14 * factor;
        data[i] = Math.min(255, Math.max(0, data[i] + noise));
        data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
        data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
      }
    }

    ctx.putImageData(imgData, 0, 0);
  }

  // ===================================================================
  // STICKERS ENGINE
  // ===================================================================
  function populateStickers(category) {
    const emojis = STICKER_DATA[category] || STICKER_DATA.cute;
    DOM.stickersGrid.innerHTML = '';

    emojis.forEach(emoji => {
      const btn = document.createElement('button');
      btn.className = 'sticker-opt-btn';
      btn.textContent = emoji;
      btn.title = `Add ${emoji} sticker`;
      btn.addEventListener('click', () => addStickerToCanvas(emoji));
      DOM.stickersGrid.appendChild(btn);
    });
  }

  function addStickerToCanvas(emoji) {
    const id = Date.now() + Math.random();
    const newSticker = {
      id,
      emoji,
      x: 35 + Math.random() * 30,
      y: 35 + Math.random() * 30,
      size: 44,
      rotation: Math.floor((Math.random() - 0.5) * 20)
    };
    state.stickers.push(newSticker);
    state.selectedStickerId = id;
    renderStickersOnCanvas();
    updateActiveStickerControls(newSticker);
    pushPolaroidHistoryState();
  }

  function renderStickersOnCanvas() {
    DOM.stickersCanvasLayer.innerHTML = '';
    state.stickers.forEach(stk => {
      const el = document.createElement('div');
      el.className = `placed-sticker ${stk.id === state.selectedStickerId ? 'selected' : ''}`;
      el.id = `sticker-${stk.id}`;
      el.textContent = stk.emoji;
      el.style.left = `${stk.x}%`;
      el.style.top = `${stk.y}%`;
      el.style.fontSize = `${stk.size}px`;
      el.style.transform = `translate(-50%, -50%) rotate(${stk.rotation}deg)`;

      makeDraggable(el, stk);

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        selectSticker(stk.id);
      });
      DOM.stickersCanvasLayer.appendChild(el);
    });
  }

  function selectSticker(id) {
    state.selectedStickerId = id;
    const stk = state.stickers.find(s => s.id === id);
    document.querySelectorAll('.placed-sticker').forEach(el => el.classList.remove('selected'));
    const target = document.getElementById(`sticker-${id}`);
    if (target) target.classList.add('selected');
    if (stk) updateActiveStickerControls(stk);
  }

  function updateActiveStickerControls(stk) {
    DOM.activeStickerControls.classList.add('show');
    DOM.stickerSizeSlider.value = stk.size;
    DOM.stickerRotSlider.value = stk.rotation;
  }

  function updateStickerElement(stk) {
    const el = document.getElementById(`sticker-${stk.id}`);
    if (el) {
      el.style.fontSize = `${stk.size}px`;
      el.style.transform = `translate(-50%, -50%) rotate(${stk.rotation}deg)`;
    }
  }

  function makeDraggable(element, stickerData) {
    let startX = 0, startY = 0;
    let initialLeft = 0, initialTop = 0;
    let dragging = false;

    const onMouseDown = (e) => {
      e.preventDefault();
      dragging = true;
      selectSticker(stickerData.id);

      const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
      const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;
      startX = clientX;
      startY = clientY;

      const containerRect = DOM.polaroidCard.getBoundingClientRect();
      initialLeft = (stickerData.x / 100) * containerRect.width;
      initialTop = (stickerData.y / 100) * containerRect.height;

      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('touchmove', onMouseMove, { passive: false });
      window.addEventListener('touchend', onMouseUp);
    };

    const onMouseMove = (e) => {
      if (!dragging) return;
      const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
      const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;
      const dx = clientX - startX;
      const dy = clientY - startY;

      const containerRect = DOM.polaroidCard.getBoundingClientRect();
      let newX = initialLeft + dx;
      let newY = initialTop + dy;

      stickerData.x = Math.max(5, Math.min(95, (newX / containerRect.width) * 100));
      stickerData.y = Math.max(5, Math.min(95, (newY / containerRect.height) * 100));

      element.style.left = `${stickerData.x}%`;
      element.style.top = `${stickerData.y}%`;
    };

    const onMouseUp = () => {
      if (dragging) {
        dragging = false;
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
        window.removeEventListener('touchmove', onMouseMove);
        window.removeEventListener('touchend', onMouseUp);
        pushPolaroidHistoryState();
      }
    };

    element.addEventListener('mousedown', onMouseDown);
    element.addEventListener('touchstart', onMouseDown, { passive: false });
  }

  // ===================================================================
  // PRESETS & POLAROID DETAILS
  // ===================================================================
  function applyPolaroidPreset(presetKey) {
    const p = POLAROID_PRESETS[presetKey];
    if (!p) return;

    selectFilter(p.filter);
    setFrameStyle(p.frame);
    setCaption(p.caption);

    DOM.fontPills.forEach(pill => {
      const match = (pill.dataset.font === p.font);
      pill.classList.toggle('active', match);
      if (match) {
        state.captionFont = p.font;
        DOM.canvasCaptionText.className = `caption-text ${state.captionFont}`;
      }
    });

    state.brightness = p.brightness;
    DOM.sliderBrightness.value = p.brightness;
    DOM.valBrightness.textContent = `${p.brightness}%`;

    state.contrast = p.contrast;
    DOM.sliderContrast.value = p.contrast;
    DOM.valContrast.textContent = `${p.contrast}%`;

    state.showWashiTape = p.washi;
    DOM.washiTapeAccent.style.display = p.washi ? 'block' : 'none';

    renderMainCanvas();
    pushPolaroidHistoryState();
  }

  function randomizePolaroidVibe() {
    const filters = ['golden-hour', 'vintage-film', 'soft-pink', 'sage-dream', 'retro-sunset', 'dreamy-fade'];
    const frames = ['frame-classic', 'frame-cream', 'frame-pink', 'frame-scrapbook'];
    const fonts = ['font-handwritten', 'font-serif', 'font-sans'];

    selectFilter(filters[Math.floor(Math.random() * filters.length)]);
    setFrameStyle(frames[Math.floor(Math.random() * frames.length)]);
    setCaption(RANDOM_CAPTIONS[Math.floor(Math.random() * RANDOM_CAPTIONS.length)]);

    const chosenFont = fonts[Math.floor(Math.random() * fonts.length)];
    DOM.fontPills.forEach(pill => {
      const match = (pill.dataset.font === chosenFont);
      pill.classList.toggle('active', match);
      if (match) {
        state.captionFont = chosenFont;
        DOM.canvasCaptionText.className = `caption-text ${state.captionFont}`;
      }
    });

    state.brightness = 95 + Math.floor(Math.random() * 15);
    state.contrast = 95 + Math.floor(Math.random() * 15);
    DOM.sliderBrightness.value = state.brightness;
    DOM.valBrightness.textContent = `${state.brightness}%`;
    DOM.sliderContrast.value = state.contrast;
    DOM.valContrast.textContent = `${state.contrast}%`;

    renderMainCanvas();
    pushPolaroidHistoryState();
  }

  function selectFilter(filterName) {
    state.activeFilter = filterName;
    DOM.filterItems.forEach(item => {
      item.classList.toggle('active', item.dataset.filter === filterName);
    });
    renderMainCanvas();
    pushPolaroidHistoryState();
  }

  function toggleFavoriteFilter(filterName, btnElement) {
    if (state.favoriteFilters.has(filterName)) {
      state.favoriteFilters.delete(filterName);
      btnElement.textContent = '🤍';
      btnElement.classList.remove('favorited');
    } else {
      state.favoriteFilters.add(filterName);
      btnElement.textContent = '❤️';
      btnElement.classList.add('favorited');
    }
  }

  function setFrameStyle(frameClass) {
    state.frameStyle = frameClass;
    DOM.polaroidCard.className = `polaroid-render-card ${frameClass}`;
    DOM.washiTapeAccent.style.display = (frameClass === 'frame-scrapbook' || state.showWashiTape) ? 'block' : 'none';

    DOM.frameCards.forEach(c => {
      const isActive = (c.dataset.frame === frameClass);
      c.classList.toggle('active', isActive);
      const chk = c.querySelector('.frame-check, .frame-dot');
      if (chk) {
        chk.outerHTML = isActive ? '<span class="frame-check">✓</span>' : '<span class="frame-dot"></span>';
      }
    });
    pushPolaroidHistoryState();
  }

  function setCaption(text) {
    state.captionText = text;
    DOM.captionInput.value = text;
    DOM.captionCharCount.textContent = `${text.length} / 42`;
    DOM.canvasCaptionText.textContent = text || ' ';
    pushPolaroidHistoryState();
  }

  function resetAllPolaroidEdits() {
    state.activeFilter = 'original';
    state.filterIntensity = 100;
    state.brightness = 100;
    state.contrast = 100;
    state.rotation = 0;
    state.imageFit = 'cover';
    state.frameStyle = 'frame-classic';
    state.showWashiTape = false;
    state.stickers = [];
    state.selectedStickerId = null;

    DOM.sliderFilterIntensity.value = 100;
    DOM.valFilterIntensity.textContent = '100%';
    DOM.sliderBrightness.value = 100;
    DOM.valBrightness.textContent = '100%';
    DOM.sliderContrast.value = 100;
    DOM.valContrast.textContent = '100%';

    selectFilter('original');
    setFrameStyle('frame-classic');
    DOM.activeStickerControls.classList.remove('show');
    renderStickersOnCanvas();
    renderMainCanvas();
    pushPolaroidHistoryState();
  }

  function updatePolaroidSummary() {
    const filterNames = {
      'original': '📷 Original',
      'golden-hour': '☀️ Golden Hour',
      'vintage-film': '🎞️ Vintage Film',
      'soft-pink': '🌸 Soft Pink',
      'sage-dream': '🌿 Sage Dream',
      'bw-classic': '🖤 B&W Classic',
      'retro-sunset': '🌅 Retro Sunset',
      'dreamy-fade': '☁️ Dreamy Fade'
    };
    const frameNames = {
      'frame-classic': 'Classic White',
      'frame-cream': 'Vintage Cream',
      'frame-pink': 'Pink Blush',
      'frame-scrapbook': 'Scrapbook Washi'
    };

    DOM.summaryFilter.textContent = filterNames[state.activeFilter] || state.activeFilter;
    DOM.summaryFrame.textContent = frameNames[state.frameStyle] || state.frameStyle;
    DOM.summaryCaption.textContent = state.captionText || '(None)';
    DOM.summaryStickers.textContent = `${state.stickers.length} sticker${state.stickers.length === 1 ? '' : 's'}`;
  }

  function renderFinalExportCanvas() {
    const canvas = DOM.finalExportCanvas;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;  // 800
    const h = canvas.height; // 980

    ctx.clearRect(0, 0, w, h);

    let frameBg = '#FFFFFF';
    let frameBorder = '#ECE7DE';

    if (state.frameStyle === 'frame-cream') {
      frameBg = '#F7F3E9';
      frameBorder = '#E4DDCB';
    } else if (state.frameStyle === 'frame-pink') {
      frameBg = '#FCEEF1';
      frameBorder = '#F0D5DC';
    } else if (state.frameStyle === 'frame-scrapbook') {
      frameBg = '#FBF7EE';
      frameBorder = '#D9CEB9';
    }

    ctx.fillStyle = frameBg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = frameBorder;
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);

    if (state.frameStyle === 'frame-scrapbook') {
      ctx.save();
      ctx.setLineDash([12, 8]);
      ctx.strokeStyle = '#C9BEA8';
      ctx.lineWidth = 3;
      ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.restore();
    }

    const photoMarginX = 48;
    const photoMarginTop = 48;
    const photoSize = w - (photoMarginX * 2);

    ctx.drawImage(DOM.mainPhotoCanvas, 0, 0, DOM.mainPhotoCanvas.width, DOM.mainPhotoCanvas.height, photoMarginX, photoMarginTop, photoSize, photoSize);

    // Stickers
    state.stickers.forEach(stk => {
      ctx.save();
      const stickerPixelX = (stk.x / 100) * w;
      const stickerPixelY = (stk.y / 100) * h;

      ctx.translate(stickerPixelX, stickerPixelY);
      ctx.rotate((stk.rotation * Math.PI) / 180);

      const exportFontSize = Math.round(stk.size * 2.2);
      ctx.font = `${exportFontSize}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(stk.emoji, 0, 0);
      ctx.restore();
    });

    // Caption
    const chinCenterY = photoMarginTop + photoSize + ((h - (photoMarginTop + photoSize)) / 2) - 10;
    ctx.save();
    ctx.fillStyle = state.captionColor;

    let fontSpec = '52px Caveat, cursive';
    if (state.captionFont === 'font-serif') fontSpec = 'italic 500 38px "Playfair Display", serif';
    if (state.captionFont === 'font-sans') fontSpec = '600 32px "Plus Jakarta Sans", sans-serif';

    ctx.font = fontSpec;
    ctx.textAlign = state.captionAlign;
    ctx.textBaseline = 'middle';

    let textX = w / 2;
    if (state.captionAlign === 'left') textX = photoMarginX + 16;
    if (state.captionAlign === 'right') textX = w - photoMarginX - 16;
    ctx.fillText(state.captionText, textX, chinCenterY);

    if (state.showDate && state.dateText) {
      ctx.font = '700 18px "Space Mono", monospace';
      ctx.fillStyle = '#B59E87';
      ctx.textAlign = 'center';
      ctx.fillText(state.dateText, w / 2, chinCenterY + 44);
    }
    ctx.restore();

    if (state.frameStyle === 'frame-scrapbook' || state.showWashiTape) {
      ctx.save();
      ctx.translate(w / 2, 24);
      ctx.rotate(-0.03);
      ctx.fillStyle = 'rgba(224, 210, 185, 0.85)';
      ctx.fillRect(-130, -18, 260, 36);
      ctx.restore();
    }
  }

  // ===================================================================
  // HISTORY / UNDO-REDO (POLAROID)
  // ===================================================================
  function pushPolaroidHistoryState() {
    state.historyStack = state.historyStack.slice(0, state.historyIndex + 1);
    const snapshot = {
      activeFilter: state.activeFilter,
      filterIntensity: state.filterIntensity,
      brightness: state.brightness,
      contrast: state.contrast,
      rotation: state.rotation,
      imageFit: state.imageFit,
      frameStyle: state.frameStyle,
      showWashiTape: state.showWashiTape,
      captionText: state.captionText,
      captionFont: state.captionFont,
      captionColor: state.captionColor,
      captionAlign: state.captionAlign,
      showDate: state.showDate,
      dateText: state.dateText,
      stickers: JSON.parse(JSON.stringify(state.stickers))
    };
    state.historyStack.push(snapshot);
    state.historyIndex++;
  }

  function undoPolaroid() {
    if (state.historyIndex > 0) {
      state.historyIndex--;
      restorePolaroidState(state.historyStack[state.historyIndex]);
    }
  }

  function redoPolaroid() {
    if (state.historyIndex < state.historyStack.length - 1) {
      state.historyIndex++;
      restorePolaroidState(state.historyStack[state.historyIndex]);
    }
  }

  function restorePolaroidState(s) {
    if (!s) return;
    state.activeFilter = s.activeFilter;
    state.filterIntensity = s.filterIntensity;
    state.brightness = s.brightness;
    state.contrast = s.contrast;
    state.rotation = s.rotation;
    state.imageFit = s.imageFit;
    state.frameStyle = s.frameStyle;
    state.showWashiTape = s.showWashiTape;
    state.captionText = s.captionText;
    state.captionFont = s.captionFont;
    state.captionColor = s.captionColor;
    state.captionAlign = s.captionAlign;
    state.showDate = s.showDate;
    state.dateText = s.dateText;
    state.stickers = JSON.parse(JSON.stringify(s.stickers));

    DOM.filterItems.forEach(i => i.classList.toggle('active', i.dataset.filter === state.activeFilter));
    DOM.sliderFilterIntensity.value = state.filterIntensity;
    DOM.valFilterIntensity.textContent = `${state.filterIntensity}%`;
    DOM.sliderBrightness.value = state.brightness;
    DOM.valBrightness.textContent = `${state.brightness}%`;
    DOM.sliderContrast.value = state.contrast;
    DOM.valContrast.textContent = `${state.contrast}%`;

    DOM.polaroidCard.className = `polaroid-render-card ${state.frameStyle}`;
    DOM.washiTapeAccent.style.display = (state.frameStyle === 'frame-scrapbook' || state.showWashiTape) ? 'block' : 'none';

    DOM.captionInput.value = state.captionText;
    DOM.canvasCaptionText.textContent = state.captionText || ' ';
    DOM.canvasCaptionText.className = `caption-text ${state.captionFont}`;
    DOM.canvasCaptionText.style.color = state.captionColor;
    DOM.canvasCaptionText.style.textAlign = state.captionAlign;

    DOM.toggleDate.checked = state.showDate;
    DOM.canvasDateStamp.style.display = state.showDate ? 'block' : 'none';
    DOM.canvasDateStamp.textContent = state.dateText;

    renderStickersOnCanvas();
    renderMainCanvas();
  }

  // ===================================================================
  // DOWNLOAD & CELEBRATION MODAL
  // ===================================================================
  function triggerPolaroidDownload() {
    renderFinalExportCanvas();
    const canvas = DOM.finalExportCanvas;
    const format = state.exportFormat === 'jpg' ? 'image/jpeg' : 'image/png';
    const ext = state.exportFormat === 'jpg' ? 'jpg' : 'png';
    const dataUrl = canvas.toDataURL(format, 0.95);

    const link = document.createElement('a');
    link.download = `polaroid_${Date.now()}.${ext}`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    DOM.modalCelebrateTitle.textContent = "It's a memory now! 🥹💗";
    DOM.modalCelebrateDesc.textContent = "Your Polaroid has been saved to your downloads in high resolution. Print it, scrap it, or send it to your bestie!";
    spawnConfetti();
    DOM.saveSuccessModal.classList.add('show');
  }

  function triggerCollageDownload() {
    renderCollagePreviewCanvas();
    const canvas = DOM.collageFinalCanvas;
    const format = state.collageExportFormat === 'jpg' ? 'image/jpeg' : 'image/png';
    const ext = state.collageExportFormat === 'jpg' ? 'jpg' : 'png';
    const dataUrl = canvas.toDataURL(format, 0.95);

    const link = document.createElement('a');
    link.download = `collage_frame_${Date.now()}.${ext}`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    DOM.modalCelebrateTitle.textContent = "A Masterwork for Your Wall! 🖼️🌷";
    DOM.modalCelebrateDesc.textContent = "Your personalized collage frame has been saved in high-res 300 DPI. Ready to display or print for your room!";
    spawnConfetti();
    DOM.saveSuccessModal.classList.add('show');
  }

  function spawnConfetti() {
    DOM.confettiContainer.innerHTML = '';
    const colors = ['#F7D6D8', '#D5DDD3', '#F4D06F', '#E8E0F0', '#D4798A', '#7A8C78'];
    for (let i = 0; i < 40; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = `${Math.random() * 1.5}s`;
      piece.style.animationDuration = `${2 + Math.random() * 1.5}s`;
      DOM.confettiContainer.appendChild(piece);
    }
  }

  // ===================================================================
  // SETUP ALL EVENT LISTENERS
  // ===================================================================
  function setupEventListeners() {
    // Mode Switcher
    DOM.btnModeSingle.addEventListener('click', () => switchAppMode('polaroid'));
    DOM.btnModeCollage.addEventListener('click', () => switchAppMode('collage'));

    // Welcome Screen
    DOM.btnWelcomeToCollages.addEventListener('click', () => switchAppMode('collage'));
    DOM.btnChoosePhoto.addEventListener('click', () => DOM.fileInput.click());
    DOM.btnTrySampleHero.addEventListener('click', () => {
      loadSamplePhoto('assets/sample_roadtrip.jpg');
      navigateToScreen('screen-editor');
    });
    DOM.navTrySampleBtn.addEventListener('click', () => {
      if (state.appMode === 'collage') {
        shuffleCollagePhotos();
      } else {
        const cur = state.imageElement ? state.imageElement.src : '';
        const next = cur.includes('sample_cafe') ? 'assets/sample_roadtrip.jpg' : 'assets/sample_cafe.jpg';
        loadSamplePhoto(next);
        navigateToScreen('screen-editor');
      }
    });

    DOM.fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleFileUpload(e.target.files[0]);
      }
    });

    // Dropzone
    DOM.welcomeDropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      DOM.welcomeDropzone.classList.add('dragover');
    });
    DOM.welcomeDropzone.addEventListener('dragleave', () => {
      DOM.welcomeDropzone.classList.remove('dragover');
    });
    DOM.welcomeDropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      DOM.welcomeDropzone.classList.remove('dragover');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileUpload(e.dataTransfer.files[0]);
      }
    });

    // Polaroid Nav Steps
    DOM.stepWelcome.addEventListener('click', () => navigateToScreen('screen-welcome'));
    DOM.stepEditor.addEventListener('click', () => { if (state.imageLoaded) navigateToScreen('screen-editor'); });
    DOM.stepPreview.addEventListener('click', () => { if (state.imageLoaded) navigateToScreen('screen-preview'); });

    // Collage Nav Steps
    DOM.cstepGallery.addEventListener('click', () => navigateToScreen('screen-collage-gallery'));
    DOM.cstepEditor.addEventListener('click', () => navigateToScreen('screen-collage-editor'));
    DOM.cstepPreview.addEventListener('click', () => navigateToScreen('screen-collage-preview'));

    // Polaroid Tabs
    DOM.tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        DOM.tabButtons.forEach(b => b.classList.remove('active'));
        DOM.tabPanes.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const target = document.getElementById(btn.dataset.tab);
        if (target) target.classList.add('active');
      });
    });

    // Presets
    DOM.presetCards.forEach(card => {
      card.addEventListener('click', () => {
        DOM.presetCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        applyPolaroidPreset(card.dataset.preset);
      });
    });
    DOM.btnRandomizeVibe.addEventListener('click', randomizePolaroidVibe);

    // Filters
    DOM.filterItems.forEach(item => {
      item.addEventListener('click', (e) => {
        if (e.target.classList.contains('fav-filter-btn')) {
          e.stopPropagation();
          toggleFavoriteFilter(item.dataset.filter, e.target);
          return;
        }
        selectFilter(item.dataset.filter);
      });
    });
    DOM.sliderFilterIntensity.addEventListener('input', (e) => {
      state.filterIntensity = parseInt(e.target.value, 10);
      DOM.valFilterIntensity.textContent = `${state.filterIntensity}%`;
      renderMainCanvas();
    });
    DOM.btnResetFilter.addEventListener('click', () => {
      selectFilter('original');
      state.filterIntensity = 100;
      DOM.sliderFilterIntensity.value = 100;
      DOM.valFilterIntensity.textContent = '100%';
    });

    // Stickers
    DOM.stickerCatPills.forEach(pill => {
      pill.addEventListener('click', () => {
        DOM.stickerCatPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        populateStickers(pill.dataset.scat);
      });
    });
    DOM.btnClearStickers.addEventListener('click', () => {
      state.stickers = [];
      state.selectedStickerId = null;
      DOM.activeStickerControls.classList.remove('show');
      renderStickersOnCanvas();
      pushPolaroidHistoryState();
    });
    DOM.stickerSizeSlider.addEventListener('input', (e) => {
      if (state.selectedStickerId !== null) {
        const stk = state.stickers.find(s => s.id === state.selectedStickerId);
        if (stk) { stk.size = parseInt(e.target.value, 10); updateStickerElement(stk); }
      }
    });
    DOM.stickerRotSlider.addEventListener('input', (e) => {
      if (state.selectedStickerId !== null) {
        const stk = state.stickers.find(s => s.id === state.selectedStickerId);
        if (stk) { stk.rotation = parseInt(e.target.value, 10); updateStickerElement(stk); }
      }
    });
    DOM.btnDeleteSelectedSticker.addEventListener('click', () => {
      if (state.selectedStickerId !== null) {
        state.stickers = state.stickers.filter(s => s.id !== state.selectedStickerId);
        state.selectedStickerId = null;
        DOM.activeStickerControls.classList.remove('show');
        renderStickersOnCanvas();
        pushPolaroidHistoryState();
      }
    });

    // Captions
    DOM.captionInput.addEventListener('input', (e) => {
      state.captionText = e.target.value;
      DOM.captionCharCount.textContent = `${state.captionText.length} / 42`;
      DOM.canvasCaptionText.textContent = state.captionText || ' ';
    });
    DOM.btnRandomCaption.addEventListener('click', () => {
      setCaption(RANDOM_CAPTIONS[Math.floor(Math.random() * RANDOM_CAPTIONS.length)]);
    });
    DOM.suggestionChips.forEach(chip => {
      chip.addEventListener('click', () => setCaption(chip.textContent.trim()));
    });
    DOM.fontPills.forEach(pill => {
      pill.addEventListener('click', () => {
        DOM.fontPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        state.captionFont = pill.dataset.font;
        DOM.canvasCaptionText.className = `caption-text ${state.captionFont}`;
        pushPolaroidHistoryState();
      });
    });
    DOM.swatchBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        DOM.swatchBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.captionColor = btn.dataset.color;
        DOM.canvasCaptionText.style.color = state.captionColor;
        pushPolaroidHistoryState();
      });
    });
    DOM.alignBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        DOM.alignBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.captionAlign = btn.dataset.align;
        DOM.canvasCaptionText.style.textAlign = state.captionAlign;
        pushPolaroidHistoryState();
      });
    });
    DOM.toggleDate.addEventListener('change', (e) => {
      state.showDate = e.target.checked;
      DOM.canvasDateStamp.style.display = state.showDate ? 'block' : 'none';
      pushPolaroidHistoryState();
    });
    DOM.customDateInput.addEventListener('input', (e) => {
      state.dateText = e.target.value;
      DOM.canvasDateStamp.textContent = state.dateText;
    });

    // Canvas tilt
    DOM.btnToggleTilt.addEventListener('click', () => {
      state.tiltActive = !state.tiltActive;
      DOM.polaroidCanvasItem.classList.toggle('no-tilt', !state.tiltActive);
      DOM.tiltStatus.textContent = state.tiltActive ? 'On' : 'Off';
    });

    // Right adjustments
    DOM.sliderBrightness.addEventListener('input', (e) => {
      state.brightness = parseInt(e.target.value, 10);
      DOM.valBrightness.textContent = `${state.brightness}%`;
      renderMainCanvas();
    });
    DOM.sliderContrast.addEventListener('input', (e) => {
      state.contrast = parseInt(e.target.value, 10);
      DOM.valContrast.textContent = `${state.contrast}%`;
      renderMainCanvas();
    });
    DOM.btnRotateLeft.addEventListener('click', () => {
      state.rotation = (state.rotation - 90 + 360) % 360;
      renderMainCanvas();
      pushPolaroidHistoryState();
    });
    DOM.btnRotateRight.addEventListener('click', () => {
      state.rotation = (state.rotation + 90) % 360;
      renderMainCanvas();
      pushPolaroidHistoryState();
    });
    DOM.frameCards.forEach(card => {
      card.addEventListener('click', () => setFrameStyle(card.dataset.frame));
    });
    DOM.btnFitFill.addEventListener('click', () => {
      DOM.btnFitFill.classList.add('active'); DOM.btnFitContain.classList.remove('active');
      state.imageFit = 'cover'; renderMainCanvas();
    });
    DOM.btnFitContain.addEventListener('click', () => {
      DOM.btnFitContain.classList.add('active'); DOM.btnFitFill.classList.remove('active');
      state.imageFit = 'contain'; renderMainCanvas();
    });
    DOM.btnChangePhoto.addEventListener('click', () => DOM.fileInput.click());
    DOM.btnResetEdits.addEventListener('click', resetAllPolaroidEdits);
    DOM.btnResetEverything.addEventListener('click', resetAllPolaroidEdits);

    // Before/After
    const startCompare = () => { state.isComparing = true; DOM.btnBeforeAfter.classList.add('comparing'); renderMainCanvas(); };
    const endCompare = () => { if (state.isComparing) { state.isComparing = false; DOM.btnBeforeAfter.classList.remove('comparing'); renderMainCanvas(); } };
    DOM.btnBeforeAfter.addEventListener('mousedown', startCompare);
    window.addEventListener('mouseup', endCompare);
    DOM.btnBeforeAfter.addEventListener('touchstart', (e) => { e.preventDefault(); startCompare(); });
    window.addEventListener('touchend', endCompare);

    DOM.btnGotoPreview.addEventListener('click', () => navigateToScreen('screen-preview'));
    DOM.btnQuickPreview.addEventListener('click', () => navigateToScreen('screen-preview'));
    DOM.navPreviewBtn.addEventListener('click', () => navigateToScreen('screen-preview'));
    DOM.btnUndo.addEventListener('click', undoPolaroid);
    DOM.btnRedo.addEventListener('click', redoPolaroid);

    // Polaroid Preview
    DOM.formatPills.forEach(pill => {
      pill.addEventListener('click', () => {
        DOM.formatPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        state.exportFormat = pill.dataset.format;
      });
    });
    DOM.btnEditAgain.addEventListener('click', () => navigateToScreen('screen-editor'));
    DOM.btnCreateAnother.addEventListener('click', () => { resetAllPolaroidEdits(); navigateToScreen('screen-welcome'); });
    DOM.btnDownloadPolaroid.addEventListener('click', triggerPolaroidDownload);

    // ===================================================================
    // COLLAGE GALLERY & EDITOR EVENT LISTENERS
    // ===================================================================
    DOM.collageSearchInput.addEventListener('input', (e) => {
      state.collageSearchQuery = e.target.value;
      renderCollageGallery();
    });

    DOM.collageCatPills.forEach(pill => {
      pill.addEventListener('click', () => {
        DOM.collageCatPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        state.collageCategoryFilter = pill.dataset.category;
        renderCollageGallery();
      });
    });

    DOM.collagePanelTabs.forEach(btn => {
      btn.addEventListener('click', () => {
        DOM.collagePanelTabs.forEach(b => b.classList.remove('active'));
        DOM.collageTabPanes.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const target = document.getElementById(btn.dataset.tab);
        if (target) target.classList.add('active');
      });
    });

    DOM.btnChangeLayout.addEventListener('click', () => navigateToScreen('screen-collage-gallery'));
    DOM.btnChangeTemplateRight.addEventListener('click', () => navigateToScreen('screen-collage-gallery'));
    DOM.btnBackToGallery.addEventListener('click', () => navigateToScreen('screen-collage-gallery'));

    DOM.btnAddCustomPhoto.addEventListener('click', () => DOM.collageSlotFileInput.click());
    DOM.collageSlotFileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleCollageSlotUpload(e.target.files[0]);
      }
    });

    DOM.btnShuffleCollagePhotos.addEventListener('click', shuffleCollagePhotos);
    DOM.btnCollageShuffle.addEventListener('click', shuffleCollagePhotos);

    // Material Buttons
    DOM.materialBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        DOM.materialBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.collageFrameMaterial = btn.dataset.material;
        const matNames = {
          'natural-oak': 'Natural Oak Wood',
          'modern-black': 'Modern Gallery Black',
          'vintage-cream': 'Cream Mat',
          'coquette-blush': 'Coquette Blush Pink',
          'scrapbook-kraft': 'Scrapbook Kraft'
        };
        DOM.summaryMatName.textContent = matNames[state.collageFrameMaterial] || state.collageFrameMaterial;
        renderCollageCanvas();
      });
    });

    // Sliders
    DOM.sliderCollageGap.addEventListener('input', (e) => {
      state.collageGap = parseInt(e.target.value, 10);
      DOM.valCollageGap.textContent = `${state.collageGap}px`;
      renderCollageCanvas();
    });
    DOM.sliderCollageMat.addEventListener('input', (e) => {
      state.collageMatPadding = parseInt(e.target.value, 10);
      DOM.valCollageMat.textContent = `${state.collageMatPadding}px`;
      renderCollageCanvas();
    });
    DOM.sliderCollageRadius.addEventListener('input', (e) => {
      state.collageCornerRadius = parseInt(e.target.value, 10);
      DOM.valCollageRadius.textContent = `${state.collageCornerRadius}px`;
      renderCollageCanvas();
    });

    // Background Swatches
    DOM.cbgSwatches.forEach(swatch => {
      swatch.addEventListener('click', () => {
        DOM.cbgSwatches.forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
        state.collageBgColor = swatch.dataset.bg;
        renderCollageCanvas();
      });
    });

    // Accents checkboxes
    DOM.chkCollageFlowers.addEventListener('change', (e) => { state.collageShowFlowers = e.target.checked; renderCollageCanvas(); });
    DOM.chkCollageBows.addEventListener('change', (e) => { state.collageShowBows = e.target.checked; renderCollageCanvas(); });
    DOM.chkCollageWashi.addEventListener('change', (e) => { state.collageShowWashi = e.target.checked; renderCollageCanvas(); });
    DOM.chkCollageStamps.addEventListener('change', (e) => { state.collageShowStamps = e.target.checked; renderCollageCanvas(); });

    // Titles
    DOM.collageTitleInput.addEventListener('input', (e) => { state.collageTitle = e.target.value; renderCollageCanvas(); });
    DOM.collageSubtitleInput.addEventListener('input', (e) => { state.collageSubtitle = e.target.value; renderCollageCanvas(); });
    DOM.chkShowTitle.addEventListener('change', (e) => { state.collageShowTitle = e.target.checked; renderCollageCanvas(); });

    DOM.collageFontPills.forEach(pill => {
      pill.addEventListener('click', () => {
        DOM.collageFontPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        state.collageTitleFont = pill.dataset.cfont;
        renderCollageCanvas();
      });
    });

    // Click on canvas to select slot directly
    DOM.collageRenderCanvas.addEventListener('click', (e) => {
      const rect = DOM.collageRenderCanvas.getBoundingClientRect();
      const scaleX = DOM.collageRenderCanvas.width / rect.width;
      const scaleY = DOM.collageRenderCanvas.height / rect.height;
      const clickX = (e.clientX - rect.left) * scaleX;
      const clickY = (e.clientY - rect.top) * scaleY;

      const tpl = COLLAGE_TEMPLATES.find(t => t.id === state.activeCollageTemplateId) || COLLAGE_TEMPLATES[0];
      const frameThickness = 28;
      const matX = frameThickness;
      const matY = frameThickness;
      const matW = DOM.collageRenderCanvas.width - (frameThickness * 2);
      const matH = DOM.collageRenderCanvas.height - (frameThickness * 2);
      const padding = state.collageMatPadding;
      const bottomTitleSpace = state.collageShowTitle ? 80 : 20;

      const contentX = matX + padding;
      const contentY = matY + padding;
      const contentW = matW - (padding * 2);
      const contentH = matH - (padding * 2) - bottomTitleSpace;

      for (let i = 0; i < tpl.layout.length; i++) {
        const slot = tpl.layout[i];
        const sx = contentX + (slot.x / 100) * contentW;
        const sy = contentY + (slot.y / 100) * contentH;
        const sw = (slot.w / 100) * contentW;
        const sh = (slot.h / 100) * contentH;

        if (clickX >= sx && clickX <= sx + sw && clickY >= sy && clickY <= sy + sh) {
          selectCollageSlot(i);
          // Highlight card in panel
          const card = document.getElementById(`slot-card-${i}`);
          if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          renderCollageCanvas();
          break;
        }
      }
    });

    DOM.btnResetCollage.addEventListener('click', () => {
      const tpl = COLLAGE_TEMPLATES.find(t => t.id === state.activeCollageTemplateId) || COLLAGE_TEMPLATES[0];
      state.collageGap = 12; DOM.sliderCollageGap.value = 12; DOM.valCollageGap.textContent = '12px';
      state.collageMatPadding = 24; DOM.sliderCollageMat.value = 24; DOM.valCollageMat.textContent = '24px';
      state.collageCornerRadius = 6; DOM.sliderCollageRadius.value = 6; DOM.valCollageRadius.textContent = '6px';
      selectCollageTemplate(tpl.id);
    });

    DOM.btnGotoCollagePreview.addEventListener('click', () => navigateToScreen('screen-collage-preview'));
    DOM.btnSaveCollageQuick.addEventListener('click', () => navigateToScreen('screen-collage-preview'));

    // Collage Preview screen
    DOM.collageFormatPills.forEach(pill => {
      pill.addEventListener('click', () => {
        DOM.collageFormatPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        state.collageExportFormat = pill.dataset.cformat;
      });
    });

    DOM.btnDownloadCollage.addEventListener('click', triggerCollageDownload);
    DOM.btnCollageEditAgain.addEventListener('click', () => navigateToScreen('screen-collage-editor'));
    DOM.btnCollageChooseAnother.addEventListener('click', () => navigateToScreen('screen-collage-gallery'));

    // Modal
    DOM.modalBtnAnother.addEventListener('click', () => {
      DOM.saveSuccessModal.classList.remove('show');
      if (state.appMode === 'collage') {
        navigateToScreen('screen-collage-gallery');
      } else {
        navigateToScreen('screen-welcome');
      }
    });
    DOM.modalBtnClose.addEventListener('click', () => DOM.saveSuccessModal.classList.remove('show'));
  }

  // ===================================================================
  // THEME SELECTOR
  // ===================================================================
  function setupThemeSelector() {
    DOM.themeMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      DOM.themeMenu.classList.toggle('show');
    });

    window.addEventListener('click', () => {
      DOM.themeMenu.classList.remove('show');
    });

    const themeOptions = document.querySelectorAll('.theme-option');
    themeOptions.forEach(opt => {
      opt.addEventListener('click', () => {
        themeOptions.forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        document.body.className = opt.dataset.theme;
        DOM.currentThemeName.textContent = opt.textContent.trim();
        DOM.themeMenu.classList.remove('show');
      });
    });
  }

  // Start app on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
