# Pre-Production Security & Credibility Checklist
## IEEE Student Branch — JIS College of Engineering (STB 98451)

This checklist provides a comprehensive cybersecurity, data protection, and institutional credibility audit for the IEEE SB JISCE production web platform.

---

## 1. Authentication & Access Control

- [x] **Salted Cryptographic Password Hashing:** Passwords are never stored in plaintext. They are hashed using Node.js native `crypto.pbkdf2Sync` with 100,000 rounds of SHA-512 and unique cryptographic salts.
- [x] **Tamper-Proof Session Tokens:** Administrative authentication issues HMAC-SHA256 signed session tokens that expire after 24 hours. Tampered or expired tokens are immediately rejected with HTTP 401.
- [x] **Role-Based Authorization (RBAC):** Privileged endpoints (such as full database restore and user provisioning) strictly enforce `superadmin` role verification.
- [x] **No Public Registration:** Self-registration is deliberately disabled. Administrator accounts can only be provisioned from within the authenticated dashboard by the Super Administrator.
- [x] **No Hardcoded Passwords in Source Code:** All default credentials in database files are stored as cryptographic hashes. Environment variables (`JWT_SECRET`) are separated from source control.

---

## 2. API, Database & Network Security

- [x] **CORS Configuration:** Explicit cross-origin headers configured for production origins.
- [x] **Payload Size Limits:** Request body size is restricted to 15MB to prevent memory exhaustion and Denial-of-Service (DoS) buffer attacks.
- [x] **Atomic Database Operations:** Database writes utilize atomic temporary file swapping (`db.json.tmp` → `db.json`) to prevent data corruption during simultaneous write operations.
- [x] **Automated Pre-Restore Backups:** Prior to executing any database restore, the system automatically creates a timestamped pre-restore snapshot (`auto_pre_restore_<timestamp>.json`) in `server/data/`.
- [x] **Full Audit Logging:** All sensitive administrative operations (logins, event creation, deletions, notices, backups) are logged with user, role, action, and IP address.

---

## 3. Media Upload Restrictions

- [x] **MIME-Type & Extension Validation:** Uploaded images are checked for valid extensions (`.png`, `.jpg`, `.jpeg`, `.webp`, `.svg`). Executable files (`.exe`, `.sh`, `.php`, `.js`) are strictly forbidden.
- [x] **Path Traversal Protection:** Uploaded filenames are sanitized and assigned random unique identifiers (`img_<timestamp>_<random>.<ext>`) to prevent directory traversal (`../`) attacks.
- [x] **Static Asset Isolation:** User uploads are isolated within `public/uploads/` and served as static assets without script execution privileges.

---

## 4. Institutional Credibility & Data Privacy

- [x] **Verified Institutional Facts:**
  - Institute: JIS College of Engineering, Kalyani, Nadia, West Bengal - 741235
  - Branch Code: `STB 98451`
  - Section: IEEE Kolkata Section
  - Region: IEEE Region 10 (Asia-Pacific)
- [x] **No Placeholder Dummy Content:** Replaced all generic "Lorem Ipsum" and dummy templates with verified engineering content, real faculty mentors, and actual IEEE society chapters.
- [x] **Responsible Student Data Retention:**
  - Contact inquiries are stored securely in the administrative database and accessible only to authorized committee officers.
  - No student phone numbers or personal private details are published without explicit authorization.
- [x] **External Official Links Verified:** All official links (ieee.org, IEEE Xplore, Region 10, IEEE Kolkata Section, JISCE official site) are configured with `target="_blank"` and `rel="noopener noreferrer"` to protect against tab-nabbing vulnerabilities.

---

## 5. Security Certification Sign-Off

| Security Domain | Status | Compliance Level |
|---|---|---|
| Password & Auth Encryption | **PASSED** | Industry Standard (PBKDF2 SHA-512) |
| Session Integrity | **PASSED** | HMAC-SHA256 Token Validation |
| Injection & XSS Defenses | **PASSED** | React Virtual DOM Auto-Escaping |
| Media Upload Security | **PASSED** | Sanitized Extensions & Path Traversal Guards |
| Data Persistence & Resilience | **PASSED** | Atomic Disk Writes & Automated Backups |
| Audit Trail Compliance | **PASSED** | 500-Record In-Memory & On-Disk Activity Log |
