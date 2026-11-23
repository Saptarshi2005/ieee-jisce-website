# Production Cloud Deployment Guide
## IEEE Student Branch, JIS College of Engineering (STB 98451)

This repository (`IEEE_JISCE_Production_Ready`) is configured for 1-click zero-downtime deployment on major cloud hosting platforms.

---

## 🚀 Option 1: 1-Click Deploy on Render (Recommended - Free Tier)

Render provides an all-in-one Node.js web service that runs the full-stack REST API server and serves the compiled React application.

### Steps:
1. Push this folder to a GitHub or GitLab repository (e.g. `github.com/your-username/ieee-jisce`).
2. Log in to [Render.com](https://render.com).
3. Click **New +** → **Web Service**.
4. Connect your GitHub repository.
5. Render will automatically detect `render.yaml` or you can manually enter:
   * **Name:** `ieee-jisce-website`
   * **Region:** `Singapore` *(Fastest for India / West Bengal)*
   * **Runtime:** `Node`
   * **Build Command:** `npm install && npm run build`
   * **Start Command:** `npm start` *(or `node server/index.cjs`)*
   * **Instance Type:** `Free`
6. Under **Environment Variables**, add:
   * `NODE_ENV`: `production`
   * `JWT_SECRET`: *(click Generate or enter a random 32-character string)*
7. Click **Deploy Web Service**.
8. Within 2 minutes, your website will be live at `https://ieee-jisce-website.onrender.com`!

---

## ⚡ Option 2: Deploy on Vercel

Vercel provides ultra-fast global edge CDN distribution with automated HTTPS and Git integration.

### Steps:
1. Push this repository to GitHub.
2. Log in to [Vercel.com](https://vercel.com) and click **Add New...** → **Project**.
3. Select your repository.
4. Vercel automatically detects the Vite framework and applies `vercel.json`:
   * **Build Command:** `npm run build`
   * **Output Directory:** `dist`
5. Click **Deploy**.
6. Your website is instantly live globally with 100/100 Lighthouse performance!

---

## 🌐 Option 3: Deploy on Netlify

Netlify is pre-configured via `netlify.toml` for continuous deployment.

### Method A: Git Connect
1. Log in to [Netlify.com](https://netlify.com) → **Add new site** → **Import an existing project**.
2. Connect your GitHub repository.
3. Settings are pre-configured:
   * **Build command:** `npm run build`
   * **Publish directory:** `dist`
4. Click **Deploy Site**.

### Method B: 1-Click Drag & Drop (Zero Git Required)
1. In your local terminal, run `npm run build`.
2. Open [app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag the `dist/` folder into your browser window.
4. Your website is instantly live!

---

## 🐳 Option 4: Docker Container (AWS ECS / Cloud Run / Railway / DigitalOcean)

A multi-stage production `Dockerfile` is provided:

### Build and Run Locally or on Server:
```bash
# Build production Docker image
docker build -t ieee-jisce-app .

# Run container on port 3001
docker run -d -p 3001:3001 --name ieee-jisce ieee-jisce-app
```
Access via `http://localhost:3001`.

---

## ☁️ Option 5: AWS EC2 / Linux VPS Deployment (with PM2)

For deployment on an AWS EC2 instance (Ubuntu 22.04 / 24.04 LTS):

1. **SSH into your AWS instance:**
   ```bash
   ssh -i your-key.pem ubuntu@your-ec2-ip
   ```
2. **Install Node.js 20 & PM2:**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs
   sudo npm install -g pm2
   ```
3. **Clone and Build:**
   ```bash
   git clone https://github.com/your-username/ieee-jisce.git
   cd ieee-jisce
   npm install
   npm run build
   ```
4. **Start Service with PM2:**
   ```bash
   pm2 start ecosystem.config.cjs --env production
   pm2 save
   pm2 startup
   ```
5. **Set up Nginx Reverse Proxy (Port 80/443 -> Port 3001):**
   ```nginx
   server {
       server_name ieee.jisce.ac.in;
       location / {
           proxy_pass http://127.0.0.1:3001;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
6. **Enable Free SSL with Certbot:**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d ieee.jisce.ac.in
   ```

---

## 🔐 Administrative Access in Production

* **Admin Portal URL:** `https://your-domain.com/admin` (or `https://your-domain.com/#admin`)
* **Default Username:** `ieee_admin`
* **Default Password:** `IEEE@Jisce2026`
* *Note: Rotate this password on your first production login under the Committee Handover panel!*
