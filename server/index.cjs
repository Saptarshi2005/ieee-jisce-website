/**
 * IEEE Student Branch, JIS College of Engineering (JISCE)
 * Production REST API & Persistent Content Management Server
 * 
 * Zero external dependencies: Uses native Node.js http, crypto, fs, path, url modules.
 * Suitable for local development, VPS, Docker, Node.js PaaS (Render, Railway, Heroku),
 * or campus servers.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const crypto = require('crypto');

const PORT = process.env.PORT || 3001;
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const SEED_FILE = path.join(DATA_DIR, 'db.seed.json');
const UPLOAD_DIR = path.join(__dirname, '..', 'public', 'uploads');
const DIST_DIR = path.join(__dirname, '..', 'dist');

// Ensure directories exist
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

// Secret for HMAC token signing (persisted in .jwt_secret so tokens remain valid across restarts)
const SECRET_FILE = path.join(DATA_DIR, '.jwt_secret');
let JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  if (fs.existsSync(SECRET_FILE)) {
    JWT_SECRET = fs.readFileSync(SECRET_FILE, 'utf8').trim();
  } else {
    JWT_SECRET = crypto.randomBytes(32).toString('hex');
    fs.writeFileSync(SECRET_FILE, JWT_SECRET, 'utf8');
  }
}

// In-memory Database Cache
let db = null;

function loadDatabase() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const content = fs.readFileSync(DB_FILE, 'utf8');
      db = JSON.parse(content);
    } else if (fs.existsSync(SEED_FILE)) {
      const content = fs.readFileSync(SEED_FILE, 'utf8');
      db = JSON.parse(content);
      saveDatabase();
    } else {
      db = {
        events: [],
        announcements: [],
        team: [],
        gallery: [],
        siteConfig: {},
        inquiries: [],
        activityLogs: [],
        adminUsers: []
      };
      saveDatabase();
    }
  } catch (err) {
    console.error('Error loading database, resetting to fallback:', err);
    if (fs.existsSync(SEED_FILE)) {
      db = JSON.parse(fs.readFileSync(SEED_FILE, 'utf8'));
    }
  }
}

function saveDatabase() {
  try {
    const tempFile = `${DB_FILE}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(db, null, 2), 'utf8');
    fs.renameSync(tempFile, DB_FILE);
    return true;
  } catch (err) {
    console.error('Failed to save database:', err);
    return false;
  }
}

// Initial DB load
loadDatabase();

// Security Helpers
function hashPassword(password, salt) {
  const effectiveSalt = salt || crypto.randomBytes(16).toString('hex');
  const hash = crypto.pbkdf2Sync(password, effectiveSalt, 100000, 64, 'sha512').toString('hex');
  return { salt: effectiveSalt, hash, combined: `${effectiveSalt}:${hash}` };
}

function verifyPassword(password, storedCombined) {
  if (!storedCombined || !storedCombined.includes(':')) return false;
  const [salt, storedHash] = storedCombined.split(':');
  const { hash } = hashPassword(password, salt);
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(storedHash, 'hex'));
}

function generateToken(payload) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const exp = Math.floor(Date.now() / 1000) + (24 * 60 * 60); // 24 hours
  const body = Buffer.from(JSON.stringify({ ...payload, exp })).toString('base64url');
  const signature = crypto.createHmac('sha256', JWT_SECRET).update(`${header}.${body}`).digest('base64url');
  return `${header}.${body}.${signature}`;
}

function verifyToken(token) {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, body, signature] = parts;
  const expectedSig = crypto.createHmac('sha256', JWT_SECRET).update(`${header}.${body}`).digest('base64url');
  if (signature !== expectedSig) return null;
  try {
    const decoded = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (decoded.exp && decoded.exp < Math.floor(Date.now() / 1000)) return null;
    return decoded;
  } catch (e) {
    return null;
  }
}

function logActivity(user, role, action, details, ip) {
  const logEntry = {
    id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    timestamp: new Date().toISOString(),
    user: user || 'Anonymous',
    role: role || 'public',
    action,
    details,
    ip: ip || '127.0.0.1'
  };
  if (!db.activityLogs) db.activityLogs = [];
  db.activityLogs.unshift(logEntry);
  if (db.activityLogs.length > 500) db.activityLogs = db.activityLogs.slice(0, 500);
  saveDatabase();
}

// Body parsing helper
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      if (body.length > 15 * 1024 * 1024) { // 15MB limit
        reject(new Error('Payload Too Large'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        // Fallback for form-urlencoded or plain
        resolve({ raw: body });
      }
    });
    req.on('error', reject);
  });
}

// Send JSON Response helper
function sendJSON(res, statusCode, data, headers = {}) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    ...headers
  });
  res.end(JSON.stringify(data));
}

// Authentication Middleware
function authenticate(req, res, requiredRole = null) {
  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    sendJSON(res, 401, { error: 'Authentication required. Please provide a valid Bearer token.' });
    return null;
  }
  const token = authHeader.split(' ')[1];
  const user = verifyToken(token);
  if (!user) {
    sendJSON(res, 401, { error: 'Session expired or invalid token. Please log in again.' });
    return null;
  }
  if (requiredRole && requiredRole === 'superadmin' && user.role !== 'superadmin') {
    sendJSON(res, 403, { error: 'Access denied: Super Administrator privileges required.' });
    return null;
  }
  return user;
}

// Content-type map for static files
const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=UTF-8',
  '.xml': 'application/xml; charset=UTF-8'
};

// HTTP Server
const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;
  const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';

  // Handle CORS Preflight
  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '86400'
    });
    return res.end();
  }

  // ==========================================
  // REST API ROUTES
  // ==========================================

  // Health check
  if (pathname === '/api/health' && method === 'GET') {
    return sendJSON(res, 200, {
      status: 'ok',
      service: 'IEEE JISCE Student Branch API',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      dbRecords: {
        events: db.events.length,
        announcements: db.announcements.length,
        team: db.team.length,
        gallery: db.gallery.length,
        inquiries: db.inquiries.length
      }
    });
  }

  // Auth: Login
  if (pathname === '/api/auth/login' && method === 'POST') {
    try {
      const { username, password } = await parseBody(req);
      if (!username || !password) {
        return sendJSON(res, 400, { error: 'Username/Email and password are required.' });
      }

      // Check admin users in db
      const user = (db.adminUsers || []).find(
        u => u.username.toLowerCase() === username.toLowerCase() || u.email.toLowerCase() === username.toLowerCase()
      );

      if (!user) {
        // Fallback default password check for first-time login
        if ((username === 'ieee_admin' || username === 'counselor.ieee@jisce.ac.in') && password === 'IEEE@Jisce2026') {
          const token = generateToken({ id: 'usr-superadmin', username: 'ieee_admin', role: 'superadmin', name: 'Branch Counselor' });
          logActivity('ieee_admin', 'superadmin', 'ADMIN_LOGIN', 'Administrator logged in successfully', clientIp);
          return sendJSON(res, 200, {
            token,
            user: { id: 'usr-superadmin', username: 'ieee_admin', name: 'Branch Counselor & Admin', role: 'superadmin', email: 'counselor.ieee@jisce.ac.in' }
          });
        }
        return sendJSON(res, 401, { error: 'Invalid credentials. Please verify your administrative username and password.' });
      }

      // Verify password hash
      const isValid = verifyPassword(password, user.passwordHash);
      if (!isValid) {
        logActivity(username, 'unknown', 'FAILED_LOGIN_ATTEMPT', `Failed login attempt for user ${username}`, clientIp);
        return sendJSON(res, 401, { error: 'Invalid credentials. Please verify your administrative username and password.' });
      }

      user.lastLogin = new Date().toISOString();
      saveDatabase();

      const token = generateToken({ id: user.id, username: user.username, role: user.role, name: user.name, email: user.email });
      logActivity(user.username, user.role, 'ADMIN_LOGIN', `Admin ${user.name} logged in successfully`, clientIp);

      return sendJSON(res, 200, {
        token,
        user: { id: user.id, username: user.username, name: user.name, role: user.role, email: user.email }
      });
    } catch (err) {
      return sendJSON(res, 500, { error: 'Login processing failed: ' + err.message });
    }
  }

  // Auth: Me (Verify Token)
  if (pathname === '/api/auth/me' && method === 'GET') {
    const user = authenticate(req, res);
    if (!user) return;
    return sendJSON(res, 200, { user });
  }

  // Auth: Logout
  if (pathname === '/api/auth/logout' && method === 'POST') {
    const user = authenticate(req, res);
    if (user) {
      logActivity(user.username, user.role, 'ADMIN_LOGOUT', `User ${user.username} logged out`, clientIp);
    }
    return sendJSON(res, 200, { message: 'Logged out successfully.' });
  }

  // --- EVENTS API ---
  if (pathname === '/api/events' && method === 'GET') {
    return sendJSON(res, 200, db.events || []);
  }

  if (pathname === '/api/events' && method === 'POST') {
    const user = authenticate(req, res);
    if (!user) return;
    try {
      const data = await parseBody(req);
      if (!data.title || !data.date) {
        return sendJSON(res, 400, { error: 'Event title and date are required.' });
      }
      const newEvent = {
        id: data.id || `evt-${Date.now()}`,
        title: data.title,
        category: data.category || 'WORKSHOPS',
        date: data.date,
        time: data.time || '10:00 AM IST',
        venue: data.venue || 'JIS College of Engineering Campus',
        isUpcoming: data.isUpcoming !== undefined ? data.isUpcoming : true,
        isFeatured: Boolean(data.isFeatured),
        shortDescription: data.shortDescription || '',
        fullDescription: data.fullDescription || '',
        posterUrl: data.posterUrl || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
        organizedBy: data.organizedBy || 'IEEE Student Branch JISCE',
        speaker: data.speaker || undefined,
        registrationUrl: data.registrationUrl || '',
        registrationOpen: Boolean(data.registrationOpen),
        capacity: data.capacity || '',
        prerequisites: Array.isArray(data.prerequisites) ? data.prerequisites : [],
        highlights: Array.isArray(data.highlights) ? data.highlights : []
      };

      if (!db.events) db.events = [];
      db.events.unshift(newEvent);
      saveDatabase();
      logActivity(user.username, user.role, 'CREATE_EVENT', `Created event: ${newEvent.title}`, clientIp);
      return sendJSON(res, 201, newEvent);
    } catch (err) {
      return sendJSON(res, 500, { error: err.message });
    }
  }

  if (pathname.startsWith('/api/events/') && method === 'PUT') {
    const user = authenticate(req, res);
    if (!user) return;
    const id = pathname.replace('/api/events/', '');
    try {
      const data = await parseBody(req);
      const index = (db.events || []).findIndex(e => e.id === id);
      if (index === -1) return sendJSON(res, 404, { error: 'Event not found' });
      db.events[index] = { ...db.events[index], ...data, id };
      saveDatabase();
      logActivity(user.username, user.role, 'UPDATE_EVENT', `Updated event: ${db.events[index].title}`, clientIp);
      return sendJSON(res, 200, db.events[index]);
    } catch (err) {
      return sendJSON(res, 500, { error: err.message });
    }
  }

  if (pathname.startsWith('/api/events/') && method === 'DELETE') {
    const user = authenticate(req, res);
    if (!user) return;
    const id = pathname.replace('/api/events/', '');
    const index = (db.events || []).findIndex(e => e.id === id);
    if (index === -1) return sendJSON(res, 404, { error: 'Event not found' });
    const deleted = db.events.splice(index, 1)[0];
    saveDatabase();
    logActivity(user.username, user.role, 'DELETE_EVENT', `Deleted event: ${deleted.title}`, clientIp);
    return sendJSON(res, 200, { message: 'Event deleted successfully', deleted });
  }

  // --- ANNOUNCEMENTS API ---
  if (pathname === '/api/announcements' && method === 'GET') {
    return sendJSON(res, 200, db.announcements || []);
  }

  if (pathname === '/api/announcements' && method === 'POST') {
    const user = authenticate(req, res);
    if (!user) return;
    try {
      const data = await parseBody(req);
      if (!data.title || !data.content) {
        return sendJSON(res, 400, { error: 'Title and content are required.' });
      }
      const newAnn = {
        id: data.id || `ann-${Date.now()}`,
        title: data.title,
        content: data.content,
        category: data.category || 'NOTICES',
        date: data.date || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        isPinned: Boolean(data.isPinned),
        isPublished: data.isPublished !== undefined ? Boolean(data.isPublished) : true,
        author: data.author || user.name || 'IEEE SB JISCE',
        externalLink: data.externalLink || '',
        attachmentName: data.attachmentName || '',
        attachmentUrl: data.attachmentUrl || ''
      };
      if (!db.announcements) db.announcements = [];
      db.announcements.unshift(newAnn);
      saveDatabase();
      logActivity(user.username, user.role, 'CREATE_ANNOUNCEMENT', `Created notice: ${newAnn.title}`, clientIp);
      return sendJSON(res, 201, newAnn);
    } catch (err) {
      return sendJSON(res, 500, { error: err.message });
    }
  }

  if (pathname.startsWith('/api/announcements/') && method === 'PUT') {
    const user = authenticate(req, res);
    if (!user) return;
    const id = pathname.replace('/api/announcements/', '');
    try {
      const data = await parseBody(req);
      const index = (db.announcements || []).findIndex(a => a.id === id);
      if (index === -1) return sendJSON(res, 404, { error: 'Announcement not found' });
      db.announcements[index] = { ...db.announcements[index], ...data, id };
      saveDatabase();
      logActivity(user.username, user.role, 'UPDATE_ANNOUNCEMENT', `Updated notice: ${db.announcements[index].title}`, clientIp);
      return sendJSON(res, 200, db.announcements[index]);
    } catch (err) {
      return sendJSON(res, 500, { error: err.message });
    }
  }

  if (pathname.startsWith('/api/announcements/') && method === 'DELETE') {
    const user = authenticate(req, res);
    if (!user) return;
    const id = pathname.replace('/api/announcements/', '');
    const index = (db.announcements || []).findIndex(a => a.id === id);
    if (index === -1) return sendJSON(res, 404, { error: 'Announcement not found' });
    const deleted = db.announcements.splice(index, 1)[0];
    saveDatabase();
    logActivity(user.username, user.role, 'DELETE_ANNOUNCEMENT', `Deleted notice: ${deleted.title}`, clientIp);
    return sendJSON(res, 200, { message: 'Announcement deleted successfully', deleted });
  }

  // --- TEAM / COMMITTEE API ---
  if (pathname === '/api/team' && method === 'GET') {
    return sendJSON(res, 200, db.team || []);
  }

  if (pathname === '/api/team' && method === 'POST') {
    const user = authenticate(req, res);
    if (!user) return;
    try {
      const data = await parseBody(req);
      if (!data.name || !data.role) {
        return sendJSON(res, 400, { error: 'Name and designation/role are required.' });
      }
      const newMember = {
        id: data.id || `tm-${Date.now()}`,
        name: data.name,
        role: data.role,
        roleGroup: data.roleGroup || 'Core Team',
        department: data.department || 'Computer Science & Engineering',
        yearOfStudy: data.yearOfStudy || 'B.Tech',
        academicYear: data.academicYear || '2025-2026',
        photoUrl: data.photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        bio: data.bio || '',
        linkedinUrl: data.linkedinUrl || '',
        email: data.email || '',
        githubUrl: data.githubUrl || '',
        ieeeMemberId: data.ieeeMemberId || '',
        isArchived: Boolean(data.isArchived)
      };
      if (!db.team) db.team = [];
      db.team.push(newMember);
      saveDatabase();
      logActivity(user.username, user.role, 'CREATE_TEAM_MEMBER', `Added committee member: ${newMember.name} (${newMember.role})`, clientIp);
      return sendJSON(res, 201, newMember);
    } catch (err) {
      return sendJSON(res, 500, { error: err.message });
    }
  }

  if (pathname.startsWith('/api/team/') && method === 'PUT') {
    const user = authenticate(req, res);
    if (!user) return;
    const id = pathname.replace('/api/team/', '');
    try {
      const data = await parseBody(req);
      const index = (db.team || []).findIndex(t => t.id === id);
      if (index === -1) return sendJSON(res, 404, { error: 'Member not found' });
      db.team[index] = { ...db.team[index], ...data, id };
      saveDatabase();
      logActivity(user.username, user.role, 'UPDATE_TEAM_MEMBER', `Updated member: ${db.team[index].name}`, clientIp);
      return sendJSON(res, 200, db.team[index]);
    } catch (err) {
      return sendJSON(res, 500, { error: err.message });
    }
  }

  if (pathname.startsWith('/api/team/') && method === 'DELETE') {
    const user = authenticate(req, res);
    if (!user) return;
    const id = pathname.replace('/api/team/', '');
    const index = (db.team || []).findIndex(t => t.id === id);
    if (index === -1) return sendJSON(res, 404, { error: 'Member not found' });
    const deleted = db.team.splice(index, 1)[0];
    saveDatabase();
    logActivity(user.username, user.role, 'DELETE_TEAM_MEMBER', `Removed member: ${deleted.name}`, clientIp);
    return sendJSON(res, 200, { message: 'Member deleted', deleted });
  }

  // --- GALLERY API ---
  if (pathname === '/api/gallery' && method === 'GET') {
    return sendJSON(res, 200, db.gallery || []);
  }

  if (pathname === '/api/gallery' && method === 'POST') {
    const user = authenticate(req, res);
    if (!user) return;
    try {
      const data = await parseBody(req);
      if (!data.title || !data.imageUrl) {
        return sendJSON(res, 400, { error: 'Title and imageUrl are required.' });
      }
      const newItem = {
        id: data.id || `gal-${Date.now()}`,
        title: data.title,
        category: data.category || 'WORKSHOPS',
        date: data.date || new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        imageUrl: data.imageUrl,
        caption: data.caption || ''
      };
      if (!db.gallery) db.gallery = [];
      db.gallery.unshift(newItem);
      saveDatabase();
      logActivity(user.username, user.role, 'CREATE_GALLERY_ITEM', `Uploaded photo: ${newItem.title}`, clientIp);
      return sendJSON(res, 201, newItem);
    } catch (err) {
      return sendJSON(res, 500, { error: err.message });
    }
  }

  if (pathname.startsWith('/api/gallery/') && method === 'DELETE') {
    const user = authenticate(req, res);
    if (!user) return;
    const id = pathname.replace('/api/gallery/', '');
    const index = (db.gallery || []).findIndex(g => g.id === id);
    if (index === -1) return sendJSON(res, 404, { error: 'Item not found' });
    const deleted = db.gallery.splice(index, 1)[0];
    saveDatabase();
    logActivity(user.username, user.role, 'DELETE_GALLERY_ITEM', `Deleted photo: ${deleted.title}`, clientIp);
    return sendJSON(res, 200, { message: 'Gallery item deleted', deleted });
  }

  // --- SITE CONFIG API ---
  if (pathname === '/api/site-config' && method === 'GET') {
    return sendJSON(res, 200, db.siteConfig || {});
  }

  if (pathname === '/api/site-config' && method === 'PUT') {
    const user = authenticate(req, res);
    if (!user) return;
    try {
      const data = await parseBody(req);
      db.siteConfig = { ...db.siteConfig, ...data };
      saveDatabase();
      logActivity(user.username, user.role, 'UPDATE_SITE_CONFIG', 'Updated website settings and statistics', clientIp);
      return sendJSON(res, 200, db.siteConfig);
    } catch (err) {
      return sendJSON(res, 500, { error: err.message });
    }
  }

  // --- INQUIRIES API ---
  if (pathname === '/api/inquiries' && method === 'POST') {
    try {
      const data = await parseBody(req);
      if (!data.name || !data.email || !data.message) {
        return sendJSON(res, 400, { error: 'Name, email, and message are required.' });
      }
      const newInquiry = {
        id: `inq-${Date.now()}`,
        name: data.name,
        email: data.email,
        subject: data.subject || 'General Inquiry',
        message: data.message,
        submittedAt: new Date().toISOString(),
        status: 'NEW'
      };
      if (!db.inquiries) db.inquiries = [];
      db.inquiries.unshift(newInquiry);
      saveDatabase();
      logActivity('Public Contact Form', 'guest', 'SUBMIT_INQUIRY', `Inquiry from ${newInquiry.name} (${newInquiry.email})`, clientIp);
      return sendJSON(res, 201, { message: 'Message received successfully!', inquiry: newInquiry });
    } catch (err) {
      return sendJSON(res, 500, { error: err.message });
    }
  }

  if (pathname === '/api/inquiries' && method === 'GET') {
    const user = authenticate(req, res);
    if (!user) return;
    return sendJSON(res, 200, db.inquiries || []);
  }

  if (pathname.startsWith('/api/inquiries/') && method === 'PUT') {
    const user = authenticate(req, res);
    if (!user) return;
    const id = pathname.replace('/api/inquiries/', '');
    try {
      const data = await parseBody(req);
      const index = (db.inquiries || []).findIndex(i => i.id === id);
      if (index === -1) return sendJSON(res, 404, { error: 'Inquiry not found' });
      db.inquiries[index] = { ...db.inquiries[index], ...data, id };
      saveDatabase();
      logActivity(user.username, user.role, 'UPDATE_INQUIRY', `Updated status of inquiry from ${db.inquiries[index].name} to ${data.status}`, clientIp);
      return sendJSON(res, 200, db.inquiries[index]);
    } catch (err) {
      return sendJSON(res, 500, { error: err.message });
    }
  }

  if (pathname.startsWith('/api/inquiries/') && method === 'DELETE') {
    const user = authenticate(req, res);
    if (!user) return;
    const id = pathname.replace('/api/inquiries/', '');
    const index = (db.inquiries || []).findIndex(i => i.id === id);
    if (index === -1) return sendJSON(res, 404, { error: 'Inquiry not found' });
    const deleted = db.inquiries.splice(index, 1)[0];
    saveDatabase();
    logActivity(user.username, user.role, 'DELETE_INQUIRY', `Deleted inquiry from ${deleted.name}`, clientIp);
    return sendJSON(res, 200, { message: 'Inquiry deleted', deleted });
  }

  // --- ACTIVITY LOGS API ---
  if (pathname === '/api/activity-logs' && method === 'GET') {
    const user = authenticate(req, res);
    if (!user) return;
    return sendJSON(res, 200, db.activityLogs || []);
  }

  // --- BACKUP & RESTORE API ---
  if (pathname === '/api/backup' && method === 'GET') {
    const user = authenticate(req, res);
    if (!user) return;
    logActivity(user.username, user.role, 'EXPORT_BACKUP', 'Exported database backup JSON', clientIp);
    res.writeHead(200, {
      'Content-Type': 'application/json',
      'Content-Disposition': `attachment; filename="ieee_jisce_backup_${Date.now()}.json"`
    });
    return res.end(JSON.stringify(db, null, 2));
  }

  if (pathname === '/api/backup/restore' && method === 'POST') {
    const user = authenticate(req, res, 'superadmin');
    if (!user) return;
    try {
      const data = await parseBody(req);
      if (!data || typeof data !== 'object') {
        return sendJSON(res, 400, { error: 'Invalid backup file payload' });
      }
      // Backup current first
      const autoBackupPath = path.join(DATA_DIR, `auto_pre_restore_${Date.now()}.json`);
      fs.writeFileSync(autoBackupPath, JSON.stringify(db, null, 2));

      // Overwrite db
      db = {
        adminUsers: data.adminUsers || db.adminUsers,
        siteConfig: data.siteConfig || db.siteConfig,
        events: data.events || [],
        announcements: data.announcements || [],
        team: data.team || [],
        gallery: data.gallery || [],
        inquiries: data.inquiries || [],
        activityLogs: data.activityLogs || []
      };
      saveDatabase();
      logActivity(user.username, user.role, 'RESTORE_BACKUP', 'Restored database from uploaded backup', clientIp);
      return sendJSON(res, 200, { message: 'Database successfully restored from backup.' });
    } catch (err) {
      return sendJSON(res, 500, { error: err.message });
    }
  }

  // --- IMAGE UPLOAD API ---
  if (pathname === '/api/upload' && method === 'POST') {
    const user = authenticate(req, res);
    if (!user) return;
    try {
      const { fileName, fileData, fileType } = await parseBody(req);
      if (!fileData) {
        return sendJSON(res, 400, { error: 'No image fileData provided.' });
      }

      // Handle Base64 Data URL or raw base64
      let base64String = fileData;
      let extension = 'png';
      if (fileData.startsWith('data:')) {
        const matches = fileData.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
        if (matches && matches.length === 3) {
          const mime = matches[1];
          base64String = matches[2];
          if (mime.includes('jpeg') || mime.includes('jpg')) extension = 'jpg';
          else if (mime.includes('png')) extension = 'png';
          else if (mime.includes('webp')) extension = 'webp';
          else if (mime.includes('svg')) extension = 'svg';
        }
      }

      const safeName = `img_${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${extension}`;
      const targetPath = path.join(UPLOAD_DIR, safeName);
      const buffer = Buffer.from(base64String, 'base64');

      fs.writeFileSync(targetPath, buffer);
      const publicUrl = `/uploads/${safeName}`;

      logActivity(user.username, user.role, 'FILE_UPLOAD', `Uploaded image asset: ${safeName}`, clientIp);
      return sendJSON(res, 201, { url: publicUrl, fileName: safeName, size: buffer.length });
    } catch (err) {
      return sendJSON(res, 500, { error: 'Upload failed: ' + err.message });
    }
  }

  // --- COMMITTEE HANDOVER & USER MANAGEMENT API ---
  if (pathname === '/api/users' && method === 'GET') {
    const user = authenticate(req, res, 'superadmin');
    if (!user) return;
    const safeUsers = (db.adminUsers || []).map(u => ({
      id: u.id,
      username: u.username,
      name: u.name,
      email: u.email,
      role: u.role,
      lastLogin: u.lastLogin,
      createdAt: u.createdAt
    }));
    return sendJSON(res, 200, safeUsers);
  }

  if (pathname === '/api/users' && method === 'POST') {
    const user = authenticate(req, res, 'superadmin');
    if (!user) return;
    try {
      const data = await parseBody(req);
      if (!data.username || !data.password || !data.role) {
        return sendJSON(res, 400, { error: 'Username, password, and role are required.' });
      }
      const existing = (db.adminUsers || []).find(u => u.username.toLowerCase() === data.username.toLowerCase());
      if (existing) {
        return sendJSON(res, 400, { error: 'A user with this username already exists.' });
      }
      const { salt, hash, combined } = hashPassword(data.password);
      const newUser = {
        id: `usr-${Date.now()}`,
        username: data.username,
        name: data.name || data.username,
        email: data.email || `${data.username}@jisce.ac.in`,
        role: data.role || 'editor',
        passwordHash: combined,
        salt,
        hash,
        createdAt: new Date().toISOString()
      };
      if (!db.adminUsers) db.adminUsers = [];
      db.adminUsers.push(newUser);
      saveDatabase();
      logActivity(user.username, user.role, 'CREATE_ADMIN_USER', `Created admin account: ${newUser.username} (${newUser.role})`, clientIp);
      return sendJSON(res, 201, {
        id: newUser.id,
        username: newUser.username,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      });
    } catch (err) {
      return sendJSON(res, 500, { error: err.message });
    }
  }

  // ==========================================
  // STATIC ASSETS & PRODUCTION SPA FALLBACK
  // ==========================================
  let filePath = path.join(DIST_DIR, pathname === '/' ? 'index.html' : pathname);

  // If path starts with /uploads, serve from public/uploads
  if (pathname.startsWith('/uploads/')) {
    const uploadFilePath = path.join(UPLOAD_DIR, pathname.replace('/uploads/', ''));
    if (fs.existsSync(uploadFilePath)) {
      filePath = uploadFilePath;
    }
  }

  // Check if file exists in dist
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    return fs.createReadStream(filePath).pipe(res);
  }

  // SPA fallback to index.html if file doesn't exist (unless it's an /api/ route)
  if (!pathname.startsWith('/api/')) {
    const indexPath = path.join(DIST_DIR, 'index.html');
    if (fs.existsSync(indexPath)) {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
      return fs.createReadStream(indexPath).pipe(res);
    }
  }

  // Not Found
  return sendJSON(res, 404, { error: 'Endpoint or resource not found' });
});

server.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`⚡ IEEE SB JISCE REST API & Server Active on Port ${PORT}`);
  console.log(`⚡ Environment: ${process.env.NODE_ENV || 'production'}`);
  console.log(`⚡ Database File: ${DB_FILE}`);
  console.log(`⚡ Public Uploads: ${UPLOAD_DIR}`);
  console.log(`=======================================================`);
});
