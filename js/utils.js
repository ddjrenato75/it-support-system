// ── TOAST NOTIFICATIONS ──────────────────────────────────────
function showToast(message, type = 'info', duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => toast.remove(), 280);
  }, duration);
}

// ── HTML ESCAPE ─────────────────────────────────────────────────
function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/\//g, '&#x2F;');
}

// ── STATUS BADGE ─────────────────────────────────────────────
function statusBadge(status) {
  const map = {
    'Ativo':         ['badge-green',  '🟢'],
    'Estoque':       ['badge-blue',   '📦'],
    'Quebrado':      ['badge-red',    '🔴'],
    'Fazer Revisão': ['badge-yellow', '🔧'],
    'Externo':       ['badge-gray',   '🔗'],
  };
  const [cls, icon] = map[status] || ['badge-gray', '❓'];
  return `<span class="badge ${cls}">${icon} ${status}</span>`;
}

// ── MODAL HELPERS ─────────────────────────────────────────────
function openModal(id) {
  document.getElementById(id)?.classList.add('open');
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove('open');
}

// Close modal on overlay click
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
  }
});

// ── TAGS INPUT COMPONENT ──────────────────────────────────────
function initTagsInput(wrapperId, hiddenInputId) {
  const wrapper = document.getElementById(wrapperId);
  if (!wrapper) return;

  const input = wrapper.querySelector('input[type="text"]');
  const hidden = document.getElementById(hiddenInputId);
  let tags = [];

  function render() {
    wrapper.querySelectorAll('.tag-item').forEach(t => t.remove());
    tags.forEach((tag, i) => {
      const el = document.createElement('span');
      el.className = 'tag-item';
      el.innerHTML = `${tag}<span class="tag-remove" data-i="${i}">×</span>`;
      wrapper.insertBefore(el, input);
    });
    if (hidden) hidden.value = JSON.stringify(tags);
  }

  function addTag(val) {
    const v = val.trim();
    if (v && !tags.includes(v)) { tags.push(v); render(); }
    input.value = '';
  }

  input.addEventListener('keydown', e => {
    if (['Enter', ',', ';', 'Tab'].includes(e.key)) {
      e.preventDefault();
      addTag(input.value);
    }
    if (e.key === 'Backspace' && !input.value && tags.length) {
      tags.pop(); render();
    }
  });

  wrapper.addEventListener('click', e => {
    if (e.target.classList.contains('tag-remove')) {
      tags.splice(parseInt(e.target.dataset.i), 1); render();
    } else {
      input.focus();
    }
  });

  return {
    getTags: () => tags,
    setTags: (arr) => { tags = arr || []; render(); }
  };
}

// ── FORMAT DATE ───────────────────────────────────────────────
function formatDate(ts) {
  if (!ts) return '—';
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleDateString('pt-PT', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function formatDateTime(ts) {
  if (!ts) return '—';
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleString('pt-PT', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

// ── QUERY STRING HELPERS ─────────────────────────────────────
function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

// ── SIDEBAR MOBILE TOGGLE ─────────────────────────────────────
function initSidebar() {
  const toggle = document.getElementById('sidebar-toggle');
  const sidebar = document.querySelector('.sidebar');
  if (toggle && sidebar) {
    toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
  }
}

// ── TABS ──────────────────────────────────────────────────────
function initTabs(containerSelector) {
  const tabs = document.querySelectorAll(`${containerSelector} .tab`);
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.tab;
      document.querySelectorAll('.tab-content').forEach(c => {
        c.style.display = c.id === target ? 'block' : 'none';
      });
    });
  });
}
