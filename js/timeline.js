/**
 * HISANA FRIED CHICKEN - BRAND STORY TIMELINE SCRIPT
 * Interactive milestone selection with automatic line animation & image preview updates.
 */

const HISANA_MILESTONES = [
  {
    year: "2005",
    title: "Awal Perjalanan Kaki Lima",
    description: "Hisana didirikan pertama kali oleh H. Tatang Sutisna berkonsep gerobak sederhana di Jakarta. Misi utama: menghadirkan ayam crispy Halal, lezat, dan terjangkau untuk seluruh lapisan masyarakat.",
    highlight: "1 Gerobak Pertama",
    image: "assets/images/crispy_combo.png"
  },
  {
    year: "2010",
    title: "Ekspansi & Kemitraan Lokal",
    description: "Mulai memperluas jaringan ke berbagai kota di Jawa Barat & Jabodetabek. Membuka sistem outlet take-away modern dengan standar kebersihan dan kualitas rasa yang konsisten.",
    highlight: "100+ Outlet Terbuka",
    image: "assets/images/outlet_storefront.png"
  },
  {
    year: "2020",
    title: "Standarisasi & Inovasi Menu",
    description: "Bertransformasi menjadi salah satu jaringan restoran fast-food lokal terbesar. Memperoleh Sertifikasi Halal MUI Nasional penuh dan meluncurkan varian menu favorit baru.",
    highlight: "400+ Jaringan Outlet",
    image: "assets/images/spicy_wings.png"
  },
  {
    year: "NOW",
    title: "630+ Outlet di Seluruh Indonesia",
    description: "Kini Hisana hadir di lebih dari 15 Provinsi di Indonesia dengan lebih dari 630 outlet aktif. Menjadi kebanggaan brand fast food asli buatan anak bangsa Indonesia.",
    highlight: "630+ Outlets Nationwide",
    image: "assets/images/hero_chicken.png"
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initTimeline();
});

function initTimeline() {
  const nodeBtns = document.querySelectorAll('.timeline-node-btn');
  const yearTitle = document.getElementById('timeline-year-title');
  const stepTitle = document.getElementById('timeline-step-title');
  const stepDesc = document.getElementById('timeline-step-desc');
  const stepHighlight = document.getElementById('timeline-step-highlight');
  const stepImage = document.getElementById('timeline-step-image');
  const lineProgress = document.getElementById('timeline-progress');

  if (!nodeBtns.length) return;

  const setActiveStep = (index) => {
    const data = HISANA_MILESTONES[index];
    if (!data) return;

    // Update node styles
    nodeBtns.forEach((btn, i) => {
      if (i === index) {
        btn.classList.remove('bg-white', 'text-gray-500', 'border-gray-300');
        btn.classList.add('bg-h-red', 'text-white', 'border-h-red', 'scale-110', 'shadow-lg');
      } else if (i < index) {
        btn.classList.remove('bg-white', 'text-gray-500', 'border-gray-300', 'scale-110', 'shadow-lg');
        btn.classList.add('bg-h-yellow', 'text-h-dark', 'border-h-yellow');
      } else {
        btn.classList.remove('bg-h-red', 'text-white', 'border-h-red', 'bg-h-yellow', 'text-h-dark', 'border-h-yellow', 'scale-110', 'shadow-lg');
        btn.classList.add('bg-white', 'text-gray-500', 'border-gray-300');
      }
    });

    // Update progress bar length
    if (lineProgress) {
      const percentage = (index / (HISANA_MILESTONES.length - 1)) * 100;
      lineProgress.style.width = `${percentage}%`;
    }

    // Update content with subtle fade
    const contentBox = document.getElementById('timeline-content-box');
    if (contentBox) {
      contentBox.style.opacity = '0';
      contentBox.style.transform = 'translateY(10px)';
      contentBox.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

      setTimeout(() => {
        if (yearTitle) yearTitle.textContent = data.year;
        if (stepTitle) stepTitle.textContent = data.title;
        if (stepDesc) stepDesc.textContent = data.description;
        if (stepHighlight) stepHighlight.textContent = data.highlight;
        if (stepImage) stepImage.src = data.image;

        contentBox.style.opacity = '1';
        contentBox.style.transform = 'translateY(0)';
      }, 150);
    }
  };

  // Add click handlers
  nodeBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => setActiveStep(index));
  });

  // Default active step
  setActiveStep(0);
}
