/**
 * Security Rules Specification Test Matrix for Bara'ah Maya (`barahamhd`)
 * Validates all 12 adversarial "Dirty Dozen" payloads against firestore.rules
 * when executed with the Firebase Emulator Suite (`@firebase/rules-unit-testing`).
 */

export interface AdversarialRuleCase {
  name: string;
  collection: string;
  docId: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: AdversarialRuleCase[] = [
  {
    name: '1. Unverified admin email spoof writing settings/site',
    collection: 'settings',
    docId: 'site',
    operation: 'create',
    auth: { uid: 'spoof-1', email: 'housamm81@gmail.com', email_verified: false },
    payload: { accentTheme: 'lapis' },
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '2. Non-admin self-promotion into /admins/{uid}',
    collection: 'admins',
    docId: 'attacker-uid',
    operation: 'create',
    auth: { uid: 'attacker-uid', email: 'attacker@example.com', email_verified: true },
    payload: { email: 'attacker@example.com', role: 'admin' },
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '3. Shadow field injection on product create',
    collection: 'products',
    docId: 'art-shadow',
    operation: 'create',
    auth: { uid: 'admin-1', email: 'housamm81@gmail.com', email_verified: true },
    payload: { id: 'art-shadow', ghostField: true },
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '4. Oversized or invalid document ID poisoning',
    collection: 'products',
    docId: 'invalid..id$%'.repeat(20),
    operation: 'create',
    auth: { uid: 'admin-1', email: 'housamm81@gmail.com', email_verified: true },
    payload: { id: 'invalid' },
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '5. Client-forged timestamp on public order create',
    collection: 'orders',
    docId: 'ord-forged-time',
    operation: 'create',
    auth: null,
    payload: { orderRef: 'BM-2026-0001', status: 'new', createdAt: new Date(0) },
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '6. Public order status shortcutting to paid on create',
    collection: 'orders',
    docId: 'ord-status-bypass',
    operation: 'create',
    auth: null,
    payload: { orderRef: 'BM-2026-0002', status: 'paid' },
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '7. PII scraping via list on /orders by non-admin user',
    collection: 'orders',
    docId: 'any',
    operation: 'list',
    auth: { uid: 'visitor-1', email: 'visitor@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '8. PII scraping via get on /inquiries by unauthenticated user',
    collection: 'inquiries',
    docId: 'inq-1',
    operation: 'get',
    auth: null,
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '9. Denial-of-Wallet oversized inquiry message (> 3000 chars)',
    collection: 'inquiries',
    docId: 'inq-huge',
    operation: 'create',
    auth: null,
    payload: { status: 'new', lang: 'cs', name: 'Spam', email: 's@e.com', topic: 'general', message: 'A'.repeat(50000) },
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '10. Unbounded order items array (> 20 items)',
    collection: 'orders',
    docId: 'ord-many',
    operation: 'create',
    auth: null,
    payload: { orderRef: 'BM-2026-9999', status: 'new', items: Array.from({ length: 25 }, (_, i) => `item-${i}`) },
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '11. Value poisoning with negative or string priceCZK on update',
    collection: 'products',
    docId: 'art-01',
    operation: 'update',
    auth: { uid: 'admin-1', email: 'housamm81@gmail.com', email_verified: true },
    payload: { priceCZK: -500 },
    expected: 'PERMISSION_DENIED'
  },
  {
    name: '12. Immutable createdAt tampering on product update',
    collection: 'products',
    docId: 'art-01',
    operation: 'update',
    auth: { uid: 'admin-1', email: 'housamm81@gmail.com', email_verified: true },
    payload: { createdAt: new Date(0) },
    expected: 'PERMISSION_DENIED'
  }
];
