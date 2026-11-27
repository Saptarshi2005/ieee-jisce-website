/**
 * IEEE Student Branch JISCE - Main Frontend Script (Pure HTML/JS)
 * Interacts directly with data.js without any PHP or external backend server.
 */

document.addEventListener('DOMContentLoaded', () => {
  const data = loadData();
  
  // Render all sections
  renderSiteMeta(data.siteConfig);
  renderHero(data.siteConfig);
  renderFeaturedEvent(data.events);
  renderEvents(data.events, 'all', 'upcoming');
  renderAnnouncements(data.announcements, '', 'all');
  renderTeam(data.team, '2025-2026', 'all');
  renderGallery(data.gallery, 'all');
  setupEventListeners(data);
});

/* 1. Site Metadata & General Info */
function renderSiteMeta(config) {
  if (!config) return;
  document.querySelectorAll('.js-branch-name').forEach(el => el.textContent = config.branchName || 'IEEE Student Branch');
  document.querySelectorAll('.js-institute-name').forEach(el => el.textContent = config.parentInstitute || 'JIS College of Engineering');
  document.querySelectorAll('.js-tagline').forEach(el => el.textContent = config.tagline || '');
  document.querySelectorAll('.js-contact-email').forEach(el => {
    el.textContent = config.contactInfo.email;
    el.href = `mailto:${config.contactInfo.email}`;
  });
  document.querySelectorAll('.js-contact-phone').forEach(el => {
    el.textContent = config.contactInfo.phone;
    el.href = `tel:${config.contactInfo.phone.split('/')[0].trim()}`;
  });
  document.querySelectorAll('.js-contact-address').forEach(el => el.textContent = config.contactInfo.campusLocation);
}

/* 2. Hero Section & Stats */
function renderHero(config) {
  if (!config) return;
  const statsContainer = document.getElementById('hero-stats-container');
  if (statsContainer && config.stats) {
    statsContainer.innerHTML = config.stats.map(stat => `
      <div class="glass-card p-5 text-center">
        <div class="text-3xl md:text-4xl font-extrabold text-sky-400 font-heading mb-1">${stat.value}</div>
        <div class="text-xs uppercase font-semibold text-slate-300 tracking-wider mb-1">${stat.label}</div>
        <div class="text-xs text-slate-400">${stat.subtext}</div>
      </div>
    `).join('');
  }
}

/* 3. Featured Flagship Event */
function renderFeaturedEvent(events) {
  const container = document.getElementById('featured-event-container');
  if (!container) return;
  
  const featured = events.find(e => e.isFeatured) || events[0];
  if (!featured) {
    container.innerHTML = '<p class="text-slate-400 text-center">No featured event spotlight currently active.</p>';
    return;
  }

  const isConference = (featured.category || '').toUpperCase().includes('CONFERENCE');
  const actionLabel = isConference ? 'Visit Conference Portal / Submit Paper' : 'Register for Flagship Event';
  const badgeLabel = isConference ? 'International Conference' : 'Flagship Event';

  container.innerHTML = `
    <div class="glass-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 border-sky-500/30">
      <div class="lg:col-span-5 relative min-h-[300px] bg-slate-900">
        <img src="${featured.posterUrl}" alt="${featured.title}" class="w-full h-full object-contain md:object-cover" onerror="this.src='./images/acmesga-2027.png'" />
        <div class="absolute top-4 left-4">
          <span class="bg-sky-500 text-slate-950 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">${badgeLabel}</span>
        </div>
      </div>
      <div class="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-3 text-xs text-sky-400 font-semibold mb-2">
            <span>📅 ${featured.date}</span>
            <span>•</span>
            <span>📍 ${featured.venue}</span>
          </div>
          <h3 class="text-2xl md:text-3xl font-bold font-heading text-white mb-3">${featured.title}</h3>
          <p class="text-slate-300 text-sm md:text-base leading-relaxed mb-6 whitespace-pre-line">${featured.shortDescription || featured.fullDescription}</p>
          
          ${featured.highlights ? `
            <div class="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
              ${featured.highlights.map(h => `<div class="flex items-center gap-2"><span class="text-sky-400">✔</span> ${h}</div>`).join('')}
            </div>
          ` : ''}
        </div>

        <div class="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-800">
          ${featured.registrationUrl || featured.websiteUrl ? `
            <a href="${featured.registrationUrl || featured.websiteUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">
              <span>${actionLabel}</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </a>
          ` : ''}
          ${featured.brochureUrl ? `
            <a href="${featured.brochureUrl}" target="_blank" download class="btn-secondary text-sm flex items-center gap-1.5" style="background-color: #00629B; color: white;">
              <span>📄 Download CFP (PDF)</span>
            </a>
          ` : ''}
          <button onclick="openEventModal('${featured.id}')" class="btn-secondary text-sm">
            <span>View Full Details</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

/* 4. Events Directory */
let currentEventCategory = 'all';
let currentEventTab = 'upcoming';

function renderEvents(events, category = 'all', tab = 'upcoming') {
  currentEventCategory = category;
  currentEventTab = tab;
  
  const container = document.getElementById('events-grid');
  if (!container) return;

  const filtered = events.filter(e => {
    const matchesTab = tab === 'all' ? true : (tab === 'upcoming' ? e.isUpcoming : !e.isUpcoming);
    const matchesCat = category === 'all' ? true : (e.category && e.category.toLowerCase() === category.toLowerCase());
    return matchesTab && matchesCat;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-12 glass-card">
        <p class="text-slate-400">No events found in this category.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(e => `
    <div class="glass-card overflow-hidden flex flex-col justify-between">
      <div>
        <div class="relative h-48 overflow-hidden">
          <img src="${e.posterUrl}" alt="${e.title}" class="w-full h-full object-cover transition duration-300 hover:scale-105" onerror="this.src='https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80'" />
          <span class="absolute top-3 left-3 badge-blue">${e.category || 'Event'}</span>
          ${e.isUpcoming ? '<span class="absolute top-3 right-3 bg-emerald-500/90 text-slate-950 font-bold text-[10px] uppercase px-2 py-0.5 rounded">Upcoming</span>' : '<span class="absolute top-3 right-3 bg-slate-700/90 text-slate-300 font-bold text-[10px] uppercase px-2 py-0.5 rounded">Completed</span>'}
        </div>
        <div class="p-5">
          <div class="text-xs text-sky-400 font-medium mb-1">📅 ${e.date} • ${e.time || 'TBA'}</div>
          <h4 class="text-lg font-bold text-white mb-2 line-clamp-2">${e.title}</h4>
          <p class="text-slate-400 text-xs line-clamp-3 mb-4">${e.shortDescription || e.fullDescription}</p>
          <div class="text-xs text-slate-400 mb-3">📍 ${e.venue}</div>
        </div>
      </div>
      <div class="p-5 pt-0 flex items-center justify-between gap-2 border-t border-slate-800/60 mt-2">
        <button onclick="openEventModal('${e.id}')" class="text-xs text-sky-400 hover:text-sky-300 font-semibold flex items-center gap-1">
          Details →
        </button>
        ${e.registrationUrl && e.isUpcoming ? `
          <a href="${e.registrationUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary text-xs !py-1.5 !px-3">
            Register
          </a>
        ` : ''}
      </div>
    </div>
  `).join('');
}

/* 5. Announcements Board */
let currentAnnouncementSearch = '';
let currentAnnouncementCategory = 'all';

function renderAnnouncements(announcements, search = '', category = 'all') {
  currentAnnouncementSearch = search;
  currentAnnouncementCategory = category;

  const container = document.getElementById('announcements-container');
  if (!container) return;

  const filtered = announcements.filter(a => {
    const matchesCat = category === 'all' ? true : (a.category && a.category.toLowerCase() === category.toLowerCase());
    const matchesSearch = !search ? true : (
      a.title.toLowerCase().includes(search.toLowerCase()) || 
      a.content.toLowerCase().includes(search.toLowerCase())
    );
    return matchesCat && matchesSearch;
  });

  // Sort pinned first
  filtered.sort((x, y) => (y.isPinned ? 1 : 0) - (x.isPinned ? 1 : 0));

  if (filtered.length === 0) {
    container.innerHTML = `<div class="p-8 text-center text-slate-400 glass-card">No official circulars or announcements matching your search.</div>`;
    return;
  }

  container.innerHTML = filtered.map(a => `
    <div class="glass-card p-5 transition hover:border-sky-500/40 relative">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div class="flex items-center gap-2">
          ${a.isPinned ? '<span class="bg-amber-500/20 text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-500/30">📌 PINNED</span>' : ''}
          <span class="badge-blue text-[10px]">${a.category}</span>
        </div>
        <span class="text-xs text-slate-400">📅 ${a.date}</span>
      </div>
      <h4 class="text-base font-bold text-white mb-2 cursor-pointer hover:text-sky-400" onclick="openNoticeModal('${a.id}')">${a.title}</h4>
      <p class="text-slate-300 text-xs line-clamp-2 mb-3">${a.content}</p>
      <div class="flex items-center justify-between text-xs pt-2 border-t border-slate-800">
        <span class="text-slate-400">By: ${a.issuedBy || 'IEEE SB Executive Committee'}</span>
        <button onclick="openNoticeModal('${a.id}')" class="text-sky-400 hover:underline font-medium">Read Circular →</button>
      </div>
    </div>
  `).join('');
}

/* 6. Executive Committee */
let currentTenure = '2025-2026';
let currentRoleFilter = 'all';

function renderTeam(team, tenure = '2025-2026', roleFilter = 'all') {
  currentTenure = tenure;
  currentRoleFilter = roleFilter;

  const container = document.getElementById('team-grid');
  if (!container) return;

  const filtered = team.filter(m => {
    const matchesTenure = (m.academicYear || '2025-2026') === tenure;
    if (!matchesTenure) return false;
    if (roleFilter === 'all') return true;
    if (roleFilter === 'faculty') return m.designation.toLowerCase().includes('counselor') || m.designation.toLowerCase().includes('advisor') || m.designation.toLowerCase().includes('faculty');
    if (roleFilter === 'core') return m.designation.toLowerCase().includes('chair') || m.designation.toLowerCase().includes('secretary') || m.designation.toLowerCase().includes('treasurer') || m.designation.toLowerCase().includes('webmaster');
    if (roleFilter === 'lead') return m.designation.toLowerCase().includes('lead') || m.designation.toLowerCase().includes('head');
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="col-span-full p-8 text-center text-slate-400 glass-card">No committee members listed for this category.</div>`;
    return;
  }

  container.innerHTML = filtered.map(m => `
    <div class="glass-card p-6 text-center flex flex-col items-center justify-between group">
      <div class="flex flex-col items-center">
        <div class="w-24 h-24 rounded-full overflow-hidden border-2 border-sky-500/40 mb-4 p-1 group-hover:border-sky-400 transition">
          <img src="${m.imageUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}" alt="${m.name}" class="w-full h-full object-cover rounded-full" onerror="this.src='https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'" />
        </div>
        <h4 class="text-lg font-bold text-white group-hover:text-sky-400 transition">${m.name}</h4>
        <div class="text-xs font-semibold text-sky-400 uppercase tracking-wide mb-1">${m.designation}</div>
        <div class="text-xs text-slate-400 mb-2">${m.department || 'Department of EE/CSE'} ${m.year ? '• ' + m.year : ''}</div>
      </div>
      <div class="flex items-center gap-3 pt-3 border-t border-slate-800/80 w-full justify-center">
        ${m.socialLinks && m.socialLinks.linkedin ? `
          <a href="${m.socialLinks.linkedin}" target="_blank" rel="noopener noreferrer" class="text-slate-400 hover:text-sky-400 transition text-sm" title="LinkedIn">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
          </a>
        ` : ''}
        ${m.socialLinks && m.socialLinks.github ? `
          <a href="${m.socialLinks.github}" target="_blank" rel="noopener noreferrer" class="text-slate-400 hover:text-sky-400 transition text-sm" title="GitHub">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          </a>
        ` : ''}
        ${m.email ? `
          <a href="mailto:${m.email}" class="text-slate-400 hover:text-sky-400 transition text-sm" title="Email">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          </a>
        ` : ''}
      </div>
    </div>
  `).join('');
}

/* 7. Photo Gallery & Lightbox */
function renderGallery(gallery, category = 'all') {
  const container = document.getElementById('gallery-grid');
  if (!container) return;

  const filtered = category === 'all' ? gallery : gallery.filter(g => g.category.toLowerCase() === category.toLowerCase());

  container.innerHTML = filtered.map(item => `
    <div class="glass-card overflow-hidden group cursor-pointer relative" onclick="openLightbox('${item.imageUrl}', '${escapeHtml(item.caption || '')}')">
      <div class="h-56 overflow-hidden">
        <img src="${item.imageUrl}" alt="${item.caption || 'Event'}" class="w-full h-full object-cover transition duration-500 group-hover:scale-110" onerror="this.src='https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80'" />
      </div>
      <div class="p-3 bg-slate-900/90 text-xs">
        <div class="text-sky-400 font-semibold mb-0.5">${item.category}</div>
        <div class="text-slate-300 truncate">${item.caption || ''}</div>
      </div>
    </div>
  `).join('');
}

/* Modals & Interactions */
function openEventModal(eventId) {
  const data = loadData();
  const event = data.events.find(e => e.id === eventId);
  if (!event) return;

  const content = document.getElementById('event-modal-body');
  content.innerHTML = `
    <div class="relative h-64 md:h-72 overflow-hidden rounded-t-lg bg-slate-900">
      <img src="${event.posterUrl}" alt="${event.title}" class="w-full h-full object-contain md:object-cover" onerror="this.src='./images/acmesga-2027.png'" />
      <span class="absolute top-4 left-4 badge-blue">${event.category}</span>
    </div>
    <div class="p-6">
      <div class="text-xs text-sky-400 font-semibold mb-2">📅 ${event.date} • ${event.time || ''}</div>
      <h3 class="text-2xl font-bold text-white mb-3 font-heading">${event.title}</h3>
      <div class="text-slate-300 text-sm leading-relaxed mb-4 whitespace-pre-line">${event.fullDescription || event.shortDescription}</div>
      
      <div class="bg-slate-900/70 p-4 rounded-lg border border-slate-800 mb-6 text-xs text-slate-300 space-y-1.5">
        <div><strong class="text-white">Venue:</strong> ${event.venue}</div>
        <div><strong class="text-white">Organized By:</strong> ${event.organizedBy || 'IEEE SB JISCE'}</div>
        ${event.speaker ? `<div><strong class="text-white">Speaker / Publisher:</strong> ${event.speaker.name} (${event.speaker.title}, ${event.speaker.organization})</div>` : ''}
        ${event.capacity ? `<div><strong class="text-white">Participation:</strong> ${event.capacity}</div>` : ''}
      </div>

      ${event.highlights ? `
        <div class="mb-6 p-4 rounded-lg bg-sky-950/30 border border-sky-800/40">
          <div class="text-xs font-bold text-sky-400 mb-2 uppercase tracking-wider">Key Highlights:</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-300">
            ${event.highlights.map(h => `<div class="flex items-center gap-2"><span class="text-sky-400">✔</span> ${h}</div>`).join('')}
          </div>
        </div>
      ` : ''}

      <div class="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-800">
        <button onclick="closeModal('event-modal')" class="btn-secondary text-xs">Close</button>
        ${event.brochureUrl ? `
          <a href="${event.brochureUrl}" target="_blank" download class="btn-secondary text-xs" style="background-color: #00629B; color: white;">
            📄 Download Call for Papers (PDF)
          </a>
        ` : ''}
        ${event.websiteUrl ? `
          <a href="${event.websiteUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary text-xs">
            🌐 Visit Conference Website
          </a>
        ` : ''}
        ${event.registrationUrl && event.registrationUrl !== event.websiteUrl ? `
          <a href="${event.registrationUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary text-xs">Register Now</a>
        ` : ''}
      </div>
    </div>
  `;
  document.getElementById('event-modal').classList.add('active');
}

function openNoticeModal(noticeId) {
  const data = loadData();
  const notice = data.announcements.find(a => a.id === noticeId);
  if (!notice) return;

  const content = document.getElementById('notice-modal-body');
  content.innerHTML = `
    <div class="p-6">
      <div class="flex items-center justify-between text-xs text-slate-400 mb-2">
        <span class="badge-blue">${notice.category}</span>
        <span>📅 ${notice.date}</span>
      </div>
      <h3 class="text-2xl font-bold text-white mb-4 font-heading">${notice.title}</h3>
      <div class="text-slate-300 text-sm leading-relaxed whitespace-pre-line mb-6 bg-slate-900/60 p-4 rounded-lg border border-slate-800">
        ${notice.content}
      </div>
      <div class="text-xs text-slate-400 mb-6">
        <div><strong>Issued By:</strong> ${notice.issuedBy || 'IEEE Student Branch Executive Committee'}</div>
        <div><strong>Institution:</strong> JIS College of Engineering (STB 98451)</div>
      </div>
      <div class="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-800">
        <button onclick="closeModal('notice-modal')" class="btn-secondary text-xs">Done Reading</button>
        ${notice.externalLink ? `
          <a href="${notice.externalLink}" target="_blank" rel="noopener noreferrer" class="btn-primary text-xs">
            🌐 Visit Conference Website
          </a>
        ` : ''}
        ${notice.attachmentUrl ? `
          <a href="${notice.attachmentUrl}" target="_blank" download class="btn-secondary text-xs" style="background-color: #00629B; color: white;">
            📄 Download Call for Papers (PDF)
          </a>
        ` : ''}
      </div>
    </div>
  `;
  document.getElementById('notice-modal').classList.add('active');
}

function openLightbox(imageUrl, caption) {
  const modal = document.getElementById('lightbox-modal');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  img.src = imageUrl;
  cap.textContent = caption;
  modal.classList.add('active');
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('active');
}

/* Contact Form Submission Handler */
function setupEventListeners(data) {
  // Mobile Nav Toggle
  const navBtn = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('mobile-menu');
  if (navBtn && navMenu) {
    navBtn.addEventListener('click', () => {
      navMenu.classList.toggle('hidden');
    });
  }

  // Contact Form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !message) {
        alert('Please complete all required fields.');
        return;
      }

      const freshData = loadData();
      const newInquiry = {
        id: 'inq-' + Date.now(),
        name,
        email,
        subject: subject || 'General Website Inquiry',
        message,
        date: new Date().toISOString().split('T')[0],
        status: 'NEW'
      };

      freshData.inquiries = freshData.inquiries || [];
      freshData.inquiries.unshift(newInquiry);

      freshData.activityLogs = freshData.activityLogs || [];
      freshData.activityLogs.unshift({
        id: 'log-' + Date.now(),
        user: 'Public Visitor',
        action: `Submitted contact inquiry: ${name} (${email})`,
        timestamp: new Date().toISOString()
      });

      saveData(freshData);

      contactForm.reset();
      const banner = document.getElementById('contact-success-banner');
      if (banner) {
        banner.classList.remove('hidden');
        setTimeout(() => banner.classList.add('hidden'), 6000);
      }
    });
  }

  // Events Tab Filter
  document.querySelectorAll('.js-events-tab').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.js-events-tab').forEach(b => b.classList.remove('bg-sky-500', 'text-slate-950'));
      btn.classList.add('bg-sky-500', 'text-slate-950');
      const tab = btn.dataset.tab;
      renderEvents(loadData().events, currentEventCategory, tab);
    });
  });

  // Events Category Filter
  document.querySelectorAll('.js-events-cat').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.js-events-cat').forEach(b => b.classList.remove('border-sky-400', 'text-sky-400'));
      btn.classList.add('border-sky-400', 'text-sky-400');
      renderEvents(loadData().events, btn.dataset.cat, currentEventTab);
    });
  });

  // Announcements Category Filter
  document.querySelectorAll('.js-notice-cat').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.js-notice-cat').forEach(b => b.classList.remove('border-sky-400', 'text-sky-400'));
      btn.classList.add('border-sky-400', 'text-sky-400');
      renderAnnouncements(loadData().announcements, currentAnnouncementSearch, btn.dataset.cat);
    });
  });

  // Announcements Search
  const searchInput = document.getElementById('notice-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderAnnouncements(loadData().announcements, e.target.value.trim(), currentAnnouncementCategory);
    });
  }

  // Team Tenure Filter
  document.querySelectorAll('.js-team-tenure').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.js-team-tenure').forEach(b => b.classList.remove('bg-sky-500', 'text-slate-950'));
      btn.classList.add('bg-sky-500', 'text-slate-950');
      renderTeam(loadData().team, btn.dataset.tenure, currentRoleFilter);
    });
  });

  // Team Role Filter
  document.querySelectorAll('.js-team-role').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.js-team-role').forEach(b => b.classList.remove('border-sky-400', 'text-sky-400'));
      btn.classList.add('border-sky-400', 'text-sky-400');
      renderTeam(loadData().team, currentTenure, btn.dataset.role);
    });
  });

  // Gallery Filter
  document.querySelectorAll('.js-gallery-cat').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.js-gallery-cat').forEach(b => b.classList.remove('border-sky-400', 'text-sky-400'));
      btn.classList.add('border-sky-400', 'text-sky-400');
      renderGallery(loadData().gallery, btn.dataset.cat);
    });
  });
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
