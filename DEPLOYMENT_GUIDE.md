# Production Deployment Guide
## IEEE Student Branch — JIS College of Engineering (JISCE)

This guide provides step-by-step instructions for deploying the official IEEE SB JISCE website and administrative system to production with high reliability, zero recurring costs, and minimal maintenance.

---

## 1. Hosting Architecture Evaluation

Because student committees transition leadership annually, hosting must be:
1. **Low-maintenance:** Requires no complex DevOps orchestration or OS kernel patching.
2. **Cost-conscious:** Zero or negligible recurring costs so the branch never suffers downtime due to student credit card expirations.
3. **Persistent:** Able to retain event updates, circulars, and committee records published through the dashboard.

### Recommended Deployment Options

| Platform | Deployment Type | Cost | Persistent Database Support | Recommendation Level |
|---|---|---|---|---|
| **Render / Railway / Fly.io** | Full-Stack Node.js Container | **Free Tier** | Yes (Built-in file/JSON persistence & persistent disk) | ⭐⭐⭐⭐⭐ **Highest (Best for Full-Stack)** |
| **Netlify / Vercel** | Static Frontend + Serverless Functions | **Free Tier** | Yes (Via Serverless functions / Supabase / Firebase adapter) | ⭐⭐⭐⭐⭐ **Highest (Best for Static SPA + CDN)** |
| **College Campus Web Server** | Dedicated / Virtual Linux Server (`jisce.ac.in`) | **Free (Institutional)** | Yes (Native Node.js `node server/index.cjs` behind Nginx) | ⭐⭐⭐⭐⭐ **Most Institutionally Credible** |
| **Cloudflare Pages / GitHub Pages** | Jamstack Static Edge | **Free** | Yes (via local storage sync + JSON export) | ⭐⭐⭐⭐ (Great for static edge preview) |

---

## 2. Option A: Deployment to Render (Recommended Zero-Cost Full-Stack)

Render provides a free Web Service tier that runs the full-stack Node.js server (`server/index.cjs`) serving both the REST API and the React frontend on a single port.

### Step-by-step Instructions:
1. Push the code from `IEEE_JISCE_Production_Ready/` to a GitHub repository (e.g. `github.com/ieee-jisce/ieee-jisce-website`).
2. Log in to [Render.com](https://render.com) using an institutional or IEEE SB GitHub account.
3. Click **New +** → **Web Service**.
4. Connect your GitHub repository.
5. Configure the service settings:
   - **Name:** `ieee-jisce-sb`
   - **Region:** Singapore (closest to West Bengal, India for lowest latency)
   - **Branch:** `main`
   - **Runtime:** `Node`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`
6. Add Environment Variables:
   - `NODE_ENV`: `production`
   - `JWT_SECRET`: Generate a random 64-character string
   - `PORT`: `3001` (Render automatically routes web traffic)
7. Click **Create Web Service**.
8. Within 2 minutes, the website is live at `https://ieee-jisce-sb.onrender.com`.

---

## 3. Option B: Deployment to Netlify or Vercel (Instant CDN Deployment)

Netlify and Vercel provide global edge CDN hosting with automatic HTTPS SSL certificates.

### Instant Drag-and-Drop (Netlify Drop):
1. Locate the deploy package: `IEEE_JISCE_Deploy/dist` (or `IEEE_JISCE_Deploy.zip`).
2. Navigate to [app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag and drop the `dist/` folder into the Netlify Drop browser window.
4. Netlify will deploy the site globally in under 10 seconds.
5. In Netlify Site Settings, configure redirects:
   - Create a file `_redirects` inside `dist/` with:
     ```
     /*    /index.html   200
     ```
   *(Note: This is already pre-configured in our deployment package).*

---

## 4. Option C: Campus Web Server Deployment (`ieee.jisce.ac.in`)

If the college IT cell provides server space on the official JIS College of Engineering network:

### Prerequisites:
- Ubuntu Server 20.04/22.04 LTS or CentOS 8
- Node.js v18+ & PM2 (Process Manager)
- Nginx Web Server

### Step-by-step Commands:
```bash
# 1. Transfer deployment package to server
scp -r IEEE_JISCE_Deploy.zip user@server.jisce.ac.in:/var/www/

# 2. Extract on server
ssh user@server.jisce.ac.in
cd /var/www/
unzip IEEE_JISCE_Deploy.zip -d ieee_website
cd ieee_website

# 3. Start the production server with PM2 (automatic restart on reboot)
pm2 start server/index.cjs --name "ieee-jisce-api"
pm2 save
pm2 startup

# 4. Configure Nginx Reverse Proxy (/etc/nginx/sites-available/ieee.jisce.ac.in)
server {
    listen 80;
    server_name ieee.jisce.ac.in;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_cache_bypass $http_upgrade;
    }
}

# 5. Enable site and issue SSL certificate with Let's Encrypt
sudo ln -s /etc/nginx/sites-available/ieee.jisce.ac.in /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
sudo certbot --nginx -d ieee.jisce.ac.in
```

---

## 5. Custom Domain Configuration (`ieee.jisce.ac.in`)

To connect the subdomain `ieee.jisce.ac.in` to your hosting provider:

1. Request the JIS College of Engineering IT Domain Administrator to add a **DNS Record**:
   - **Record Type:** `CNAME`
   - **Host / Name:** `ieee`
   - **Value / Target:** (e.g. `ieee-jisce-sb.onrender.com` or your Netlify/Vercel CNAME)
   - **TTL:** `3600` (1 Hour)
2. In your hosting platform settings (Render / Netlify / Vercel), enter `ieee.jisce.ac.in` under **Custom Domains**.
3. The platform will automatically verify DNS propagation and issue a free Let's Encrypt SSL/TLS HTTPS certificate within 30 minutes.

---

## 6. Post-Deployment Verification Checklist

Once deployed, perform the following verification checks:

- [ ] Homepage loads with valid HTTPS lock badge (`https://ieee.jisce.ac.in`).
- [ ] Navigation anchors scroll smoothly to all sections (#about, #events, #team, etc.).
- [ ] Direct URL to Admin portal loads: `https://ieee.jisce.ac.in/#admin`.
- [ ] Log in with initial credentials (`ieee_admin` / `IEEE@Jisce2026`).
- [ ] Test creating an event in the dashboard; confirm it appears on the public homepage.
- [ ] Test submitting a query through the public Contact form; confirm it logs into Admin Inquiries.
- [ ] Test downloading a database backup (`.json`) from the Backup panel.
- [ ] Test mobile viewport on an Android and iPhone device to ensure responsive layout.

---

## 7. Rollback & Disaster Recovery Procedures

If an incorrect update or data error occurs:
1. **Instant Backup Restore:** Log in to `/admin` → **Backup & Restore** → upload your previous `.json` backup file. All content will revert instantly.
2. **Factory Reset:** Click **Reset to Factory Defaults** in the Backup panel to restore the verified baseline IEEE JISCE seed records.
3. **Git Rollback:** If deploying via Git, revert the commit in GitHub:
   ```bash
   git revert HEAD
   git push origin main
   ```
   Render/Netlify will automatically rebuild and redeploy the previous working version in under 2 minutes.
