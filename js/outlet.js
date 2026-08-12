/**
 * HISANA FRIED CHICKEN - OUTLET LOCATOR SCRIPT
 * Manages store search by city/district, HTML5 Geolocation distance sorting, and Google Maps link generation.
 */

const HISANA_OUTLETS = [
  {
    id: 1,
    name: "Hisana Tebet Raya",
    city: "Jakarta",
    district: "Jakarta Selatan",
    address: "Jl. Tebet Raya No. 45B, Tebet Timur, Jakarta Selatan",
    hours: "08.00 - 22.00 WIB",
    phone: "(021) 8370-1234",
    lat: -6.2250,
    lng: 106.8550
  },
  {
    id: 2,
    name: "Hisana Dipatiukur",
    city: "Bandung",
    district: "Coblong",
    address: "Jl. Dipati Ukur No. 88, Lebakgede, Coblong, Kota Bandung",
    hours: "07.30 - 22.00 WIB",
    phone: "(022) 2501-889",
    lat: -6.8920,
    lng: 107.6160
  },
  {
    id: 3,
    name: "Hisana Rungkut Asri",
    city: "Surabaya",
    district: "Rungkut",
    address: "Jl. Raya Rungkut Asri No. 12, Rungkut Kidul, Surabaya",
    hours: "08.00 - 21.30 WIB",
    phone: "(031) 8704-567",
    lat: -7.3230,
    lng: 112.7780
  },
  {
    id: 4,
    name: "Hisana Margonda",
    city: "Depok",
    district: "Beji",
    address: "Jl. Margonda Raya No. 210, Kemirimuka, Beji, Depok",
    hours: "08.00 - 22.00 WIB",
    phone: "(021) 7720-998",
    lat: -6.3730,
    lng: 106.8310
  },
  {
    id: 5,
    name: "Hisana Gajah Mada",
    city: "Semarang",
    district: "Semarang Tengah",
    address: "Jl. Gajahmada No. 102, Kembangsari, Semarang Tengah",
    hours: "08.00 - 21.00 WIB",
    phone: "(024) 8415-321",
    lat: -6.9820,
    lng: 110.4220
  },
  {
    id: 6,
    name: "Hisana Kaliurang",
    city: "Yogyakarta",
    district: "Sleman",
    address: "Jl. Kaliurang KM 5.5 No. 18, Caturtunggal, Depok, Sleman",
    hours: "08.00 - 22.00 WIB",
    phone: "(0274) 589-771",
    lat: -7.7590,
    lng: 110.3810
  },
  {
    id: 7,
    name: "Hisana Medan Setiabudi",
    city: "Medan",
    district: "Medan Sunggal",
    address: "Jl. Dr. Mansyur No. 67, Tanjung Rejo, Medan Sunggal",
    hours: "08.00 - 22.00 WIB",
    phone: "(061) 8213-445",
    lat: 3.5680,
    lng: 98.6530
  },
  {
    id: 8,
    name: "Hisana Perintis Kemerdekaan",
    city: "Makassar",
    district: "Tamalanrea",
    address: "Jl. Perintis Kemerdekaan KM 10 No. 42, Tamalanrea, Makassar",
    hours: "08.00 - 22.00 WIB",
    phone: "(0411) 587-900",
    lat: -5.1320,
    lng: 119.4890
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initOutletLocator();
});

function initOutletLocator() {
  const container = document.getElementById('outlet-list-container');
  const citySelect = document.getElementById('outlet-city-select');
  const geoBtn = document.getElementById('outlet-geo-btn');
  const searchInput = document.getElementById('outlet-search-input');
  const statusMessage = document.getElementById('outlet-status-msg');

  if (!container) return;

  let currentCity = 'semua';
  let searchQuery = '';

  const renderOutlets = (outletsToRender) => {
    container.innerHTML = '';

    if (outletsToRender.length === 0) {
      container.innerHTML = `
        <div class="p-8 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-300 col-span-full">
          <span class="material-symbols-outlined text-4xl text-gray-400 mb-2">storefront</span>
          <p class="text-gray-600 font-bold">Outlet belum ditemukan di lokasi ini.</p>
          <p class="text-xs text-gray-400 mt-1">Coba pilih kota lain atau gunakan fitur Lokasi Saya.</p>
        </div>
      `;
      return;
    }

    outletsToRender.forEach(store => {
      const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.name + ' ' + store.address)}`;
      const distBadge = store.distanceKm !== undefined ? `
        <span class="bg-amber-100 text-amber-800 text-xs font-black px-2.5 py-0.5 rounded-full shrink-0">
          📍 ${store.distanceKm.toFixed(1)} km
        </span>
      ` : '';

      const card = document.createElement('div');
      card.className = "bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 flex flex-col justify-between";
      card.innerHTML = `
        <div>
          <div class="flex items-start justify-between gap-2 mb-2">
            <h4 class="font-heading font-extrabold text-lg text-h-dark">${store.name}</h4>
            ${distBadge}
          </div>
          <p class="text-xs text-gray-500 mb-3 flex items-start gap-1.5 leading-relaxed">
            <span class="material-symbols-outlined text-sm text-h-red shrink-0 mt-0.5">location_on</span>
            ${store.address}
          </p>
          <div class="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600 mb-4 bg-h-cream/70 p-2.5 rounded-xl">
            <span class="flex items-center gap-1 font-medium"><span class="material-symbols-outlined text-xs text-amber-600">schedule</span> ${store.hours}</span>
            <span class="flex items-center gap-1 font-medium"><span class="material-symbols-outlined text-xs text-amber-600">call</span> ${store.phone}</span>
          </div>
        </div>

        <a href="${gmapsUrl}" target="_blank" rel="noopener" class="w-full py-2.5 bg-h-cream hover:bg-h-red text-h-red hover:text-white rounded-xl font-bold text-xs transition flex items-center justify-center gap-1.5 shadow-sm">
          <span>Petunjuk Arah Google Maps</span>
          <span class="material-symbols-outlined text-sm">directions</span>
        </a>
      `;

      container.appendChild(card);
    });
  };

  const getFilteredOutlets = () => {
    return HISANA_OUTLETS.filter(store => {
      const matchCity = currentCity === 'semua' || store.city.toLowerCase() === currentCity.toLowerCase();
      const matchSearch = store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          store.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          store.city.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCity && matchSearch;
    });
  };

  // City dropdown filter handler
  if (citySelect) {
    citySelect.addEventListener('change', (e) => {
      currentCity = e.target.value;
      if (statusMessage) statusMessage.classList.add('hidden');
      renderOutlets(getFilteredOutlets());
    });
  }

  // Search input handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderOutlets(getFilteredOutlets());
    });
  }

  // HTML5 Geolocation API Handler
  if (geoBtn) {
    geoBtn.addEventListener('click', () => {
      if (!navigator.geolocation) {
        if (statusMessage) {
          statusMessage.textContent = "Browser Anda tidak mendukung Geolocation.";
          statusMessage.classList.remove('hidden', 'bg-green-100', 'text-green-800');
          statusMessage.classList.add('bg-red-100', 'text-red-800');
        }
        return;
      }

      geoBtn.disabled = true;
      geoBtn.innerHTML = `<span class="material-symbols-outlined animate-spin text-sm">progress_activity</span> Mendeteksi Lokasi...`;

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLat = position.coords.latitude;
          const userLng = position.coords.longitude;

          // Calculate distance using Haversine formula
          const outletsWithDist = HISANA_OUTLETS.map(store => {
            const dist = calculateHaversineDistance(userLat, userLng, store.lat, store.lng);
            return { ...store, distanceKm: dist };
          });

          // Sort nearest first
          outletsWithDist.sort((a, b) => a.distanceKm - b.distanceKm);

          geoBtn.disabled = false;
          geoBtn.innerHTML = `<span class="material-symbols-outlined text-sm">my_location</span> Lokasi Terdeteksi`;

          if (statusMessage) {
            statusMessage.textContent = `Menampilkan outlet terdekat dari koordinat Anda (${userLat.toFixed(2)}, ${userLng.toFixed(2)})`;
            statusMessage.classList.remove('hidden', 'bg-red-100', 'text-red-800');
            statusMessage.classList.add('bg-green-100', 'text-green-800');
          }

          renderOutlets(outletsWithDist);
        },
        (error) => {
          geoBtn.disabled = false;
          geoBtn.innerHTML = `<span class="material-symbols-outlined text-sm">my_location</span> Gunakan Lokasi Saya`;

          if (statusMessage) {
            statusMessage.textContent = "Gagal mendeteksi lokasi (Izin ditolak/Offline). Silakan pilih kota manual.";
            statusMessage.classList.remove('hidden', 'bg-green-100', 'text-green-800');
            statusMessage.classList.add('bg-amber-100', 'text-amber-800');
          }
        },
        { timeout: 8000, maximumAge: 60000 }
      );
    });
  }

  // Initial render
  renderOutlets(getFilteredOutlets());
}

// Haversine distance formula in KM
function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in KM
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
