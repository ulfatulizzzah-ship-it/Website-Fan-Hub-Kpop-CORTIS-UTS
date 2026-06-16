// Menunggu semua element HTML selesai dimuat secara sempurna (Untuk Fitur Sidebar)
document.addEventListener("DOMContentLoaded", function () {
    
    // Ambil elemen tombol toggle, area konten utama, dan area sidebar
    const btnToggle = document.getElementById("btnToggle");
    const sidebarArea = document.getElementById("sidebarArea");
    const contentArea = document.getElementById("contentArea");

    // Flag penanda status apakah sidebar sedang aktif atau tersembunyi
    let isSidebarHidden = false;

    // Tambahkan aksi ketika tombol diklik
    if (btnToggle) {
        btnToggle.addEventListener("click", function () {
            if (!isSidebarHidden) {
                // Sembunyikan sidebar dengan menambahkan class 'hide'
                sidebarArea.classList.add("hide");
                
                // Ubah teks tombol menjadi pemanggil kembali
                btnToggle.innerText = "Tampilkan Kategori ☰";
                
                // Masukkan kembali tombol ke dalam Content Area agar tetap bisa diklik pengguna
                contentArea.prepend(btnToggle);
                btnToggle.className = "btn btn-sm btn-primary mb-3"; // Ubah tema warna tombol ke biru
                
                isSidebarHidden = true;
            } else {
                // Tampilkan kembali sidebar dengan menghapus class 'hide'
                sidebarArea.classList.remove("hide");
                
                // Kembalikan teks tombol ke semula
                btnToggle.innerText = "Sembunyikan ✕";
                
                // Taruh kembali tombol ke posisi semula di dalam header sidebar
                const sidebarHeader = document.querySelector(".sidebar-header");
                sidebarHeader.appendChild(btnToggle);
                btnToggle.className = "btn btn-sm btn-dark"; // Kembalikan ke warna hitam gelap
                
                isSidebarHidden = false;
            }
        });
    }

    // Menampilkan album pertama secara otomatis saat web dibuka
    showTracks('album1');
});  

// ==========================================
// KODE DI BAWAH INI DIKELUARKAN AGAR BISA DIAKSES OLEH ONCLICK DI HTML
// ==========================================

// Data Lagu dan Link YouTube tiap Album
const albumData = {
  album1: {
    title: "COLOR OUTSIDE THE LINES",
    desc: "Koleksi lagu red red.",
    tracks: [
      { name: "Title Track - What You Want", url: "https://youtu.be/e2OpbOv_JiQ?si=1i7rzYfh6OuiTM7N" },
      { name: "Go!", url: "https://youtu.be/WXS-o57VJ5w?si=MDOm0CWmyuJiHaK9" },
      { name: "FasHion", url: "https://youtu.be/42wfEs7oIP8?si=jIMbKzQsBDDGF-dg" },
      { name: "JoyRide", url: "https://youtu.be/8QZeXvOjgGE?si=sejexc9O5uhQvWs5" },
      { name: "Lullaby", url: "https://youtu.be/8ej2YOBsimQ?si=5mh1G7LNkdnfnH7z" },
      { name: "What You Want (feat.Teezo Toucdown)", url: "https://youtu.be/J8s5-vsT_Dc?si=LKHXJVRgehFd0BzD" }
    ]
  },
  album2: {
    title: "GREENGREEN",
    desc: "Musik santai peneman malam hari.",
    tracks: [
      { name: "Title Track - TNT", url: "https://youtu.be/kRpaqR5sbf0?si=_HVE8ctdGlqphz3j" },
      { name: "Lead Single - REDRED", url: "https://youtu.be/U6BDbXIah-Y?si=RvxZOfgXz0bpD8W2" },
      { name: "ACAI", url: "https://youtu.be/nCElUD0jvgo?si=MMSNsQ0oBf_OdLNo" },
      { name: "YOUNGCREATORCREW", url: "https://youtu.be/tCSBgOIA63M?si=G8uEkAcRgL4wE--S" },
      { name: "Wassup", url: "https://youtu.be/oEow4l7mP7c?si=b1494SKjMQJRZFH2" },
      { name: "Blue Lips", url: "https://youtu.be/hOIY3OhvD94?si=EEAfgVnjWT2vMRyv" }
    ]
  },
  album3: {
    title: "Original sountrack",
    desc: "Lagu ini merupakan OST utama film animasi (GOAT).",
    tracks: [
      { name: "Mention Me", url: "https://youtu.be/iGGxMGeJzmw?si=7rhr9LQNsuAIUiHa" }
    ]
  }
};

// Fungsi memunculkan lagu di sisi kanan saat album diklik (ditambahkan parameter 'element')
function showTracks(albumKey, element = null) {
  const data = albumData[albumKey];
  if (!data) return;

  document.getElementById('detail-title').innerText = data.title;
  document.getElementById('detail-desc').innerText = data.desc;
  
  const listContainer = document.getElementById('track-list');
  listContainer.innerHTML = ""; // Bersihkan daftar lagu lama
  
  data.tracks.forEach(track => {
    const li = document.createElement('li');
    li.innerHTML = `
      <a href="${track.url}" target="_blank" class="youtube-link">
        <span>▶ ${track.name}</span>
        <small>Tonton di YouTube ↗</small>
      </a>
    `;
    listContainer.appendChild(li);
  });

  // Efek visual menandai album aktif di sisi kiri
  document.querySelectorAll('.album-card').forEach(card => card.classList.remove('active'));
  
  // Jika dipicu dari klik manual, beri border active pada element yang diklik
  if (element) {
    element.classList.add('active');
  } else {
    // Jika dipicu otomatis saat awal muat, cari kartu album pertama secara manual
    const firstCard = document.querySelector('.album-card');
    if (firstCard) firstCard.classList.add('active');
  }
}

// Fungsi geser panah kiri-kanan
function slide(direction) {
  const container = document.getElementById('albumSlider');
  if (!container) return;
  
  const scrollAmount = container.clientWidth / 2; // Geser sejauh ukuran setengah kontainer
  if (direction === 'left') {
    container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  } else {
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  }
}