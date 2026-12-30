/**
 * ============================================================================
 * Bara'ah Maya — Static Portfolio, E-Commerce & CMS-Lite Engine
 * Pure modern vanilla JavaScript (zero build step, GitHub Pages ready)
 *
 * Modules inside this file:
 *  1. Default Data & Persistence (gallery-data.json + localStorage override)
 *  2. Site Hydration & Theme Engine
 *  3. Paintings Gallery & Filter/Currency Controls
 *  4. Movable, Scalable Multi-Window Floating Lightbox (Drag + Resize + Zoom/Pan)
 *  5. Sliding Shopping Cart & Modular Checkout (`handleCheckout`)
 *  6. Videos & Lessons Page Hub (videos.html)
 *  7. Password-Protected Admin CMS-Lite Dashboard (Passcode: 3142718)
 * ============================================================================
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     1. Configuration & Embedded Default Data (Mirrors gallery-data.json)
     -------------------------------------------------------------------------- */
  const ADMIN_PASSCODE = '3142718'; // Playful nod to π (3.14) and e (2.718)
  const STORAGE_DATA_KEY = 'atelier_gallery_data_v2';
  const STORAGE_CART_KEY = 'atelier_cart_v1';
  const STORAGE_CURRENCY_KEY = 'atelier_currency_v1';
  const SESSION_ADMIN_KEY = 'atelier_admin_unlocked_v1';

  const DEFAULT_DATA = {
    site: {
      title: "Bara'ah Maya",
      artistName: "Bara'ah Maya",
      avatarImage: './assets/aistudio/BH_for_Linkedin_6b3c54d9.jpeg',
      heroKicker: 'Prague Atelier · Original Paintings & Mathematical Aesthetics',
      heroHeading: 'Where Brushwork Meets Quiet Geometry',
      heroSubtitle:
        'Original oil paintings on raw linen shaped by a decade of teaching mathematics—exploring golden proportions, harmonic resonance, and tactile light.',
      heroCtaText: 'Explore the Gallery',
      heroFeaturedId: 'art-01',
      aboutHeading: "A Painter's Hand, a Mathematician's Eye",
      aboutLead:
        'Before pigment ever touches raw linen, each canvas begins with a question of proportion—how a logarithmic spiral breathes inside an impasto horizon, or how prime intervals quiet a room.',
      aboutParagraphs: [
        'I am a self-employed fine artist based in Prague, working primarily in oil, cold wax, and raw mineral pigments on hand-primed Belgian linen. Alongside my studio practice, I have spent over twelve years as a mathematics educator and lifelong student of geometry, calculus, and number theory.',
        'To me, painting and mathematics are twin languages for noticing hidden order. In the classroom, I help students see proofs as visual stories; in the studio, I let expressive palette-knife texture soften the rigor of compass arcs, wave interference, and polyhedral light.',
        'Every original painting leaves the studio signed, varnished, and accompanied by a signed Certificate of Authenticity noting the geometric construction behind the composition.'
      ],
      contactEmail: 'studio@baraahmaya.art',
      contactLocation: 'Vinohrady, Prague · Czech Republic',
      studioHours: 'Visits by private appointment · Worldwide insured crate shipping',
      currencyDefault: 'CZK',
      exchangeRateEurToCzk: 25,
      accentTheme: 'lapis',
      showCourses: false,
      formspreeEndpoint: ''
    },
    products: [
      {
        id: 'art-01',
        catalogNo: 'No. 01',
        type: 'painting',
        title: 'Golden Solstice Study',
        year: '2026',
        medium: 'Oil, burnt ochre pigment & 23k gold leaf on raw linen',
        dimensions: '90 × 68 cm',
        priceCZK: 28500,
        priceEUR: 1140,
        available: true,
        featured: true,
        aspectRatio: '4:3',
        image: './src/assets/images/painting_golden_solstice_1798605364486.jpg',
        mathNote: 'Constructed on nested φ = (1 + √5)/2 divisions with hand-burnished logarithmic arcs.',
        story:
          'Painted across six weeks of winter morning light, Golden Solstice Study balances raw, unprimed linen fibers against sweeping impasto strokes of Prussian blue and warm burnt sienna. A delicate 23-karat gold leaf spiral anchors the lower-right horizon, recalling how natural erosion and mathematical proportion converge at equilibrium.',
        shippingNote: 'Ships stretched and wired in a custom wooden art crate with full transit insurance.'
      },
      {
        id: 'art-02',
        catalogNo: 'No. 02',
        type: 'painting',
        title: 'Lapis Harmonics II',
        year: '2026',
        medium: 'Oil & cold wax medium on gessoed birch panel',
        dimensions: '60 × 80 cm',
        priceCZK: 22000,
        priceEUR: 880,
        available: true,
        featured: false,
        aspectRatio: '3:4',
        image: './src/assets/images/painting_lapis_harmonics_1798605364732.jpg',
        mathNote: 'Incised chalk-white curves trace superposed sine waves y = sin(kx) + ½sin(2kx).',
        story:
          'Inspired by Fourier series and evening light across blue stone facades, this vertical panel layers twelve translucent glazes of ultramarine, indigo, and warm parchment ivory. Fine standing-wave lines were drawn directly into damp cold wax with an etching needle, catching subtle side light from every viewing angle.',
        shippingNote: 'Ready to hang on recessed birch cradle; shipped in archival foam-lined art packaging.'
      },
      {
        id: 'art-03',
        catalogNo: 'No. 03',
        type: 'painting',
        title: 'Bohemian Polyhedra',
        year: '2025',
        medium: 'Oil on hand-primed Belgian linen',
        dimensions: '75 × 56 cm',
        priceCZK: 24800,
        priceEUR: 990,
        available: true,
        featured: false,
        aspectRatio: '4:3',
        image: './src/assets/images/painting_bohemian_polyhedra_1798605367469.jpg',
        mathNote: 'A quiet dialogue between the regular icosahedron (V − E + F = 2), sphere, and proportional divider.',
        story:
          "A contemporary nod to Renaissance studio still lifes, Bohemian Polyhedra gathers three objects from my teaching desk—a hand-blown Bohemian glass icosahedron, a warm alabaster sphere, and my grandfather's brass proportional divider—resting on fractured limestone beside an open afternoon window.",
        shippingNote: 'Ships stretched on museum-grade kiln-dried pine bars with Certificate of Authenticity.'
      },
      {
        id: 'art-04',
        catalogNo: 'No. 04',
        type: 'painting',
        title: "Euler's Nocturne",
        year: '2025',
        medium: 'Oil on unstretched archival linen (mounted on panel)',
        dimensions: '50 × 66 cm',
        priceCZK: 18500,
        priceEUR: 740,
        available: false,
        featured: false,
        aspectRatio: '3:4',
        image: './src/assets/images/painting_euler_nocturne_1798605367092.jpg',
        mathNote: 'Concentric nocturnal ripples echo periodic circular motion on the complex unit circle e^(iθ).',
        story:
          "Painted from sketches made along the Vltava at dusk, Euler's Nocturne meditates on quiet rotational symmetry. Deep indigo brushwork recedes into wooded silhouettes while thick, pale-gold impasto ripples catch a slender crescent moon in the center of the water.",
        shippingNote: 'Private Collection, Vienna. Commissions in a related palette available upon request.'
      },
      {
        id: 'art-05',
        catalogNo: 'No. 05',
        type: 'painting',
        title: 'Tessellation Botanica',
        year: '2026',
        medium: 'Oil glaze, raw umber & archival graphite on raw linen',
        dimensions: '80 × 60 cm',
        priceCZK: 21200,
        priceEUR: 850,
        available: true,
        featured: false,
        aspectRatio: '4:3',
        image: './src/assets/images/painting_tessellation_botanica_1798605366025.jpg',
        mathNote: 'Phyllotaxis spiral divergence angle ≈ 137.5° paired with equiangular chamber growth.',
        story:
          'Botanical growth follows quiet mathematical economy. In Tessellation Botanica, I left the initial compass-and-straightedge graphite construction lines visible beneath translucent washes of forest sage, raw umber, and muted bronze—revealing the invisible scaffolding shared by a wild teasel head and a chambered nautilus.',
        shippingNote: 'Sealed with matte UV archival varnish; ships worldwide with tracked courier.'
      },
      {
        id: 'art-06',
        catalogNo: 'No. 06',
        type: 'painting',
        title: 'Prime Horizons',
        year: '2025',
        medium: 'Heavy impasto oil on raw linen canvas',
        dimensions: '70 × 70 cm',
        priceCZK: 19600,
        priceEUR: 785,
        available: true,
        featured: false,
        aspectRatio: '4:3',
        image: './src/assets/images/painting_prime_horizons_1798605367325.jpg',
        mathNote: 'Vertical and horizontal column widths correspond proportionally to the sequence 2, 3, 5, 7, 11.',
        story:
          'Built strictly with wide steel palette knives, Prime Horizons translates the irregular yet deeply balanced rhythm of prime numbers into warm architectural slabs of Venetian red, slate indigo, travertine cream, and raw sienna. Every edge retains physical ridges that cast subtle micro-shadows across the canvas.',
        shippingNote: 'Ready to hang unframed or in a natural oak floater frame upon request.'
      },
      {
        id: 'course-01',
        catalogNo: 'Course 01',
        type: 'course',
        title: 'Geometry of Composition for Painters',
        year: '2026',
        medium: 'Self-paced Digital Video Course · 8 HD Lessons + PDF Worksheets',
        dimensions: '4.5 hours total',
        priceCZK: 2400,
        priceEUR: 96,
        available: true,
        featured: false,
        aspectRatio: '4:3',
        image: './src/assets/images/painting_golden_solstice_1798605364486.jpg',
        mathNote: 'Covers golden rectangles, harmonic armatures, root-2 grids, and organic focal balance.',
        story:
          'A practical, studio-filmed course showing painters how to use classical geometric armatures without stiffening their brushwork. Includes downloadable transparent grid overlays, live oil-sketch demonstrations, and composition critiques.',
        shippingNote: 'Instant digital access link delivered via email upon purchase.'
      },
      {
        id: 'course-02',
        catalogNo: 'Course 02',
        type: 'course',
        title: 'Visual Calculus & Mathematical Intuition',
        year: '2026',
        medium: 'Digital Lesson Series · 10 Illustrated Lectures + Problem Guide',
        dimensions: '6 hours total',
        priceCZK: 1950,
        priceEUR: 78,
        available: true,
        featured: false,
        aspectRatio: '4:3',
        image: './src/assets/images/painting_lapis_harmonics_1798605364732.jpg',
        mathNote: 'Limits, derivatives, integrals, and Fourier waves taught through hand-drawn visual geometry.',
        story:
          'Designed for curious adults, high school students, and creative minds who want to truly understand why calculus works rather than memorize formulas. Every concept is drawn visually from first principles.',
        shippingNote: 'Instant digital access link delivered via email upon purchase.'
      }
    ],
    videos: [
      {
        id: 'vid-01',
        title: 'Laying Gold Leaf Along a Fibonacci Spiral on Raw Linen',
        category: 'Painting Process',
        duration: '12:18',
        date: 'March 2026',
        youtubeId: 'M7lc1UVf-VE',
        description:
          'A quiet studio time-lapse and commentary showing how I prime raw Belgian linen, map compass arcs in charcoal, and apply 23k gold leaf over textured burnt ochre oil glazes.'
      },
      {
        id: 'vid-02',
        title: "Why Euler's Identity Feels Like a Painting",
        category: 'Math Concepts',
        duration: '14:45',
        date: 'February 2026',
        youtubeId: 'mvmuCPvRoWQ',
        description:
          'An intuitive visual walk through e^(iπ) + 1 = 0 using rotation, growth, and symmetry—drawn step by step on studio paper so every symbol becomes tangible.'
      },
      {
        id: 'vid-03',
        title: 'Mixing Cold Wax & Ultramarine Glazes for Atmospheric Depth',
        category: 'Painting Process',
        duration: '09:52',
        date: 'January 2026',
        youtubeId: 'aqz-KE-bpKQ',
        description:
          'How cold wax medium transforms oil pigment into a luminous, matte surface ideal for incising fine geometric lines and standing-wave textures.'
      }
    ]
  };

  /* --------------------------------------------------------------------------
     2. Application State
     -------------------------------------------------------------------------- */
  const state = {
    data: cloneDeep(DEFAULT_DATA),
    hasLocalOverride: false,
    currency: 'CZK',
    activeFilter: 'all',
    activeVideoFilter: 'all',
    cart: [],
    openWindows: new Map(), // productId -> windowState
    topZIndex: 62,
    adminTab: 'artworks',
    editingProductId: null,
    editingVideoId: null,
    pendingDeleteId: null
  };

  /* --------------------------------------------------------------------------
     3. Utility Helpers
     -------------------------------------------------------------------------- */
  function cloneDeep(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatMoney(amount, currency) {
    const num = Math.round(Number(amount) || 0);
    if (currency === 'EUR') {
      return `€${num.toLocaleString('en-IE')}`;
    }
    return `${num.toLocaleString('cs-CZ')} Kč`;
  }

  function getProductPrice(product, currency) {
    const rate = Number(state.data.site.exchangeRateEurToCzk) || 25;
    if (currency === 'EUR') {
      return Number(product.priceEUR) || Math.round((Number(product.priceCZK) || 0) / rate);
    }
    return Number(product.priceCZK) || Math.round((Number(product.priceEUR) || 0) * rate);
  }

  function extractYouTubeId(input) {
    const raw = String(input || '').trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) return raw;
    const match = raw.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : '';
  }

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast-msg';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 180ms ease';
      setTimeout(() => el.remove(), 200);
    }, 2600);
  }

  /* --------------------------------------------------------------------------
     4. Data Persistence (gallery-data.json + localStorage CMS-lite)
     -------------------------------------------------------------------------- */
  async function loadSiteData() {
    // 1. Check localStorage first so live Admin edits persist immediately
    try {
      const saved = localStorage.getItem(STORAGE_DATA_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.site && Array.isArray(parsed.products)) {
          state.data = normalizeData(parsed);
          state.hasLocalOverride = true;
        }
      }
    } catch (_) {
      // Ignore malformed localStorage
    }

    // 2. If no localStorage override, fetch ./gallery-data.json (works on GitHub Pages)
    if (!state.hasLocalOverride && window.location.protocol.startsWith('http')) {
      try {
        const resp = await fetch('./gallery-data.json', { cache: 'no-cache' });
        if (resp.ok) {
          const json = await resp.json();
          if (json && json.site && Array.isArray(json.products)) {
            state.data = normalizeData(json);
          }
        }
      } catch (_) {
        // Gracefully keep embedded DEFAULT_DATA
      }
    }

    // 3. Restore currency & cart
    try {
      const savedCurrency = localStorage.getItem(STORAGE_CURRENCY_KEY);
      state.currency = savedCurrency === 'EUR' || savedCurrency === 'CZK'
        ? savedCurrency
        : state.data.site.currencyDefault || 'CZK';
    } catch (_) {
      state.currency = state.data.site.currencyDefault || 'CZK';
    }

    try {
      const savedCart = JSON.parse(localStorage.getItem(STORAGE_CART_KEY) || '[]');
      if (Array.isArray(savedCart)) {
        state.cart = savedCart.filter((item) => item && item.id && item.qty > 0);
      }
    } catch (_) {
      state.cart = [];
    }
  }

  function normalizeData(raw) {
    return {
      site: Object.assign({}, DEFAULT_DATA.site, raw.site || {}),
      products: Array.isArray(raw.products) ? raw.products : cloneDeep(DEFAULT_DATA.products),
      videos: Array.isArray(raw.videos) ? raw.videos : cloneDeep(DEFAULT_DATA.videos)
    };
  }

  function saveSiteDataToLocal() {
    try {
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(state.data));
      state.hasLocalOverride = true;
      return true;
    } catch (err) {
      showToast('Storage quota reached. Use an image path/URL or download JSON.');
      return false;
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(state.cart));
    } catch (_) {
      // Ignore storage errors
    }
  }

  /* --------------------------------------------------------------------------
     5. Hydrate Theme, Copy, Hero, About & Contact
     -------------------------------------------------------------------------- */
  function applyThemeAndSiteCopy() {
    const s = state.data.site;
    document.documentElement.setAttribute('data-theme', s.accentTheme || 'lapis');

    document.querySelectorAll('[data-bind="site-title"]').forEach((el) => {
      el.textContent = s.title;
    });

    if (s.avatarImage) {
      document.querySelectorAll('[data-bind="artist-avatar"]').forEach((img) => {
        img.src = s.avatarImage;
        img.alt = `Portrait of ${s.title}`;
      });
    }

    const footerYear = document.getElementById('footerYear');
    if (footerYear) footerYear.textContent = String(new Date().getFullYear());

    if (document.body.dataset.page === 'home') {
      document.title = `${s.title} — Original Paintings & Mathematical Aesthetics`;
      setText('heroKicker', s.heroKicker);
      setText('heroHeading', s.heroHeading);
      setText('heroSubtitle', s.heroSubtitle);
      setText('heroCtaBtn', s.heroCtaText || 'Explore the Gallery');
      setText('aboutHeading', s.aboutHeading);
      setText('aboutLead', s.aboutLead);
      setText('contactLocationText', s.contactLocation);
      setText('contactHoursText', s.studioHours);

      const emailLink = document.getElementById('contactEmailLink');
      if (emailLink) {
        emailLink.textContent = s.contactEmail;
        emailLink.href = `mailto:${s.contactEmail}`;
      }

      // About paragraphs
      const proseEl = document.getElementById('aboutProse');
      if (proseEl) {
        const paragraphs = Array.isArray(s.aboutParagraphs) ? s.aboutParagraphs : [];
        proseEl.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
      }

      // Featured painting in Hero
      const featured =
        state.data.products.find((p) => p.id === s.heroFeaturedId) ||
        state.data.products.find((p) => p.featured && p.type === 'painting') ||
        state.data.products.find((p) => p.type === 'painting') ||
        state.data.products[0];

      if (featured) {
        const heroImg = document.getElementById('heroFeaturedImg');
        if (heroImg) {
          heroImg.src = featured.image;
          heroImg.alt = `${featured.title} — ${featured.medium}`;
        }
        setText('heroFeaturedTitle', featured.title);
        setText('heroFeaturedDims', featured.dimensions);
        setText('heroFeaturedMeta', `${featured.catalogNo} · ${featured.year}`);
        const heroBtn = document.getElementById('heroFeaturedBtn');
        if (heroBtn) {
          heroBtn.dataset.productId = featured.id;
        }
      }

      // Toggle Digital Courses filter button visibility
      const coursesBtn = document.getElementById('coursesFilterBtn');
      if (coursesBtn) {
        const hasCourses = state.data.products.some((p) => p.type === 'course');
        coursesBtn.hidden = !(s.showCourses && hasCourses);
        if (coursesBtn.hidden && state.activeFilter === 'course') {
          state.activeFilter = 'all';
        }
      }

      syncCurrencyButtons();
      renderGallery();
    }

    if (document.body.dataset.page === 'videos') {
      document.title = `Videos & Lessons — ${s.title}`;
      renderVideos();
    }

    renderCart();
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value != null) el.textContent = value;
  }

  function syncCurrencyButtons() {
    document.querySelectorAll('[data-currency]').forEach((btn) => {
      const isActive = btn.dataset.currency === state.currency;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  /* --------------------------------------------------------------------------
     6. Interactive Paintings Gallery & Shop Rendering
     -------------------------------------------------------------------------- */
  function renderGallery() {
    const grid = document.getElementById('artworkGrid');
    if (!grid) return;

    const showCourses = Boolean(state.data.site.showCourses);
    const items = state.data.products.filter((item) => {
      if (!showCourses && item.type === 'course') return false;
      if (state.activeFilter === 'available') return item.type === 'painting' && item.available;
      if (state.activeFilter === 'sold') return item.type === 'painting' && !item.available;
      if (state.activeFilter === 'course') return item.type === 'course';
      return true;
    });

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p>No artworks match this filter yet.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = items
      .map((item) => {
        const priceFormatted = formatMoney(getProductPrice(item, state.currency), state.currency);
        const statusText = item.type === 'course'
          ? 'Digital Course'
          : item.available
          ? 'Available'
          : 'Sold';
        const statusClass = item.available ? 'status-available-text' : 'status-sold-text';
        const inCart = state.cart.some((c) => c.id === item.id);
        const actionLabel = !item.available
          ? 'Inquire'
          : inCart && item.type === 'painting'
          ? 'In Cart'
          : 'Add to Cart';

        return `
          <article class="artwork-card" data-product-id="${escapeHtml(item.id)}">
            <div class="artwork-frame" data-open-lightbox="${escapeHtml(item.id)}" tabindex="0" role="button" aria-label="Open ${escapeHtml(item.title)} in floating inspection window">
              <div class="artwork-fallback" aria-hidden="true">
                <span class="mono" style="font-size:0.75rem;">${escapeHtml(item.catalogNo)}</span>
                <span class="artwork-fallback-title">${escapeHtml(item.title)}</span>
              </div>
              <img
                class="artwork-img"
                src="${escapeHtml(item.image)}"
                alt="${escapeHtml(item.title)} — ${escapeHtml(item.medium)}"
                loading="lazy"
                referrerpolicy="no-referrer"
                onerror="this.style.display='none'"
              />
              <div class="artwork-hover-overlay">
                <div class="overlay-top-meta">
                  <span class="overlay-title">${escapeHtml(item.title)}</span>
                  <span class="overlay-price">${escapeHtml(priceFormatted)}</span>
                </div>
                <div class="overlay-actions">
                  <button type="button" class="overlay-btn" data-open-lightbox="${escapeHtml(item.id)}">
                    View Details
                  </button>
                  <button
                    type="button"
                    class="overlay-btn overlay-btn-primary"
                    data-quick-action="${item.available ? 'cart' : 'inquire'}"
                    data-product-id="${escapeHtml(item.id)}"
                  >
                    ${escapeHtml(actionLabel)}
                  </button>
                </div>
              </div>
            </div>

            <div class="artwork-info">
              <div class="artwork-meta-line">
                <span class="mono">${escapeHtml(item.catalogNo)}</span>
                <span aria-hidden="true">·</span>
                <span class="mono">${escapeHtml(item.dimensions)}</span>
                <span aria-hidden="true">·</span>
                <span class="${statusClass}">${escapeHtml(statusText)}</span>
              </div>
              <div class="artwork-title-row">
                <button type="button" class="artwork-title-btn" data-open-lightbox="${escapeHtml(item.id)}">
                  ${escapeHtml(item.title)}
                </button>
                <span class="artwork-price">${escapeHtml(priceFormatted)}</span>
              </div>
              <p class="artwork-medium">${escapeHtml(item.medium)}</p>
              <div class="artwork-mobile-actions">
                <button type="button" class="btn btn-secondary btn-sm" style="flex:1;" data-open-lightbox="${escapeHtml(item.id)}">
                  Inspect
                </button>
                <button
                  type="button"
                  class="btn btn-primary btn-sm"
                  style="flex:1;"
                  data-quick-action="${item.available ? 'cart' : 'inquire'}"
                  data-product-id="${escapeHtml(item.id)}"
                >
                  ${escapeHtml(actionLabel)}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* --------------------------------------------------------------------------
     7. Movable, Scalable Multi-Window Floating Lightbox
     Supports: Drag by titlebar, Resize corners/edges, Zoom +/-/wheel + Pan,
     Reset, Maximize/Restore, Multiple simultaneous windows, Mobile adaptation
     -------------------------------------------------------------------------- */
  function openLightboxWindow(productId) {
    const product = state.data.products.find((p) => p.id === productId);
    const stage = document.getElementById('lightboxStage');
    if (!product || !stage) return;

    // If window is already open, focus it and pulse gently
    if (state.openWindows.has(productId)) {
      const existing = state.openWindows.get(productId);
      focusWindow(existing.el);
      return;
    }

    const offsetIndex = state.openWindows.size % 5;
    const defaultWidth = Math.min(920, window.innerWidth - 48);
    const defaultHeight = Math.min(620, window.innerHeight - 64);
    const defaultLeft = Math.max(
      20,
      Math.min(
        window.innerWidth - defaultWidth - 20,
        Math.round((window.innerWidth - defaultWidth) / 2) + offsetIndex * 28
      )
    );
    const defaultTop = Math.max(
      20,
      Math.min(
        window.innerHeight - defaultHeight - 20,
        Math.round((window.innerHeight - defaultHeight) / 2) + offsetIndex * 24
      )
    );

    const winEl = document.createElement('section');
    winEl.className = 'lightbox-window';
    winEl.setAttribute('role', 'dialog');
    winEl.setAttribute('aria-label', `${product.title} inspection window`);
    winEl.dataset.productId = product.id;
    winEl.style.left = `${defaultLeft}px`;
    winEl.style.top = `${defaultTop}px`;
    winEl.style.width = `${defaultWidth}px`;
    winEl.style.height = `${defaultHeight}px`;

    const primaryCurrency = state.currency;
    const secondaryCurrency = primaryCurrency === 'CZK' ? 'EUR' : 'CZK';
    const primaryPrice = formatMoney(getProductPrice(product, primaryCurrency), primaryCurrency);
    const secondaryPrice = formatMoney(getProductPrice(product, secondaryCurrency), secondaryCurrency);
    const typeLabel = product.type === 'course' ? 'Digital Course' : 'Original Painting';

    winEl.innerHTML = `
      <header class="lightbox-titlebar" data-drag-handle>
        <div class="lightbox-titlebar-left">
          <span class="lightbox-win-cat">${escapeHtml(product.catalogNo)}</span>
          <span class="lightbox-win-title">${escapeHtml(product.title)}</span>
        </div>
        <div class="lightbox-controls">
          <button type="button" class="win-ctrl-btn" data-win-action="reset" title="Reset size & zoom">Reset</button>
          <button type="button" class="win-ctrl-btn" data-win-action="maximize" title="Maximize / Restore">&#9723;</button>
          <button type="button" class="win-ctrl-btn win-ctrl-close" data-win-action="close" aria-label="Close window">&times;</button>
        </div>
      </header>

      <div class="lightbox-body">
        <div class="lightbox-canvas-pane" data-canvas-pane>
          <img
            class="lightbox-zoom-img"
            src="${escapeHtml(product.image)}"
            alt="${escapeHtml(product.title)}"
            referrerpolicy="no-referrer"
            draggable="false"
          />
          <div class="lightbox-zoom-bar" role="group" aria-label="Artwork zoom controls">
            <button type="button" class="win-ctrl-btn" data-zoom="out" aria-label="Zoom out">&minus;</button>
            <span class="zoom-readout" data-zoom-readout>100%</span>
            <button type="button" class="win-ctrl-btn" data-zoom="in" aria-label="Zoom in">+</button>
            <button type="button" class="win-ctrl-btn" data-zoom="reset" title="Reset zoom to 100%">1:1</button>
          </div>
        </div>

        <div class="lightbox-info-pane">
          <div>
            <div class="artwork-meta-line" style="margin-bottom:0.35rem;">
              <span class="mono">${escapeHtml(product.catalogNo)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(typeLabel)}</span>
              <span aria-hidden="true">·</span>
              <span class="${product.available ? 'status-available-text' : 'status-sold-text'}">
                ${product.available ? 'Available' : 'Sold'}
              </span>
            </div>
            <h3 class="lightbox-artwork-heading">${escapeHtml(product.title)}</h3>
          </div>

          <dl class="lightbox-meta-list">
            <div class="lightbox-meta-item">
              <dt>Year</dt>
              <dd class="mono">${escapeHtml(product.year || '—')}</dd>
            </div>
            <div class="lightbox-meta-item">
              <dt>${product.type === 'course' ? 'Duration' : 'Dimensions'}</dt>
              <dd class="mono">${escapeHtml(product.dimensions || '—')}</dd>
            </div>
            <div class="lightbox-meta-item">
              <dt>Medium</dt>
              <dd>${escapeHtml(product.medium || '—')}</dd>
            </div>
          </dl>

          <p class="lightbox-story">${escapeHtml(product.story || '')}</p>

          ${
            product.mathNote
              ? `<div class="lightbox-math-note">
                   <strong>Geometric &amp; Mathematical Note</strong>
                   <span>${escapeHtml(product.mathNote)}</span>
                 </div>`
              : ''
          }

          ${
            product.shippingNote
              ? `<p style="font-size:0.82rem;color:var(--ink-muted);margin:0;">${escapeHtml(product.shippingNote)}</p>`
              : ''
          }

          <div class="lightbox-purchase-bar">
            <div class="lightbox-price-line">
              <span class="lightbox-price-primary">${escapeHtml(primaryPrice)}</span>
              <span class="lightbox-price-secondary">${escapeHtml(secondaryPrice)}</span>
            </div>
            ${
              product.available
                ? `<button type="button" class="btn btn-primary" data-win-add-cart="${escapeHtml(product.id)}">
                     Add to Cart
                   </button>`
                : `<button type="button" class="btn btn-secondary" data-win-inquire="${escapeHtml(product.id)}">
                     Sold — Inquire About Similar Work
                   </button>`
            }
          </div>
        </div>
      </div>

      <div class="resize-handle resize-handle-e" data-resize="e" aria-hidden="true"></div>
      <div class="resize-handle resize-handle-s" data-resize="s" aria-hidden="true"></div>
      <div class="resize-handle resize-handle-sw" data-resize="sw" aria-hidden="true"></div>
      <div class="resize-handle resize-handle-se" data-resize="se" aria-hidden="true"></div>
    `;

    const winState = {
      id: product.id,
      el: winEl,
      zoom: 1,
      panX: 0,
      panY: 0,
      defaults: { left: defaultLeft, top: defaultTop, width: defaultWidth, height: defaultHeight }
    };

    stage.appendChild(winEl);
    state.openWindows.set(product.id, winState);
    focusWindow(winEl);
    wireLightboxInteractions(winState);
  }

  function focusWindow(winEl) {
    state.topZIndex += 1;
    winEl.style.zIndex = String(state.topZIndex);
  }

  function closeLightboxWindow(productId) {
    const winState = state.openWindows.get(productId);
    if (!winState) return;
    winState.el.remove();
    state.openWindows.delete(productId);
  }

  function wireLightboxInteractions(winState) {
    const winEl = winState.el;
    const titlebar = winEl.querySelector('[data-drag-handle]');
    const canvasPane = winEl.querySelector('[data-canvas-pane]');
    const zoomImg = winEl.querySelector('.lightbox-zoom-img');
    const zoomReadout = winEl.querySelector('[data-zoom-readout]');

    function applyZoomTransform(isDraggingPan) {
      if (winState.zoom <= 1) {
        winState.panX = 0;
        winState.panY = 0;
      }
      zoomImg.classList.toggle('is-dragging', Boolean(isDraggingPan));
      zoomImg.style.transform = `translate(${winState.panX}px, ${winState.panY}px) scale(${winState.zoom})`;
      zoomReadout.textContent = `${Math.round(winState.zoom * 100)}%`;
      canvasPane.classList.toggle('is-pannable', winState.zoom > 1);
    }

    function setZoom(nextZoom) {
      winState.zoom = Math.max(1, Math.min(4, Math.round(nextZoom * 100) / 100));
      applyZoomTransform(false);
    }

    // Focus on pointerdown anywhere inside window
    winEl.addEventListener('pointerdown', () => focusWindow(winEl));

    // Window header actions
    winEl.addEventListener('click', (e) => {
      const actionBtn = e.target.closest('[data-win-action]');
      if (actionBtn) {
        const action = actionBtn.dataset.winAction;
        if (action === 'close') {
          closeLightboxWindow(winState.id);
        } else if (action === 'maximize') {
          winEl.classList.toggle('is-maximized');
        } else if (action === 'reset') {
          winEl.classList.remove('is-maximized');
          winEl.style.left = `${winState.defaults.left}px`;
          winEl.style.top = `${winState.defaults.top}px`;
          winEl.style.width = `${winState.defaults.width}px`;
          winEl.style.height = `${winState.defaults.height}px`;
          winState.panX = 0;
          winState.panY = 0;
          setZoom(1);
        }
        return;
      }

      const zoomBtn = e.target.closest('[data-zoom]');
      if (zoomBtn) {
        const dir = zoomBtn.dataset.zoom;
        if (dir === 'in') setZoom(winState.zoom + 0.35);
        else if (dir === 'out') setZoom(winState.zoom - 0.35);
        else if (dir === 'reset') {
          winState.panX = 0;
          winState.panY = 0;
          setZoom(1);
        }
        return;
      }

      const addCartBtn = e.target.closest('[data-win-add-cart]');
      if (addCartBtn) {
        addToCart(addCartBtn.dataset.winAddCart);
        return;
      }

      const inquireBtn = e.target.closest('[data-win-inquire]');
      if (inquireBtn) {
        const prod = state.data.products.find((p) => p.id === inquireBtn.dataset.winInquire);
        closeLightboxWindow(winState.id);
        prefillContactInquiry(prod);
      }
    });

    // Double-click titlebar to maximize/restore
    titlebar.addEventListener('dblclick', (e) => {
      if (e.target.closest('button')) return;
      winEl.classList.toggle('is-maximized');
    });

    // Drag window by titlebar
    titlebar.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || window.innerWidth <= 768) return;
      if (winEl.classList.contains('is-maximized')) return;

      e.preventDefault();
      focusWindow(winEl);
      const startX = e.clientX;
      const startY = e.clientY;
      const rect = winEl.getBoundingClientRect();

      function onMove(ev) {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        const nextLeft = Math.max(-rect.width + 120, Math.min(window.innerWidth - 120, rect.left + dx));
        const nextTop = Math.max(8, Math.min(window.innerHeight - 52, rect.top + dy));
        winEl.style.left = `${nextLeft}px`;
        winEl.style.top = `${nextTop}px`;
      }

      function onUp() {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      }

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });

    // Smooth resize via edge & corner handles
    winEl.querySelectorAll('[data-resize]').forEach((handle) => {
      handle.addEventListener('pointerdown', (e) => {
        if (window.innerWidth <= 768) return;
        e.preventDefault();
        e.stopPropagation();
        winEl.classList.remove('is-maximized');
        focusWindow(winEl);

        const dir = handle.dataset.resize;
        const startX = e.clientX;
        const startY = e.clientY;
        const rect = winEl.getBoundingClientRect();
        const minW = 460;
        const minH = 380;

        function onMove(ev) {
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;

          if (dir.includes('e')) {
            const w = Math.max(minW, Math.min(window.innerWidth - rect.left - 12, rect.width + dx));
            winEl.style.width = `${w}px`;
          }
          if (dir.includes('s')) {
            const h = Math.max(minH, Math.min(window.innerHeight - rect.top - 12, rect.height + dy));
            winEl.style.height = `${h}px`;
          }
          if (dir.includes('w')) {
            const maxShrink = rect.width - minW;
            const clampedDx = Math.min(maxShrink, Math.max(-rect.left + 12, dx));
            winEl.style.left = `${rect.left + clampedDx}px`;
            winEl.style.width = `${rect.width - clampedDx}px`;
          }
        }

        function onUp() {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
        }

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    });

    // Mouse-wheel zoom inside canvas pane
    canvasPane.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.25 : -0.25;
        setZoom(winState.zoom + delta);
      },
      { passive: false }
    );

    // Click-drag pan when zoomed in > 100%
    canvasPane.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.lightbox-zoom-bar') || winState.zoom <= 1) return;
      e.preventDefault();
      const startX = e.clientX;
      const startY = e.clientY;
      const origPanX = winState.panX;
      const origPanY = winState.panY;

      function onMove(ev) {
        const limit = (winState.zoom - 1) * 260;
        winState.panX = Math.max(-limit, Math.min(limit, origPanX + (ev.clientX - startX)));
        winState.panY = Math.max(-limit, Math.min(limit, origPanY + (ev.clientY - startY)));
        applyZoomTransform(true);
      }

      function onUp() {
        applyZoomTransform(false);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      }

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });
  }

  function prefillContactInquiry(product) {
    const topic = document.getElementById('contactTopic');
    const msg = document.getElementById('contactMessage');
    const section = document.getElementById('contact');
    if (product && msg) {
      if (topic) topic.value = product.available ? 'Painting Acquisition' : 'Custom Commission';
      msg.value = product.available
        ? `Hello Bara'ah, I would like to inquire about "${product.title}" (${product.catalogNo}, ${product.dimensions}).`
        : `Hello Bara'ah, I admired "${product.title}" (${product.catalogNo}) in your archive and would love to discuss a related commission.`;
    }
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      if (msg) setTimeout(() => msg.focus(), 400);
    }
  }

  /* --------------------------------------------------------------------------
     8. Shopping Cart Drawer & Modular Checkout Engine
     -------------------------------------------------------------------------- */
  function addToCart(productId) {
    const product = state.data.products.find((p) => p.id === productId);
    if (!product || !product.available) return;

    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      if (product.type === 'painting') {
        showToast(`"${product.title}" is a 1/1 original and is already in your cart.`);
        openCartDrawer();
        return;
      }
      existing.qty += 1;
    } else {
      state.cart.push({ id: product.id, qty: 1 });
    }

    saveCart();
    renderCart();
    renderGallery();
    showToast(`Added "${product.title}" to cart.`);
    openCartDrawer();
  }

  function updateCartQuantity(productId, delta) {
    const idx = state.cart.findIndex((i) => i.id === productId);
    if (idx === -1) return;
    const product = state.data.products.find((p) => p.id === productId);
    const nextQty = state.cart[idx].qty + delta;

    if (nextQty <= 0) {
      state.cart.splice(idx, 1);
    } else if (product && product.type === 'painting') {
      state.cart[idx].qty = 1;
    } else {
      state.cart[idx].qty = nextQty;
    }

    saveCart();
    renderCart();
    renderGallery();
  }

  function removeFromCart(productId) {
    state.cart = state.cart.filter((i) => i.id !== productId);
    saveCart();
    renderCart();
    renderGallery();
  }

  function getHydratedCartItems() {
    return state.cart
      .map((entry) => {
        const product = state.data.products.find((p) => p.id === entry.id);
        if (!product) return null;
        return {
          product,
          qty: product.type === 'painting' ? 1 : entry.qty,
          unitPriceCZK: getProductPrice(product, 'CZK'),
          unitPriceEUR: getProductPrice(product, 'EUR')
        };
      })
      .filter(Boolean);
  }

  function renderCart() {
    const countEl = document.getElementById('headerCartCount');
    const container = document.getElementById('cartItemsContainer');
    const subtotalPrimaryEl = document.getElementById('cartSubtotalPrimary');
    const subtotalSecondaryEl = document.getElementById('cartSubtotalSecondary');
    const checkoutBtn = document.getElementById('proceedCheckoutBtn');

    const items = getHydratedCartItems();
    const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
    if (countEl) countEl.textContent = `(${totalCount})`;

    const totalCZK = items.reduce((sum, item) => sum + item.unitPriceCZK * item.qty, 0);
    const totalEUR = items.reduce((sum, item) => sum + item.unitPriceEUR * item.qty, 0);

    const primaryCurrency = state.currency;
    const secondaryCurrency = primaryCurrency === 'CZK' ? 'EUR' : 'CZK';
    if (subtotalPrimaryEl) {
      subtotalPrimaryEl.textContent = formatMoney(primaryCurrency === 'CZK' ? totalCZK : totalEUR, primaryCurrency);
    }
    if (subtotalSecondaryEl) {
      subtotalSecondaryEl.textContent = `≈ ${formatMoney(secondaryCurrency === 'CZK' ? totalCZK : totalEUR, secondaryCurrency)}`;
    }
    if (checkoutBtn) {
      checkoutBtn.disabled = items.length === 0;
    }

    if (!container) return;
    if (items.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:3rem 1rem;color:var(--ink-secondary);">
          <p style="margin:0 0 0.5rem;font-family:var(--font-display);font-size:1.35rem;color:var(--ink-primary);">Your cart is currently empty</p>
          <p style="margin:0;font-size:0.88rem;">Select an original painting from the gallery to reserve it for your collection.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = items
      .map(({ product, qty }) => {
        const linePrice = formatMoney(getProductPrice(product, primaryCurrency) * qty, primaryCurrency);
        const isPainting = product.type === 'painting';
        return `
          <div class="cart-item">
            <img class="cart-item-thumb" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.title)}" referrerpolicy="no-referrer" />
            <div>
              <h3 class="cart-item-title">${escapeHtml(product.title)}</h3>
              <div class="cart-item-meta">
                <span>${isPainting ? 'Physical Painting · 1/1 Original' : 'Digital Course'}</span>
                <span aria-hidden="true"> · </span>
                <span class="mono">${escapeHtml(linePrice)}</span>
              </div>
              <div class="cart-item-controls">
                <div class="qty-stepper" aria-label="Quantity for ${escapeHtml(product.title)}">
                  <button type="button" class="qty-btn" data-cart-dec="${escapeHtml(product.id)}" aria-label="Decrease quantity">&minus;</button>
                  <span class="qty-value">${qty}</span>
                  <button type="button" class="qty-btn" data-cart-inc="${escapeHtml(product.id)}" ${isPainting ? 'disabled title="Original 1/1 painting"' : ''} aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="remove-item-btn" data-cart-remove="${escapeHtml(product.id)}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function openCartDrawer() {
    document.getElementById('cartBackdrop')?.classList.add('is-open');
    const drawer = document.getElementById('cartDrawer');
    if (drawer) {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    }
  }

  function closeCartDrawer() {
    document.getElementById('cartBackdrop')?.classList.remove('is-open');
    const drawer = document.getElementById('cartDrawer');
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
  }

  /**
   * ==========================================================================
   * MODULAR PAYMENT INTEGRATION ENTRY POINT: handleCheckout(cartItems, customer)
   *
   * Currently simulates an instant Collector Order Confirmation & Email Inquiry
   * so the website works immediately on static GitHub Pages.
   *
   * When ready to accept live online card/bank payments, plug in one of:
   *
   * OPTION A — Stripe Payment Links (Zero Backend, GitHub Pages Compatible):
   *   Add a `stripePaymentLink` field to each artwork in gallery-data.json, or
   *   call a serverless endpoint (Cloudflare Worker / Netlify Function / Vercel):
   *   ```js
   *   const res = await fetch('https://your-worker.example.com/create-checkout-session', {
   *     method: 'POST',
   *     headers: { 'Content-Type': 'application/json' },
   *     body: JSON.stringify({ items: cartItems, currency: state.currency, customer })
   *   });
   *   const { checkoutUrl } = await res.json();
   *   window.location.href = checkoutUrl;
   *   ```
   *
   * OPTION B — PayPal Checkout (Client-Side JS SDK):
   *   Include <script src="https://www.paypal.com/sdk/js?client-id=YOUR_ID&currency=EUR"></script>
   *   and mount paypal.Buttons({ createOrder, onApprove }) inside #checkoutModalBody.
   *
   * OPTION C — Czech Payment Gateways (GoPay / Comgate):
   *   POST `cartItems` + `customer` to a lightweight serverless function that signs
   *   the GoPay/Comgate API request using your secret merchant key and returns
   *   `gw_url` / `redirect`, then redirect the buyer:
   *   ```js
   *   window.location.href = gatewayResponse.redirectUrl;
   *   ```
   * ==========================================================================
   */
  async function handleCheckout(cartItems, customerData) {
    const orderRef = `BM-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const currency = state.currency;
    const totalCZK = cartItems.reduce((s, item) => s + item.unitPriceCZK * item.qty, 0);
    const totalEUR = cartItems.reduce((s, item) => s + item.unitPriceEUR * item.qty, 0);

    // Build clean order payload ready for any future payment API
    const orderPayload = {
      orderRef,
      createdAt: new Date().toISOString(),
      currency,
      totalCZK,
      totalEUR,
      customer: customerData,
      items: cartItems.map(({ product, qty, unitPriceCZK, unitPriceEUR }) => ({
        id: product.id,
        catalogNo: product.catalogNo,
        type: product.type,
        title: product.title,
        qty,
        unitPriceCZK,
        unitPriceEUR
      }))
    };

    return orderPayload;
  }

  function openCheckoutModal() {
    const items = getHydratedCartItems();
    if (items.length === 0) return;

    closeCartDrawer();
    const modal = document.getElementById('checkoutModal');
    const body = document.getElementById('checkoutModalBody');
    if (!modal || !body) return;

    const hasPhysical = items.some((i) => i.product.type === 'painting');
    const hasDigital = items.some((i) => i.product.type === 'course');
    const primaryCurrency = state.currency;
    const totalPrimary = items.reduce(
      (sum, item) => sum + getProductPrice(item.product, primaryCurrency) * item.qty,
      0
    );

    body.innerHTML = `
      <div>
        <h3 style="margin:0 0 0.75rem;font-family:var(--font-display);font-size:1.3rem;">Order Summary</h3>
        <ul class="checkout-summary-list">
          ${items
            .map(
              ({ product, qty }) => `
              <li>
                <span>
                  <strong>${escapeHtml(product.title)}</strong>
                  <span style="color:var(--ink-muted);font-size:0.82rem;">
                    (${product.type === 'painting' ? 'Physical Original' : `Digital Course × ${qty}`})
                  </span>
                </span>
                <span class="mono">${escapeHtml(formatMoney(getProductPrice(product, primaryCurrency) * qty, primaryCurrency))}</span>
              </li>
            `
            )
            .join('')}
          <li style="font-weight:600;">
            <span>Estimated Total</span>
            <span class="mono">${escapeHtml(formatMoney(totalPrimary, primaryCurrency))}</span>
          </li>
        </ul>
      </div>

      <form id="checkoutForm">
        <div class="form-grid">
          <div class="form-field">
            <label class="form-label" for="buyerName">Full Name</label>
            <input class="form-input" id="buyerName" name="name" type="text" required placeholder="Jan Svoboda" />
          </div>
          <div class="form-field">
            <label class="form-label" for="buyerEmail">Email Address</label>
            <input class="form-input" id="buyerEmail" name="email" type="email" required placeholder="jan@example.com" />
          </div>

          ${
            hasPhysical
              ? `
                <div class="form-field full-width">
                  <div class="shipping-notice-box">
                    <strong>Physical Artwork Crating &amp; Insured Delivery:</strong> Original paintings ship stretched in custom wood crates from Prague. Exact courier quote and invoice are confirmed prior to dispatch.
                  </div>
                </div>
                <div class="form-field full-width">
                  <label class="form-label" for="buyerAddress">Shipping Street Address</label>
                  <input class="form-input" id="buyerAddress" name="address" type="text" required placeholder="Korunní 42" />
                </div>
                <div class="form-field">
                  <label class="form-label" for="buyerCity">City &amp; Postal Code</label>
                  <input class="form-input" id="buyerCity" name="city" type="text" required placeholder="120 00 Prague" />
                </div>
                <div class="form-field">
                  <label class="form-label" for="buyerCountry">Country</label>
                  <input class="form-input" id="buyerCountry" name="country" type="text" required value="Czech Republic" />
                </div>
                <div class="form-field full-width">
                  <label class="form-label" for="buyerShippingNote">Framing or Delivery Notes (Optional)</label>
                  <input class="form-input" id="buyerShippingNote" name="shippingNote" type="text" placeholder="e.g., Interested in oak floater frame or studio pickup" />
                </div>
              `
              : ''
          }

          ${
            hasDigital
              ? `
                <div class="form-field full-width">
                  <div class="shipping-notice-box">
                    <strong>Digital Course Access:</strong> Course download &amp; streaming credentials will be sent directly to your email address above.
                  </div>
                </div>
              `
              : ''
          }
        </div>

        <div class="form-footer">
          <span class="form-note">Payment gateway stub active — submits an order reservation summary.</span>
          <button type="submit" class="btn btn-primary">Confirm Order Reservation</button>
        </div>
      </form>
    `;

    openModal('checkoutModal');

    const form = document.getElementById('checkoutForm');
    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      const fd = new FormData(form);
      const customerData = {
        name: String(fd.get('name') || '').trim(),
        email: String(fd.get('email') || '').trim(),
        address: String(fd.get('address') || '').trim(),
        city: String(fd.get('city') || '').trim(),
        country: String(fd.get('country') || '').trim(),
        shippingNote: String(fd.get('shippingNote') || '').trim()
      };

      const order = await handleCheckout(items, customerData);

      // Clear cart after simulated reservation
      state.cart = [];
      saveCart();
      renderCart();
      renderGallery();

      const summaryPlain = [
        `Order Reservation ${order.orderRef}`,
        `Collector: ${customerData.name} (${customerData.email})`,
        customerData.address
          ? `Shipping: ${customerData.address}, ${customerData.city}, ${customerData.country}`
          : '',
        customerData.shippingNote ? `Note: ${customerData.shippingNote}` : '',
        '',
        'Selected Works:',
        ...order.items.map(
          (it) => `- ${it.title} (${it.catalogNo}) × ${it.qty} — ${formatMoney(order.currency === 'CZK' ? it.unitPriceCZK * it.qty : it.unitPriceEUR * it.qty, order.currency)}`
        ),
        '',
        `Total: ${formatMoney(order.currency === 'CZK' ? order.totalCZK : order.totalEUR, order.currency)}`
      ]
        .filter(Boolean)
        .join('\n');

      const mailtoHref = `mailto:${encodeURIComponent(state.data.site.contactEmail)}?subject=${encodeURIComponent(
        `Order Reservation ${order.orderRef} — ${state.data.site.title}`
      )}&body=${encodeURIComponent(summaryPlain)}`;

      body.innerHTML = `
        <div class="confirmation-box">
          <div class="confirmation-ref">Reference ${escapeHtml(order.orderRef)}</div>
          <h3 style="margin:0;font-family:var(--font-display);font-size:1.65rem;">Thank You, ${escapeHtml(customerData.name)}</h3>
          <p style="margin:0;color:var(--ink-secondary);font-size:0.94rem;">
            Your reservation summary has been prepared. Because this studio storefront runs statically before connecting Stripe, PayPal, or GoPay, please send the pre-filled inquiry email below (or copy the summary) so I can finalize insured shipping and payment details personally.
          </p>
          <pre style="margin:0;padding:1rem;background:var(--bg-surface);border:1px solid var(--border-hairline);border-radius:4px;font-family:var(--font-mono);font-size:0.78rem;white-space:pre-wrap;overflow-x:auto;">${escapeHtml(summaryPlain)}</pre>
          <div class="sync-actions">
            <a class="btn btn-primary" href="${mailtoHref}">Send Order Inquiry via Email</a>
            <button type="button" class="btn btn-secondary" id="copyOrderSummaryBtn">Copy Summary</button>
            <button type="button" class="btn btn-ghost" data-close-modal="checkoutModal">Close</button>
          </div>
        </div>
      `;

      document.getElementById('copyOrderSummaryBtn')?.addEventListener('click', () => {
        navigator.clipboard?.writeText(summaryPlain).then(
          () => showToast('Order summary copied to clipboard.'),
          () => showToast('Select and copy the summary text above.')
        );
      });
    });
  }

  /* --------------------------------------------------------------------------
     9. Videos & Lessons Page (videos.html)
     -------------------------------------------------------------------------- */
  function renderVideos() {
    const grid = document.getElementById('videoGrid');
    if (!grid) return;

    const videos = (state.data.videos || []).filter((v) => {
      if (state.activeVideoFilter === 'all') return true;
      return v.category === state.activeVideoFilter;
    });

    if (videos.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p>No videos in this category yet. Add new YouTube embeds anytime from the Admin dashboard.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = videos
      .map((video) => {
        const safeId = extractYouTubeId(video.youtubeId);
        return `
          <article class="video-card">
            <div class="video-embed-wrap">
              ${
                safeId
                  ? `<iframe
                       src="https://www.youtube-nocookie.com/embed/${escapeHtml(safeId)}?rel=0"
                       title="${escapeHtml(video.title)}"
                       loading="lazy"
                       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                       allowfullscreen
                     ></iframe>`
                  : `<div class="artwork-fallback"><span>Invalid YouTube Video ID</span></div>`
              }
            </div>
            <div class="video-card-body">
              <div class="artwork-meta-line">
                <span>${escapeHtml(video.category || 'Studio')}</span>
                <span aria-hidden="true">·</span>
                <span class="mono">${escapeHtml(video.duration || '')}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHtml(video.date || '')}</span>
              </div>
              <h2 class="video-card-title">${escapeHtml(video.title)}</h2>
              <p class="video-card-desc">${escapeHtml(video.description || '')}</p>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* --------------------------------------------------------------------------
     10. Contact Form (Formspree / EmailJS Ready)
     -------------------------------------------------------------------------- */
  function wireContactForm() {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('contactFeedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      const fd = new FormData(form);
      const endpoint = (state.data.site.formspreeEndpoint || '').trim();
      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const topic = String(fd.get('topic') || '').trim();
      const message = String(fd.get('message') || '').trim();

      // If user configured a real Formspree endpoint in Admin, POST directly to it
      if (endpoint && /^https:\/\/formspree\.io\/f\//.test(endpoint)) {
        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: fd
          });
          if (res.ok) {
            feedback.hidden = false;
            feedback.textContent = `Thank you, ${name}. Your message regarding "${topic}" has been sent to the studio.`;
            form.reset();
            return;
          }
        } catch (_) {
          // Fall through to mailto confirmation
        }
      }

      const mailto = `mailto:${encodeURIComponent(state.data.site.contactEmail)}?subject=${encodeURIComponent(
        `[${topic}] Message from ${name}`
      )}&body=${encodeURIComponent(`From: ${name} <${email}>\n\n${message}`)}`;

      feedback.hidden = false;
      feedback.innerHTML = `
        Thank you, <strong>${escapeHtml(name)}</strong>. Your studio inquiry is recorded locally.
        To deliver immediately without a Formspree endpoint configured,
        <a href="${mailto}" style="color:var(--accent);text-decoration:underline;">open in your email app</a>.
      `;
      form.reset();
    });
  }

  /* --------------------------------------------------------------------------
     11. Password-Protected Admin CMS-Lite Panel (Password: 3142718)
     -------------------------------------------------------------------------- */
  function openAdminFlow() {
    if (sessionStorage.getItem(SESSION_ADMIN_KEY) === 'true') {
      openAdminDashboard();
      return;
    }
    const errEl = document.getElementById('adminAuthError');
    const pwInput = document.getElementById('adminPasswordInput');
    if (errEl) errEl.hidden = true;
    if (pwInput) pwInput.value = '';
    openModal('adminAuthModal');
    setTimeout(() => pwInput?.focus(), 60);
  }

  function openAdminDashboard() {
    closeModal('adminAuthModal');
    renderAdminTab();
    openModal('adminModal');
  }

  function renderAdminTab() {
    document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.adminTab === state.adminTab);
    });

    const container = document.getElementById('adminTabContent');
    if (!container) return;

    if (state.adminTab === 'artworks') {
      renderAdminArtworksTab(container);
    } else if (state.adminTab === 'content') {
      renderAdminContentTab(container);
    } else if (state.adminTab === 'videos') {
      renderAdminVideosTab(container);
    } else if (state.adminTab === 'sync') {
      renderAdminSyncTab(container);
    }
  }

  function renderAdminArtworksTab(container) {
    const editing = state.editingProductId
      ? state.data.products.find((p) => p.id === state.editingProductId)
      : null;

    container.innerHTML = `
      <div class="admin-layout-split">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;">
            <strong style="font-size:0.95rem;">Catalog Items (${state.data.products.length})</strong>
            <button type="button" class="btn btn-secondary btn-sm" id="adminNewProductBtn">+ New Artwork</button>
          </div>
          <div class="admin-list">
            ${state.data.products
              .map(
                (p) => `
                <div class="admin-list-row">
                  <img class="admin-thumb" src="${escapeHtml(p.image)}" alt="" referrerpolicy="no-referrer" />
                  <div style="min-width:0;">
                    <div class="admin-row-title">${escapeHtml(p.title)}</div>
                    <div class="admin-row-meta mono">
                      ${escapeHtml(p.catalogNo)} · ${p.type === 'course' ? 'Course' : 'Painting'} · ${escapeHtml(formatMoney(p.priceCZK, 'CZK'))} · ${p.available ? 'Available' : 'Sold'}
                    </div>
                  </div>
                  <div class="admin-row-actions">
                    <button type="button" class="btn btn-secondary btn-sm" data-admin-edit-product="${escapeHtml(p.id)}">Edit</button>
                    <button type="button" class="btn btn-danger btn-sm" data-admin-delete-product="${escapeHtml(p.id)}">
                      ${state.pendingDeleteId === p.id ? 'Confirm?' : 'Delete'}
                    </button>
                  </div>
                </div>
              `
              )
              .join('')}
          </div>
        </div>

        <div class="admin-form-box">
          <h3 style="margin:0 0 1rem;font-family:var(--font-display);font-size:1.35rem;">
            ${editing ? `Edit: ${escapeHtml(editing.title)}` : 'Add New Painting or Course'}
          </h3>
          <form id="adminProductForm">
            <div class="form-grid">
              <div class="form-field full-width">
                <label class="form-label" for="prodTitle">Title</label>
                <input class="form-input" id="prodTitle" name="title" type="text" required value="${escapeHtml(editing ? editing.title : '')}" placeholder="Harmonic Study IV" />
              </div>

              <div class="form-field">
                <label class="form-label" for="prodType">Product Category</label>
                <select class="form-select" id="prodType" name="type">
                  <option value="painting" ${!editing || editing.type === 'painting' ? 'selected' : ''}>Physical Painting</option>
                  <option value="course" ${editing && editing.type === 'course' ? 'selected' : ''}>Digital Course</option>
                </select>
              </div>

              <div class="form-field">
                <label class="form-label" for="prodAvailable">Availability</label>
                <select class="form-select" id="prodAvailable" name="available">
                  <option value="true" ${!editing || editing.available ? 'selected' : ''}>Available</option>
                  <option value="false" ${editing && !editing.available ? 'selected' : ''}>Sold</option>
                </select>
              </div>

              <div class="form-field">
                <label class="form-label" for="prodCatalogNo">Catalog Number</label>
                <input class="form-input mono" id="prodCatalogNo" name="catalogNo" type="text" value="${escapeHtml(editing ? editing.catalogNo : `No. 0${state.data.products.length + 1}`)}" />
              </div>

              <div class="form-field">
                <label class="form-label" for="prodYear">Year</label>
                <input class="form-input mono" id="prodYear" name="year" type="text" value="${escapeHtml(editing ? editing.year : String(new Date().getFullYear()))}" />
              </div>

              <div class="form-field">
                <label class="form-label" for="prodDimensions">Dimensions (or Duration)</label>
                <input class="form-input mono" id="prodDimensions" name="dimensions" type="text" required value="${escapeHtml(editing ? editing.dimensions : '')}" placeholder="80 × 60 cm" />
              </div>

              <div class="form-field">
                <label class="form-label" for="prodMedium">Medium</label>
                <input class="form-input" id="prodMedium" name="medium" type="text" required value="${escapeHtml(editing ? editing.medium : '')}" placeholder="Oil on Belgian linen" />
              </div>

              <div class="form-field">
                <label class="form-label" for="prodPriceCZK">Price (CZK)</label>
                <input class="form-input mono" id="prodPriceCZK" name="priceCZK" type="number" min="0" required value="${editing ? editing.priceCZK : 18000}" />
              </div>

              <div class="form-field">
                <label class="form-label" for="prodPriceEUR">Price (EUR)</label>
                <input class="form-input mono" id="prodPriceEUR" name="priceEUR" type="number" min="0" required value="${editing ? editing.priceEUR : 720}" />
              </div>

              <div class="form-field full-width">
                <label class="form-label" for="prodImageFile">Upload Painting Image (Instant Preview)</label>
                <input class="form-input" id="prodImageFile" type="file" accept="image/*" />
              </div>

              <div class="form-field full-width">
                <label class="form-label" for="prodImageUrl">Or Image Path / URL (Recommended for GitHub Pages)</label>
                <input class="form-input mono" id="prodImageUrl" name="image" type="text" required value="${escapeHtml(editing ? editing.image : '')}" placeholder="./images/my-painting.jpg" />
                <img class="admin-upload-preview" id="prodImagePreview" src="${escapeHtml(editing ? editing.image : '')}" alt="Artwork preview" ${editing && editing.image ? '' : 'hidden'} referrerpolicy="no-referrer" />
              </div>

              <div class="form-field full-width">
                <label class="form-label" for="prodMathNote">Mathematical / Geometric Note (Optional)</label>
                <input class="form-input" id="prodMathNote" name="mathNote" type="text" value="${escapeHtml(editing ? editing.mathNote || '' : '')}" placeholder="e.g., Built on a 1 : √2 proportion grid" />
              </div>

              <div class="form-field full-width">
                <label class="form-label" for="prodStory">Story / Description Paragraph</label>
                <textarea class="form-textarea" id="prodStory" name="story" required>${escapeHtml(editing ? editing.story : '')}</textarea>
              </div>

              <div class="form-field full-width">
                <label class="form-label" for="prodShippingNote">Shipping / Delivery Note</label>
                <input class="form-input" id="prodShippingNote" name="shippingNote" type="text" value="${escapeHtml(editing ? editing.shippingNote || '' : 'Ships stretched in an insured wooden art crate.')}" />
              </div>
            </div>

            <div class="form-footer">
              ${editing ? '<button type="button" class="btn btn-ghost btn-sm" id="cancelEditProductBtn">Cancel Edit</button>' : '<span></span>'}
              <button type="submit" class="btn btn-primary">${editing ? 'Save Changes' : 'Add to Gallery'}</button>
            </div>
          </form>
        </div>
      </div>
    `;

    // Wire image file upload -> compressed Data URL preview
    const fileInput = document.getElementById('prodImageFile');
    const urlInput = document.getElementById('prodImageUrl');
    const previewImg = document.getElementById('prodImagePreview');
    const czkInput = document.getElementById('prodPriceCZK');
    const eurInput = document.getElementById('prodPriceEUR');

    czkInput?.addEventListener('input', () => {
      const rate = Number(state.data.site.exchangeRateEurToCzk) || 25;
      if (eurInput && czkInput.value) {
        eurInput.value = String(Math.round(Number(czkInput.value) / rate));
      }
    });

    urlInput?.addEventListener('input', () => {
      if (urlInput.value.trim()) {
        previewImg.src = urlInput.value.trim();
        previewImg.hidden = false;
      } else {
        previewImg.hidden = true;
      }
    });

    fileInput?.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      compressImageFileToDataUrl(file, 1400, 0.84)
        .then((dataUrl) => {
          urlInput.value = dataUrl;
          previewImg.src = dataUrl;
          previewImg.hidden = false;
          showToast('Image loaded for instant preview.');
        })
        .catch(() => showToast('Could not read the selected image file.'));
    });

    document.getElementById('adminNewProductBtn')?.addEventListener('click', () => {
      state.editingProductId = null;
      state.pendingDeleteId = null;
      renderAdminTab();
    });

    document.getElementById('cancelEditProductBtn')?.addEventListener('click', () => {
      state.editingProductId = null;
      renderAdminTab();
    });

    container.querySelectorAll('[data-admin-edit-product]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.editingProductId = btn.dataset.adminEditProduct;
        state.pendingDeleteId = null;
        renderAdminTab();
      });
    });

    container.querySelectorAll('[data-admin-delete-product]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.adminDeleteProduct;
        if (state.pendingDeleteId !== id) {
          state.pendingDeleteId = id;
          renderAdminTab();
          return;
        }
        state.data.products = state.data.products.filter((p) => p.id !== id);
        if (state.editingProductId === id) state.editingProductId = null;
        state.pendingDeleteId = null;
        closeLightboxWindow(id);
        saveSiteDataToLocal();
        applyThemeAndSiteCopy();
        renderAdminTab();
        showToast('Artwork removed from catalog.');
      });
    });

    document.getElementById('adminProductForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      if (!form.reportValidity()) return;
      const fd = new FormData(form);

      const record = {
        id: editing ? editing.id : `art-${Date.now()}`,
        catalogNo: String(fd.get('catalogNo') || '').trim() || `No. ${state.data.products.length + 1}`,
        type: String(fd.get('type') || 'painting'),
        title: String(fd.get('title') || '').trim(),
        year: String(fd.get('year') || '').trim(),
        medium: String(fd.get('medium') || '').trim(),
        dimensions: String(fd.get('dimensions') || '').trim(),
        priceCZK: Number(fd.get('priceCZK')) || 0,
        priceEUR: Number(fd.get('priceEUR')) || 0,
        available: String(fd.get('available')) === 'true',
        featured: editing ? Boolean(editing.featured) : false,
        aspectRatio: editing ? editing.aspectRatio || '4:3' : '4:3',
        image: String(fd.get('image') || '').trim(),
        mathNote: String(fd.get('mathNote') || '').trim(),
        story: String(fd.get('story') || '').trim(),
        shippingNote: String(fd.get('shippingNote') || '').trim()
      };

      if (editing) {
        const idx = state.data.products.findIndex((p) => p.id === editing.id);
        if (idx !== -1) state.data.products[idx] = record;
      } else {
        state.data.products.unshift(record);
      }

      if (saveSiteDataToLocal()) {
        state.editingProductId = null;
        applyThemeAndSiteCopy();
        renderAdminTab();
        showToast(editing ? 'Artwork updated.' : 'New artwork published locally.');
      }
    });
  }

  function renderAdminContentTab(container) {
    const s = state.data.site;
    const themes = [
      { id: 'lapis', label: 'Deep Lapis', color: '#1E3A8A' },
      { id: 'forest', label: 'Forest Ink', color: '#14532D' },
      { id: 'umber', label: 'Bronze Umber', color: '#78350F' },
      { id: 'cinnabar', label: 'Venetian Cinnabar', color: '#9A3412' }
    ];

    container.innerHTML = `
      <form id="adminContentForm">
        <div class="form-grid">
          <div class="form-field full-width">
            <label class="form-label">Curated Gallery Accent Theme</label>
            <div class="theme-swatches">
              ${themes
                .map(
                  (t) => `
                  <button type="button" class="theme-swatch-btn ${s.accentTheme === t.id ? 'is-active' : ''}" data-select-theme="${t.id}">
                    <span class="swatch-chip" style="background:${t.color};"></span>
                    <span class="swatch-label">${t.label}</span>
                  </button>
                `
                )
                .join('')}
            </div>
            <input type="hidden" name="accentTheme" id="adminThemeInput" value="${escapeHtml(s.accentTheme)}" />
          </div>

          <div class="form-field">
            <label class="form-label" for="siteTitleInput">Website / Atelier Title</label>
            <input class="form-input" id="siteTitleInput" name="title" type="text" required value="${escapeHtml(s.title)}" />
          </div>

          <div class="form-field">
            <label class="form-label" for="siteEmailInput">Contact Email</label>
            <input class="form-input" id="siteEmailInput" name="contactEmail" type="email" required value="${escapeHtml(s.contactEmail)}" />
          </div>

          <div class="form-field">
            <label class="form-label" for="siteAvatarFile">Upload New Artist Avatar</label>
            <input class="form-input" id="siteAvatarFile" type="file" accept="image/*" />
          </div>

          <div class="form-field">
            <label class="form-label" for="siteAvatarUrl">Or Avatar Image Path / URL</label>
            <input class="form-input mono" id="siteAvatarUrl" name="avatarImage" type="text" value="${escapeHtml(s.avatarImage || '')}" placeholder="./assets/aistudio/BH_for_Linkedin_6b3c54d9.jpeg" />
          </div>

          <div class="form-field full-width">
            <label class="form-label" for="siteHeroHeading">Hero Heading</label>
            <input class="form-input" id="siteHeroHeading" name="heroHeading" type="text" required value="${escapeHtml(s.heroHeading)}" />
          </div>

          <div class="form-field full-width">
            <label class="form-label" for="siteHeroSubtitle">Hero Subtitle</label>
            <textarea class="form-textarea" id="siteHeroSubtitle" name="heroSubtitle" style="min-height:84px;">${escapeHtml(s.heroSubtitle)}</textarea>
          </div>

          <div class="form-field full-width">
            <label class="form-label" for="siteAboutHeading">About Me Heading</label>
            <input class="form-input" id="siteAboutHeading" name="aboutHeading" type="text" value="${escapeHtml(s.aboutHeading)}" />
          </div>

          <div class="form-field full-width">
            <label class="form-label" for="siteAboutLead">About Me Pull Quote</label>
            <textarea class="form-textarea" id="siteAboutLead" name="aboutLead" style="min-height:76px;">${escapeHtml(s.aboutLead)}</textarea>
          </div>

          <div class="form-field full-width">
            <label class="form-label" for="siteAboutParagraphs">About Me Paragraphs (Separate paragraphs with a blank line)</label>
            <textarea class="form-textarea" id="siteAboutParagraphs" name="aboutParagraphs" style="min-height:150px;">${escapeHtml((s.aboutParagraphs || []).join('\n\n'))}</textarea>
          </div>

          <div class="form-field">
            <label class="form-label" for="siteLocationInput">Studio Location</label>
            <input class="form-input" id="siteLocationInput" name="contactLocation" type="text" value="${escapeHtml(s.contactLocation)}" />
          </div>

          <div class="form-field">
            <label class="form-label" for="siteFormspreeInput">Formspree Endpoint URL (Optional)</label>
            <input class="form-input mono" id="siteFormspreeInput" name="formspreeEndpoint" type="url" value="${escapeHtml(s.formspreeEndpoint || '')}" placeholder="https://formspree.io/f/yourId" />
          </div>

          <div class="form-field">
            <label class="form-label" for="siteShowCourses">Digital Courses Shop Category</label>
            <select class="form-select" id="siteShowCourses" name="showCourses">
              <option value="false" ${!s.showCourses ? 'selected' : ''}>Hidden (Paintings Only)</option>
              <option value="true" ${s.showCourses ? 'selected' : ''}>Visible in Gallery &amp; Shop</option>
            </select>
          </div>

          <div class="form-field">
            <label class="form-label" for="siteFeaturedId">Hero Featured Painting</label>
            <select class="form-select" id="siteFeaturedId" name="heroFeaturedId">
              ${state.data.products
                .filter((p) => p.type === 'painting')
                .map(
                  (p) =>
                    `<option value="${escapeHtml(p.id)}" ${s.heroFeaturedId === p.id ? 'selected' : ''}>${escapeHtml(p.title)}</option>`
                )
                .join('')}
            </select>
          </div>
        </div>

        <div class="form-footer">
          <span class="form-note">Changes apply immediately in your browser.</span>
          <button type="submit" class="btn btn-primary">Save Site Content &amp; Theme</button>
        </div>
      </form>
    `;

    container.querySelectorAll('[data-select-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const theme = btn.dataset.selectTheme;
        document.getElementById('adminThemeInput').value = theme;
        document.documentElement.setAttribute('data-theme', theme);
        container.querySelectorAll('[data-select-theme]').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.selectTheme === theme)
        );
      });
    });

    document.getElementById('siteAvatarFile')?.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      compressImageFileToDataUrl(file, 800, 0.88)
        .then((dataUrl) => {
          const avatarUrlInput = document.getElementById('siteAvatarUrl');
          if (avatarUrlInput) avatarUrlInput.value = dataUrl;
          showToast('Avatar image loaded — click Save to apply.');
        })
        .catch(() => showToast('Could not read the selected avatar image.'));
    });

    document.getElementById('adminContentForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const rawParas = String(fd.get('aboutParagraphs') || '')
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);

      Object.assign(state.data.site, {
        title: String(fd.get('title') || '').trim(),
        contactEmail: String(fd.get('contactEmail') || '').trim(),
        avatarImage: String(fd.get('avatarImage') || '').trim() || DEFAULT_DATA.site.avatarImage,
        heroHeading: String(fd.get('heroHeading') || '').trim(),
        heroSubtitle: String(fd.get('heroSubtitle') || '').trim(),
        aboutHeading: String(fd.get('aboutHeading') || '').trim(),
        aboutLead: String(fd.get('aboutLead') || '').trim(),
        aboutParagraphs: rawParas,
        contactLocation: String(fd.get('contactLocation') || '').trim(),
        formspreeEndpoint: String(fd.get('formspreeEndpoint') || '').trim(),
        accentTheme: String(fd.get('accentTheme') || 'lapis'),
        showCourses: String(fd.get('showCourses')) === 'true',
        heroFeaturedId: String(fd.get('heroFeaturedId') || '')
      });

      saveSiteDataToLocal();
      applyThemeAndSiteCopy();
      showToast('Site content and appearance updated.');
    });
  }

  function renderAdminVideosTab(container) {
    const editing = state.editingVideoId
      ? state.data.videos.find((v) => v.id === state.editingVideoId)
      : null;

    container.innerHTML = `
      <div class="admin-layout-split">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;">
            <strong style="font-size:0.95rem;">Embedded Videos (${state.data.videos.length})</strong>
            <button type="button" class="btn btn-secondary btn-sm" id="adminNewVideoBtn">+ New Video</button>
          </div>
          <div class="admin-list">
            ${state.data.videos
              .map(
                (v) => `
                <div class="admin-list-row" style="grid-template-columns:minmax(0,1fr) auto;">
                  <div style="min-width:0;">
                    <div class="admin-row-title">${escapeHtml(v.title)}</div>
                    <div class="admin-row-meta mono">${escapeHtml(v.category)} · ${escapeHtml(v.duration)} · ID: ${escapeHtml(v.youtubeId)}</div>
                  </div>
                  <div class="admin-row-actions">
                    <button type="button" class="btn btn-secondary btn-sm" data-edit-video="${escapeHtml(v.id)}">Edit</button>
                    <button type="button" class="btn btn-danger btn-sm" data-delete-video="${escapeHtml(v.id)}">
                      ${state.pendingDeleteId === v.id ? 'Confirm?' : 'Delete'}
                    </button>
                  </div>
                </div>
              `
              )
              .join('')}
          </div>
        </div>

        <div class="admin-form-box">
          <h3 style="margin:0 0 1rem;font-family:var(--font-display);font-size:1.35rem;">
            ${editing ? 'Edit Video' : 'Add YouTube Video'}
          </h3>
          <form id="adminVideoForm">
            <div class="form-grid">
              <div class="form-field full-width">
                <label class="form-label" for="vidTitle">Video Title</label>
                <input class="form-input" id="vidTitle" name="title" type="text" required value="${escapeHtml(editing ? editing.title : '')}" />
              </div>
              <div class="form-field">
                <label class="form-label" for="vidCategory">Category</label>
                <select class="form-select" id="vidCategory" name="category">
                  <option value="Painting Process" ${editing && editing.category === 'Painting Process' ? 'selected' : ''}>Painting Process</option>
                  <option value="Math Concepts" ${editing && editing.category === 'Math Concepts' ? 'selected' : ''}>Math Concepts</option>
                  <option value="Studio Notes" ${editing && editing.category === 'Studio Notes' ? 'selected' : ''}>Studio Notes</option>
                </select>
              </div>
              <div class="form-field">
                <label class="form-label" for="vidDuration">Duration</label>
                <input class="form-input mono" id="vidDuration" name="duration" type="text" value="${escapeHtml(editing ? editing.duration : '10:00')}" />
              </div>
              <div class="form-field full-width">
                <label class="form-label" for="vidYoutube">YouTube URL or Video ID</label>
                <input class="form-input mono" id="vidYoutube" name="youtubeId" type="text" required value="${escapeHtml(editing ? editing.youtubeId : '')}" placeholder="https://www.youtube.com/watch?v=... or 11-char ID" />
              </div>
              <div class="form-field full-width">
                <label class="form-label" for="vidDesc">Description</label>
                <textarea class="form-textarea" id="vidDesc" name="description" style="min-height:96px;">${escapeHtml(editing ? editing.description : '')}</textarea>
              </div>
            </div>
            <div class="form-footer">
              <span></span>
              <button type="submit" class="btn btn-primary">${editing ? 'Save Video' : 'Add Video'}</button>
            </div>
          </form>
        </div>
      </div>
    `;

    document.getElementById('adminNewVideoBtn')?.addEventListener('click', () => {
      state.editingVideoId = null;
      renderAdminTab();
    });

    container.querySelectorAll('[data-edit-video]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.editingVideoId = btn.dataset.editVideo;
        renderAdminTab();
      });
    });

    container.querySelectorAll('[data-delete-video]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.deleteVideo;
        if (state.pendingDeleteId !== id) {
          state.pendingDeleteId = id;
          renderAdminTab();
          return;
        }
        state.data.videos = state.data.videos.filter((v) => v.id !== id);
        state.pendingDeleteId = null;
        if (state.editingVideoId === id) state.editingVideoId = null;
        saveSiteDataToLocal();
        applyThemeAndSiteCopy();
        renderAdminTab();
        showToast('Video removed.');
      });
    });

    document.getElementById('adminVideoForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      const ytId = extractYouTubeId(fd.get('youtubeId'));
      if (!ytId) {
        showToast('Please enter a valid YouTube URL or 11-character Video ID.');
        return;
      }

      const record = {
        id: editing ? editing.id : `vid-${Date.now()}`,
        title: String(fd.get('title') || '').trim(),
        category: String(fd.get('category') || 'Painting Process'),
        duration: String(fd.get('duration') || '').trim(),
        date: editing ? editing.date : new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        youtubeId: ytId,
        description: String(fd.get('description') || '').trim()
      };

      if (editing) {
        const idx = state.data.videos.findIndex((v) => v.id === editing.id);
        if (idx !== -1) state.data.videos[idx] = record;
      } else {
        state.data.videos.unshift(record);
      }

      state.editingVideoId = null;
      saveSiteDataToLocal();
      applyThemeAndSiteCopy();
      renderAdminTab();
      showToast(editing ? 'Video updated.' : 'Video added to Videos & Lessons.');
    });
  }

  function renderAdminSyncTab(container) {
    container.innerHTML = `
      <div class="sync-card">
        <h3 style="margin:0;font-family:var(--font-display);font-size:1.45rem;">Publish Permanently to GitHub Pages</h3>
        <p style="margin:0;color:var(--ink-secondary);font-size:0.92rem;">
          Live edits are saved automatically in your browser's <span class="mono">localStorage</span> for instant previewing.
          To make your changes visible to every visitor on GitHub Pages, download the updated <span class="mono">gallery-data.json</span> file below and replace the file in your GitHub repository.
        </p>
        <div class="artwork-meta-line">
          <span>Status:</span>
          <strong>${state.hasLocalOverride ? 'Unsynced local edits active in this browser' : 'Matching repository gallery-data.json'}</strong>
        </div>
        <div class="sync-actions">
          <button type="button" class="btn btn-primary" id="downloadJsonBtn">Download Updated Site Data (JSON)</button>
          <label class="btn btn-secondary" style="cursor:pointer;">
            Import gallery-data.json
            <input type="file" id="importJsonInput" accept="application/json,.json" hidden />
          </label>
          <button type="button" class="btn btn-danger" id="resetLocalDataBtn">Reset Local Edits</button>
        </div>
      </div>
    `;

    document.getElementById('downloadJsonBtn')?.addEventListener('click', downloadGalleryJson);

    document.getElementById('importJsonInput')?.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          if (!parsed || !parsed.site || !Array.isArray(parsed.products)) {
            showToast('Invalid gallery-data.json format.');
            return;
          }
          state.data = normalizeData(parsed);
          saveSiteDataToLocal();
          applyThemeAndSiteCopy();
          renderAdminTab();
          showToast('Imported gallery-data.json successfully.');
        } catch (_) {
          showToast('Could not parse JSON file.');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('resetLocalDataBtn')?.addEventListener('click', async () => {
      localStorage.removeItem(STORAGE_DATA_KEY);
      state.hasLocalOverride = false;
      state.data = cloneDeep(DEFAULT_DATA);
      await loadSiteData();
      applyThemeAndSiteCopy();
      renderAdminTab();
      showToast('Restored default repository data.');
    });
  }

  function downloadGalleryJson() {
    const jsonString = JSON.stringify(state.data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gallery-data.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Downloaded gallery-data.json — commit it to your GitHub repo to publish.');
  }

  function compressImageFileToDataUrl(file, maxDimension, quality) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          let { width, height } = img;
          if (width > maxDimension || height > maxDimension) {
            const ratio = Math.min(maxDimension / width, maxDimension / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });
  }

  /* --------------------------------------------------------------------------
     12. Modal Helpers & Global Event Wiring
     -------------------------------------------------------------------------- */
  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('is-open');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('is-open');
  }

  function wireGlobalEvents() {
    // Mobile menu toggle
    const menuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNavPanel');
    menuBtn?.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mobileNav?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        menuBtn?.setAttribute('aria-expanded', 'false');
      });
    });

    // Featured painting click in Hero
    document.getElementById('heroFeaturedBtn')?.addEventListener('click', (e) => {
      const id = e.currentTarget.dataset.productId || state.data.site.heroFeaturedId;
      if (id) openLightboxWindow(id);
    });

    // Gallery Filter Tabs
    document.getElementById('galleryFilters')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      state.activeFilter = btn.dataset.filter;
      document.querySelectorAll('#galleryFilters [data-filter]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderGallery();
    });

    // Currency Toggle
    document.querySelectorAll('[data-currency]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.currency = btn.dataset.currency;
        try {
          localStorage.setItem(STORAGE_CURRENCY_KEY, state.currency);
        } catch (_) {}
        syncCurrencyButtons();
        renderGallery();
        renderCart();
      });
    });

    // Gallery Card Delegation (Lightbox Open, Add to Cart, Inquire)
    document.getElementById('artworkGrid')?.addEventListener('click', (e) => {
      const quickBtn = e.target.closest('[data-quick-action]');
      if (quickBtn) {
        e.stopPropagation();
        const id = quickBtn.dataset.productId;
        if (quickBtn.dataset.quickAction === 'cart') {
          addToCart(id);
        } else {
          const prod = state.data.products.find((p) => p.id === id);
          prefillContactInquiry(prod);
        }
        return;
      }

      const openTarget = e.target.closest('[data-open-lightbox]');
      if (openTarget) {
        openLightboxWindow(openTarget.dataset.openLightbox);
      }
    });

    // Keyboard activation for artwork frames
    document.getElementById('artworkGrid')?.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const frame = e.target.closest('.artwork-frame[data-open-lightbox]');
      if (frame && e.target === frame) {
        e.preventDefault();
        openLightboxWindow(frame.dataset.openLightbox);
      }
    });

    // Video Filter Tabs (videos.html)
    document.getElementById('videoFilters')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-video-filter]');
      if (!btn) return;
      state.activeVideoFilter = btn.dataset.videoFilter;
      document.querySelectorAll('#videoFilters [data-video-filter]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderVideos();
    });

    // Cart Drawer Triggers & Item Delegation
    document.getElementById('openCartBtn')?.addEventListener('click', openCartDrawer);
    document.getElementById('closeCartBtn')?.addEventListener('click', closeCartDrawer);
    document.getElementById('cartBackdrop')?.addEventListener('click', closeCartDrawer);
    document.getElementById('proceedCheckoutBtn')?.addEventListener('click', openCheckoutModal);

    document.getElementById('cartItemsContainer')?.addEventListener('click', (e) => {
      const dec = e.target.closest('[data-cart-dec]');
      if (dec) return updateCartQuantity(dec.dataset.cartDec, -1);
      const inc = e.target.closest('[data-cart-inc]');
      if (inc) return updateCartQuantity(inc.dataset.cartInc, 1);
      const rem = e.target.closest('[data-cart-remove]');
      if (rem) return removeFromCart(rem.dataset.cartRemove);
    });

    // Modal Backdrop & Close Buttons
    document.addEventListener('click', (e) => {
      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }
      if (e.target.classList && e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('is-open');
      }
    });

    // Admin Access Triggers (Footer button + Ctrl/Cmd + Shift + A)
    document.getElementById('openAdminBtn')?.addEventListener('click', openAdminFlow);
    document.getElementById('quickExportJsonBtn')?.addEventListener('click', downloadGalleryJson);

    document.getElementById('adminLoginForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('adminPasswordInput');
      const err = document.getElementById('adminAuthError');
      if (input && input.value.trim() === ADMIN_PASSCODE) {
        sessionStorage.setItem(SESSION_ADMIN_KEY, 'true');
        if (err) err.hidden = true;
        openAdminDashboard();
      } else if (err) {
        err.hidden = false;
        err.textContent = 'Incorrect studio passcode. Please try again.';
        input?.focus();
      }
    });

    document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.adminTab = btn.dataset.adminTab;
        state.pendingDeleteId = null;
        renderAdminTab();
      });
    });

    // Keyboard shortcuts: Escape closes topmost modal/drawer/window; Ctrl+Shift+A opens Admin
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        openAdminFlow();
        return;
      }
      if (e.key === 'Escape') {
        const openModals = document.querySelectorAll('.modal-overlay.is-open');
        if (openModals.length > 0) {
          openModals[openModals.length - 1].classList.remove('is-open');
          return;
        }
        if (document.getElementById('cartDrawer')?.classList.contains('is-open')) {
          closeCartDrawer();
          return;
        }
        if (state.openWindows.size > 0) {
          // Close topmost floating lightbox window
          let topId = null;
          let maxZ = -1;
          state.openWindows.forEach((win, id) => {
            const z = Number(win.el.style.zIndex || 0);
            if (z >= maxZ) {
              maxZ = z;
              topId = id;
            }
          });
          if (topId) closeLightboxWindow(topId);
        }
      }
    });

    wireContactForm();
  }

  /* --------------------------------------------------------------------------
     13. Expose Clean Public API for Future Payment Hooks & Initialize
     -------------------------------------------------------------------------- */
  window.AtelierShop = {
    handleCheckout,
    openLightboxWindow,
    downloadGalleryJson
  };

  async function init() {
    await loadSiteData();
    wireGlobalEvents();
    applyThemeAndSiteCopy();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
