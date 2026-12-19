/* =========================================================
   Military Life Tracker — app.js
   Vanilla JavaScript ES6+ | LocalStorage | No dependencies
   ========================================================= */
'use strict';

/* ==================== Icons (Lucide-style inline SVG) ==================== */
const I = {
  home: '<path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  list: '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8M13 12h8M13 18h8"/>',
  calendarDays: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6M14 11v6"/>',
  pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  timer: '<path d="M10 2h4"/><path d="M12 14v-4"/><circle cx="12" cy="14" r="8"/>',
  refresh: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'
};
function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[name] || '') + '</svg>';
}

/* ==================== DOM helpers ==================== */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

/* ==================== Date helpers (UTC-safe) ==================== */
const pad = (n) => String(n).padStart(2, '0');

function todayISO() {
  const d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}
function isValidDate(s) {
  return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s + 'T00:00:00Z'));
}
function dayDiff(a, b) { // b - a in whole days
  if (!isValidDate(a) || !isValidDate(b)) return null;
  return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000);
}
function addDays(iso, n) {
  const d = new Date(iso + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
function fmtDate(iso) {
  if (!isValidDate(iso)) return '—';
  const [y, m, d] = iso.split('-');
  return d + '/' + m + '/' + y;
}
function esc(str) {
  return String(str ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

/* ==================== Storage layer ==================== */
const LS_PREFIX = 'mlt_';
const LS_KEYS = ['service', 'leaves', 'journal', 'tasks', 'events', 'settings'];

const DEFAULT_SERVICE = {
  weapon: 'الدفاع الجوي',
  specialty: 'مدفعية دفاع جوي',
  center: 'دهشور',
  centerStart: '2026-10-14',
  centerDuration: 65,
  firstLeave: '2026-12-17',
  firstMeri: '2026-12-01',
  discharge: '2027-12-01',
  officialStart: ''   // يُترك فارغًا حتى يُدخله المستخدم — لا يساوي تاريخ مركز التدريب
};
const DEFAULT_SETTINGS = { theme: 'dark' };

function lsRead(key, fallback) {
  try {
    const raw = localStorage.getItem(LS_PREFIX + key);
    if (raw === null) {
      localStorage.setItem(LS_PREFIX + key, JSON.stringify(fallback));
      return JSON.parse(JSON.stringify(fallback));
    }
    const val = JSON.parse(raw);
    return (val === null || val === undefined) ? fallback : val;
  } catch (err) {
    console.warn('تعذر قراءة التخزين المحلي:', key, err);
    return JSON.parse(JSON.stringify(fallback));
  }
}
function lsWrite(key, val) {
  try { localStorage.setItem(LS_PREFIX + key, JSON.stringify(val)); }
  catch (err) { toast('تعذر الحفظ في LocalStorage', 'error'); }
}
function lsRemove(key) { localStorage.removeItem(LS_PREFIX + key); }

/* ==================== State ==================== */
function loadState() {
  const service = Object.assign({}, DEFAULT_SERVICE, lsRead('service', {}));
  if (!Number.isFinite(+service.centerDuration) || +service.centerDuration < 1) {
    service.centerDuration = DEFAULT_SERVICE.centerDuration;
  }
  return {
    service,
    leaves: Array.isArray(lsRead('leaves', [])) ? lsRead('leaves', []) : [],
    journal: Array.isArray(lsRead('journal', [])) ? lsRead('journal', []) : [],
    tasks: Array.isArray(lsRead('tasks', [])) ? lsRead('tasks', []) : [],
    events: Array.isArray(lsRead('events', [])) ? lsRead('events', []) : [],
    settings: Object.assign({}, DEFAULT_SETTINGS, lsRead('settings', {}))
  };
}
let state = loadState();

function persist() {
  lsWrite('service', state.service);
  lsWrite('leaves', state.leaves);
  lsWrite('journal', state.journal);
  lsWrite('tasks', state.tasks);
  lsWrite('events', state.events);
  lsWrite('settings', state.settings);
}

/* ==================== Constants ==================== */
const PAGE_TITLES = {
  dashboard: 'الرئيسية',
  leaves: 'إدارة الإجازات',
  journal: 'سجل الخدمة',
  tasks: 'إدارة المهام',
  calendar: 'التقويم العسكري',
  timeline: 'محطات الخدمة',
  settings: 'الإعدادات'
};
const JOURNAL_TYPES = {
  normal:    { label: 'يوم عادي',  color: 'gray'   },
  leave:     { label: 'إجازة',     color: 'green'  },
  training:  { label: 'تدريب',     color: 'amber'  },
  meri:      { label: 'عد ميري',   color: 'red'    },
  transfer:  { label: 'انتقال',    color: 'blue'   },
  important: { label: 'حدث مهم',   color: 'purple' },
  other:     { label: 'أخرى',      color: 'gray'   }
};
const PRIORITIES = {
  low:  { label: 'منخفضة', color: 'gray'  },
  mid:  { label: 'متوسطة', color: 'amber' },
  high: { label: 'عالية',  color: 'red'   }
};
const MONTHS_AR = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const WEEKDAYS_AR = ['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];

/* ==================== UI feedback ==================== */
function toast(msg, type = 'success') {
  const wrap = $('#toastWrap');
  const el = document.createElement('div');
  el.className = 'toast toast-' + type;
  el.innerHTML = icon(type === 'error' ? 'alert' : type === 'info' ? 'info' : 'check') + '<span>' + esc(msg) + '</span>';
  wrap.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 400);
  }, 3200);
}

let modalResolve = null;
function askConfirm(msg, okLabel = 'تأكيد') {
  $('#modalMsg').textContent = msg;
  $('#modalOk').textContent = okLabel;
  $('#overlay').classList.remove('hidden');
  return new Promise((resolve) => { modalResolve = resolve; });
}
function closeModal(value) {
  $('#overlay').classList.add('hidden');
  if (modalResolve) { modalResolve(value); modalResolve = null; }
}

/* ==================== Navigation ==================== */
function showPage(target) {
  $$('.page').forEach((p) => p.classList.toggle('active', p.id === 'page-' + target));
  $$('#mainNav .nav-btn, #mobileBar .m-btn').forEach((b) =>
    b.classList.toggle('active', b.dataset.target === target));
  $('#pageTitle').textContent = PAGE_TITLES[target] || 'الرئيسية';
  $('#sidebar').classList.remove('open');
  $('#scrim').classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ==================== Countdown ==================== */
function tickCountdown() {
  const t = state.service.discharge;
  $('#cdDate').textContent = fmtDate(t);
  const note = $('#cdNote');
  if (!isValidDate(t)) {
    setCd('--', '--', '--', '--');
    note.classList.remove('hidden');
    note.textContent = 'تاريخ التسريح غير صالح — عدّله من الإعدادات.';
    $('#cdStateChip').textContent = 'غير محدد';
    return;
  }
  const target = new Date(t + 'T00:00:00');
  const now = new Date();
  const diffMs = target - now;

  if (diffMs <= 0) {
    setCd('0', '0', '0', '0');
    note.classList.remove('hidden');
    note.textContent = 'انتهت الخدمة — بالتوفيق في حياتك المدنية.';
    $('#cdStateChip').textContent = 'تم التسريح';
    return;
  }
  const days = Math.floor(diffMs / 86400000);
  const hours = Math.floor((diffMs % 86400000) / 3600000);
  const mins = Math.floor((diffMs % 3600000) / 60000);
  const secs = Math.floor((diffMs % 60000) / 1000);
  setCd(days, hours, mins, secs);
  note.classList.add('hidden');
  $('#cdStateChip').textContent = 'متبقي ' + days + ' يوم';
}
function setCd(d, h, m, s) {
  $('#cdDays').textContent = d;
  $('#cdHours').textContent = pad(h);
  $('#cdMins').textContent = pad(m);
  $('#cdSecs').textContent = pad(s);
}

/* ==================== Progress & stats ==================== */
function computeServiceDays() {
  const s = state.service;
  const today = todayISO();
  const result = { total: null, passed: null, left: null, pct: 0 };

  if (isValidDate(s.officialStart) && isValidDate(s.discharge)) {
    result.total = dayDiff(s.officialStart, s.discharge);
    result.passed = Math.min(Math.max(dayDiff(s.officialStart, today), 0), result.total);
    result.left = Math.max(result.total - result.passed, 0);
    result.pct = result.total > 0 ? Math.round((result.passed / result.total) * 100) : 0;
  } else if (isValidDate(s.discharge)) {
    result.left = Math.max(dayDiff(today, s.discharge), 0);
  }
  return result;
}

function renderDashboard() {
  const s = state.service;
  const today = todayISO();
  const sd = computeServiceDays();

  /* progress area */
  const hasStart = isValidDate(s.officialStart);
  $('#progressWrap').classList.toggle('hidden', !hasStart);
  $('#noStartHint').classList.toggle('hidden', hasStart);
  if (hasStart) {
    $('#progPct').textContent = sd.pct + '%';
    $('#progFill').style.width = sd.pct + '%';
    $('#metaPassed').innerHTML = 'أيام مرت: <b>' + sd.passed + '</b>';
    $('#metaLeft').innerHTML = 'أيام متبقية: <b>' + sd.left + '</b>';
    $('#metaTotal').innerHTML = 'إجمالي الخدمة: <b>' + sd.total + ' يوم</b>';
  }

  /* stats cards */
  const totalLeaveDays = state.leaves.reduce((sum, l) => sum + (l.days || 0), 0);
  const doneTasks = state.tasks.filter((t) => t.done).length;
  const eventsCount = state.journal.length + state.events.length;

  const cards = [
    { icon: 'clock',       color: 'green',  label: 'إجمالي أيام الخدمة', value: sd.total !== null ? sd.total : '—' },
    { icon: 'timer',       color: 'blue',   label: 'الأيام المتبقية',     value: sd.left !== null ? sd.left : '—' },
    { icon: 'calendar',    color: 'purple', label: 'إجمالي الإجازات',     value: state.leaves.length },
    { icon: 'sun',         color: 'amber',  label: 'إجمالي أيام الإجازات', value: totalLeaveDays },
    { icon: 'check',       color: 'green',  label: 'المهام المكتملة',      value: doneTasks },
    { icon: 'flag',        color: 'red',    label: 'الأحداث المسجلة',      value: eventsCount }
  ];
  $('#statsGrid').innerHTML = cards.map((c) => `
    <div class="stat-card">
      <span class="stat-icon ${c.color}">${icon(c.icon)}</span>
      <div class="stat-body"><small>${c.label}</small><strong>${c.value}</strong></div>
    </div>`).join('');

  /* service info */
  const centerEnd = isValidDate(s.centerStart) ? addDays(s.centerStart, +s.centerDuration || 0) : null;
  const items = [
    ['السلاح', s.weapon],
    ['التخصص', s.specialty],
    ['مركز التدريب', s.center],
    ['دخول مركز التدريب', fmtDate(s.centerStart)],
    ['مدة مركز التدريب', s.centerDuration + ' يومًا'],
    ['انتهاء مركز التدريب', centerEnd ? fmtDate(centerEnd) : '—'],
    ['أول إجازة', fmtDate(s.firstLeave)],
    ['أول عد ميري', fmtDate(s.firstMeri)],
    ['بداية الخدمة الرسمية', isValidDate(s.officialStart) ? fmtDate(s.officialStart) : '<span class="empty">غير محدد — أدخله من الإعدادات</span>'],
    ['تاريخ التسريح المتوقع', fmtDate(s.discharge)],
    ['اليوم', fmtDate(today)],
    ['المتبقي للتسريح', sd.left !== null ? sd.left + ' يوم' : '—']
  ];
  $('#serviceInfo').innerHTML = items.map(([k, v]) => `
    <div class="info-item"><small>${k}</small><strong>${v}</strong></div>`).join('');
}

/* ==================== Leaves ==================== */
function leaveDaysOf(l) {
  const d = dayDiff(l.start, l.end);
  return d === null ? 0 : d + 1; // شامل يوم البداية والنهاية
}

function renderLeaves() {
  const today = todayISO();
  const sorted = [...state.leaves].sort((a, b) => (a.start < b.start ? 1 : -1));

  /* totals */
  const totalDays = state.leaves.reduce((sum, l) => sum + leaveDaysOf(l), 0);
  $('#leavesCount').textContent = state.leaves.length;
  $('#leavesDays').textContent = totalDays;

  /* next leave */
  const next = state.leaves
    .filter((l) => isValidDate(l.start) && l.end >= today)
    .sort((a, b) => (a.start < b.start ? -1 : 1))[0];
  const nextWrap = $('#nextLeave');
  if (next) {
    const toStart = Math.max(dayDiff(today, next.start), 0);
    const isNow = next.start <= today;
    nextWrap.innerHTML = `
      <div class="next-leave-box">
        <div class="big">${leaveDaysOf(next)}</div>
        <div>
          <strong>يوم إجازة</strong><br>
          <small>${fmtDate(next.start)} → ${fmtDate(next.end)}</small><br>
          <small>${isNow ? 'إجازة جارية الآن' : 'تبدأ بعد ' + toStart + ' يوم'}</small>
        </div>
      </div>`;
  } else {
    nextWrap.innerHTML = '<div class="empty-state">لا توجد إجازات قادمة مسجلة</div>';
  }

  /* list */
  const list = $('#leavesList');
  if (!sorted.length) {
    list.innerHTML = '<div class="empty-state">لا توجد إجازات مسجلة بعد — أضف أول إجازة من النموذج</div>';
    return;
  }
  list.innerHTML = sorted.map((l) => {
    const days = leaveDaysOf(l);
    let status = 'green', statusLabel = 'سابقة';
    if (l.end < today) { status = 'gray'; statusLabel = 'سابقة'; }
    else if (l.start > today) { status = 'blue'; statusLabel = 'قادمة'; }
    else { status = 'green'; statusLabel = 'جارية'; }
    return `
    <div class="list-item">
      <div class="li-main">
        <div class="li-title">${fmtDate(l.start)} → ${fmtDate(l.end)}
          <span class="badge ${status}">${statusLabel}</span>
          <span class="badge green">${days} ${days === 1 ? 'يوم' : 'أيام'}</span>
        </div>
        ${l.note ? '<div class="li-sub">' + esc(l.note) + '</div>' : ''}
      </div>
      <div class="li-actions">
        <button class="mini-btn" data-action="edit-leave" data-id="${l.id}" title="تعديل">${icon('pencil')}</button>
        <button class="mini-btn danger" data-action="del-leave" data-id="${l.id}" title="حذف">${icon('trash')}</button>
      </div>
    </div>`;
  }).join('');
}

function updateLeavePreview() {
  const a = $('#leaveStart').value, b = $('#leaveEnd').value;
  const d = (isValidDate(a) && isValidDate(b)) ? dayDiff(a, b) : null;
  $('#leaveDaysPreview').value = (d !== null && d >= 0) ? (d + 1) : '—';
}

function resetLeaveForm() {
  $('#leaveForm').reset();
  $('#leaveId').value = '';
  $('#leaveDaysPreview').value = '';
  $('#leaveFormTitle').textContent = 'إضافة إجازة جديدة';
  $('#leaveSubmit').textContent = 'إضافة الإجازة';
  $('#leaveCancel').classList.add('hidden');
}

function handleLeaveSubmit(e) {
  e.preventDefault();
  const id = $('#leaveId').value;
  const start = $('#leaveStart').value;
  const end = $('#leaveEnd').value;
  const note = $('#leaveNote').value.trim();

  if (!isValidDate(start) || !isValidDate(end)) {
    toast('أدخل تاريخي بداية ونهاية صحيحين', 'error');
    return;
  }
  if (end < start) {
    toast('تاريخ النهاية يجب أن يكون بعد تاريخ البداية', 'error');
    return;
  }
  const days = dayDiff(start, end) + 1;

  if (id) {
    const l = state.leaves.find((x) => x.id === id);
    if (l) Object.assign(l, { start, end, note, days });
    toast('تم تعديل الإجازة بنجاح');
  } else {
    state.leaves.push({ id: uid(), start, end, note, days });
    toast('تمت إضافة الإجازة بنجاح');
  }
  persist();
  resetLeaveForm();
  renderAll();
}

/* ==================== Journal ==================== */
function renderJournal() {
  const q = $('#journalSearch').value.trim().toLowerCase();
  const sort = $('#journalSort').value;
  let items = [...state.journal];

  if (q) {
    items = items.filter((j) =>
      (j.title || '').toLowerCase().includes(q) ||
      (j.details || '').toLowerCase().includes(q));
  }
  items.sort((a, b) => sort === 'asc'
    ? (a.date < b.date ? -1 : 1)
    : (a.date < b.date ? 1 : -1));

  const list = $('#journalList');
  if (!items.length) {
    list.innerHTML = '<div class="empty-state">لا توجد سجلات مطابقة</div>';
    return;
  }
  list.innerHTML = items.map((j) => {
    const t = JOURNAL_TYPES[j.type] || JOURNAL_TYPES.other;
    return `
    <div class="list-item">
      <div class="li-main">
        <div class="li-title">${esc(j.title) || 'بدون عنوان'}
          <span class="badge ${t.color}">${t.label}</span>
        </div>
        <div class="li-sub">${esc(j.details)}</div>
      </div>
      <span class="li-date">${fmtDate(j.date)}</span>
      <div class="li-actions">
        <button class="mini-btn" data-action="edit-journal" data-id="${j.id}" title="تعديل">${icon('pencil')}</button>
        <button class="mini-btn danger" data-action="del-journal" data-id="${j.id}" title="حذف">${icon('trash')}</button>
      </div>
    </div>`;
  }).join('');
}

function resetJournalForm() {
  $('#journalForm').reset();
  $('#journalId').value = '';
  $('#journalFormTitle').textContent = 'إضافة يوم جديد للسجل';
  $('#journalSubmit').textContent = 'حفظ في السجل';
  $('#journalCancel').classList.add('hidden');
}

function handleJournalSubmit(e) {
  e.preventDefault();
  const id = $('#journalId').value;
  const date = $('#journalDate').value;
  const title = $('#journalTitle').value.trim();
  const type = $('#journalType').value;
  const details = $('#journalDetails').value.trim();

  if (!isValidDate(date)) { toast('أدخل تاريخًا صحيحًا', 'error'); return; }
  if (!title) { toast('أدخل عنوانًا لليوم', 'error'); return; }

  if (id) {
    const j = state.journal.find((x) => x.id === id);
    if (j) Object.assign(j, { date, title, type, details });
    toast('تم تعديل السجل بنجاح');
  } else {
    state.journal.push({ id: uid(), date, title, type, details });
    toast('تمت إضافة اليوم إلى السجل');
  }
  persist();
  resetJournalForm();
  renderAll();
}

/* ==================== Tasks ==================== */
let taskFilter = 'all';

function renderTasks() {
  let items = [...state.tasks].sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999'));
  if (taskFilter === 'active') items = items.filter((t) => !t.done);
  if (taskFilter === 'done') items = items.filter((t) => t.done);

  const list = $('#taskList');
  if (!items.length) {
    list.innerHTML = '<div class="empty-state">لا توجد مهام في هذا العرض</div>';
    return;
  }
  list.innerHTML = items.map((t) => {
    const p = PRIORITIES[t.priority] || PRIORITIES.mid;
    return `
    <div class="list-item ${t.done ? 'done' : ''}">
      <button class="task-check ${t.done ? 'done' : ''}" data-action="toggle-task" data-id="${t.id}"
        title="${t.done ? 'إلغاء الإكمال' : 'تعليم كمكتملة'}" aria-label="تبديل الحالة">${icon('check')}</button>
      <div class="li-main">
        <div class="li-title">${esc(t.title)} <span class="badge ${p.color}">${p.label}</span></div>
      </div>
      <span class="li-date">${isValidDate(t.date) ? fmtDate(t.date) : 'بدون تاريخ'}</span>
      <div class="li-actions">
        <button class="mini-btn" data-action="edit-task" data-id="${t.id}" title="تعديل">${icon('pencil')}</button>
        <button class="mini-btn danger" data-action="del-task" data-id="${t.id}" title="حذف">${icon('trash')}</button>
      </div>
    </div>`;
  }).join('');
}

function resetTaskForm() {
  $('#taskForm').reset();
  $('#taskId').value = '';
  $('#taskFormTitle').textContent = 'إضافة مهمة';
  $('#taskSubmit').textContent = 'إضافة المهمة';
  $('#taskCancel').classList.add('hidden');
}

function handleTaskSubmit(e) {
  e.preventDefault();
  const id = $('#taskId').value;
  const title = $('#taskTitle').value.trim();
  const priority = $('#taskPriority').value;
  const date = $('#taskDate').value;

  if (!title) { toast('أدخل اسم المهمة', 'error'); return; }
  if (date && !isValidDate(date)) { toast('تاريخ المهمة غير صالح', 'error'); return; }

  if (id) {
    const t = state.tasks.find((x) => x.id === id);
    if (t) Object.assign(t, { title, priority, date });
    toast('تم تعديل المهمة بنجاح');
  } else {
    state.tasks.push({ id: uid(), title, priority, date, done: false });
    toast('تمت إضافة المهمة');
  }
  persist();
  resetTaskForm();
  renderAll();
}

/* ==================== Milestones ==================== */
function getMilestones() {
  const s = state.service;
  const list = [];
  if (isValidDate(s.centerStart)) {
    list.push({ title: 'دخول مركز التدريب — ' + s.center, date: s.centerStart });
  }
  if (isValidDate(s.centerStart) && Number.isFinite(+s.centerDuration)) {
    list.push({ title: 'انتهاء مدة مركز التدريب', date: addDays(s.centerStart, +s.centerDuration) });
  }
  if (isValidDate(s.firstMeri)) list.push({ title: 'أول عد ميري', date: s.firstMeri });
  if (isValidDate(s.firstLeave)) list.push({ title: 'أول إجازة', date: s.firstLeave });
  if (isValidDate(s.officialStart)) list.push({ title: 'بداية الخدمة الرسمية', date: s.officialStart });
  if (isValidDate(s.discharge)) list.push({ title: 'التسريح المتوقع', date: s.discharge });
  return list.sort((a, b) => (a.date < b.date ? -1 : 1));
}

function renderTimeline() {
  const today = todayISO();
  const wrap = $('#timeline');
  const ms = getMilestones();
  if (!ms.length) {
    wrap.innerHTML = '<div class="empty-state">لا توجد محطات — أكمل بيانات الخدمة من الإعدادات</div>';
    return;
  }
  wrap.innerHTML = ms.map((m) => {
    const diff = dayDiff(today, m.date);
    const isDone = diff < 0;
    const isToday = diff === 0;
    let rel = '';
    if (isToday) rel = 'اليوم';
    else if (isDone) rel = 'مر ' + Math.abs(diff) + ' يوم';
    else rel = 'بعد ' + diff + ' يوم';
    return `
    <div class="tl-item ${isDone ? 'done' : ''} ${isToday ? 'today' : ''}">
      <span class="tl-dot">${isDone ? icon('check') : ''}</span>
      <div class="tl-card">
        <div class="tl-title">${esc(m.title)}</div>
        <div class="tl-meta">
          <span>التاريخ: <b>${fmtDate(m.date)}</b></span>
          <span><b>${rel}</b></span>
        </div>
      </div>
    </div>`;
  }).join('');
}

/* ==================== Calendar ==================== */
let calCursor = (() => { const t = new Date(); return { y: t.getFullYear(), m: t.getMonth() }; })();
let selectedDay = todayISO();

function itemsOnDay(iso) {
  const s = state.service;
  return {
    leaves: state.leaves.filter((l) => l.start <= iso && l.end >= iso),
    tasks: state.tasks.filter((t) => t.date === iso),
    journal: state.journal.filter((j) => j.date === iso),
    events: state.events.filter((e) => e.date === iso),
    milestones: getMilestones().filter((m) => m.date === iso)
  };
}

function renderCalendar() {
  const { y, m } = calCursor;
  $('#calTitle').textContent = MONTHS_AR[m] + ' ' + y;
  $('#calWeek').innerHTML = WEEKDAYS_AR.map((d) => '<span>' + d + '</span>').join('');

  const first = new Date(y, m, 1);
  const offset = (first.getDay() + 1) % 7; // السبت أول يوم
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const today = todayISO();

  let cells = '';
  for (let i = 0; i < offset; i++) cells += '<div class="cal-day blank"></div>';
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = y + '-' + pad(m + 1) + '-' + pad(d);
    const items = itemsOnDay(iso);
    const dots = [
      items.leaves.length ? 'dot-leave' : null,
      items.tasks.length ? 'dot-task' : null,
      items.journal.length ? 'dot-journal' : null,
      items.events.length ? 'dot-event' : null,
      items.milestones.length ? 'dot-milestone' : null
    ].filter(Boolean).slice(0, 5)
      .map((c) => '<i class="dot ' + c + '"></i>').join('');
    cells += `
      <div class="cal-day ${iso === today ? 'today' : ''} ${iso === selectedDay ? 'selected' : ''}"
           data-date="${iso}" role="button" tabindex="0" aria-label="${fmtDate(iso)}">
        <span class="num">${d}</span>
        <span class="dots">${dots}</span>
      </div>`;
  }
  $('#calGrid').innerHTML = cells;
}

function renderDayDetails() {
  const iso = selectedDay;
  $('#calDetailsTitle').textContent = 'تفاصيل يوم ' + fmtDate(iso);
  const wrap = $('#calDetails');
  const items = itemsOnDay(iso);

  const groups = [];
  if (items.milestones.length) groups.push(['المحطات', 'dot-milestone', items.milestones.map((x) => x.title)]);
  if (items.leaves.length) groups.push(['الإجازات', 'dot-leave', items.leaves.map((l) => 'إجازة: ' + fmtDate(l.start) + ' → ' + fmtDate(l.end) + (l.note ? ' — ' + l.note : ''))]);
  if (items.tasks.length) groups.push(['المهام', 'dot-task', items.tasks.map((t) => (t.done ? '✓ ' : '') + t.title)]);
  if (items.journal.length) groups.push(['اليوميات', 'dot-journal', items.journal.map((j) => j.title)]);
  if (items.events.length) groups.push(['الأحداث', 'dot-event', items.events.map((e) => e.id)]);

  let html = '';
  if (!groups.length) html += '<div class="empty-state">لا توجد أحداث مسجلة في هذا اليوم</div>';

  groups.forEach(([label, dotClass, rows]) => {
    html += '<div class="detail-group"><h4>' + label + '</h4>';
    rows.forEach((r) => {
      if (label === 'الأحداث') {
        const ev = items.events.find((e) => e.id === r);
        html += '<div class="detail-item"><i class="dot ' + dotClass + '"></i><span>' + esc(ev.title) +
          (ev.note ? ' — ' + esc(ev.note) : '') + '</span>' +
          '<button class="mini-btn danger" data-action="del-event" data-id="' + ev.id + '" title="حذف">' + icon('trash') + '</button></div>';
      } else {
        html += '<div class="detail-item"><i class="dot ' + dotClass + '"></i><span>' + esc(r) + '</span></div>';
      }
    });
    html += '</div>';
  });

  html += `
    <form class="event-form" id="eventForm" novalidate>
      <input type="text" id="eventTitle" class="input" placeholder="إضافة حدث مهم لهذا اليوم…" required>
      <button type="submit" class="btn btn-accent btn-sm">${icon('plus')} إضافة</button>
    </form>`;
  wrap.innerHTML = html;
}

/* ==================== Settings ==================== */
function fillSettingsForm() {
  const s = state.service;
  $('#setWeapon').value = s.weapon;
  $('#setSpecialty').value = s.specialty;
  $('#setCenter').value = s.center;
  $('#setCenterStart').value = isValidDate(s.centerStart) ? s.centerStart : '';
  $('#setCenterDuration').value = s.centerDuration;
  $('#setFirstLeave').value = isValidDate(s.firstLeave) ? s.firstLeave : '';
  $('#setFirstMeri').value = isValidDate(s.firstMeri) ? s.firstMeri : '';
  $('#setDischarge').value = isValidDate(s.discharge) ? s.discharge : '';
  $('#setOfficialStart').value = isValidDate(s.officialStart) ? s.officialStart : '';
}

function handleSettingsSubmit(e) {
  e.preventDefault();
  const val = (id) => $(id).value.trim();
  const weapon = val('#setWeapon'), specialty = val('#setSpecialty'), center = val('#setCenter');
  const centerStart = val('#setCenterStart');
  const centerDuration = parseInt(val('#setCenterDuration'), 10);
  const firstLeave = val('#setFirstLeave'), firstMeri = val('#setFirstMeri');
  const discharge = val('#setDischarge');
  const officialStart = val('#setOfficialStart');

  if (!weapon || !specialty || !center) { toast('أكمل بيانات السلاح والتخصص ومركز التدريب', 'error'); return; }
  if (!isValidDate(centerStart)) { toast('تاريخ دخول مركز التدريب غير صالح', 'error'); return; }
  if (!Number.isFinite(centerDuration) || centerDuration < 1) { toast('مدة مركز التدريب يجب أن تكون يومًا واحدًا على الأقل', 'error'); return; }
  if (!isValidDate(discharge)) { toast('تاريخ التسريح المتوقع غير صالح', 'error'); return; }
  if (officialStart && !isValidDate(officialStart)) { toast('تاريخ بداية الخدمة الرسمية غير صالح', 'error'); return; }
  if (firstLeave && !isValidDate(firstLeave)) { toast('تاريخ أول إجازة غير صالح', 'error'); return; }
  if (firstMeri && !isValidDate(firstMeri)) { toast('تاريخ أول عد ميري غير صالح', 'error'); return; }

  state.service = {
    weapon, specialty, center,
    centerStart, centerDuration,
    firstLeave, firstMeri, discharge,
    officialStart // قد يكون فارغًا عمدًا
  };
  persist();
  renderAll();
  tickCountdown();
  toast('تم حفظ بيانات الخدمة بنجاح');
}

/* ==================== Theme ==================== */
function applyTheme() {
  const theme = state.settings.theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  $('#themeBtn').innerHTML = icon(theme === 'dark' ? 'sun' : 'moon');
}
function toggleTheme() {
  state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
  persist();
  applyTheme();
}

/* ==================== Export / Import / Reset ==================== */
function exportData() {
  const data = {
    app: 'Military Life Tracker',
    version: 1,
    exportedAt: new Date().toISOString(),
    service: state.service,
    leaves: state.leaves,
    journal: state.journal,
    tasks: state.tasks,
    events: state.events,
    settings: state.settings
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'military-life-tracker-backup-' + todayISO() + '.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast('تم تصدير النسخة الاحتياطية');
}

function isValidBackup(obj) {
  return obj && typeof obj === 'object' &&
    obj.service && typeof obj.service === 'object' &&
    Array.isArray(obj.leaves) && Array.isArray(obj.journal) &&
    Array.isArray(obj.tasks) && Array.isArray(obj.events);
}

async function handleImportFile(e) {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  let parsed;
  try { parsed = JSON.parse(await file.text()); }
  catch { toast('الملف غير صالح — يجب أن يكون ملف JSON سليم', 'error'); return; }

  if (!isValidBackup(parsed)) {
    toast('هذا الملف ليس نسخة احتياطية صالحة من الموقع', 'error');
    return;
  }
  const ok = await askConfirm('سيتم استبدال جميع البيانات الحالية بمحتوى الملف. هل أنت متأكد؟', 'استيراد واستبدال');
  if (!ok) return;

  state.service = Object.assign({}, DEFAULT_SERVICE, parsed.service);
  state.leaves = parsed.leaves;
  state.journal = parsed.journal;
  state.tasks = parsed.tasks;
  state.events = parsed.events;
  state.settings = Object.assign({}, DEFAULT_SETTINGS, parsed.settings || {});
  persist();
  applyTheme();
  fillSettingsForm();
  renderAll();
  tickCountdown();
  toast('تم استيراد البيانات بنجاح');
}

async function handleReset() {
  const ok = await askConfirm('سيتم حذف جميع البيانات نهائيًا وإرجاع البيانات الافتراضية. لا يمكن التراجع!', 'نعم، احذف الكل');
  if (!ok) return;
  LS_KEYS.forEach(lsRemove);
  state = loadState();
  applyTheme();
  fillSettingsForm();
  resetLeaveForm(); resetJournalForm(); resetTaskForm();
  renderAll();
  tickCountdown();
  toast('تمت إعادة الضبط إلى البيانات الافتراضية', 'info');
}

/* ==================== Global click delegation ==================== */
async function handleAction(btn) {
  const action = btn.dataset.action;
  const id = btn.dataset.id;

  const removeFrom = (arr) => {
    const i = arr.findIndex((x) => x.id === id);
    if (i > -1) arr.splice(i, 1);
  };

  switch (action) {
    case 'edit-leave': {
      const l = state.leaves.find((x) => x.id === id);
      if (!l) return;
      $('#leaveId').value = l.id;
      $('#leaveStart').value = l.start;
      $('#leaveEnd').value = l.end;
      $('#leaveNote').value = l.note || '';
      updateLeavePreview();
      $('#leaveFormTitle').textContent = 'تعديل الإجازة';
      $('#leaveSubmit').textContent = 'حفظ التعديلات';
      $('#leaveCancel').classList.remove('hidden');
      $('#leaveStart').focus();
      break;
    }
    case 'del-leave': {
      const ok = await askConfirm('حذف هذه الإجازة نهائيًا؟');
      if (!ok) return;
      removeFrom(state.leaves);
      persist(); renderAll();
      toast('تم حذف الإجازة', 'info');
      break;
    }
    case 'edit-journal': {
      const j = state.journal.find((x) => x.id === id);
      if (!j) return;
      $('#journalId').value = j.id;
      $('#journalDate').value = j.date;
      $('#journalTitle').value = j.title;
      $('#journalType').value = j.type;
      $('#journalDetails').value = j.details || '';
      $('#journalFormTitle').textContent = 'تعديل سجل اليوم';
      $('#journalSubmit').textContent = 'حفظ التعديلات';
      $('#journalCancel').classList.remove('hidden');
      $('#journalTitle').focus();
      break;
    }
    case 'del-journal': {
      const ok = await askConfirm('حذف هذا السجل نهائيًا؟');
      if (!ok) return;
      removeFrom(state.journal);
      persist(); renderAll();
      toast('تم حذف السجل', 'info');
      break;
    }
    case 'edit-task': {
      const t = state.tasks.find((x) => x.id === id);
      if (!t) return;
      $('#taskId').value = t.id;
      $('#taskTitle').value = t.title;
      $('#taskPriority').value = t.priority;
      $('#taskDate').value = t.date || '';
      $('#taskFormTitle').textContent = 'تعديل المهمة';
      $('#taskSubmit').textContent = 'حفظ التعديلات';
      $('#taskCancel').classList.remove('hidden');
      $('#taskTitle').focus();
      break;
    }
    case 'del-task': {
      const ok = await askConfirm('حذف هذه المهمة نهائيًا؟');
      if (!ok) return;
      removeFrom(state.tasks);
      persist(); renderAll();
      toast('تم حذف المهمة', 'info');
      break;
    }
    case 'toggle-task': {
      const t = state.tasks.find((x) => x.id === id);
      if (!t) return;
      t.done = !t.done;
      persist(); renderAll();
      toast(t.done ? 'تم تعليم المهمة كمكتملة' : 'تم إلغاء إكمال المهمة', 'info');
      break;
    }
    case 'del-event': {
      const ok = await askConfirm('حذف هذا الحدث؟');
      if (!ok) return;
      removeFrom(state.events);
      persist(); renderCalendar(); renderDayDetails(); renderDashboard();
      toast('تم حذف الحدث', 'info');
      break;
    }
  }
}

/* ==================== Render all ==================== */
function renderAll() {
  renderDashboard();
  renderLeaves();
  renderJournal();
  renderTasks();
  renderCalendar();
  renderDayDetails();
  renderTimeline();
}

/* ==================== Init ==================== */
function init() {
  /* defaults on first run */
  $('#journalDate').value = todayISO();

  /* theme */
  applyTheme();

  /* topbar date */
  const t = new Date();
  const days = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  $('#todayLine').textContent = days[t.getDay()] + '، ' + fmtDate(todayISO());

  /* nav */
  $$('#mainNav .nav-btn, #mobileBar .m-btn').forEach((b) =>
    b.addEventListener('click', () => showPage(b.dataset.target)));
  document.addEventListener('click', (e) => {
    const goto = e.target.closest('[data-goto]');
    if (goto) showPage(goto.dataset.goto);
  });

  /* sidebar mobile */
  $('#menuBtn').addEventListener('click', () => {
    $('#sidebar').classList.add('open');
    $('#scrim').classList.remove('hidden');
  });
  $('#scrim').addEventListener('click', () => {
    $('#sidebar').classList.remove('open');
    $('#scrim').classList.add('hidden');
  });

  /* theme buttons */
  $('#themeBtn').addEventListener('click', toggleTheme);
  $('#themeToggleBtn').addEventListener('click', toggleTheme);

  /* modal */
  $('#modalOk').addEventListener('click', () => closeModal(true));
  $('#modalCancel').addEventListener('click', () => closeModal(false));
  $('#overlay').addEventListener('click', (e) => { if (e.target.id === 'overlay') closeModal(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(false); });

  /* leaves */
  $('#leaveForm').addEventListener('submit', handleLeaveSubmit);
  $('#leaveStart').addEventListener('input', updateLeavePreview);
  $('#leaveEnd').addEventListener('input', updateLeavePreview);
  $('#leaveCancel').addEventListener('click', resetLeaveForm);

  /* journal */
  $('#journalForm').addEventListener('submit', handleJournalSubmit);
  $('#journalCancel').addEventListener('click', resetJournalForm);
  $('#journalSearch').addEventListener('input', renderJournal);
  $('#journalSort').addEventListener('change', renderJournal);

  /* tasks */
  $('#taskForm').addEventListener('submit', handleTaskSubmit);
  $('#taskCancel').addEventListener('click', resetTaskForm);
  $('#taskFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    taskFilter = btn.dataset.filter;
    $$('#taskFilters .filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderTasks();
  });

  /* calendar */
  $('#calPrev').addEventListener('click', () => { calCursor.m--; if (calCursor.m < 0) { calCursor.m = 11; calCursor.y--; } renderCalendar(); });
  $('#calNext').addEventListener('click', () => { calCursor.m++; if (calCursor.m > 11) { calCursor.m = 0; calCursor.y++; } renderCalendar(); });
  $('#calToday').addEventListener('click', () => {
    const t2 = new Date();
    calCursor = { y: t2.getFullYear(), m: t2.getMonth() };
    selectedDay = todayISO();
    renderCalendar(); renderDayDetails();
  });
  $('#calGrid').addEventListener('click', (e) => {
    const day = e.target.closest('.cal-day');
    if (!day || day.classList.contains('blank')) return;
    selectedDay = day.dataset.date;
    renderCalendar(); renderDayDetails();
  });
  $('#calGrid').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const day = e.target.closest('.cal-day');
    if (!day || day.classList.contains('blank')) return;
    selectedDay = day.dataset.date;
    renderCalendar(); renderDayDetails();
  });
  /* add event from day details (delegated submit) */
  $('#calDetails').addEventListener('submit', (e) => {
    if (e.target.id !== 'eventForm') return;
    e.preventDefault();
    const title = $('#eventTitle').value.trim();
    if (!title) { toast('أدخل عنوان الحدث', 'error'); return; }
    state.events.push({ id: uid(), date: selectedDay, title, note: '' });
    persist();
    renderCalendar(); renderDayDetails(); renderDashboard();
    toast('تمت إضافة الحدث');
  });

  /* global action delegation */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (btn) handleAction(btn);
  });

  /* settings */
  fillSettingsForm();
  $('#settingsForm').addEventListener('submit', handleSettingsSubmit);
  $('#exportBtn').addEventListener('click', exportData);
  $('#importBtn').addEventListener('click', () => $('#importFile').click());
  $('#importFile').addEventListener('change', handleImportFile);
  $('#resetBtn').addEventListener('click', handleReset);

  /* initial render + countdown */
  renderAll();
  tickCountdown();
  setInterval(tickCountdown, 1000);
}

document.addEventListener('DOMContentLoaded', init);