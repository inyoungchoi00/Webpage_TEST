/* ============================================
   2026 GS Field Forum - 공통 유틸리티
   ============================================ */

// ============================================
// API 유틸리티
// ============================================
const API = {
  async get(table, params = {}) {
    const query = new URLSearchParams(params).toString();
    const url = `tables/${table}${query ? '?' + query : ''}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`GET ${table} failed: ${res.status}`);
    return res.json();
  },
  async getOne(table, id) {
    const res = await fetch(`tables/${table}/${id}`);
    if (!res.ok) throw new Error(`GET ${table}/${id} failed: ${res.status}`);
    return res.json();
  },
  async post(table, data) {
    const res = await fetch(`tables/${table}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`POST ${table} failed: ${res.status}`);
    return res.json();
  },
  async put(table, id, data) {
    const res = await fetch(`tables/${table}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`PUT ${table}/${id} failed: ${res.status}`);
    return res.json();
  },
  async patch(table, id, data) {
    const res = await fetch(`tables/${table}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`PATCH ${table}/${id} failed: ${res.status}`);
    return res.json();
  },
  async delete(table, id) {
    const res = await fetch(`tables/${table}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error(`DELETE ${table}/${id} failed: ${res.status}`);
    return true;
  },
  async getAll(table, params = {}) {
    const result = await this.get(table, { limit: 200, ...params });
    return result.data || [];
  }
};

// ============================================
// 사이트 설정 가져오기
// ============================================
async function getSetting(key) {
  try {
    const data = await API.getAll('site_settings');
    const setting = data.find(s => s.key === key);
    return setting ? setting.value : null;
  } catch (e) { return null; }
}

async function getAllSettings() {
  try {
    const data = await API.getAll('site_settings');
    const settings = {};
    data.forEach(s => { settings[s.key] = s.value; });
    return settings;
  } catch (e) { return {}; }
}

// ============================================
// 토스트 알림
// ============================================
function showToast(msg, type = 'info', duration = 4000) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || icons.info}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ============================================
// 모달 유틸리티
// ============================================
function createModal(title, bodyHTML, { onConfirm, confirmText = '확인', cancelText = '취소', size = '' } = {}) {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `
    <div class="modal-dialog ${size === 'lg' ? 'modal-lg' : ''}">
      <div class="modal-header">
        <h3 class="modal-title">${title}</h3>
        <button class="modal-close" onclick="closeModal(this)">✕</button>
      </div>
      <div class="modal-body">${bodyHTML}</div>
      ${onConfirm ? `<div class="modal-footer">
        <button class="btn btn-gray" onclick="closeModal(this)">${cancelText}</button>
        <button class="btn btn-primary confirm-btn">${confirmText}</button>
      </div>` : ''}
    </div>
  `;
  document.body.appendChild(backdrop);
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => backdrop.classList.add('show'));
  if (onConfirm) {
    backdrop.querySelector('.confirm-btn').addEventListener('click', () => {
      onConfirm();
      closeModalEl(backdrop);
    });
  }
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModalEl(backdrop);
  });
  return backdrop;
}

function closeModal(el) {
  const backdrop = el.closest('.modal-backdrop');
  closeModalEl(backdrop);
}

function closeModalEl(backdrop) {
  backdrop.classList.remove('show');
  setTimeout(() => { backdrop.remove(); document.body.style.overflow = ''; }, 300);
}

// ============================================
// 로딩 오버레이
// ============================================
function showLoading(text = '불러오는 중...') {
  let overlay = document.getElementById('loading-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'loading-overlay';
    overlay.className = 'loading-overlay';
    overlay.innerHTML = `<div class="spinner"></div><p class="loading-text">${text}</p>`;
    document.body.appendChild(overlay);
  }
}
function hideLoading() {
  const overlay = document.getElementById('loading-overlay');
  if (overlay) overlay.remove();
}

// ============================================
// 네비게이션
// ============================================
function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => menu.classList.toggle('open'));
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-toggle') && !e.target.closest('.nav-menu')) {
        menu.classList.remove('open');
      }
    });
  }
  // 현재 페이지 활성화
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ============================================
// 탭 기능
// ============================================
function initTabs(container) {
  const el = container || document;
  el.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.tab;
      const tabContainer = btn.closest('.tab-wrapper') || document;
      tabContainer.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      tabContainer.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const content = tabContainer.querySelector(`.tab-content[data-tab="${tabId}"]`);
      if (content) content.classList.add('active');
    });
  });
}

// ============================================
// 날짜/시간 포맷
// ============================================
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  return `${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 (${days[d.getDay()]})`;
}

function formatDateTime(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  return `${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
}

// ============================================
// 입력 검증
// ============================================
function validateForm(fields) {
  let valid = true;
  fields.forEach(({ el, rule, message }) => {
    const errEl = el.parentElement.querySelector('.form-error');
    const val = el.value.trim();
    let err = '';
    if (rule === 'required' && !val) err = message || '필수 입력 항목입니다.';
    if (rule === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) err = '올바른 이메일 주소를 입력하세요.';
    if (typeof rule === 'function' && !rule(val)) err = message;
    if (errEl) { errEl.textContent = err; errEl.style.display = err ? 'block' : 'none'; }
    el.style.borderColor = err ? 'var(--danger)' : '';
    if (err) valid = false;
  });
  return valid;
}

// ============================================
// 엑셀(CSV) 다운로드
// ============================================
function downloadCSV(data, filename = 'export') {
  if (!data || data.length === 0) { showToast('다운로드할 데이터가 없습니다.', 'warning'); return; }
  const headers = Object.keys(data[0]);
  const rows = [headers, ...data.map(row => headers.map(h => {
    const v = row[h];
    if (v === null || v === undefined) return '';
    const str = String(v).replace(/"/g, '""');
    return str.includes(',') || str.includes('\n') ? `"${str}"` : str;
  }))];
  const csvContent = '\uFEFF' + rows.map(r => r.join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${filename}_${new Date().toISOString().slice(0,10)}.csv`;
  link.click();
  showToast('파일이 다운로드되었습니다.', 'success');
}

// ============================================
// 로컬 스토리지 세션 관리
// ============================================
const Session = {
  set(key, value) { localStorage.setItem('forum_' + key, JSON.stringify(value)); },
  get(key) {
    try { return JSON.parse(localStorage.getItem('forum_' + key)); }
    catch (e) { return null; }
  },
  remove(key) { localStorage.removeItem('forum_' + key); },
  clear() {
    Object.keys(localStorage).filter(k => k.startsWith('forum_')).forEach(k => localStorage.removeItem(k));
  }
};

// 관리자 인증
const Auth = {
  ADMIN_USER: 'admin',
  ADMIN_PASS: 'forum2026!',
  login(user, pass) {
    if (user === this.ADMIN_USER && pass === this.ADMIN_PASS) {
      Session.set('admin_auth', { user, time: Date.now() });
      return true;
    }
    return false;
  },
  isLoggedIn() {
    const auth = Session.get('admin_auth');
    if (!auth) return false;
    const EXPIRE = 8 * 60 * 60 * 1000; // 8시간
    if (Date.now() - auth.time > EXPIRE) { this.logout(); return false; }
    return true;
  },
  logout() { Session.remove('admin_auth'); }
};

// ============================================
// 공통 Nav HTML 생성
// ============================================
function renderNav(activePage = '') {
  return `
  <nav class="navbar">
    <div class="nav-container">
      <a href="index.html" class="nav-logo">
        <span class="logo-badge">2026</span>
        <span class="logo-text">GS Field Forum</span>
      </a>
      <ul class="nav-menu">
        <li><a href="index.html" ${activePage==='home'?'class="active"':''}>홈</a></li>
        <li><a href="about.html" ${activePage==='about'?'class="active"':''}>행사 소개</a></li>
        <li><a href="schedule.html" ${activePage==='schedule'?'class="active"':''}>프로그램 일정</a></li>
        <li><a href="registration.html" ${activePage==='registration'?'class="active"':''}>분반 신청</a></li>
        <li><a href="survey.html" ${activePage==='survey'?'class="active"':''}>만족도 조사</a></li>
        <li><a href="admin.html" ${activePage==='admin'?'class="active"':''}>관리자</a></li>
      </ul>
      <div class="nav-actions">
        <a href="registration.html" class="nav-btn nav-btn-outline">분반 신청</a>
        <a href="survey.html" class="nav-btn nav-btn-fill">만족도 조사</a>
      </div>
      <button class="nav-toggle" aria-label="메뉴 열기">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>`;
}

function renderFooter() {
  return `
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-logo">🐴 2026 GS Field Forum</div>
          <p>붉은 열정으로 나를 RedeXign하다<br>2026년 5월 28일(목) ~ 29일(금)<br>용인 엘리시안러닝센터</p>
        </div>
        <div class="footer-col">
          <h5>바로가기</h5>
          <ul>
            <li><a href="about.html">행사 소개</a></li>
            <li><a href="schedule.html">프로그램 일정</a></li>
            <li><a href="registration.html">분반 신청</a></li>
            <li><a href="survey.html">만족도 조사</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>문의</h5>
          <ul>
            <li>포럼 운영사무국</li>
            <li>forum2025@company.com</li>
            <li>02-1234-5678</li>
            <li>평일 09:00 ~ 18:00</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 GS Field Forum 운영사무국. All rights reserved.</span>
        <span><a href="admin.html" style="opacity:0.5">관리자 로그인</a></span>
      </div>
    </div>
  </footer>
  <div id="toast-container"></div>`;
}

// 페이지 로드 시 공통 초기화
document.addEventListener('DOMContentLoaded', () => {
  initNav();
});
