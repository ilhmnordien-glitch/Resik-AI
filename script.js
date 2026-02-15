// Database lokal ResikAI
const wasteData = [
    // --- PLASTIK & KEMASAN ---
    { name: "botol plastik", type: "anorganik", category: "plastik", solution: "Daur ulang menjadi produk baru atau kumpulkan ke bank sampah.", co2: 0.5 },
    { name: "gelas plastik", type: "anorganik", category: "plastik", solution: "Bersihkan sisa minuman, tumpuk rapi dan kirim ke pengepul. Bisa juga digunakan sebagai pot tanaman", co2: 0.3 },
    { name: "kantong plastik", type: "anorganik", category: "plastik", solution: "Gunakan kembali sebagai kantong sampah atau lipat untuk dipakai ulang.", co2: 0.2 },
    { name: "sedotan", type: "anorganik", category: "plastik", solution: "Bersihkan, kumpulkan untuk kerajinan tangan atau buang ke wadah residu.", co2: 0.1 },
    { name: "botol shampoo", type: "anorganik", category: "plastik (HDPE)", solution: "Bilas sisa sabun, lepaskan tutupnya, kirim ke bank sampah.", co2: 0.4 },
    { name: "wadah skincare", type: "anorganik", category: "plastik/kaca", solution: "Cuci bersih. Beberapa brand menerima pengembalian wadah kosong.", co2: 0.4 },
    { name: "bungkus snack", type: "anorganik", category: "plastik (multilayer)", solution: "Jadikan bahan ecobrick atau kumpulkan untuk dikelola menjadi energi.", co2: 0.1 },
    { name: "styrofoam", type: "residu", category: "plastik", solution: "Sangat sulit didaur ulang. Hindari penggunaan di masa depan.", co2: 0.3 },

    // --- KERTAS & KARDUS ---
    { name: "kertas", type: "anorganik", category: "kertas", solution: "Gunakan sisi kosong, lalu kumpulkan untuk didaur ulang menjadi bubur kertas.", co2: 0.3 },
    { name: "kardus", type: "anorganik", category: "kertas", solution: "Lipat hingga pipih agar hemat tempat, lalu serahkan ke bank sampah.", co2: 0.4 },
    { name: "kardus nasi box", type: "anorganik", category: "kertas", solution: "Lipat hingga pipih agar hemat tempat, lalu serahkan ke bank sampah. Bisa juga digunakan sebagai kerajinan tangan", co2: 0.4 },
    { name: "majalah", type: "anorganik", category: "kertas", solution: "Kumpulkan dengan kertas lain untuk didaur ulang.", co2: 0.3 },
    { name: "struk belanja", type: "residu", category: "kertas termal", solution: "Tidak bisa didaur ulang karena mengandung bahan kimia. Buang ke tempat sampah umum.", co2: 0.1 },

    // --- LOGAM & KACA ---
    { name: "kaleng", type: "anorganik", category: "logam", solution: "Serahkan ke pengepul untuk dilebur kembali menjadi logam baru.", co2: 0.6 },
    { name: "kaleng susu", type: "anorganik", category: "logam", solution: "Bilas bersih, lepaskan label kertasnya, serahkan ke bank sampah.", co2: 0.6 },
    { name: "kaca", type: "anorganik", category: "kaca", solution: "Hati-hati pecah. Serahkan ke pengumpul khusus kaca untuk didaur ulang.", co2: 0.7 },
    { name: "botol kaca", type: "anorganik", category: "kaca", solution: "Cuci bersih dan gunakan ulang sebagai wadah bumbu atau vas bunga.", co2: 0.6 },
    { name: "tutup botol logam", type: "anorganik", category: "logam", solution: "Kumpulkan dalam wadah kecil agar tidak tercecer saat diserahkan ke pengepul.", co2: 0.2 },

    // --- ORGANIK ---
    { name: "sisa makanan", type: "organik", category: "makanan", solution: "Olah menjadi kompos rumah tangga atau pakan maggot.", co2: 0.2 },
    { name: "daun", type: "organik", category: "tumbuhan", solution: "Kumpulkan sebagai bahan hijau untuk lubang biopori atau kompos.", co2: 0.1 },
    { name: "kulit buah", type: "organik", category: "makanan", solution: "Bisa dijadikan Eco-Enzyme sebagai pembersih alami serbaguna.", co2: 0.2 },
    { name: "ampas kopi", type: "organik", category: "makanan", solution: "Gunakan sebagai pupuk tanaman atau pengusir hama alami.", co2: 0.1 },
    { name: "tulang ayam", type: "organik", category: "makanan", solution: "Hancurkan kecil-kecil untuk bahan kompos atau buang ke organik.", co2: 0.1 },
    { name: "minyak jelantah", type: "organik", category: "minyak", solution: "Jangan dibuang ke wastafel! Simpan dalam botol dan jual ke pengumpul biodiesel. Bisa juga digunakan sebagai lilin dengan menambahkan Stearic Acid", co2: 0.8 },

    // --- ELEKTRONIK & B3 (BAHAYA) ---
    { name: "baterai", type: "B3", category: "baterai", solution: "Bawa ke Dropbox E-Waste. Mengandung logam berat beracun.", co2: 1.0 },
    { name: "lampu bekas", type: "B3", category: "kaca/elektronik", solution: "Bungkus kertas agar tidak pecah, bawa ke pusat pengelolaan limbah B3.", co2: 0.8 },
    { name: "kabel rusak", type: "anorganik", category: "elektronik", solution: "Bawa ke tempat servis atau pengepul komponen elektronik.", co2: 0.5 },

    // --- RESIDU (SULIT DIOLAH) ---
    { name: "masker bekas", type: "residu", category: "medis", solution: "Gunting tali, semprot desinfektan, bungkus rapat sebelum dibuang.", co2: 0.4 },
    { name: "tisu bekas", type: "residu", category: "kertas", solution: "Langsung buang ke tempat sampah umum. Tidak bisa didaur ulang.", co2: 0.1 },
    { name: "pampers bekas", type: "residu", category: "popok", solution: "Buang kotoran ke toilet, bungkus rapat, lalu buang ke tong sampah residu.", co2: 0.5 },
    { name: "puntung rokok", type: "residu", category: "plastik/bahan kimia", solution: "Pastikan sudah padam sepenuhnya, buang ke tong sampah residu.", co2: 0.1 }
];

// Initialize Data
let totalItems = parseInt(localStorage.getItem('totalItems')) || 0;
let totalCO2 = parseFloat(localStorage.getItem('totalCO2')) || 0;

function updateCounters() {
    const itemEl = document.getElementById('totalItems');
    const co2El = document.getElementById('totalCO2');
    if (itemEl) itemEl.textContent = totalItems;
    if (co2El) co2El.textContent = totalCO2.toFixed(1);
}

// Navigasi Halaman dengan Animasi Smooth
window.showPage = function(pageName) {
    const pages = document.querySelectorAll('.page-content');
    pages.forEach(page => {
        page.classList.add('hidden');
        page.classList.remove('active');
    });

    const targetPage = document.getElementById('page-' + pageName);
    if (targetPage) {
        targetPage.classList.remove('hidden');
        setTimeout(() => targetPage.classList.add('active'), 10);
    }

    // Update warna tombol nav
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => btn.classList.replace('text-white', 'text-emerald-200'));
    const activeBtn = document.getElementById('nav-' + pageName);
    if (activeBtn) activeBtn.classList.replace('text-emerald-200', 'text-white');
};

// Fitur Cek Sampah
window.checkWaste = function() {
    const inputField = document.getElementById('wasteInput');
    const input = inputField.value.toLowerCase().trim();
    const resultSection = document.getElementById('resultSection');
    const resultContent = document.getElementById('resultContent');

    if (!input) return;

    const waste = wasteData.find(item => item.name === input);

    if (waste) {
        resultContent.innerHTML = `
            <div class="text-left space-y-2">
                <p><strong>Jenis:</strong> <span class="text-lime-300">${waste.type.toUpperCase()}</span></p>
                <p><strong>Solusi:</strong> ${waste.solution}</p>
                <p><strong>Dampak Lingkungan:</strong> -${waste.co2}kg CO2</p>
            </div>
        `;
        resultSection.classList.remove('hidden');
        
        // Update data
        totalItems++;
        totalCO2 += waste.co2;
        localStorage.setItem('totalItems', totalItems);
        localStorage.setItem('totalCO2', totalCO2);
        updateCounters();
        
        inputField.value = ""; // Bersihkan input setelah cari
    } else {
        resultContent.innerHTML = "<p class='text-red-300'>Data tidak ditemukan. Coba kata kunci lain.</p>";
        resultSection.classList.remove('hidden');
    }
}

// FITUR RESET
window.resetData = function() {
    if (confirm("Reset semua pencapaian?")) {
        totalItems = 0;
        totalCO2 = 0;
        localStorage.clear();
        updateCounters();
        document.getElementById('resultSection').classList.add('hidden');
        alert("Data telah dikosongkan.");
    }
}

// Jalankan saat startup
document.addEventListener('DOMContentLoaded', () => {
    updateCounters();
    window.showPage('home');

    // Menambahkan fungsi Enter pada Keyboard
    const inputField = document.getElementById('wasteInput');
    if (inputField) {
        inputField.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                checkWaste();
            }
        });
    }
});

// ... kode lama kamu (wasteData, updateCounters, dll) ...

// Tambahkan di paling bawah:

// --- FITUR AI CHATBOT ---
window.toggleChat = function() {
    const chatWin = document.getElementById('chat-window');
    // Jika sedang tersembunyi atau tidak ada style display, tampilkan sebagai flex
    if (chatWin.style.display === 'none' || chatWin.style.display === '') {
        chatWin.style.display = 'flex';
    } else {
        chatWin.style.display = 'none';
    }
};

window.sendChat = function() {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim().toLowerCase();
    if (!msg) return;

    appendMessage('user', input.value);
    input.value = '';

    // Simulasi AI berpikir sebentar
    setTimeout(() => {
        let response = "Maaf, aku belum paham itu. Coba tanya hal lain seperti 'cara olah kardus' atau 'apa itu B3'.";
        
        // Cari data sampah dari array wasteData yang sudah kamu buat sebelumnya
        const foundWaste = wasteData.find(item => msg.includes(item.name));
        
        if (msg.includes("halo") || msg.includes("hai") || msg.includes("p")) {
            response = "Halo! Saya asisten Resik-AI. Ada sampah yang ingin kamu tanyakan cara olahnya?";
        } else if (foundWaste) {
            response = `Untuk **${foundWaste.name}**, itu masuk kategori **${foundWaste.type}**. <br><br> Solusi: ${foundWaste.solution}`;
        } else if (msg.includes("organik")) {
            response = "Sampah organik adalah sampah dari makhluk hidup. Contohnya sisa sayur dan buah. Bagusnya diolah jadi kompos!";
        }

        appendMessage('bot', response);
    }, 600);
};

function appendMessage(sender, text) {
    const container = document.getElementById('chat-messages');
    if (!container) return;
    
    const div = document.createElement('div');
    div.className = `message ${sender}-msg`;
    div.innerHTML = text;
    container.appendChild(div);
    
    // Auto scroll ke bawah setiap ada pesan baru
    container.scrollTop = container.scrollHeight;
}

// Tambahkan listener agar bisa kirim pesan pakai tombol Enter di keyboard
document.addEventListener('DOMContentLoaded', () => {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendChat();
        });
    }
});