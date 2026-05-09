document.addEventListener('DOMContentLoaded', () => {

  // --- GLOBAL TOAST LOGIC ---
  const showToast = (message) => {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <div class="toast-icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
      </div>
      <div class="toast-message">${message}</div>
    `;
    container.appendChild(toast);

    // Show toast
    setTimeout(() => toast.classList.add('show'), 10);

    // Remove toast after 3 seconds
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  };

  // --- GLOBAL MODAL LOGIC ---
  const closeAllModals = () => {
    document.querySelectorAll('.modal-overlay.active').forEach(modal => {
      modal.classList.remove('active');
    });
  };

  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', closeAllModals);
  });

  window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      closeAllModals();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });

  // --- LOGIN PAGE LOGIC ---
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;

      if (email !== 'ucup@ut.ac.id' || password !== 'ucup123') {
        showToast("Email atau password yang Anda masukkan salah!");
      } else {
        window.location.href = 'dashboard.html';
      }
    });

    const btnLupaPassword = document.getElementById('btnLupaPassword');
    const btnDaftar = document.getElementById('btnDaftar');
    const modalLupaPassword = document.getElementById('modalLupaPassword');
    const modalDaftar = document.getElementById('modalDaftar');

    if (btnLupaPassword) btnLupaPassword.addEventListener('click', (e) => { e.preventDefault(); modalLupaPassword.classList.add('active'); });
    if (btnDaftar) btnDaftar.addEventListener('click', (e) => { e.preventDefault(); modalDaftar.classList.add('active'); });
  }


  // --- DASHBOARD PAGE LOGIC ---
  const greetingEl = document.getElementById('dynamicGreeting');
  if (greetingEl) {
    const hour = new Date().getHours();
    let greeting = 'Selamat malam';
    
    if (hour >= 4 && hour < 11) {
      greeting = 'Selamat pagi';
    } else if (hour >= 11 && hour < 15) {
      greeting = 'Selamat siang';
    } else if (hour >= 15 && hour < 18) {
      greeting = 'Selamat sore';
    }

    greetingEl.textContent = `${greeting}, Admin!`;
  }


  // --- REUSABLE TRACKING LOGIC ---
  window.handleTrackingSearch = (noDO, resultContainerId) => {
    const trackingResult = document.getElementById(resultContainerId);
    if (!trackingResult) return;
    
    if (!noDO) {
      if (typeof showToast !== 'undefined') showToast("Silakan masukkan Nomor Delivery Order!");
      else alert("Silakan masukkan Nomor Delivery Order!");
      return;
    }

    const data = typeof dummyTrackingData !== 'undefined' ? dummyTrackingData[noDO] : null;

    if (data) {
      document.getElementById('trackNama').textContent = data.mahasiswa;
      document.getElementById('trackEkspedisi').textContent = data.ekspedisi;
      document.getElementById('trackResi').textContent = data.resi;
      document.getElementById('trackTanggal').textContent = data.tanggalKirim;
      document.getElementById('trackJenis').textContent = data.jenisPaket;
      document.getElementById('trackTotal').textContent = data.totalPembayaran;
      
      const timelineContainer = document.getElementById('trackTimeline');
      if (timelineContainer) {
        timelineContainer.innerHTML = ''; 
        data.timeline.forEach(item => {
          const div = document.createElement('div');
          div.className = `timeline-item ${item.state}`;
          let dateHtml = item.tanggal !== "-" ? `<span class="timeline-date">${item.tanggal}</span>` : '';
          div.innerHTML = `
            <div class="timeline-content">
              ${dateHtml}
              <h4>${item.status}</h4>
              <p>${item.deskripsi}</p>
            </div>
          `;
          timelineContainer.appendChild(div);
        });
      }

      trackingResult.classList.add('active');
      // Scroll to result slightly
      trackingResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      if (typeof showToast !== 'undefined') showToast("Nomor Delivery Order tidak ditemukan dalam sistem.");
      else alert("Nomor Delivery Order tidak ditemukan dalam sistem.");
      trackingResult.classList.remove('active');
    }
  };

  // Setup form listener for tracking page and dashboard
  const formTracking = document.getElementById('formTracking');
  if (formTracking) {
    formTracking.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputTracking = document.getElementById('inputTracking');
      window.handleTrackingSearch(inputTracking.value.trim().toUpperCase(), 'trackingResult');
    });
  }


  // --- STOK PAGE LOGIC ---
  const tbodyStok = document.getElementById('tbodyStok');
  const formTambahStok = document.getElementById('formTambahStok');

  if (tbodyStok && typeof dataBahanAjar !== 'undefined') {
    
    // Fungsi render baris tabel
    const renderTableRows = (dataArray) => {
      tbodyStok.innerHTML = '';
      dataArray.forEach(item => {
        const tr = document.createElement('tr');
        
        let badgeClass = 'badge-success';
        if (item.status === 'Kritis') badgeClass = 'badge-warning';
        if (item.status === 'Habis') badgeClass = 'badge-danger';

        tr.innerHTML = `
          <td><strong>${item.kodeLokasi || '-'}</strong></td>
          <td><strong>${item.kode || item.kodeBarang}</strong></td>
          <td>${item.judul || item.namaBarang}</td>
          <td>${item.jenisBarang || item.programStudi}</td>
          <td>${item.edisi || '-'}</td>
          <td>${item.stok} Eks</td>
          <td><span class="badge ${badgeClass}">${item.status}</span></td>
          <td>
            <div style="display: flex; gap: 0.5rem;">
              <button class="btn btn-outline-info" style="padding: 0.4rem; line-height: 0;" title="Detail">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </button>
              <button class="btn btn-outline-warning" style="padding: 0.4rem; line-height: 0;" title="Edit">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </button>
              <button class="btn btn-outline-danger" style="padding: 0.4rem; line-height: 0;" title="Hapus">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2-2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
              </button>
            </div>
          </td>
        `;
        tbodyStok.appendChild(tr);
      });
    };

    // Initial render
    renderTableRows(dataBahanAjar);

    // Form Tambah Stok Submit
    if (formTambahStok) {
      formTambahStok.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const kodeLokasi = document.getElementById('inputKodeLokasi').value;
        const kodeBarang = document.getElementById('inputKodeBarang').value;
        const namaBarang = document.getElementById('inputNamaBarang').value;
        const jenisBarang = document.getElementById('inputJenisBarang').value;
        const edisi = parseInt(document.getElementById('inputEdisi').value) || 0;
        const stok = parseInt(document.getElementById('inputStok').value) || 0;
        
        let status = 'Tersedia';
        if (stok === 0) status = 'Habis';
        else if (stok <= 20) status = 'Kritis';

        // Add to array
        dataBahanAjar.unshift({
          kodeLokasi: kodeLokasi,
          kode: kodeBarang, // alias for legacy code
          kodeBarang: kodeBarang,
          judul: namaBarang, // alias for legacy code
          namaBarang: namaBarang,
          jenisBarang: jenisBarang,
          programStudi: jenisBarang, // fallback for legacy code
          edisi: edisi,
          stok: stok,
          status: status
        });

        // Re-render
        renderTableRows(dataBahanAjar);
        
        // Reset form & close modal
        formTambahStok.reset();
        closeAllModals();
      });
    }

    // Modal Tambah Stok Logic
    const btnTambahModal = document.getElementById('btnTambahModal');
    const modalTambahStok = document.getElementById('modalTambahStok');
    
    if (btnTambahModal) {
      btnTambahModal.addEventListener('click', () => {
        modalTambahStok.classList.add('active');
      });
    }
  }

});
