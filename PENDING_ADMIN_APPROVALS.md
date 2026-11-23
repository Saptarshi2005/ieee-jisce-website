# Institutional Sign-Offs & Pending Admin Approvals
## IEEE Student Branch, JIS College of Engineering (STB 98451)

This document formalizes the institutional sign-offs, administrative permissions, security rotations, and data approvals required from the **JIS College of Engineering (JISCE) Administration**, **Department of Electrical & Electronics Engineering**, and the **IEEE Student Branch Executive Committee** prior to launching the website into public production.

---

## 1. Domain Name System (DNS) & Subdomain Allocation

| Item | Requested Resource | Approving Authority | Status | Action Required |
| :--- | :--- | :--- | :---: | :--- |
| **Institutional Subdomain** | `ieee.jisce.ac.in` | JISCE Central IT / Web Administrator | ⏳ **PENDING** | Configure CNAME DNS record pointing `ieee.jisce.ac.in` to the production server or Cloudflare proxy. |
| **Alternative Domain** | `ieeejisce.org` / `ieee-jisce.in` | IEEE SB Treasurer / Executive Committee | ⏳ **OPTIONAL** | If institutional subdomain takes time, procure a custom `.org` or `.in` domain under IEEE SB ownership. |
| **SSL / TLS Certificate** | Wildcard / Automated Let's Encrypt | Production Host / IT Department | ⏳ **PENDING** | Ensure automated HTTPS renewal is enabled with HTTP-to-HTTPS permanent redirect. |

---

## 2. Institutional Email & Communications Gateway

| Item | Specification | Approving Authority | Status | Action Required |
| :--- | :--- | :--- | :---: | :--- |
| **Official Branch Email** | `ieee.sb@jisce.ac.in` or `ieeesb@jisce.ac.in` | JISCE Registrar / IT Services | ⏳ **PENDING** | Provision an institutional Google Workspace / Microsoft 365 alias forwarding to the Branch Counselor and Secretary. |
| **Contact Form Gateway** | SMTP / SendGrid / Resend API | Branch Counselor / Webmaster | ⏳ **PENDING** | Populate `SMTP_USER` and `SMTP_PASS` in `.env` if automated email dispatch is required for inquiries. Inquiries currently persist securely to `/api/inquiries`. |

---

## 3. Mandatory Security & Credential Rotation (Launch Checklist)

| Credential / Key | Default Setup in Repo | Production Requirement | Approver / Owner | Status |
| :--- | :--- | :--- | :--- | :---: |
| **Super Admin Password** | `IEEE@Jisce2026` | **MUST BE ROTATED IMMEDIATELY** upon deployment | Incoming Branch Counselor / Chair | ⚠️ **MANDATORY** |
| **Content Editor Password** | `IEEE@Jisce2026` | Rotate to unique secure passphrase | Incoming Webmaster / Editorial Team | ⚠️ **MANDATORY** |
| **JWT Secret (`SESSION_SECRET`)** | `ieee_jisce_sb_secure_jwt_secret_2026_super_key` | Generate 64-character random hex string (`openssl rand -hex 32`) | Server Administrator | ⚠️ **MANDATORY** |
| **CORS Allowed Origins** | `*` (development mode) | Restrict to `https://ieee.jisce.ac.in` | DevOps Engineer | ⏳ **PENDING** |

---

## 4. Executive Committee & Faculty Verification Sign-Off

The following data has been pre-seeded based on official IEEE JISCE Student Branch records. Written confirmation from the respective officers is required before public publication:

- [ ] **Branch Counselor Verification:**
  - **Officer:** Prof. (Dr.) Debashis Sanki (Assistant Professor, EE Dept / Branch Counselor)
  - **Details:** Designation, department, institutional email, and official welcome message verified.
  - **Sign-off:** ___________________________  Date: ____________

- [ ] **Student Executive Committee Verification (AY 2025–2026):**
  - **Chairperson:** Verified name, department, year, and professional links.
  - **Vice Chairperson:** Verified name, department, year, and professional links.
  - **Secretary:** Verified name, department, year, and professional links.
  - **Treasurer:** Verified name, department, year, and professional links.
  - **Webmaster:** Verified name, department, year, and professional links.
  - **Sign-off:** ___________________________  Date: ____________

- [ ] **Alumni Committee Archive (AY 2024–2025):**
  - Verify historical roster accurately reflects past leadership tenures.
  - **Sign-off:** ___________________________  Date: ____________

---

## 5. Member Privacy, Media & Image Usage Consent

In accordance with institutional guidelines and data protection practices:

- [ ] **Student Photographs:**
  - Written or oral consent obtained from students featured in event photo galleries and committee directories.
- [ ] **Personal Contact Information:**
  - Ensure personal phone numbers and private addresses are excluded from public view. Only the official branch email, college postal address, and approved social handles are published.
- [ ] **Copyright & IEEE Brand Compliance:**
  - The IEEE master logo, IEEE Region 10 Kolkata Section references, and JIS College of Engineering crest comply with IEEE Brand Identity Guidelines (Section 9.2).
  - No copyrighted commercial material is published in event posters or banner slides without authorization.

---

## 6. Official Approval Sign-Off Sheet

| Role | Name | Signature | Date |
| :--- | :--- | :--- | :--- |
| **Student Branch Counselor** | Prof. (Dr.) Debashis Sanki | | |
| **Student Branch Chair** | | | |
| **JISCE Web / IT Administrator** | | | |
| **Head of Department (EE / ECE / CSE)** | | | |
| **Principal / Director, JISCE** | | | |

---
*Document Version: 1.0.0*  
*IEEE Student Branch, JIS College of Engineering (Branch Code: STB 98451)*  
*Kolkata Section | Region 10 (Asia-Pacific)*
