/**
 * HISANA FRIED CHICKEN - MENU INTERACTIVE SCRIPT
 * Food menu database, category filter tabs, search filter, product card rendering & modal detail.
 */

const HISANA_MENU = [
  {
    id: 1,
    name: "Crispy Bucket Combo (5 Pcs)",
    category: "ayam",
    price: "Rp 68.000",
    rating: 4.9,
    description: "5 potong ayam crispy Hisana (campur Dada/Paha) renyah gurih hingga ke tulang dengan bumbu rempah pilihan.",
    image: "assets/images/hero_chicken.png",
    badge: "Best Seller",
    spicy: false,
    calories: "920 kcal"
  },
  {
    id: 2,
    name: "Paket Hemat Dada + Nasi",
    category: "paket",
    price: "Rp 22.000",
    rating: 4.8,
    description: "1 potong Ayam Dada Crispy + Nasi Hangat pulen + Sambal khas Hisana. Kenyang dan pas di kantong!",
    image: "assets/images/crispy_combo.png",
    badge: "Favorit",
    spicy: true,
    calories: "550 kcal"
  },
  {
    id: 3,
    name: "Hisana Crispy Burger",
    category: "burger",
    price: "Rp 18.500",
    rating: 4.7,
    description: "Fillet ayam crispy tebal disajikan dalam roti wijen empuk dengan saus spicy mayo & keju lumer.",
    image: "assets/images/crispy_burger.png",
    badge: "Baru",
    spicy: true,
    calories: "410 kcal"
  },
  {
    id: 4,
    name: "Spicy Wings Hot Bucket",
    category: "ayam",
    price: "Rp 34.000",
    rating: 4.9,
    description: "Sayap ayam crispy super renyah dibalut taburan bumbu pedas membara yang bikin nagih.",
    image: "assets/images/spicy_wings.png",
    badge: "Spicy Hot",
    spicy: true,
    calories: "620 kcal"
  },
  {
    id: 5,
    name: "Paket Combo Familia 4 Porsi",
    category: "paket",
    price: "Rp 98.000",
    rating: 5.0,
    description: "4 Potong Ayam Crispy + 4 Nasi Hangat + 4 Es Teh Segar. Solusi makan kenyang hemat bersama keluarga.",
    image: "assets/images/hero_chicken.png",
    badge: "Hemat 20%",
    spicy: false,
    calories: "1850 kcal"
  },
  {
    id: 6,
    name: "Kulit Ayam Crispy Gold",
    category: "snack",
    price: "Rp 14.000",
    rating: 4.9,
    description: "Kulit ayam goreng ekstra renyah dengan taburan rempah khas. Super gurih buat camilan!",
    image: "assets/images/spicy_wings.png",
    badge: "Favorit Snack",
    spicy: false,
    calories: "380 kcal"
  },
  {
    id: 7,
    name: "Crispy French Fries",
    category: "snack",
    price: "Rp 13.000",
    rating: 4.6,
    description: "Kentang goreng dipotong tebal dan digoreng crispy keemasan disajikan hangat dengan saus sambal.",
    image: "assets/images/crispy_burger.png",
    badge: "",
    spicy: false,
    calories: "290 kcal"
  },
  {
    id: 8,
    name: "Es Teh Manis Segar Jumbo",
    category: "minuman",
    price: "Rp 6.000",
    rating: 4.8,
    description: "Seduhan teh melati alami disajikan dingin manis menyegarkan, pas melengkapi hidangan gurih Hisana.",
    image: "assets/images/crispy_combo.png",
    badge: "Segar",
    spicy: false,
    calories: "110 kcal"
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initMenu();
});

function initMenu() {
  const container = document.getElementById('menu-grid');
  const tabs = document.querySelectorAll('.menu-tab-btn');
  const searchInput = document.getElementById('menu-search-input');

  if (!container) return;

  let currentCategory = 'semua';
  let searchQuery = '';

  const renderMenu = () => {
    container.innerHTML = '';

    const filtered = HISANA_MENU.filter(item => {
      const matchCat = currentCategory === 'semua' || item.category === currentCategory;
      const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="col-span-full text-center py-12">
          <span class="material-symbols-outlined text-5xl text-gray-400 mb-2">search_off</span>
          <p class="text-gray-500 font-medium">Menu tidak ditemukan untuk kata kunci ini.</p>
          <button id="reset-menu-filter" class="mt-4 px-4 py-2 bg-h-red text-white font-semibold rounded-full hover:bg-red-700 transition">Lihat Semua Menu</button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-menu-filter');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          currentCategory = 'semua';
          searchQuery = '';
          if (searchInput) searchInput.value = '';
          tabs.forEach(t => t.classList.remove('bg-h-red', 'text-white'));
          tabs[0].classList.add('bg-h-red', 'text-white');
          renderMenu();
        });
      }
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement('div');
      card.className = "bg-white rounded-3xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-orange-100/80 flex flex-col justify-between group";
      
      const badgeHTML = item.badge ? `
        <span class="absolute top-4 left-4 z-10 bg-h-yellow text-h-dark text-xs font-extrabold px-3 py-1 rounded-full shadow-sm">
          ${item.badge}
        </span>
      ` : '';

      card.innerHTML = `
        <div class="relative overflow-hidden rounded-2xl bg-orange-50/60 mb-4 h-48 flex items-center justify-center">
          ${badgeHTML}
          <img src="${item.image}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover transform group-hover:scale-108 transition-transform duration-500">
          <div class="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm text-amber-600">
            <span class="material-symbols-outlined text-sm text-amber-500 fill-current">star</span>
            ${item.rating}
          </div>
        </div>

        <div class="flex-grow">
          <div class="flex items-center justify-between gap-2 mb-1">
            <h3 class="font-heading font-extrabold text-lg text-h-dark group-hover:text-h-red transition-colors line-clamp-1">${item.name}</h3>
            ${item.spicy ? '<span class="text-xs bg-red-100 text-red-600 font-bold px-2 py-0.5 rounded-full shrink-0">🌶️ Pedas</span>' : ''}
          </div>
          <p class="text-gray-500 text-xs line-clamp-2 leading-relaxed mb-4">${item.description}</p>
        </div>

        <div class="pt-3 border-t border-gray-100 flex items-center justify-between mt-auto">
          <div>
            <span class="text-xs text-gray-400 font-medium block">Harga</span>
            <span class="font-heading font-extrabold text-xl text-h-red">${item.price}</span>
          </div>
          <button onclick="openMenuDetailModal(${item.id})" class="px-4 py-2 bg-h-cream hover:bg-h-red text-h-red hover:text-white rounded-full text-xs font-extrabold transition-all duration-200 flex items-center gap-1 shadow-sm">
            <span>Detail</span>
            <span class="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      `;

      container.appendChild(card);
    });
  };

  // Filter tabs listeners
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('bg-h-red', 'text-white', 'shadow-md');
        t.classList.add('bg-white', 'text-h-dark', 'hover:bg-orange-50');
      });
      tab.classList.remove('bg-white', 'text-h-dark', 'hover:bg-orange-50');
      tab.classList.add('bg-h-red', 'text-white', 'shadow-md');

      currentCategory = tab.getAttribute('data-category');
      renderMenu();
    });
  });

  // Search input listener
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderMenu();
    });
  }

  // Initial render
  renderMenu();
}

// Open detail modal for product
window.openMenuDetailModal = function(id) {
  const item = HISANA_MENU.find(m => m.id === id);
  if (!item) return;

  const modal = document.getElementById('menu-detail-modal');
  const modalContent = document.getElementById('menu-detail-content');

  if (!modal || !modalContent) return;

  modalContent.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
      <div class="relative rounded-2xl overflow-hidden bg-orange-50 h-64 md:h-80 shadow-inner">
        <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
        ${item.badge ? `<span class="absolute top-4 left-4 bg-h-yellow text-h-dark text-xs font-black px-3 py-1 rounded-full shadow">${item.badge}</span>` : ''}
      </div>
      <div>
        <div class="flex items-center gap-2 mb-2">
          <span class="px-3 py-1 bg-red-100 text-h-red text-xs font-bold rounded-full uppercase tracking-wider">${item.category}</span>
          <span class="text-xs text-gray-500 font-semibold">• ${item.calories}</span>
        </div>
        <h2 class="font-heading font-black text-2xl md:text-3xl text-h-dark mb-2">${item.name}</h2>
        <div class="flex items-center gap-1 text-amber-500 mb-4 font-bold text-sm">
          <span class="material-symbols-outlined text-lg fill-current">star</span>
          <span>${item.rating} / 5.0</span>
          <span class="text-gray-400 font-normal ml-2">(1,200+ ulasan suka)</span>
        </div>
        <p class="text-gray-600 text-sm leading-relaxed mb-6">${item.description}</p>
        <div class="bg-h-cream p-4 rounded-2xl flex items-center justify-between mb-6">
          <div>
            <span class="text-xs text-gray-500 font-medium block">Harga Promo Outlet</span>
            <span class="font-heading font-black text-2xl text-h-red">${item.price}</span>
          </div>
          <span class="text-xs bg-green-100 text-green-700 font-bold px-3 py-1 rounded-full">✓ Ready di Outlet</span>
        </div>
        <div class="flex gap-3">
          <a href="#outlet" onclick="closeMenuDetailModal()" class="flex-1 text-center py-3 bg-h-red hover:bg-red-700 text-white font-extrabold rounded-xl transition shadow-md">
            📍 Cari Outlet Terdekat
          </a>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
};

window.closeMenuDetailModal = function() {
  const modal = document.getElementById('menu-detail-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
};
