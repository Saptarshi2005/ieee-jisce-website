/**
 * IEEE Student Branch JISCE - Administration Dashboard Script (Pure HTML/JS)
 * Zero PHP / Zero External Backend. Direct localStorage persistence.
 */

const SESSION_USER_KEY = 'ieee_admin_session_user';

document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  setupAdminListeners();
});

function checkAuth() {
  const user = sessionStorage.getItem(SESSION_USER_KEY);
  const loginModal = document.getElementById('login-modal');
  const appContainer = document.getElementById('admin-app');

  if (!user) {
    loginModal.classList.add('active');
    appContainer.classList.add('hidden');
  } else {
    loginModal.classList.remove('active');
    appContainer.classList.remove('hidden');
    document.getElementById('logged-in-user-name').textContent = user;
    loadDashboard();
  }
}

function handleLogin(e) {
  e.preventDefault();
  const u = document.getElementById('login-username').value.trim();
  const p = document.getElementById('login-password').value.trim();
  const errEl = document.getElementById('login-error');

  // Verify credentials
  if ((u === 'ieee_admin' && p === 'IEEE@Jisce2026') || 
      (u === 'ieee_editor' && p === 'IEEE@Jisce2026') ||
      (u === 'admin' && p === 'admin123')) {
    sessionStorage.setItem(SESSION_USER_KEY, u);
    errEl.classList.add('hidden');
    checkAuth();
  } else {
    errEl.classList.remove('hidden');
    errEl.textContent = 'Invalid username or password. Default: ieee_admin / IEEE@Jisce2026';
  }
}

function handleLogout() {
  sessionStorage.removeItem(SESSION_USER_KEY);
  checkAuth();
}

/* Tab Switching */
let currentAdminTab = 'overview';
function switchTab(tabName) {
  currentAdminTab = tabName;
  document.querySelectorAll('.admin-nav-item').forEach(el => {
    if (el.dataset.tab === tabName) {
      el.classList.add('bg-sky-500/10', 'text-sky-400', 'border-sky-500');
      el.classList.remove('text-slate-400', 'border-transparent');
    } else {
      el.classList.remove('bg-sky-500/10', 'text-sky-400', 'border-sky-500');
      el.classList.add('text-slate-400', 'border-transparent');
    }
  });

  document.querySelectorAll('.admin-tab-pane').forEach(el => {
    el.classList.toggle('hidden', el.id !== `tab-${tabName}`);
  });

  loadDashboard();
}

function loadDashboard() {
  const data = loadData();

  // 1. Overview KPIs
  document.getElementById('kpi-events').textContent = (data.events || []).length;
  document.getElementById('kpi-notices').textContent = (data.announcements || []).length;
  document.getElementById('kpi-team').textContent = (data.team || []).length;
  document.getElementById('kpi-gallery').textContent = (data.gallery || []).length;
  const inqCount = (data.inquiries || []).filter(i => i.status === 'NEW').length;
  document.getElementById('kpi-inquiries').textContent = inqCount;

  // Logs
  const logsContainer = document.getElementById('recent-logs');
  if (logsContainer) {
    logsContainer.innerHTML = (data.activityLogs || []).slice(0, 6).map(l => `
      <div class="py-2.5 border-b border-slate-800 text-xs flex items-center justify-between">
        <div>
          <span class="text-sky-400 font-semibold">${l.user}:</span>
          <span class="text-slate-300 ml-1">${l.action}</span>
        </div>
        <span class="text-slate-500 text-[10px]">${new Date(l.timestamp).toLocaleTimeString()}</span>
      </div>
    `).join('') || '<div class="text-slate-400 text-xs py-4">No recent activity recorded.</div>';
  }

  // 2. Events Table
  renderAdminEvents(data.events || []);

  // 3. Notices Table
  renderAdminNotices(data.announcements || []);

  // 4. Team Table
  renderAdminTeam(data.team || []);

  // 5. Gallery Grid
  renderAdminGallery(data.gallery || []);

  // 6. Inquiries Table
  renderAdminInquiries(data.inquiries || []);
}

/* Event Management */
function renderAdminEvents(events) {
  const tbody = document.getElementById('events-table-body');
  if (!tbody) return;

  tbody.innerHTML = events.map(e => `
    <tr class="border-b border-slate-800 hover:bg-slate-900/40 text-xs">
      <td class="py-3 px-4 font-semibold text-white">${e.title}</td>
      <td class="py-3 px-4 text-sky-400 font-mono text-[11px]">${e.category}</td>
      <td class="py-3 px-4 text-slate-300">${e.date}</td>
      <td class="py-3 px-4">
        ${e.isUpcoming ? '<span class="bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded text-[10px]">Upcoming</span>' : '<span class="bg-slate-700 text-slate-300 px-2 py-0.5 rounded text-[10px]">Past</span>'}
        ${e.isFeatured ? '<span class="bg-sky-500/20 text-sky-400 px-2 py-0.5 rounded text-[10px] ml-1">★ Featured</span>' : ''}
      </td>
      <td class="py-3 px-4 text-right space-x-2">
        <button onclick="editEvent('${e.id}')" class="text-sky-400 hover:underline">Edit</button>
        <button onclick="deleteEvent('${e.id}')" class="text-rose-400 hover:underline">Delete</button>
      </td>
    </tr>
  `).join('') || '<tr><td colspan="5" class="p-4 text-center text-slate-400 text-xs">No events registered yet.</td></tr>';
}

function openAddEventModal() {
  document.getElementById('event-form').reset();
  document.getElementById('event-form-id').value = '';
  document.getElementById('event-modal-title').textContent = 'Add New Event';
  document.getElementById('admin-event-modal').classList.add('active');
}

function editEvent(id) {
  const data = loadData();
  const e = data.events.find(x => x.id === id);
  if (!e) return;

  document.getElementById('event-form-id').value = e.id;
  document.getElementById('event-form-title').value = e.title;
  document.getElementById('event-form-category').value = e.category;
  document.getElementById('event-form-date').value = e.date;
  document.getElementById('event-form-venue').value = e.venue;
  document.getElementById('event-form-short').value = e.shortDescription || '';
  document.getElementById('event-form-full').value = e.fullDescription || '';
  document.getElementById('event-form-poster').value = e.posterUrl || '';
  document.getElementById('event-form-reg').value = e.registrationUrl || '';
  document.getElementById('event-form-upcoming').checked = !!e.isUpcoming;
  document.getElementById('event-form-featured').checked = !!e.isFeatured;

  document.getElementById('event-modal-title').textContent = 'Edit Event';
  document.getElementById('admin-event-modal').classList.add('active');
}

function saveEventForm(ev) {
  ev.preventDefault();
  const data = loadData();
  const id = document.getElementById('event-form-id').value;
  const isNew = !id;

  const eventObj = {
    id: id || 'evt-' + Date.now(),
    title: document.getElementById('event-form-title').value.trim(),
    category: document.getElementById('event-form-category').value.trim(),
    date: document.getElementById('event-form-date').value.trim(),
    venue: document.getElementById('event-form-venue').value.trim(),
    shortDescription: document.getElementById('event-form-short').value.trim(),
    fullDescription: document.getElementById('event-form-full').value.trim(),
    posterUrl: document.getElementById('event-form-poster').value.trim() || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    registrationUrl: document.getElementById('event-form-reg').value.trim(),
    isUpcoming: document.getElementById('event-form-upcoming').checked,
    isFeatured: document.getElementById('event-form-featured').checked
  };

  if (eventObj.isFeatured) {
    // only one featured
    data.events.forEach(x => x.isFeatured = false);
  }

  if (isNew) {
    data.events.unshift(eventObj);
    logAction(data, `Created new event: ${eventObj.title}`);
  } else {
    const idx = data.events.findIndex(x => x.id === id);
    if (idx !== -1) {
      data.events[idx] = Object.assign({}, data.events[idx], eventObj);
      logAction(data, `Updated event: ${eventObj.title}`);
    }
  }

  saveData(data);
  closeAdminModal('admin-event-modal');
  loadDashboard();
}

function deleteEvent(id) {
  if (!confirm('Are you sure you want to permanently delete this event?')) return;
  const data = loadData();
  const ev = data.events.find(x => x.id === id);
  data.events = data.events.filter(x => x.id !== id);
  logAction(data, `Deleted event: ${ev ? ev.title : id}`);
  saveData(data);
  loadDashboard();
}

/* Notices Management */
function renderAdminNotices(notices) {
  const tbody = document.getElementById('notices-table-body');
  if (!tbody) return;

  tbody.innerHTML = notices.map(n => `
    <tr class="border-b border-slate-800 hover:bg-slate-900/40 text-xs">
      <td class="py-3 px-4 font-semibold text-white">
        ${n.isPinned ? '<span class="text-amber-400 font-bold mr-1">📌</span>' : ''}
        ${n.title}
      </td>
      <td class="py-3 px-4 text-sky-400">${n.category}</td>
      <td class="py-3 px-4 text-slate-300">${n.date}</td>
      <td class="py-3 px-4 text-right space-x-2">
        <button onclick="editNotice('${n.id}')" class="text-sky-400 hover:underline">Edit</button>
        <button onclick="deleteNotice('${n.id}')" class="text-rose-400 hover:underline">Delete</button>
      </td>
    </tr>
  `).join('') || '<tr><td colspan="4" class="p-4 text-center text-slate-400 text-xs">No announcements yet.</td></tr>';
}

function openAddNoticeModal() {
  document.getElementById('notice-form').reset();
  document.getElementById('notice-form-id').value = '';
  document.getElementById('notice-modal-title').textContent = 'Post Announcement';
  document.getElementById('admin-notice-modal').classList.add('active');
}

function editNotice(id) {
  const data = loadData();
  const n = data.announcements.find(x => x.id === id);
  if (!n) return;

  document.getElementById('notice-form-id').value = n.id;
  document.getElementById('notice-form-title').value = n.title;
  document.getElementById('notice-form-category').value = n.category;
  document.getElementById('notice-form-date').value = n.date;
  document.getElementById('notice-form-content').value = n.content;
  document.getElementById('notice-form-issued').value = n.issuedBy || '';
  document.getElementById('notice-form-pinned').checked = !!n.isPinned;

  document.getElementById('notice-modal-title').textContent = 'Edit Notice';
  document.getElementById('admin-notice-modal').classList.add('active');
}

function saveNoticeForm(ev) {
  ev.preventDefault();
  const data = loadData();
  const id = document.getElementById('notice-form-id').value;
  const isNew = !id;

  const noticeObj = {
    id: id || 'ann-' + Date.now(),
    title: document.getElementById('notice-form-title').value.trim(),
    category: document.getElementById('notice-form-category').value.trim(),
    date: document.getElementById('notice-form-date').value.trim(),
    content: document.getElementById('notice-form-content').value.trim(),
    issuedBy: document.getElementById('notice-form-issued').value.trim() || 'IEEE Student Branch Executive Committee',
    isPinned: document.getElementById('notice-form-pinned').checked
  };

  if (isNew) {
    data.announcements.unshift(noticeObj);
    logAction(data, `Posted announcement: ${noticeObj.title}`);
  } else {
    const idx = data.announcements.findIndex(x => x.id === id);
    if (idx !== -1) {
      data.announcements[idx] = Object.assign({}, data.announcements[idx], noticeObj);
      logAction(data, `Edited announcement: ${noticeObj.title}`);
    }
  }

  saveData(data);
  closeAdminModal('admin-notice-modal');
  loadDashboard();
}

function deleteNotice(id) {
  if (!confirm('Are you sure you want to delete this announcement?')) return;
  const data = loadData();
  const n = data.announcements.find(x => x.id === id);
  data.announcements = data.announcements.filter(x => x.id !== id);
  logAction(data, `Deleted announcement: ${n ? n.title : id}`);
  saveData(data);
  loadDashboard();
}

/* Committee Management */
function renderAdminTeam(team) {
  const tbody = document.getElementById('team-table-body');
  if (!tbody) return;

  tbody.innerHTML = team.map(m => `
    <tr class="border-b border-slate-800 hover:bg-slate-900/40 text-xs">
      <td class="py-3 px-4 font-semibold text-white flex items-center gap-2">
        <img src="${m.imageUrl}" class="w-6 h-6 rounded-full object-cover" onerror="this.src='https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'" />
        <span>${m.name}</span>
      </td>
      <td class="py-3 px-4 text-sky-400">${m.designation}</td>
      <td class="py-3 px-4 text-slate-300 font-mono text-[11px]">${m.academicYear || '2025-2026'}</td>
      <td class="py-3 px-4 text-right space-x-2">
        <button onclick="editMember('${m.id}')" class="text-sky-400 hover:underline">Edit</button>
        <button onclick="deleteMember('${m.id}')" class="text-rose-400 hover:underline">Delete</button>
      </td>
    </tr>
  `).join('') || '<tr><td colspan="4" class="p-4 text-center text-slate-400 text-xs">No committee members listed.</td></tr>';
}

function openAddMemberModal() {
  document.getElementById('member-form').reset();
  document.getElementById('member-form-id').value = '';
  document.getElementById('member-modal-title').textContent = 'Add Committee Member';
  document.getElementById('admin-member-modal').classList.add('active');
}

function editMember(id) {
  const data = loadData();
  const m = data.team.find(x => x.id === id);
  if (!m) return;

  document.getElementById('member-form-id').value = m.id;
  document.getElementById('member-form-name').value = m.name;
  document.getElementById('member-form-designation').value = m.designation;
  document.getElementById('member-form-department').value = m.department || '';
  document.getElementById('member-form-year').value = m.year || '';
  document.getElementById('member-form-tenure').value = m.academicYear || '2025-2026';
  document.getElementById('member-form-image').value = m.imageUrl || '';
  document.getElementById('member-form-linkedin').value = m.socialLinks ? m.socialLinks.linkedin || '' : '';

  document.getElementById('member-modal-title').textContent = 'Edit Member';
  document.getElementById('admin-member-modal').classList.add('active');
}

function saveMemberForm(ev) {
  ev.preventDefault();
  const data = loadData();
  const id = document.getElementById('member-form-id').value;
  const isNew = !id;

  const memberObj = {
    id: id || 'tm-' + Date.now(),
    name: document.getElementById('member-form-name').value.trim(),
    designation: document.getElementById('member-form-designation').value.trim(),
    department: document.getElementById('member-form-department').value.trim(),
    year: document.getElementById('member-form-year').value.trim(),
    academicYear: document.getElementById('member-form-tenure').value.trim(),
    imageUrl: document.getElementById('member-form-image').value.trim() || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    socialLinks: {
      linkedin: document.getElementById('member-form-linkedin').value.trim()
    }
  };

  if (isNew) {
    data.team.push(memberObj);
    logAction(data, `Added committee member: ${memberObj.name}`);
  } else {
    const idx = data.team.findIndex(x => x.id === id);
    if (idx !== -1) {
      data.team[idx] = Object.assign({}, data.team[idx], memberObj);
      logAction(data, `Updated committee member: ${memberObj.name}`);
    }
  }

  saveData(data);
  closeAdminModal('admin-member-modal');
  loadDashboard();
}

function deleteMember(id) {
  if (!confirm('Are you sure you want to remove this committee member?')) return;
  const data = loadData();
  const m = data.team.find(x => x.id === id);
  data.team = data.team.filter(x => x.id !== id);
  logAction(data, `Removed committee member: ${m ? m.name : id}`);
  saveData(data);
  loadDashboard();
}

/* Gallery Management */
function renderAdminGallery(gallery) {
  const container = document.getElementById('gallery-manager-grid');
  if (!container) return;

  container.innerHTML = gallery.map(g => `
    <div class="glass-card overflow-hidden p-3 text-xs flex flex-col justify-between">
      <div>
        <img src="${g.imageUrl}" class="w-full h-32 object-cover rounded mb-2" onerror="this.src='https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=400&q=80'" />
        <div class="font-semibold text-white truncate">${g.caption || 'No caption'}</div>
        <div class="text-sky-400 text-[10px] uppercase">${g.category}</div>
      </div>
      <div class="pt-2 mt-2 border-t border-slate-800 flex justify-end">
        <button onclick="deleteGalleryPhoto('${g.id}')" class="text-rose-400 hover:underline">Delete</button>
      </div>
    </div>
  `).join('') || '<div class="col-span-full p-4 text-center text-slate-400 text-xs">No gallery photos yet.</div>';
}

function openAddPhotoModal() {
  document.getElementById('photo-form').reset();
  document.getElementById('admin-photo-modal').classList.add('active');
}

function savePhotoForm(ev) {
  ev.preventDefault();
  const data = loadData();
  const newPhoto = {
    id: 'gal-' + Date.now(),
    caption: document.getElementById('photo-form-caption').value.trim(),
    category: document.getElementById('photo-form-category').value.trim(),
    imageUrl: document.getElementById('photo-form-url').value.trim()
  };

  data.gallery.unshift(newPhoto);
  logAction(data, `Uploaded photo to gallery: ${newPhoto.caption}`);
  saveData(data);
  closeAdminModal('admin-photo-modal');
  loadDashboard();
}

function deleteGalleryPhoto(id) {
  if (!confirm('Are you sure you want to delete this photo?')) return;
  const data = loadData();
  data.gallery = data.gallery.filter(x => x.id !== id);
  logAction(data, `Deleted photo from gallery (ID: ${id})`);
  saveData(data);
  loadDashboard();
}

/* Inquiries Management */
function renderAdminInquiries(inquiries) {
  const tbody = document.getElementById('inquiries-table-body');
  if (!tbody) return;

  tbody.innerHTML = inquiries.map(i => `
    <tr class="border-b border-slate-800 hover:bg-slate-900/40 text-xs">
      <td class="py-3 px-4 font-semibold text-white">${i.name}</td>
      <td class="py-3 px-4 text-sky-400">${i.email}</td>
      <td class="py-3 px-4 text-slate-300">${i.subject || 'General'}</td>
      <td class="py-3 px-4 text-slate-400 max-w-xs truncate">${i.message}</td>
      <td class="py-3 px-4">
        <select onchange="updateInquiryStatus('${i.id}', this.value)" class="bg-slate-900 border border-slate-800 text-[10px] rounded px-2 py-1 text-slate-300">
          <option value="NEW" ${i.status === 'NEW' ? 'selected' : ''}>NEW</option>
          <option value="CONTACTED" ${i.status === 'CONTACTED' ? 'selected' : ''}>CONTACTED</option>
          <option value="RESOLVED" ${i.status === 'RESOLVED' ? 'selected' : ''}>RESOLVED</option>
        </select>
      </td>
    </tr>
  `).join('') || '<tr><td colspan="5" class="p-4 text-center text-slate-400 text-xs">No inquiries received yet.</td></tr>';
}

function updateInquiryStatus(id, newStatus) {
  const data = loadData();
  const inq = data.inquiries.find(x => x.id === id);
  if (inq) {
    inq.status = newStatus;
    logAction(data, `Updated inquiry status for ${inq.name} to ${newStatus}`);
    saveData(data);
    loadDashboard();
  }
}

/* Backup & Restore (Zero PHP / Pure Client) */
function exportBackupJSON() {
  const data = loadData();
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ieee_jisce_backup_${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function handleRestoreUpload(ev) {
  const file = ev.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const parsed = JSON.parse(e.target.result);
      if (parsed && parsed.events && parsed.team) {
        saveData(parsed);
        alert('🎉 Backup restored successfully! All data updated.');
        loadDashboard();
      } else {
        alert('Invalid JSON backup file. Missing required structure.');
      }
    } catch (err) {
      alert('Error parsing JSON file: ' + err.message);
    }
  };
  reader.readAsText(file);
}

function handleFactoryReset() {
  if (confirm('⚠️ WARNING: This will reset all events, notices, team records, and gallery to the default IEEE seed data. Proceed?')) {
    resetData();
    alert('Factory reset complete. Seed data restored.');
    loadDashboard();
  }
}

/* Logging Helper */
function logAction(data, action) {
  const user = sessionStorage.getItem(SESSION_USER_KEY) || 'Administrator';
  data.activityLogs = data.activityLogs || [];
  data.activityLogs.unshift({
    id: 'log-' + Date.now(),
    user,
    action,
    timestamp: new Date().toISOString()
  });
}

function closeAdminModal(modalId) {
  document.getElementById(modalId).classList.remove('active');
}

function setupAdminListeners() {
  document.getElementById('login-form').addEventListener('submit', handleLogin);
  document.getElementById('event-form').addEventListener('submit', saveEventForm);
  document.getElementById('notice-form').addEventListener('submit', saveNoticeForm);
  document.getElementById('member-form').addEventListener('submit', saveMemberForm);
  document.getElementById('photo-form').addEventListener('submit', savePhotoForm);
}
