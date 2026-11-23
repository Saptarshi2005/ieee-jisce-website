# IEEE Student Branch JISCE - Pure HTML Edition
## Official Website & Administration Portal (Zero PHP / Zero External Backend)

This folder contains the **100% Pure HTML, CSS, and Client-Side JavaScript** version of the official **IEEE Student Branch, JIS College of Engineering (STB 98451)** website.

---

### 🌟 Key Highlights

1. **NO PHP REQUIRED:** Zero `.php` files, zero Apache/XAMPP requirements, zero MySQL configurations.
2. **WORKS DIRECTLY IN BROWSER:** You can simply double-click `index.html` in Finder or File Explorer to view the complete website in Safari, Chrome, Edge, or Firefox.
3. **INSTANT CLIENT-SIDE ADMIN DASHBOARD:** Open `admin.html` to add, edit, or delete events, notices, team members, and gallery photos. All changes save directly to your browser's `localStorage` and immediately update `index.html`!
4. **1-CLICK BACKUP & RESTORE:** Export your entire database to a `db.json` backup file anytime, or restore previously saved data with one click.
5. **PORTABLE & HOSTABLE ANYWHERE:** Can be hosted on any static host (GitHub Pages, Netlify, Vercel, college web server `public_html`, or on `localhost`).

---

### 📂 File Structure

```
IEEE_JISCE_HTML/
├── index.html        # Public IEEE JISCE official website
├── admin.html        # Executive Committee Admin Dashboard
├── favicon.svg       # Official IEEE blue favicon
├── css/
│   └── style.css     # Clean styles, cards, and modal animations
├── js/
│   ├── data.js       # Pre-loaded verified IEEE JISCE seed database & localStorage engine
│   ├── main.js       # Dynamic public rendering, filtering, modals & contact form
│   └── admin.js      # Complete administrative CRUD, backup & restore logic
└── images/
    └── ieee-jisce-logo.png # High-res official IEEE JISCE logo
```

---

### 🚀 How to Run Locally

#### Option 1: Direct Double-Click (Easiest)
Simply double-click **`index.html`** in Finder on your Mac. It will open immediately in Safari!

#### Option 2: 1-Click Server on Mac
In the root folder, double-click **`start_server.command`** or run `./start_server.sh`.  
It will start a local server at `http://localhost:3000` and automatically pop open Safari!

---

### 🔐 Admin Dashboard Credentials (`admin.html`)

- **URL:** Open `admin.html` in your browser.
- **Username:** `ieee_admin`
- **Password:** `IEEE@Jisce2026`
