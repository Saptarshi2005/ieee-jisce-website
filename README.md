# IEEE Student Branch — JIS College of Engineering (JISCE)
### Official Production Web Platform & Administrative Content Management System

[![Live Website](https://img.shields.io/badge/Live_Website-GitHub_Pages-brightgreen?style=for-the-badge&logo=github)](https://saptarshi2005.github.io/ieee-jisce-website/)
[![Admin Portal](https://img.shields.io/badge/Admin_Portal-Live-00629B?style=for-the-badge)](https://saptarshi2005.github.io/ieee-jisce-website/admin.html)
[![Branch Code](https://img.shields.io/badge/IEEE_STB-98451-149dcc?style=for-the-badge)](https://saptarshi2005.github.io/ieee-jisce-website/)

> 🌐 **Live Website URL:** [https://saptarshi2005.github.io/ieee-jisce-website/](https://saptarshi2005.github.io/ieee-jisce-website/)  
> 🔒 **Live Admin Portal:** [https://saptarshi2005.github.io/ieee-jisce-website/admin.html](https://saptarshi2005.github.io/ieee-jisce-website/admin.html)

**IEEE Student Branch Code:** STB 98451  
**IEEE Region:** Region 10 (Asia-Pacific)  
**IEEE Section:** IEEE Kolkata Section  
**Parent Institution:** JIS College of Engineering (JISCE), Kalyani, Nadia, West Bengal, India  
**Accreditation:** Autonomous Institution, NAAC 'A' Grade, Affiliated to MAKAUT  

---

## 1. Project Overview & Institutional Purpose

This repository houses the complete, production-ready official website and administrative content management system for the **IEEE Student Branch at JIS College of Engineering (JISCE)**. 

The website serves four core institutional objectives:
1. **Institutional Credibility:** Built adhering strictly to official IEEE branding guidelines, featuring an IEEE Navy (`#061A2B`, `#00629B`) and Cyan (`#00AEEF`) aesthetic, authentic faculty/counselor records, verified chapter designations, and engineering excellence.
2. **Long-Term Maintainability:** Designed specifically so that future Student Branch executive committees can manage events, circulars, committee appointments, and photo galleries without editing code.
3. **Reliable Zero-Cost Hosting:** Architecture engineered to run seamlessly across free-tier student cloud platforms (Netlify, Vercel, Cloudflare Pages, Firebase Hosting, Render, or the college campus web server).
4. **Persistent Administrative Dashboard:** A secure, password-protected, role-based administration dashboard (`/admin`) backed by a persistent storage engine that immediately reflects content changes on the live website.

---

## 2. Technology Stack & System Architecture

The project employs a clean, unified full-stack architecture with **zero unnecessary external runtime dependencies**:

```mermaid
flowchart TD
    Client["React 18 + TypeScript + Vite SPA<br/>(Tailwind CSS + Lucide Icons)"]
    Admin["IEEE Admin Console<br/>(Role-Based Access Control)"]
    API["Node.js Native REST API Server<br/>(Port 3001 / Port 80 in Prod)"]
    DB[("Persistent Database<br/>server/data/db.json")]
    Uploads["Public Asset Storage<br/>public/uploads/"]

    Client -->|HTTP GET Requests| API
    Admin -->|Authenticated REST API| API
    API -->|Synchronous Atomic Writes| DB
    API -->|File Storage| Uploads
    Client -.->|Offline/Static Fallback| LocalStorage[("Browser Storage Sync & Backup Export")]
```

### Frontend
- **Framework:** React 18 with TypeScript 5.x
- **Build Tooling:** Vite 5.x
- **Styling & Design System:** Tailwind CSS 3.4 with IEEE Color Tokens, glassmorphism, responsive breakpoints, and custom CSS scrollbars
- **Typography:** `Outfit` (Heading font) & `Inter` (Body sans-serif)
- **Icons:** `lucide-react` (Crisp SVG engineering iconography)
- **Animation:** Canvas-based interactive circuit grid web background (`CircuitBackground.tsx`) and Framer Motion micro-interactions

### Backend & Storage
- **REST API Server:** Native Node.js HTTP server (`server/index.cjs`) with zero third-party npm runtime dependencies, ensuring long-term stability across Node updates without dependency rot.
- **Persistent Data Store:** Atomic JSON file store (`server/data/db.json`) persisting events, announcements, committee members, gallery photos, site configuration, inquiries, and audit logs.
- **Security & Auth:** Salted PBKDF2 cryptographic password hashing (`crypto.pbkdf2Sync` with 100,000 iterations and 64-byte SHA-512) and HMAC-SHA256 token verification.
- **Audit Activity Logging:** All administrative operations are logged with timestamps, user details, and client IP addresses.

---

## 3. Public Website Features

1. **Header & Navigation:** Sticky glassmorphic navigation bar with official emblem, section scroll anchors, mobile drawer menu, and direct admin shortcut.
2. **Hero Banner:** Dynamic animated circuit background, official STB 98451 crest, verified IEEE Region 10 tagline, and action callouts.
3. **Branch About Section:** Institutional association, history, and core pillars (Emerging Tech, Skill Development, IEEE Publications, Professional Networking).
4. **Impact Statistics:** Live counters for active student members (120+), technical events (45+), participants (2500+), and society chapters (4).
5. **News & Announcements Board:** Official circulars with search by keyword, category filtering (`REGISTRATIONS`, `NOTICES`, `OPPORTUNITIES`, `CALL FOR PAPERS`), pinned notice highlight banners, and full notice detail modals.
6. **IEEE Societies & Chapters:** Directory for IEEE Computer Society (CS), Robotics & Automation Society (RAS), Women in Engineering (WIE), Communications Society (ComSoc), Power & Energy Society (PES), and Signal Processing Society (SPS).
7. **Flagship Event Spotlight:** Dynamic hero card for upcoming major hackathons (`HACK-Innovate 2026`).
8. **Events & Workshops Directory:** Filterable by category and timeline (Upcoming vs. Past Archives) with full detail modals and verified registration links.
9. **Student Innovations & Projects:** Research builds, IoT rovers, smart grid dashboards, and assistive sign language translators developed by student members.
10. **Achievements & Awards:** Regional IEEE awards, hackathon gold medals, and IEEE Xplore publications.
11. **Academic Mentors & Faculty Counselors:** Verified faculty leadership quotes, designations, and research focus areas.
12. **Executive Committee Directory:** Academic tenure selector (`2025-2026` active committee vs. `2024-2025` alumni archive) and student leadership contact cards.
13. **Corporate Sponsorship Packages:** Partnership tiers (`Title Sponsor`, `Platinum Partner`, `Gold Sponsor`) with interactive proposal request modal.
14. **Student Membership CTA:** Benefits checklist, direct portal links, and IEEE member count.
15. **Moments Photo Gallery:** Category-filtered event photos with responsive lightbox modal and keyboard navigation.
16. **Contact Coordinates & Interactive Form:** Official office address, campus map embed, and contact form that submits directly into the administrative database.
17. **404 Not Found Page:** Custom IEEE-themed error handler with quick return links.

---

## 4. Administration Dashboard (`/admin`)

Future student committees can log in to `/admin` (or click **Login / Admin** in the navigation) to manage all website content.

### Default Committee Credentials
> [!IMPORTANT]
> Change the default password upon initial deployment using the Committee Handover section.

| Role | Username | Initial Password | Access Level |
|---|---|---|---|
| **Super Administrator** | `ieee_admin` | `IEEE@Jisce2026` | Full CRUD, Handover, Backups, Users |
| **Content Editor** | `ieee_editor` | `IEEE@Jisce2026` | Create/Edit Events, Notices, Photos |

### Capabilities
- **Event Management:** Create events, set dates/venues, toggle upcoming/completed status, upload poster images, add registration links, feature on homepage, delete with confirmation.
- **Circulars & Notices:** Post announcements, pin priority circulars to top, toggle draft vs. live publishing.
- **Executive Committee:** Add newly elected student officers, upload photos, assign academic year tenure, archive graduating members.
- **Photo Gallery:** Upload photographs, categorize albums, add captions, remove outdated photos.
- **Settings & Stats:** Edit impact statistics (e.g. update 120+ to 150+ members), modify office address, email, phone helpline, and social links.
- **Contact Inquiries:** Review student/sponsor queries submitted via the contact form, reply directly via email, and mark as resolved.
- **Activity Logs:** Audit trail of all administrative actions.
- **Backup & Restore:** 1-click download of the complete website JSON database, and 1-click database restore.
- **Committee Handover:** Checklist and user provisioning to transfer access to incoming officers each academic year.

---

## 5. Getting Started (Local Development)

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### Setup & Launch
```bash
# 1. Clone or extract the project folder
cd "IEEE website"

# 2. Run the automated test suite to verify integrity
npm test
# (or: node scripts/test-suite.cjs)

# 3. Start development server
npm run dev

# 4. Start the backend REST API server (runs on port 3001)
npm run server
```

- **Public Website:** `http://localhost:3000`
- **Admin Dashboard:** `http://localhost:3000/#admin` (or `http://localhost:3000/admin`)
- **Backend Health Check:** `http://localhost:3001/api/health`

---

## 6. Production Build & Deployment

```bash
# Build the production bundle
npm run build

# Start the full-stack production server
npm start
```

The production server serves both the REST API (`/api/*`) and the compiled static assets (`dist/`) on port 3001 (or `PORT` specified in `.env`).

See [DEPLOYMENT_GUIDE.md](file:///Users/saptarshimajumder/Desktop/IEEE%20website%20/DEPLOYMENT_GUIDE.md) for step-by-step instructions for deploying to Vercel, Netlify, Render, Railway, Cloudflare Pages, or college servers.

---

## 7. Project Documentation Index

- [DEPLOYMENT_GUIDE.md](file:///Users/saptarshimajumder/Desktop/IEEE%20website%20/DEPLOYMENT_GUIDE.md) — Hosting platforms, environment variables, DNS, and custom domain setup.
- [WEBSITE_AUDIT_REPORT.md](file:///Users/saptarshimajumder/Desktop/IEEE%20website%20/WEBSITE_AUDIT_REPORT.md) — Technical audit of existing codebase, gap analysis, and resolutions.
- [TESTING_REPORT.md](file:///Users/saptarshimajumder/Desktop/IEEE%20website%20/TESTING_REPORT.md) — Complete results of 28 automated tests and manual UI/UX verification.
- [IEEE_ADMIN_HANDBOOK.md](file:///Users/saptarshimajumder/Desktop/IEEE%20website%20/IEEE_ADMIN_HANDBOOK.md) — Non-technical guide for committee members to update content.
- [IEEE_COMMITTEE_HANDOVER_GUIDE.md](file:///Users/saptarshimajumder/Desktop/IEEE%20website%20/IEEE_COMMITTEE_HANDOVER_GUIDE.md) — Annual access transfer, password rotation, and asset handover.
- [SECURITY_CHECKLIST.md](file:///Users/saptarshimajumder/Desktop/IEEE%20website%20/SECURITY_CHECKLIST.md) — Pre-production cybersecurity audit and credential guidelines.
- [PENDING_ADMIN_APPROVALS.md](file:///Users/saptarshimajumder/Desktop/IEEE%20website%20/PENDING_ADMIN_APPROVALS.md) — Action items requiring official college/branch sign-off.
- [.env.example](file:///Users/saptarshimajumder/Desktop/IEEE%20website%20/.env.example) — Production environment configuration template.

---

**© 2026 IEEE Student Branch, JIS College of Engineering (JISCE). All Rights Reserved.**  
*Official STB 98451 • Region 10 (Asia-Pacific) • Kolkata Section*
