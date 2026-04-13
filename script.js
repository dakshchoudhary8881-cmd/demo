// ── Navbar scroll ──
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
});

// ── Mobile menu ──
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  mobileMenu.classList.toggle("open");
  document.body.style.overflow = mobileMenu.classList.contains("open")
    ? "hidden"
    : "";
});

function closeMenu() {
  hamburger.classList.remove("open");
  mobileMenu.classList.remove("open");
  document.body.style.overflow = "";
}

// ── Hero Slider ──
const totalSlides = 4;
let currentSlide = 0;
let sliderTimer;

const heroSlides = document.getElementById("heroSlides");
const dotsContainer = document.getElementById("sliderDots");
const progressBar = document.getElementById("heroProgress");

// Create dots
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("button");
  dot.className = "slider-dot" + (i === 0 ? " active" : "");
  dot.addEventListener("click", () => goToSlide(i));
  dotsContainer.appendChild(dot);
}

function updateSlider() {
  heroSlides.style.transform = `translateX(-${currentSlide * 25}%)`;
  document.querySelectorAll(".slider-dot").forEach((d, i) => {
    d.classList.toggle("active", i === currentSlide);
  });
  // Reset progress animation
  progressBar.style.animation = "none";
  void progressBar.offsetWidth;
  progressBar.style.animation = "progress 5s linear infinite";
}

function goToSlide(n) {
  currentSlide = (n + totalSlides) % totalSlides;
  updateSlider();
  resetTimer();
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}
function prevSlide() {
  goToSlide(currentSlide - 1);
}

document.getElementById("nextSlide").addEventListener("click", nextSlide);
document.getElementById("prevSlide").addEventListener("click", prevSlide);

function resetTimer() {
  clearInterval(sliderTimer);
  sliderTimer = setInterval(nextSlide, 5000);
}

resetTimer();

// Touch swipe for hero
let touchStartX = 0;
document.getElementById("hero").addEventListener("touchstart", (e) => {
  touchStartX = e.touches[0].clientX;
});
document.getElementById("hero").addEventListener("touchend", (e) => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) diff > 0 ? nextSlide() : prevSlide();
});

// ── Menu Tabs ──
document.querySelectorAll(".menu-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const tabName = tab.dataset.tab;
    document
      .querySelectorAll(".menu-tab")
      .forEach((t) => t.classList.remove("active"));
    document
      .querySelectorAll(".menu-category")
      .forEach((c) => c.classList.remove("active"));
    tab.classList.add("active");
    document
      .querySelector(`[data-category="${tabName}"]`)
      .classList.add("active");
  });
});

// ── Gallery Lightbox ──
const galleryImages = [
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200&q=90",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=90",
  "https://images.unsplash.com/photo-1534040385115-33dcb3acba5b?w=1200&q=90",
  "https://images.unsplash.com/photo-1481833761820-0509d3217039?w=1200&q=90",
  "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=1200&q=90",
  "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=1200&q=90",
  "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1200&q=90",
  "https://images.unsplash.com/photo-1572441713132-51c75654db73?w=1200&q=90",
];

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
let lightboxIndex = 0;

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    lightboxIndex = parseInt(item.dataset.index);
    lightboxImg.src = galleryImages[lightboxIndex];
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  });
});

document
  .getElementById("lightboxClose")
  .addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.getElementById("lightboxPrev").addEventListener("click", () => {
  lightboxIndex =
    (lightboxIndex - 1 + galleryImages.length) % galleryImages.length;
  lightboxImg.src = galleryImages[lightboxIndex];
});

document.getElementById("lightboxNext").addEventListener("click", () => {
  lightboxIndex = (lightboxIndex + 1) % galleryImages.length;
  lightboxImg.src = galleryImages[lightboxIndex];
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") document.getElementById("lightboxPrev").click();
  if (e.key === "ArrowRight") document.getElementById("lightboxNext").click();
});

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}

// ── Reviews auto-scroll ──
const track = document.getElementById("reviewsTrack");
let autoScroll = setInterval(() => {
  if (track) {
    track.scrollLeft += 1;
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth) {
      track.scrollLeft = 0;
    }
  }
}, 50);

track.addEventListener("mouseenter", () => clearInterval(autoScroll));
track.addEventListener("mouseleave", () => {
  autoScroll = setInterval(() => {
    if (track) {
      track.scrollLeft += 1;
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth)
        track.scrollLeft = 0;
    }
  }, 50);
});

// ── Form Submit ──
function submitForm() {
  const name = document.getElementById("f-name").value;
  const phone = document.getElementById("f-phone").value;
  const email = document.getElementById("f-email").value;
  if (!name || !phone || !email) {
    alert("Please fill in Name, Phone and Email.");
    return;
  }
  document.getElementById("formSuccess").style.display = "block";
  setTimeout(() => {
    document.getElementById("formSuccess").style.display = "none";
  }, 5000);
}

// ── Scroll Reveal ──
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));
