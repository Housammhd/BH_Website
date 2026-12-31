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
  createUserWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail,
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
    code: error && typeof error === 'object' && error.code ? String(error.code) : null,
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
const PRIMARY_ADMIN_EMAIL = 'mayabaraha@gmail.com';
const ADMIN_EMAILS = ['mayabaraha@gmail.com', 'housamm81@gmail.com'];
const MEMBER_AUTH_DOMAIN = 'members.barahamhd.app';
const RESERVED_USERNAMES = ['admin', 'administrator', 'root', 'owner', 'mayabaraha', 'baraahmaya', 'studio', 'support'];

function normalizeUsername(raw) {
  return String(raw || '').trim().toLowerCase();
}

function validateUsername(raw) {
  const original = String(raw || '').trim();
  const lower = normalizeUsername(original);
  if (lower.length < 3 || lower.length > 24) {
    return { ok: false, reason: 'auth/invalid-username-length' };
  }
  if (!/^[a-z0-9](?:[a-z0-9._-]{1,22}[a-z0-9])$/.test(lower) || lower.includes('..')) {
    return { ok: false, reason: 'auth/invalid-username-format' };
  }
  if (RESERVED_USERNAMES.includes(lower)) {
    return { ok: false, reason: 'auth/reserved-username' };
  }
  return { ok: true, username: original, usernameLower: lower };
}

function usernameToAuthEmail(usernameLower) {
  return `u.${usernameLower}@${MEMBER_AUTH_DOMAIN}`;
}

function isMemberAuthEmail(email) {
  const e = String(email || '').trim().toLowerCase();
  return e.startsWith('u.') && e.endsWith(`@${MEMBER_AUTH_DOMAIN}`);
}

function extractUsernameFromAuthEmail(email) {
  if (!isMemberAuthEmail(email)) return '';
  return String(email)
    .trim()
    .toLowerCase()
    .slice(2, -(MEMBER_AUTH_DOMAIN.length + 1));
}

function isAdminUser(user) {
  if (!user || !user.email) return false;
  return ADMIN_EMAILS.includes(String(user.email).trim().toLowerCase());
}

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
    image: clampStr(product.image, 450000) || './src/assets/images/painting_golden_solstice_1798605364486.jpg',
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
  primaryAdminEmail: PRIMARY_ADMIN_EMAIL,
  adminEmails: ADMIN_EMAILS,
  OperationType,
  handleFirestoreError,
  isAdminUser,
  isMemberAuthEmail,
  extractUsernameFromAuthEmail,
  normalizeUsername,
  validateUsername,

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

  async signInWithUsernameOrEmail(identity, password) {
    const raw = String(identity || '').trim();
    if (!raw) {
      const err = new Error('Missing username or email');
      err.code = 'auth/invalid-email';
      throw err;
    }
    const authEmail = raw.includes('@') ? raw : usernameToAuthEmail(normalizeUsername(raw));
    return signInWithEmailAndPassword(auth, authEmail, String(password || ''));
  },

  async registerWithUsername({ username, password, displayName = '', contactEmail = '' }) {
    const check = validateUsername(username);
    if (!check.ok) {
      const err = new Error(check.reason);
      err.code = check.reason;
      throw err;
    }
    const pw = String(password || '');
    if (pw.length < 6) {
      const err = new Error('Password too short');
      err.code = 'auth/weak-password';
      throw err;
    }

    const cleanDisplayName = clampStr(displayName || check.username, 80);
    const cleanContactEmail = clampStr(contactEmail, 200);
    const authEmail = usernameToAuthEmail(check.usernameLower);

    // Optional uniqueness pre-check (gracefully skipped if Firestore rules aren't updated yet)
    try {
      const lockSnap = await getDoc(doc(db, 'usernames', check.usernameLower));
      if (lockSnap.exists()) {
        const err = new Error('Username already taken');
        err.code = 'auth/username-already-in-use';
        throw err;
      }
    } catch (e) {
      if (e?.code === 'auth/username-already-in-use') throw e;
    }

    let cred;
    try {
      cred = await createUserWithEmailAndPassword(auth, authEmail, pw);
    } catch (e) {
      if (e?.code === 'auth/email-already-in-use') {
        const err = new Error('Username already taken');
        err.code = 'auth/username-already-in-use';
        throw err;
      }
      throw e;
    }

    const user = cred.user;
    try {
      await updateProfile(user, { displayName: cleanDisplayName });
    } catch (_) {}

    const profilePayload = {
      uid: user.uid,
      username: check.username,
      usernameLower: check.usernameLower,
      displayName: cleanDisplayName,
      contactEmail: cleanContactEmail,
      role: 'member',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    let profileSaved = false;
    try {
      await setDoc(doc(db, 'usernames', check.usernameLower), {
        uid: user.uid,
        createdAt: serverTimestamp()
      });
    } catch (e) {
      console.warn('Username lock write skipped:', e?.code || e?.message || e);
    }

    try {
      await setDoc(doc(db, 'users', user.uid), profilePayload);
      profileSaved = true;
    } catch (e) {
      console.warn('User profile write skipped:', e?.code || e?.message || e);
    }

    return {
      user,
      profileSaved,
      profile: {
        uid: user.uid,
        username: check.username,
        usernameLower: check.usernameLower,
        displayName: cleanDisplayName,
        contactEmail: cleanContactEmail,
        role: 'member'
      }
    };
  },

  async loadMyProfile(uid) {
    const targetUid = uid || auth.currentUser?.uid;
    if (!targetUid) return null;
    try {
      const snap = await getDoc(doc(db, 'users', targetUid));
      return snap.exists() ? snap.data() : null;
    } catch (e) {
      console.warn('Load profile skipped:', e?.code || e?.message || e);
      return null;
    }
  },

  async saveMyProfile({ displayName, contactEmail }) {
    const user = auth.currentUser;
    if (!user) throw new Error('AUTH_REQUIRED');
    const cleanDisplayName = clampStr(displayName, 80);
    const cleanContactEmail = clampStr(contactEmail, 200);

    try {
      await updateProfile(user, { displayName: cleanDisplayName || user.displayName || '' });
    } catch (_) {}

    const ref = doc(db, 'users', user.uid);
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        displayName: cleanDisplayName,
        contactEmail: cleanContactEmail,
        updatedAt: serverTimestamp()
      });
      return { ...existing.data(), displayName: cleanDisplayName, contactEmail: cleanContactEmail };
    }

    const fallbackUsername =
      extractUsernameFromAuthEmail(user.email) ||
      String(user.email || user.uid)
        .split('@')[0]
        .replace(/[^a-zA-Z0-9._-]/g, '')
        .slice(0, 24) ||
      'member';
    const payload = {
      uid: user.uid,
      username: fallbackUsername,
      usernameLower: fallbackUsername.toLowerCase(),
      displayName: cleanDisplayName || fallbackUsername,
      contactEmail: cleanContactEmail,
      role: 'member',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };
    await setDoc(ref, payload);
    return payload;
  },

  async loadAdminUsers() {
    const user = auth.currentUser;
    if (!user) throw new Error('AUTH_REQUIRED');
    try {
      const snap = await getDocs(query(collection(db, 'users'), limit(100)));
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'users');
    }
  },

  async sendAdminPasswordReset(email) {
    const cleanEmail = String(email || '').trim();
    if (!cleanEmail) {
      const err = new Error('Missing email');
      err.code = 'auth/invalid-email';
      throw err;
    }
    await sendPasswordResetEmail(auth, cleanEmail);
    return true;
  },

  async sendAdminVerificationEmail() {
    if (!auth.currentUser) throw new Error('AUTH_REQUIRED');
    await sendEmailVerification(auth.currentUser);
    return true;
  },

  async refreshAuthUser() {
    if (!auth.currentUser) return null;
    await auth.currentUser.reload();
    await auth.currentUser.getIdToken(true);
    return auth.currentUser;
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
          const meta = {
            hasPendingWrites: Boolean(snap.metadata?.hasPendingWrites),
            fromCache: Boolean(snap.metadata?.fromCache)
          };
          onSite?.(snap.exists() ? snap.data() : null, meta);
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
          const meta = {
            hasPendingWrites: Boolean(snap.metadata?.hasPendingWrites),
            fromCache: Boolean(snap.metadata?.fromCache)
          };
          const items = snap.docs
            .map((d) => ({ ...d.data(), id: d.id }))
            .sort((a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0));
          onProducts?.(items, meta);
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
          const meta = {
            hasPendingWrites: Boolean(snap.metadata?.hasPendingWrites),
            fromCache: Boolean(snap.metadata?.fromCache)
          };
          const items = snap.docs
            .map((d) => ({ ...d.data(), id: d.id }))
            .sort((a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0));
          onVideos?.(items, meta);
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
      const existingData = existingSnap.exists() ? existingSnap.data() : null;
      if (existingData && existingData.id === safeId && existingData.createdAt) {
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

    if (!/^[a-zA-Z0-9_-]{11}$/.test(mutable.youtubeId)) {
      return null;
    }

    try {
      const existingSnap = await getDoc(ref);
      const existingData = existingSnap.exists() ? existingSnap.data() : null;
      if (existingData && existingData.id === safeId && existingData.createdAt) {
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

  async pruneCollectionDocs(collectionName, keepIds) {
    const user = auth.currentUser;
    if (!user) return 0;
    const keep = new Set((keepIds || []).map((id) => sanitizeId(id, 'item')));
    let removed = 0;
    try {
      const q =
        collectionName === 'products'
          ? query(collection(db, 'products'), where('type', 'in', ['painting', 'course']), limit(100))
          : query(
              collection(db, 'videos'),
              where('category', 'in', ['Painting Process', 'Math Concepts', 'Studio Notes']),
              limit(100)
            );
      const snap = await getDocs(q);
      for (const d of snap.docs) {
        if (!keep.has(d.id)) {
          await deleteDoc(doc(db, collectionName, d.id));
          removed += 1;
        }
      }
    } catch (e) {
      console.warn(`Prune ${collectionName} skipped:`, e?.message || e);
    }
    return removed;
  },

  _storageUnavailable: false,

  /**
   * Attempts Firebase Storage upload (fast timeout in case Storage is not yet
   * enabled on Spark free tier). Caches unavailability for the session so bulk
   * catalog publishing never stalls on repeated timeouts.
   */
  async uploadImageBlob(blob, folder = 'artworks', prefix = 'img') {
    const user = auth.currentUser;
    if (!user) return { uploaded: false, reason: 'auth_required' };
    if (this._storageUnavailable) return { uploaded: false, reason: 'storage_unavailable_cached' };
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
        setTimeout(() => reject(new Error('STORAGE_TIMEOUT')), 4500)
      );

      const url = await Promise.race([uploadPromise, timeoutPromise]);
      return { uploaded: true, url };
    } catch (error) {
      this._storageUnavailable = true;
      console.warn('Firebase Storage upload unavailable, falling back to Firestore compression:', error?.code || error?.message || error);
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
