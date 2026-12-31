/**
 * ============================================================================
 * Bara'ah Maya — Firebase Web Modular SDK Client (Project: barahamhd)
 * Zero-build ES module using official Firebase v11.4.0 CDN ESM so it runs
 * identically on both Vite dev/build and static GitHub Pages hosting.
 * ============================================================================
 */

import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js';
import { getAnalytics, isSupported as isAnalyticsSupported } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-analytics.js';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signInWithEmailAndPassword,
  sendEmailVerification,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js';
import {
  getFirestore,
  initializeFirestore,
  doc,
  collection,
  query,
  where,
  limit,
  getDoc,
  getDocFromServer,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js';
import {
  getStorage,
  ref as storageRef,
  uploadBytes,
  getDownloadURL
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-storage.js';

/* --------------------------------------------------------------------------
   1. Firebase Configuration (User Project: BarahaMhd / barahamhd)
   -------------------------------------------------------------------------- */
export const firebaseConfig = {
  apiKey: 'AIzaSyBQUDQYVBPSMLCIMmR3Dm_w6mZVOqe0t1w',
  authDomain: 'barahamhd.firebaseapp.com',
  projectId: 'barahamhd',
  storageBucket: 'barahamhd.firebasestorage.app',
  messagingSenderId: '540488346725',
  appId: '1:540488346725:web:d238facafff6537b866a8c',
  measurementId: 'G-TGWXXJ364S'
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

let db;
try {
  db = initializeFirestore(app, {
    experimentalAutoDetectLongPolling: true
  });
} catch (_) {
  db = getFirestore(app);
}

const auth = getAuth(app);
const storage = getStorage(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Complete any pending redirect sign-in (top-level GitHub Pages / mobile Safari)
if (typeof window !== 'undefined') {
  getRedirectResult(auth).catch(() => {});
  isAnalyticsSupported()
    .then((supported) => {
      if (supported) getAnalytics(app);
    })
    .catch(() => {});
}

/* --------------------------------------------------------------------------
   2. Canonical OperationType & Structured Error Handler
   -------------------------------------------------------------------------- */
export const OperationType = Object.freeze({
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write'
});

export function handleFirestoreError(error, operationType, path) {
  const user = auth.currentUser;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: user?.uid || null,
      email: user?.email || null,
      emailVerified: user?.emailVerified ?? null,
      isAnonymous: user?.isAnonymous ?? null,
      tenantId: user?.tenantId || null,
      providerInfo:
        user?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email
        })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

/* --------------------------------------------------------------------------
   3. Startup Connection Validation (Non-blocking with Offline Detection)
   -------------------------------------------------------------------------- */
let connectionState = 'connecting';
const connectionListeners = new Set();

function setConnectionState(next) {
  if (connectionState === next) return;
  connectionState = next;
  connectionListeners.forEach((fn) => {
    try {
      fn(connectionState);
    } catch (_) {}
  });
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    setConnectionState('online');
  } catch (error) {
    const code = error && typeof error === 'object' ? String(error.code || '') : '';
    const msg = error instanceof Error ? error.message : String(error || '');
    if (code === 'permission-denied' || msg.includes('Missing or insufficient permissions')) {
      // Reaching Firestore rules confirms the database exists and is online
      setConnectionState('online');
      return;
    }
    if (code === 'unavailable' || msg.includes('the client is offline')) {
      setConnectionState('offline');
      console.warn(
        'Firestore is currently unreachable or not yet created in Firebase project "barahamhd". Using gallery-data.json fallback until Cloud Firestore is enabled.'
      );
      return;
    }
    setConnectionState('offline');
  }
}

if (typeof window !== 'undefined') {
  testConnection();
}

/* --------------------------------------------------------------------------
   4. Defensive Payload Sanitizers (Synchronized with firebase-blueprint.json)
   -------------------------------------------------------------------------- */
const ALLOWED_THEMES = ['lapis', 'forest', 'umber', 'cinnabar'];
const ALLOWED_LANGS = ['cs', 'ar', 'en'];
const ALLOWED_CURRENCIES = ['CZK', 'EUR'];
const ALLOWED_PRODUCT_TYPES = ['painting', 'course'];
const ALLOWED_VIDEO_CATS = ['Painting Process', 'Math Concepts', 'Studio Notes'];
const ALLOWED_ORDER_STATUSES = ['new', 'confirmed', 'paid', 'shipped', 'cancelled'];
const ALLOWED_INQUIRY_STATUSES = ['new', 'replied', 'archived'];

function clampStr(val, maxLen) {
  return String(val == null ? '' : val).trim().slice(0, maxLen);
}

function sanitizeId(raw, fallbackPrefix) {
  const cleaned = String(raw || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .slice(0, 120);
  return cleaned || `${fallbackPrefix}-${Date.now()}`;
}

function sanitizeLocalized(val, maxLen) {
  if (val && typeof val === 'object' && !Array.isArray(val)) {
    return {
      cs: clampStr(val.cs, maxLen),
      ar: clampStr(val.ar, maxLen),
      en: clampStr(val.en, maxLen)
    };
  }
  const s = clampStr(val, maxLen);
  return { cs: s, ar: s, en: s };
}

function sanitizeLocalizedParagraphs(val) {
  const cleanArr = (arr) =>
    Array.isArray(arr)
      ? arr
          .slice(0, 12)
          .map((p) => clampStr(p, 4000))
          .filter(Boolean)
      : [];
  if (val && typeof val === 'object' && !Array.isArray(val)) {
    return {
      cs: cleanArr(val.cs),
      ar: cleanArr(val.ar),
      en: cleanArr(val.en)
    };
  }
  const fallback = cleanArr(val);
  return { cs: fallback, ar: fallback, en: fallback };
}

function buildSitePayload(site, uid) {
  const featuredId = String(site.heroFeaturedId || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, 128);
  const rate = Number(site.exchangeRateEurToCzk);
  return {
    title: sanitizeLocalized(site.title, 200),
    artistName: sanitizeLocalized(site.artistName || site.title, 200),
    avatarImage: clampStr(site.avatarImage, 450000),
    heroKicker: sanitizeLocalized(site.heroKicker, 300),
    heroHeading: sanitizeLocalized(site.heroHeading, 300),
    heroSubtitle: sanitizeLocalized(site.heroSubtitle, 1500),
    heroCtaText: sanitizeLocalized(site.heroCtaText, 120),
    heroFeaturedId: featuredId,
    aboutHeading: sanitizeLocalized(site.aboutHeading, 300),
    aboutLead: sanitizeLocalized(site.aboutLead, 1500),
    aboutParagraphs: sanitizeLocalizedParagraphs(site.aboutParagraphs),
    contactEmail: clampStr(site.contactEmail || 'studio@baraahmaya.art', 200),
    contactLocation: sanitizeLocalized(site.contactLocation, 300),
    studioHours: sanitizeLocalized(site.studioHours, 500),
    defaultLanguage: ALLOWED_LANGS.includes(site.defaultLanguage) ? site.defaultLanguage : 'cs',
    currencyDefault: ALLOWED_CURRENCIES.includes(site.currencyDefault) ? site.currencyDefault : 'CZK',
    exchangeRateEurToCzk: Number.isFinite(rate) && rate > 0 && rate <= 1000 ? rate : 25,
    accentTheme: ALLOWED_THEMES.includes(site.accentTheme) ? site.accentTheme : 'lapis',
    showCourses: Boolean(site.showCourses),
    formspreeEndpoint: clampStr(site.formspreeEndpoint, 300),
    updatedAt: serverTimestamp(),
    updatedBy: clampStr(uid, 128)
  };
}

function buildProductMutableFields(product, uid, sortOrder) {
  const czk = Math.max(0, Math.min(100000000, Number(product.priceCZK) || 0));
  const eur = Math.max(0, Math.min(10000000, Number(product.priceEUR) || 0));
  const orderVal = Number.isFinite(Number(sortOrder)) ? Math.max(0, Math.min(1000000, Number(sortOrder))) : 0;
  return {
    catalogNo: clampStr(product.catalogNo, 64),
    type: ALLOWED_PRODUCT_TYPES.includes(product.type) ? product.type : 'painting',
    title: sanitizeLocalized(product.title, 240),
    year: clampStr(product.year, 16),
    medium: sanitizeLocalized(product.medium, 400),
    dimensions: clampStr(product.dimensions, 64),
    priceCZK: czk,
    priceEUR: eur,
    available: Boolean(product.available),
    featured: Boolean(product.featured),
    aspectRatio: clampStr(product.aspectRatio || '4:3', 16),
    image: clampStr(product.image, 450000),
    mathNote: sanitizeLocalized(product.mathNote, 1000),
    story: sanitizeLocalized(product.story, 4000),
    shippingNote: sanitizeLocalized(product.shippingNote, 800),
    sortOrder: orderVal,
    updatedAt: serverTimestamp(),
    updatedBy: clampStr(uid, 128)
  };
}

function buildVideoMutableFields(video, uid, sortOrder) {
  const yt = String(video.youtubeId || '').trim().slice(0, 11);
  const orderVal = Number.isFinite(Number(sortOrder)) ? Math.max(0, Math.min(1000000, Number(sortOrder))) : 0;
  return {
    title: sanitizeLocalized(video.title, 240),
    category: ALLOWED_VIDEO_CATS.includes(video.category) ? video.category : 'Painting Process',
    duration: clampStr(video.duration, 24),
    date: sanitizeLocalized(video.date, 80),
    youtubeId: yt,
    description: sanitizeLocalized(video.description, 2500),
    sortOrder: orderVal,
    updatedAt: serverTimestamp(),
    updatedBy: clampStr(uid, 128)
  };
}

/* --------------------------------------------------------------------------
   5. Public & Admin Firebase API
   -------------------------------------------------------------------------- */
const AtelierFirebase = {
  projectId: firebaseConfig.projectId,
  storageBucket: firebaseConfig.storageBucket,
  OperationType,
  handleFirestoreError,

  getCurrentUser() {
    return auth.currentUser;
  },

  getConnectionState() {
    return connectionState;
  },

  onConnectionStateChange(callback) {
    connectionListeners.add(callback);
    try {
      callback(connectionState);
    } catch (_) {}
    return () => connectionListeners.delete(callback);
  },

  onAuthChange(callback) {
    return onAuthStateChanged(auth, (user) => {
      callback(user);
    });
  },

  _popupInFlight: false,

  async signInWithGoogle() {
    if (this._popupInFlight) return null;
    this._popupInFlight = true;
    try {
      return await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const isTopLevel = typeof window !== 'undefined' && window.top === window.self;
      if (isTopLevel && err?.code === 'auth/popup-blocked') {
        await signInWithRedirect(auth, googleProvider);
        return null;
      }
      throw err;
    } finally {
      this._popupInFlight = false;
    }
  },

  async signInWithGoogleRedirect() {
    await signInWithRedirect(auth, googleProvider);
  },

  async signInWithEmail(email, password) {
    return signInWithEmailAndPassword(auth, String(email || '').trim(), String(password || ''));
  },

  async sendAdminVerificationEmail() {
    if (!auth.currentUser) throw new Error('AUTH_REQUIRED');
    await sendEmailVerification(auth.currentUser);
    return true;
  },

  async signOutAdmin() {
    return signOut(auth);
  },

  /**
   * Real-time public subscriptions for site settings, products, and videos.
   * Queries align verbatim with firestore.rules `allow list` conditions so no
   * composite indexes are required on a fresh Firebase project.
   */
  subscribePublicData({ onSite, onProducts, onVideos, onError }) {
    const unsubs = [];

    const siteRef = doc(db, 'settings', 'site');
    unsubs.push(
      onSnapshot(
        siteRef,
        (snap) => {
          onSite?.(snap.exists() ? snap.data() : null);
        },
        (err) => {
          onError?.(err, OperationType.GET, 'settings/site');
        }
      )
    );

    const productsQuery = query(
      collection(db, 'products'),
      where('type', 'in', ['painting', 'course']),
      limit(100)
    );
    unsubs.push(
      onSnapshot(
        productsQuery,
        (snap) => {
          const items = snap.docs
            .map((d) => ({ ...d.data(), id: d.id }))
            .sort((a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0));
          onProducts?.(items);
        },
        (err) => {
          onError?.(err, OperationType.LIST, 'products');
        }
      )
    );

    const videosQuery = query(
      collection(db, 'videos'),
      where('category', 'in', ['Painting Process', 'Math Concepts', 'Studio Notes']),
      limit(100)
    );
    unsubs.push(
      onSnapshot(
        videosQuery,
        (snap) => {
          const items = snap.docs
            .map((d) => ({ ...d.data(), id: d.id }))
            .sort((a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0));
          onVideos?.(items);
        },
        (err) => {
          onError?.(err, OperationType.LIST, 'videos');
        }
      )
    );

    return () => {
      unsubs.forEach((fn) => {
        try {
          fn();
        } catch (_) {}
      });
    };
  },

  async saveSiteSettings(siteObj) {
    const user = auth.currentUser;
    if (!user) throw new Error('AUTH_REQUIRED');
    const path = 'settings/site';
    const ref = doc(db, 'settings', 'site');
    const payload = buildSitePayload(siteObj, user.uid);
    try {
      await setDoc(ref, payload);
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },

  async saveProduct(productObj, sortOrder = 0) {
    const user = auth.currentUser;
    if (!user) throw new Error('AUTH_REQUIRED');
    const safeId = sanitizeId(productObj.id, 'art');
    const path = `products/${safeId}`;
    const ref = doc(db, 'products', safeId);
    const mutable = buildProductMutableFields(productObj, user.uid, sortOrder);

    try {
      const existingSnap = await getDoc(ref);
      if (existingSnap.exists()) {
        await updateDoc(ref, mutable);
      } else {
        await setDoc(ref, {
          id: safeId,
          ...mutable,
          createdAt: serverTimestamp()
        });
      }
      return safeId;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },

  async deleteProduct(productId) {
    const user = auth.currentUser;
    if (!user) throw new Error('AUTH_REQUIRED');
    const safeId = sanitizeId(productId, 'art');
    const path = `products/${safeId}`;
    try {
      await deleteDoc(doc(db, 'products', safeId));
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  },

  async saveVideo(videoObj, sortOrder = 0) {
    const user = auth.currentUser;
    if (!user) throw new Error('AUTH_REQUIRED');
    const safeId = sanitizeId(videoObj.id, 'vid');
    const path = `videos/${safeId}`;
    const ref = doc(db, 'videos', safeId);
    const mutable = buildVideoMutableFields(videoObj, user.uid, sortOrder);

    try {
      const existingSnap = await getDoc(ref);
      if (existingSnap.exists()) {
        await updateDoc(ref, mutable);
      } else {
        await setDoc(ref, {
          id: safeId,
          ...mutable,
          createdAt: serverTimestamp()
        });
      }
      return safeId;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  },

  async deleteVideo(videoId) {
    const user = auth.currentUser;
    if (!user) throw new Error('AUTH_REQUIRED');
    const safeId = sanitizeId(videoId, 'vid');
    const path = `videos/${safeId}`;
    try {
      await deleteDoc(doc(db, 'videos', safeId));
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  },

  /**
   * Attempts Firebase Storage upload (fast timeout in case Storage is not yet
   * enabled on Spark free tier). Returns { uploaded: true, url } or { uploaded: false }.
   */
  async uploadImageBlob(blob, folder = 'artworks', prefix = 'img') {
    const user = auth.currentUser;
    if (!user) return { uploaded: false, reason: 'auth_required' };
    const safeFolder = folder === 'site' ? 'site' : 'artworks';
    const safePrefix = sanitizeId(prefix, 'img').slice(0, 48);
    const filePath = `${safeFolder}/${safePrefix}-${Date.now()}.jpg`;
    const targetRef = storageRef(storage, filePath);

    try {
      const uploadPromise = uploadBytes(targetRef, blob, {
        contentType: 'image/jpeg',
        cacheControl: 'public,max-age=31536000'
      }).then(() => getDownloadURL(targetRef));

      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('STORAGE_TIMEOUT')), 12000)
      );

      const url = await Promise.race([uploadPromise, timeoutPromise]);
      return { uploaded: true, url };
    } catch (error) {
      console.warn('Firebase Storage upload unavailable, falling back:', error?.code || error?.message || error);
      return { uploaded: false, reason: error?.code || error?.message || 'storage_unavailable' };
    }
  },

  /**
   * Public collector order reservation submission (PII-isolated: write-only for visitors)
   */
  async submitOrder(order) {
    const safeId = sanitizeId(order.orderRef || `ord-${Date.now()}`, 'ord');
    const path = `orders/${safeId}`;
    const itemSummaries = (Array.isArray(order.items) ? order.items : [])
      .slice(0, 20)
      .map((it) => clampStr(`${it.title} (${it.catalogNo}) x${it.qty} — ${it.unitPriceCZK} CZK / €${it.unitPriceEUR}`, 300));

    const payload = {
      orderRef: clampStr(order.orderRef || safeId, 40).replace(/[^a-zA-Z0-9_-]/g, '-'),
      status: 'new',
      lang: ALLOWED_LANGS.includes(order.lang) ? order.lang : 'cs',
      currency: ALLOWED_CURRENCIES.includes(order.currency) ? order.currency : 'CZK',
      totalCZK: Math.max(0, Math.min(100000000, Number(order.totalCZK) || 0)),
      totalEUR: Math.max(0, Math.min(10000000, Number(order.totalEUR) || 0)),
      customerName: clampStr(order.customer?.name, 120) || 'Collector',
      customerEmail: clampStr(order.customer?.email, 200) || 'unknown@example.com',
      shippingAddress: clampStr(order.customer?.address, 300),
      shippingCity: clampStr(order.customer?.city, 120),
      shippingCountry: clampStr(order.customer?.country, 120),
      shippingNote: clampStr(order.customer?.shippingNote, 500),
      items: itemSummaries.length ? itemSummaries : ['Artwork reservation'],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    try {
      await setDoc(doc(db, 'orders', safeId), payload);
      return { saved: true, id: safeId };
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  },

  /**
   * Public contact inquiry submission (PII-isolated: write-only for visitors)
   */
  async submitInquiry(inquiry) {
    const safeId = `inq-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const path = `inquiries/${safeId}`;
    const payload = {
      status: 'new',
      lang: ALLOWED_LANGS.includes(inquiry.lang) ? inquiry.lang : 'cs',
      name: clampStr(inquiry.name, 120) || 'Visitor',
      email: clampStr(inquiry.email, 200) || 'unknown@example.com',
      topic: clampStr(inquiry.topic, 120),
      message: clampStr(inquiry.message, 3000) || '—',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    try {
      await setDoc(doc(db, 'inquiries', safeId), payload);
      return { saved: true, id: safeId };
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  },

  /**
   * Admin-only bounded reads for Orders & Inquiries Inbox
   */
  async loadAdminInbox() {
    const user = auth.currentUser;
    if (!user) throw new Error('AUTH_REQUIRED');

    const toMillis = (ts) => {
      if (!ts) return 0;
      if (typeof ts.toMillis === 'function') return ts.toMillis();
      if (typeof ts.seconds === 'number') return ts.seconds * 1000;
      return 0;
    };

    let orders = [];
    let inquiries = [];

    try {
      const ordSnap = await getDocs(query(collection(db, 'orders'), limit(50)));
      orders = ordSnap.docs
        .map((d) => ({ id: d.id, ...d.data(), _ts: toMillis(d.data().createdAt) }))
        .sort((a, b) => b._ts - a._ts);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'orders');
    }

    try {
      const inqSnap = await getDocs(query(collection(db, 'inquiries'), limit(50)));
      inquiries = inqSnap.docs
        .map((d) => ({ id: d.id, ...d.data(), _ts: toMillis(d.data().createdAt) }))
        .sort((a, b) => b._ts - a._ts);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'inquiries');
    }

    return { orders, inquiries };
  },

  async updateOrderStatus(orderId, status) {
    const user = auth.currentUser;
    if (!user) throw new Error('AUTH_REQUIRED');
    const safeId = sanitizeId(orderId, 'ord');
    const safeStatus = ALLOWED_ORDER_STATUSES.includes(status) ? status : 'new';
    const path = `orders/${safeId}`;
    try {
      await updateDoc(doc(db, 'orders', safeId), {
        status: safeStatus,
        updatedAt: serverTimestamp()
      });
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  },

  async deleteOrder(orderId) {
    const user = auth.currentUser;
    if (!user) throw new Error('AUTH_REQUIRED');
    const safeId = sanitizeId(orderId, 'ord');
    const path = `orders/${safeId}`;
    try {
      await deleteDoc(doc(db, 'orders', safeId));
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  },

  async updateInquiryStatus(inquiryId, status) {
    const user = auth.currentUser;
    if (!user) throw new Error('AUTH_REQUIRED');
    const safeId = sanitizeId(inquiryId, 'inq');
    const safeStatus = ALLOWED_INQUIRY_STATUSES.includes(status) ? status : 'new';
    const path = `inquiries/${safeId}`;
    try {
      await updateDoc(doc(db, 'inquiries', safeId), {
        status: safeStatus,
        updatedAt: serverTimestamp()
      });
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  },

  async deleteInquiry(inquiryId) {
    const user = auth.currentUser;
    if (!user) throw new Error('AUTH_REQUIRED');
    const safeId = sanitizeId(inquiryId, 'inq');
    const path = `inquiries/${safeId}`;
    try {
      await deleteDoc(doc(db, 'inquiries', safeId));
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  }
};

window.AtelierFirebase = AtelierFirebase;
window.dispatchEvent(new CustomEvent('atelier-firebase-ready', { detail: AtelierFirebase }));
