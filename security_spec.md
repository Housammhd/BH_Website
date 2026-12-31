# Security Specification — Bara'ah Maya Portfolio & Web-Shop (`barahamhd`)

## 1. Data Invariants
1. **Default Deny**: Any unmatched path is denied (`allow read, write: if false;`).
2. **Verified Admin Only for Catalog & Settings Writes**: Only an authenticated user with `request.auth.token.email_verified == true` who is either the bootstrapped admin (`housamm81@gmail.com`) or listed in `/admins/{uid}` may create, update, or delete `/settings/site`, `/products/{productId}`, or `/videos/{videoId}`.
3. **Immutable Admin Registry**: `/admins/{uid}` is strictly non-readable and non-writable from client SDKs (no self-promotion).
4. **PII Isolation**: `/orders/{orderId}` and `/inquiries/{inquiryId}` contain collector names, emails, and shipping addresses. Public visitors may ONLY `create` a new record in `'new'` state with strict schema & size caps; `get`, `list`, `update`, and `delete` are strictly Admin-only.
5. **No Update-Gaps & No Shadow Fields**: Every `create` and `update` calls a standalone `isValid[Entity](incoming())` helper enforcing exact allowed keys (`hasAll` + `hasOnly`), types, and string/list size limits matching `firebase-blueprint.json`. Every `update` validates `affectedKeys().hasOnly(...)` and enforces immutable `createdAt` and `id`.
6. **Temporal Integrity**: `createdAt == request.time` on create and `updatedAt == request.time` on create and update.
7. **ID Poisoning Guard**: Every single-document operation (`get`, `create`, `update`, `delete`) validates document IDs via `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).

## 2. The "Dirty Dozen" Adversarial Payloads (All Must Return PERMISSION_DENIED)
1. **Unverified Admin Email Spoof**: Signed-in user with `email: "housamm81@gmail.com"` and `email_verified: false` writing `/settings/site`.
2. **Self-Promotion to `/admins/{uid}`**: Signed-in non-admin writing `{ "email": "attacker@evil.com", "role": "admin" }` to `/admins/attackerUid`.
3. **Shadow Field Injection on Product**: Admin creating `/products/art-99` with an extra ghost field `"isApproved": true`.
4. **ID Poisoning Attack**: Creating `/products/..$%1500chars...` exceeding 128 chars or containing invalid symbols.
5. **Client Timestamp Forgery**: Public visitor submitting `/orders/ord-1` with a forged client `createdAt` timestamp instead of `serverTimestamp()`.
6. **Order Status Tampering on Create**: Public visitor submitting `/orders/ord-2` with `"status": "paid"` instead of `"new"`.
7. **PII Scraping on Orders**: Authenticated non-admin calling `get` or `list` on `/orders`.
8. **PII Scraping on Inquiries**: Unauthenticated or non-admin user calling `get` or `list` on `/inquiries`.
9. **Oversized Denial-of-Wallet String**: Public visitor submitting `/inquiries/inq-1` with a 50,000-character `message` field.
10. **Unbounded Order Items Array**: Public visitor submitting `/orders/ord-3` with 25 items (> max 20) or non-string array element.
11. **Value Poisoning on Update**: Updating `/products/art-01` with `priceCZK: "free"` (wrong type) or negative price `-500`.
12. **Immutable `createdAt` Tampering**: Updating `/products/art-01` while modifying `createdAt` or `id`.
