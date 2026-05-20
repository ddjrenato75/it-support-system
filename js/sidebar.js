// Sidebar HTML gerada dinamicamente
function renderSidebar(activePage) {
  const nav = [
    { label: 'PRINCIPAL', items: [
      { href: 'dashboard.html',   icon: '📊', text: 'Dashboard',    id: 'dashboard' },
    ]},
    { label: 'CADASTROS', items: [
      { href: 'utilizadores.html', icon: '👤', text: 'Utilizadores', id: 'utilizadores' },
      { href: 'portateis.html',    icon: '💻', text: 'Portáteis',    id: 'portateis' },
    ]},
    { label: 'OPERAÇÕES', items: [
      { href: 'manutencoes.html',  icon: '🔧', text: 'Manutenções',  id: 'manutencoes' },
    ]},
  ];

  let html = `
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-logo">
        <div class="logo-icon">🖥️</div>
        <h2>IT Support</h2>
        <span>Gestão de Equipamentos</span>
      </div>
      <nav class="sidebar-nav">
  `;

  nav.forEach(section => {
    html += `<div class="nav-section-label">${section.label}</div>`;
    section.items.forEach(item => {
      const active = activePage === item.id ? 'active' : '';
      html += `<a href="${item.href}" class="nav-link ${active}">
        <span class="icon">${item.icon}</span>${item.text}
      </a>`;
    });
  });

  html += `
      </nav>
      <div class="sidebar-footer">
        <div class="user-card">
          <div class="user-avatar" id="sidebar-avatar">?</div>
          <div class="user-info">
            <div class="name" id="sidebar-username">—</div>
            <div class="role">Administrador</div>
          </div>
          <button class="btn-logout" title="Sair" onclick="logout()">⏻</button>
        </div>
      </div>
    </aside>
  `;

  return html;
}

function loadSidebar(activePage) {
  const placeholder = document.getElementById('sidebar-placeholder');
  if (placeholder) placeholder.outerHTML = renderSidebar(activePage);

  // Set user info
  auth.onAuthStateChanged(user => {
    if (user) {
      const email = user.email || '';
      const initials = email.substring(0, 2).toUpperCase();
      const nameEl   = document.getElementById('sidebar-username');
      const avatarEl = document.getElementById('sidebar-avatar');
      if (nameEl)   nameEl.textContent   = email;
      if (avatarEl) avatarEl.textContent = initials;
    }
  });
}
