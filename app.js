const STORAGE_KEY = 'devanahalli_hospital_state_v1';

const DEFAULT_STATE = {
  settings: {
    name: 'Devanahalli Care Hospital',
    tagline: 'Multi-Specialty & 24/7 Trauma Centre',
    announcement: '24/7 Emergency, Trauma & Ambulance Services Available Near Devanahalli',
    emergencyPhone: '+91 80 2768 1234',
    generalPhone: '+91 80 2768 5678',
    email: 'care@devanahallihospital.in',
    beds: '120+',
    address: 'NH-44, Near Devanahalli Town & Kempegowda International Airport Road, Devanahalli, Bengaluru Rural, Karnataka 562110',
    mapLink: 'https://maps.app.goo.gl/mtjZW6xcvMjNhWu18',
    mapEmbedUrl: 'https://maps.google.com/maps?q=devanahalli+near+hospital&ll=13.2459401,77.6865138&z=14&output=embed'
  },
  departments: [
    { id: 'd1', icon: '🚑', name: 'Emergency & Trauma', desc: '24/7 casualty care, cardiac resuscitation, and rapid ambulance dispatch along NH-44.' },
    { id: 'd2', icon: '❤️', name: 'Cardiology', desc: 'ECG, 2D Echo, TMT, hypertension management, and preventive heart checkups.' },
    { id: 'd3', icon: '🦴', name: 'Orthopedics & Joint Care', desc: 'Fracture fixation, sports injuries, spine care, and joint replacement rehabilitation.' },
    { id: 'd4', icon: '👶', name: 'Pediatrics & NICU', desc: 'Newborn intensive care, childhood vaccinations, and adolescent wellness.' },
    { id: 'd5', icon: '🤰', name: 'Obstetrics & Gynecology', desc: 'Maternity suites, painless delivery support, and women’s preventive health.' },
    { id: 'd6', icon: '🔬', name: 'Diagnostics & Pathology', desc: '24/7 digital X-ray, ultrasound, CT imaging, and automated blood lab.' }
  ],
  doctors: [
    { id: 'doc1', name: 'Dr. Raghavendra Kulkarni', specialty: 'General Medicine & Diabetology', qualification: 'MBBS, MD (Internal Medicine) • 15 Yrs Exp', timing: 'Mon – Sat, 9:30 AM – 2:00 PM' },
    { id: 'doc2', name: 'Dr. Kavitha Deshmukh', specialty: 'Obstetrics & Gynecology', qualification: 'MBBS, MS (OBG) • 12 Yrs Exp', timing: 'Mon – Sat, 10:00 AM – 5:00 PM' },
    { id: 'doc3', name: 'Dr. Arvind Narayanan', specialty: 'Orthopedics & Trauma', qualification: 'MBBS, MS (Ortho) • 11 Yrs Exp', timing: 'Mon – Sat, 11:00 AM – 6:00 PM' },
    { id: 'doc4', name: 'Dr. Sneha Venkatesh', specialty: 'Pediatrics & Neonatology', qualification: 'MBBS, MD (Pediatrics) • 9 Yrs Exp', timing: 'Mon – Sat, 9:00 AM – 4:00 PM' }
  ],
  gallery: [
    { id: 'g1', title: 'Modern Multi-Specialty Campus, Devanahalli', url: 'images/hero-hospital.jpg' },
    { id: 'g2', title: 'Experienced Medical & Surgical Team', url: 'images/doctors-team.jpg' },
    { id: 'g3', title: 'Advanced ICU & Patient Recovery Suites', url: 'images/care-facility.jpg' }
  ],
  appointments: [
    {
      id: 'a1',
      token: 'DCH-1042',
      patientName: 'Mahesh Kumar',
      phone: '9845012345',
      department: 'General Medicine & Diabetology',
      doctor: 'Dr. Raghavendra Kulkarni',
      date: new Date().toISOString().split('T')[0],
      slot: '09:00 AM - 11:00 AM',
      notes: 'Routine diabetes follow-up',
      status: 'Confirmed'
    },
    {
      id: 'a2',
      token: 'DCH-1043',
      patientName: 'Lakshmi Devi',
      phone: '9900112233',
      department: 'Orthopedics & Trauma',
      doctor: 'Dr. Arvind Narayanan',
      date: new Date().toISOString().split('T')[0],
      slot: '11:30 AM - 01:30 PM',
      notes: 'Knee pain consultation',
      status: 'Pending'
    }
  ]
};

let state = loadState();
let isAdminLoggedIn = sessionStorage.getItem('dch_admin_auth') === 'true';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) }
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getInitials(name) {
  const parts = String(name).replace(/^Dr\.?\s*/i, '').trim().split(/\s+/);
  return parts.slice(0, 2).map((p) => p[0]?.toUpperCase() || '').join('') || 'DR';
}

/* ==================== RENDER PUBLIC WEBSITE ==================== */
function renderPublicSite() {
  const s = state.settings;
  document.getElementById('site-announcement').textContent = s.announcement;
  document.getElementById('site-emergency-phone').textContent = s.emergencyPhone;
  document.getElementById('top-emergency-link').href = `tel:${s.emergencyPhone.replace(/\s+/g, '')}`;
  document.getElementById('top-map-link').href = s.mapLink;

  document.getElementById('nav-hospital-name').textContent = s.name;
  document.getElementById('nav-hospital-tagline').textContent = s.tagline;
  document.getElementById('footer-hospital-name').textContent = s.name;
  document.getElementById('loc-hospital-name').textContent = s.name;

  document.getElementById('stat-beds').textContent = s.beds;
  document.getElementById('stat-doctors-count').textContent = `${state.doctors.length}+`;

  document.getElementById('booking-emergency-phone').textContent = s.emergencyPhone;
  document.getElementById('loc-emergency-phone').textContent = s.emergencyPhone;
  document.getElementById('loc-general-phone').textContent = s.generalPhone;
  document.getElementById('loc-email').textContent = s.email;
  document.getElementById('site-address').textContent = s.address;

  document.getElementById('hero-map-btn').href = s.mapLink;
  document.getElementById('site-map-link').href = s.mapLink;
  document.querySelector('.quick-card .inline-link').href = s.mapLink;

  // Departments
  const deptGrid = document.getElementById('departments-grid');
  deptGrid.innerHTML = state.departments.map((d) => `
    <article class="dept-card">
      <div class="dept-icon">${escapeHtml(d.icon || '🏥')}</div>
      <h3>${escapeHtml(d.name)}</h3>
      <p>${escapeHtml(d.desc)}</p>
    </article>
  `).join('');

  // Doctors
  const docGrid = document.getElementById('doctors-grid');
  docGrid.innerHTML = state.doctors.map((doc) => `
    <article class="doctor-card">
      <div>
        <div class="doctor-avatar">${escapeHtml(getInitials(doc.name))}</div>
        <span class="doctor-specialty">${escapeHtml(doc.specialty)}</span>
        <h3>${escapeHtml(doc.name)}</h3>
        <p class="doctor-meta">${escapeHtml(doc.qualification)}</p>
        <p class="doctor-meta" style="margin-top:6px;">🕒 ${escapeHtml(doc.timing)}</p>
      </div>
      <a href="#appointment" class="btn btn-secondary btn-sm book-doc-btn" data-doctor="${escapeHtml(doc.name)}">
        Book Consultation
      </a>
    </article>
  `).join('');

  document.querySelectorAll('.book-doc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const docSelect = document.getElementById('appt-doctor');
      if (docSelect) docSelect.value = btn.dataset.doctor;
    });
  });

  // Gallery
  const galGrid = document.getElementById('gallery-grid');
  galGrid.innerHTML = state.gallery.map((g) => `
    <figure class="gallery-item">
      <img src="${escapeHtml(g.url)}" alt="${escapeHtml(g.title)}" />
      <figcaption class="gallery-caption">${escapeHtml(g.title)}</figcaption>
    </figure>
  `).join('');

  // Populate Appointment Form Dropdowns
  const deptSelect = document.getElementById('appt-dept');
  deptSelect.innerHTML = state.departments.map((d) => `<option value="${escapeHtml(d.name)}">${escapeHtml(d.name)}</option>`).join('');

  const docSelect = document.getElementById('appt-doctor');
  docSelect.innerHTML = `<option value="Any Available Specialist">Any Available Specialist</option>` +
    state.doctors.map((doc) => `<option value="${escapeHtml(doc.name)}">${escapeHtml(doc.name)} (${escapeHtml(doc.specialty)})</option>`).join('');

  const dateInput = document.getElementById('appt-date');
  if (!dateInput.value) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }
}

/* ==================== RENDER ADMIN PORTAL ==================== */
function getStatusBadgeClass(status) {
  if (status === 'Confirmed') return 'badge-success';
  if (status === 'Pending') return 'badge-warning';
  if (status === 'Completed') return 'badge-info';
  return 'badge-danger';
}

function renderAdminPortal() {
  document.getElementById('kpi-total-appts').textContent = state.appointments.length;
  document.getElementById('kpi-pending-appts').textContent = state.appointments.filter((a) => a.status === 'Pending').length;
  document.getElementById('kpi-doctors').textContent = state.doctors.length;
  document.getElementById('kpi-depts').textContent = state.departments.length;

  // Overview recent appointments
  const overviewTbody = document.getElementById('overview-appts-tbody');
  overviewTbody.innerHTML = state.appointments.slice(0, 5).map((a) => `
    <tr>
      <td><strong>${escapeHtml(a.token)}</strong></td>
      <td>${escapeHtml(a.patientName)}<br/><small>${escapeHtml(a.phone)}</small></td>
      <td>${escapeHtml(a.department)}</td>
      <td>${escapeHtml(a.date)}<br/><small>${escapeHtml(a.slot)}</small></td>
      <td><span class="badge ${getStatusBadgeClass(a.status)}">${escapeHtml(a.status)}</span></td>
    </tr>
  `).join('') || '<tr><td colspan="5">No appointments yet.</td></tr>';

  // Full Appointments Table
  const filterVal = document.getElementById('filter-appt-status').value;
  const filteredAppts = filterVal === 'All'
    ? state.appointments
    : state.appointments.filter((a) => a.status === filterVal);

  const apptsTbody = document.getElementById('admin-appts-tbody');
  apptsTbody.innerHTML = filteredAppts.map((a) => `
    <tr>
      <td><strong>${escapeHtml(a.token)}</strong></td>
      <td>${escapeHtml(a.patientName)}<br/><small>${escapeHtml(a.phone)}</small></td>
      <td>${escapeHtml(a.department)}<br/><small>${escapeHtml(a.doctor)}</small></td>
      <td>${escapeHtml(a.date)}<br/><small>${escapeHtml(a.slot)}</small></td>
      <td>${escapeHtml(a.notes || '—')}</td>
      <td>
        <select class="select-sm appt-status-select" data-id="${escapeHtml(a.id)}">
          ${['Pending', 'Confirmed', 'Completed', 'Cancelled'].map((st) =>
            `<option value="${st}" ${a.status === st ? 'selected' : ''}>${st}</option>`
          ).join('')}
        </select>
      </td>
      <td>
        <button type="button" class="btn btn-danger btn-sm delete-appt-btn" data-id="${escapeHtml(a.id)}">Delete</button>
      </td>
    </tr>
  `).join('') || '<tr><td colspan="7">No matching appointments found.</td></tr>';

  document.querySelectorAll('.appt-status-select').forEach((sel) => {
    sel.addEventListener('change', (e) => {
      const item = state.appointments.find((a) => a.id === e.target.dataset.id);
      if (item) {
        item.status = e.target.value;
        saveState();
        renderAdminPortal();
      }
    });
  });

  document.querySelectorAll('.delete-appt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.appointments = state.appointments.filter((a) => a.id !== btn.dataset.id);
      saveState();
      renderAdminPortal();
    });
  });

  // Doctors List
  const docList = document.getElementById('admin-doctors-list');
  docList.innerHTML = state.doctors.map((doc) => `
    <div class="admin-list-item">
      <div>
        <strong>${escapeHtml(doc.name)}</strong>
        <div style="font-size:0.84rem;color:var(--text-muted);">${escapeHtml(doc.specialty)} • ${escapeHtml(doc.timing)}</div>
      </div>
      <button type="button" class="btn btn-danger btn-sm delete-doc-btn" data-id="${escapeHtml(doc.id)}">Remove</button>
    </div>
  `).join('');

  document.querySelectorAll('.delete-doc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.doctors = state.doctors.filter((d) => d.id !== btn.dataset.id);
      saveState();
      renderPublicSite();
      renderAdminPortal();
    });
  });

  // Departments List
  const deptList = document.getElementById('admin-depts-list');
  deptList.innerHTML = state.departments.map((d) => `
    <div class="admin-list-item">
      <div>
        <strong>${escapeHtml(d.icon)} ${escapeHtml(d.name)}</strong>
        <div style="font-size:0.84rem;color:var(--text-muted);">${escapeHtml(d.desc)}</div>
      </div>
      <button type="button" class="btn btn-danger btn-sm delete-dept-btn" data-id="${escapeHtml(d.id)}">Remove</button>
    </div>
  `).join('');

  document.querySelectorAll('.delete-dept-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.departments = state.departments.filter((d) => d.id !== btn.dataset.id);
      saveState();
      renderPublicSite();
      renderAdminPortal();
    });
  });

  // Gallery List
  const galList = document.getElementById('admin-gallery-list');
  galList.innerHTML = state.gallery.map((g) => `
    <div class="admin-gal-card">
      <img src="${escapeHtml(g.url)}" alt="${escapeHtml(g.title)}" />
      <div class="admin-gal-card-body">
        <span>${escapeHtml(g.title)}</span>
        <button type="button" class="btn btn-danger btn-sm delete-gal-btn" data-id="${escapeHtml(g.id)}">✕</button>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.delete-gal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.gallery = state.gallery.filter((g) => g.id !== btn.dataset.id);
      saveState();
      renderPublicSite();
      renderAdminPortal();
    });
  });

  // Settings Form Fill
  const s = state.settings;
  document.getElementById('set-name').value = s.name;
  document.getElementById('set-tagline').value = s.tagline;
  document.getElementById('set-announcement').value = s.announcement;
  document.getElementById('set-emergency').value = s.emergencyPhone;
  document.getElementById('set-phone').value = s.generalPhone;
  document.getElementById('set-email').value = s.email;
  document.getElementById('set-beds').value = s.beds;
  document.getElementById('set-address').value = s.address;
  document.getElementById('set-map-link').value = s.mapLink;
}

/* ==================== VIEW SWITCHING ==================== */
function showAdminView() {
  document.getElementById('public-site').classList.add('hidden');
  document.getElementById('admin-portal').classList.remove('hidden');
  if (isAdminLoggedIn) {
    document.getElementById('admin-login-screen').classList.add('hidden');
    document.getElementById('admin-dashboard').classList.remove('hidden');
    renderAdminPortal();
  } else {
    document.getElementById('admin-login-screen').classList.remove('hidden');
    document.getElementById('admin-dashboard').classList.add('hidden');
  }
  window.scrollTo(0, 0);
}

function showPublicView() {
  document.getElementById('admin-portal').classList.add('hidden');
  document.getElementById('public-site').classList.remove('hidden');
  if (window.location.hash === '#admin') {
    history.replaceState(null, '', '#home');
  }
  renderPublicSite();
  window.scrollTo(0, 0);
}

/* ==================== EVENT LISTENERS ==================== */
document.addEventListener('DOMContentLoaded', () => {
  renderPublicSite();

  if (window.location.hash === '#admin') {
    showAdminView();
  }

  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#admin') showAdminView();
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Open / Close Admin
  document.getElementById('open-admin-btn').addEventListener('click', () => {
    window.location.hash = '#admin';
    showAdminView();
  });
  document.getElementById('footer-admin-btn').addEventListener('click', () => {
    window.location.hash = '#admin';
    showAdminView();
  });
  document.getElementById('back-to-site-login').addEventListener('click', showPublicView);
  document.getElementById('view-live-site-btn').addEventListener('click', showPublicView);
  document.getElementById('mobile-back-site').addEventListener('click', showPublicView);

  // Copy Map Link
  document.getElementById('copy-map-btn').addEventListener('click', async () => {
    const link = state.settings.mapLink;
    try {
      await navigator.clipboard.writeText(link);
      const btn = document.getElementById('copy-map-btn');
      btn.textContent = '✓ Link Copied!';
      setTimeout(() => { btn.textContent = 'Copy Map Link'; }, 2000);
    } catch {
      alert(`Map Link: ${link}`);
    }
  });

  // Appointment Form Submission
  document.getElementById('appointment-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const token = `DCH-${Math.floor(1000 + Math.random() * 9000)}`;
    const newAppt = {
      id: `a_${Date.now()}`,
      token,
      patientName: document.getElementById('appt-name').value.trim(),
      phone: document.getElementById('appt-phone').value.trim(),
      department: document.getElementById('appt-dept').value,
      doctor: document.getElementById('appt-doctor').value,
      date: document.getElementById('appt-date').value,
      slot: document.getElementById('appt-slot').value,
      notes: document.getElementById('appt-notes').value.trim(),
      status: 'Pending'
    };
    state.appointments.unshift(newAppt);
    saveState();

    const feedback = document.getElementById('appt-feedback');
    feedback.innerHTML = `✅ Appointment requested! Your Token is <strong>${token}</strong>. Our reception desk will confirm shortly.`;
    feedback.classList.remove('hidden');
    e.target.reset();
    document.getElementById('appt-date').value = new Date().toISOString().split('T')[0];
  });

  // Admin Login
  document.getElementById('admin-login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('admin-username').value.trim();
    const pass = document.getElementById('admin-password').value;
    if (user === 'admin' && pass === 'admin123') {
      isAdminLoggedIn = true;
      sessionStorage.setItem('dch_admin_auth', 'true');
      document.getElementById('login-error').classList.add('hidden');
      showAdminView();
    } else {
      document.getElementById('login-error').classList.remove('hidden');
    }
  });

  document.getElementById('demo-fill-btn').addEventListener('click', () => {
    document.getElementById('admin-username').value = 'admin';
    document.getElementById('admin-password').value = 'admin123';
    isAdminLoggedIn = true;
    sessionStorage.setItem('dch_admin_auth', 'true');
    showAdminView();
  });

  document.getElementById('admin-logout-btn').addEventListener('click', () => {
    isAdminLoggedIn = false;
    sessionStorage.removeItem('dch_admin_auth');
    showAdminView();
  });

  // Admin Tabs
  const tabTitles = {
    overview: 'Dashboard Overview',
    appointments: 'Appointments Manager',
    doctors: 'Doctors Directory',
    departments: 'Departments & Services',
    gallery: 'Facility Gallery & Images',
    settings: 'Hospital Settings & Map'
  };

  document.querySelectorAll('.admin-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.dataset.tab;
      document.querySelectorAll('.admin-tab-panel').forEach((p) => p.classList.add('hidden'));
      document.getElementById(`tab-${tab}`).classList.remove('hidden');
      document.getElementById('admin-page-title').textContent = tabTitles[tab] || 'Admin';
    });
  });

  document.getElementById('filter-appt-status').addEventListener('change', renderAdminPortal);

  // Add Doctor
  document.getElementById('add-doctor-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.doctors.push({
      id: `doc_${Date.now()}`,
      name: document.getElementById('doc-name').value.trim(),
      specialty: document.getElementById('doc-specialty').value.trim(),
      qualification: document.getElementById('doc-qual').value.trim(),
      timing: document.getElementById('doc-timing').value.trim()
    });
    saveState();
    e.target.reset();
    renderPublicSite();
    renderAdminPortal();
  });

  // Add Department
  document.getElementById('add-dept-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.departments.push({
      id: `dept_${Date.now()}`,
      icon: document.getElementById('dept-icon').value.trim() || '🏥',
      name: document.getElementById('dept-name').value.trim(),
      desc: document.getElementById('dept-desc').value.trim()
    });
    saveState();
    e.target.reset();
    renderPublicSite();
    renderAdminPortal();
  });

  // Add Gallery Image (URL or File Upload)
  document.getElementById('add-gallery-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('gal-title').value.trim();
    const urlInput = document.getElementById('gal-url').value.trim();
    const fileInput = document.getElementById('gal-file');

    if (fileInput.files && fileInput.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        state.gallery.push({ id: `gal_${Date.now()}`, title, url: reader.result });
        saveState();
        e.target.reset();
        renderPublicSite();
        renderAdminPortal();
      };
      reader.readAsDataURL(fileInput.files[0]);
    } else if (urlInput) {
      state.gallery.push({ id: `gal_${Date.now()}`, title, url: urlInput });
      saveState();
      e.target.reset();
      renderPublicSite();
      renderAdminPortal();
    } else {
      alert('Please provide an image URL or upload an image file.');
    }
  });

  // Save Settings
  document.getElementById('settings-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.settings = {
      ...state.settings,
      name: document.getElementById('set-name').value.trim(),
      tagline: document.getElementById('set-tagline').value.trim(),
      announcement: document.getElementById('set-announcement').value.trim(),
      emergencyPhone: document.getElementById('set-emergency').value.trim(),
      generalPhone: document.getElementById('set-phone').value.trim(),
      email: document.getElementById('set-email').value.trim(),
      beds: document.getElementById('set-beds').value.trim(),
      address: document.getElementById('set-address').value.trim(),
      mapLink: document.getElementById('set-map-link').value.trim()
    };
    saveState();
    renderPublicSite();
    const fb = document.getElementById('settings-feedback');
    fb.textContent = '✅ Settings saved and synced to the live website!';
    fb.classList.remove('hidden');
    setTimeout(() => fb.classList.add('hidden'), 3000);
  });

  // Reset Data
  document.getElementById('reset-data-btn').addEventListener('click', () => {
    if (confirm('Reset all hospital data, appointments, and settings to defaults?')) {
      state = structuredClone(DEFAULT_STATE);
      saveState();
      renderPublicSite();
      renderAdminPortal();
    }
  });
});
