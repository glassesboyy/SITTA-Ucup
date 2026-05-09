// Reusable Navbar Component
function renderNavbar() {
  const container = document.getElementById('navbar-container');
  if (!container) return;

  const currentPath = window.location.pathname.split('/').pop();

  const navHtml = `
    <header class="main-header">
      <div class="container navbar">
        <div class="navbar-brand">
          <img src="assets/logo-ut.png" alt="Logo UT" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0MCIgZmlsbD0iIzAwNGVhMiIvPjx0ZXh0IHg9IjUwIiB5PSI1NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjI0IiBmaWxsPSIjZmVjMjBmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5VVDwvdGV4dD48L3N2Zz4='">
          <span>SITTA UT</span>
        </div>
        <nav class="navbar-menu">
          <ul class="nav-links">
            <li><a href="dashboard.html" class="nav-link ${currentPath === 'dashboard.html' || currentPath === '' ? 'active' : ''}">Dashboard</a></li>
            <li><a href="stok.html" class="nav-link ${currentPath === 'stok.html' ? 'active' : ''}">Data Bahan Ajar</a></li>
            <li><a href="#" class="nav-link">Histori Transaksi Bahan Ajar</a></li>
            <li><a href="tracking.html" class="nav-link ${currentPath === 'tracking.html' ? 'active' : ''}">Tracking Pengiriman Bahan Ajar</a></li>
            <li class="dropdown">
              <a href="#" class="nav-link">Laporan ▾</a>
              <div class="dropdown-menu">
                <a href="#" class="dropdown-item">Monitoring Progress DO Bahan Ajar</a>
                <a href="#" class="dropdown-item">Rekap Bahan Ajar</a>
              </div>
            </li>
          </ul>
        </nav>
        <div class="navbar-actions">
          <a href="index.html" class="btn btn-outline-danger" style="padding: 0.4rem 1rem;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            Keluar
          </a>
        </div>
      </div>
    </header>
  `;

  container.innerHTML = navHtml;
}

document.addEventListener('DOMContentLoaded', renderNavbar);
