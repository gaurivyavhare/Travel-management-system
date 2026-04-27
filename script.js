/* ============================================================
   TRAVEL MANAGEMENT SYSTEM — script.js
   ============================================================ */

/* ============================================================
   1. PACKAGES DATA
   ============================================================ */
const packages = [
  {
    id: 1, title: "Santorini Sunset Escape", destination: "Greece", region: "europe",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80",
    price: 1850, duration: "7 Days / 6 Nights", groupSize: "2–12", rating: 4.9, reviews: 328,
    badge: "Best Seller",
    description: "Iconic blue domes, volcanic beaches, and world-class sunsets. Includes cave hotel stay and private catamaran tour.",
    highlights: ["Oia sunset viewpoint","Wine tasting in Pyrgos","Akrotiri excavations","Private catamaran"]
  },
  {
    id: 2, title: "Bali Spiritual Retreat", destination: "Bali", region: "asia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80",
    price: 1290, duration: "10 Days / 9 Nights", groupSize: "2–8", rating: 4.8, reviews: 512,
    badge: "Popular",
    description: "Lush rice terraces, ancient temples, and healing wellness rituals in the Island of Gods.",
    highlights: ["Ubud rice terraces","Mount Batur sunrise","Tanah Lot temple","Spa & yoga retreat"]
  },
  {
    id: 3, title: "Moroccan Desert Adventure", destination: "Morocco", region: "africa",
    image: "https://images.unsplash.com/photo-1489493585363-d69421e0edd3?w=600&q=80",
    price: 1120, duration: "8 Days / 7 Nights", groupSize: "4–16", rating: 4.7, reviews: 241,
    badge: "Adventure",
    description: "Meander through the golden Sahara, stay in luxury desert camps, and lose yourself in medina souks.",
    highlights: ["Sahara camel trek","Luxury desert camp","Fes medina tour","Atlas Mountain drive"]
  },
  {
    id: 4, title: "Kyoto Cherry Blossom Tour", destination: "Japan", region: "asia",
    image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80",
    price: 2340, duration: "12 Days / 11 Nights", groupSize: "2–10", rating: 5.0, reviews: 189,
    badge: "Premium",
    description: "Walk ancient geisha districts, meditate in Zen gardens, and witness the magical sakura bloom.",
    highlights: ["Arashiyama bamboo","Fushimi Inari","Tea ceremony","Nara deer park"]
  },
  {
    id: 5, title: "Patagonia Explorer", destination: "Argentina", region: "americas",
    image: "https://images.unsplash.com/photo-1590004953392-5aba2e72269a?w=600&q=80",
    price: 2680, duration: "14 Days / 13 Nights", groupSize: "4–12", rating: 4.9, reviews: 97,
    badge: "Adventure",
    description: "Trek through the raw wilderness of Torres del Paine, glaciers, and pristine Andean lakes.",
    highlights: ["Torres del Paine trek","Perito Moreno glacier","Ushuaia boat cruise","Gaucho ranch"]
  },
  {
    id: 6, title: "Maldives Overwater Paradise", destination: "Maldives", region: "asia",
    image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&q=80",
    price: 3200, duration: "6 Days / 5 Nights", groupSize: "2–4", rating: 5.0, reviews: 415,
    badge: "Luxury",
    description: "Stay in an overwater bungalow above crystal-clear lagoons. Snorkel with manta rays and dolphins.",
    highlights: ["Overwater villa","Sunset dolphin cruise","Reef snorkeling","Private beach dinner"]
  },
  {
    id: 7, title: "Iceland Northern Lights", destination: "Iceland", region: "europe",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&q=80",
    price: 2190, duration: "8 Days / 7 Nights", groupSize: "2–14", rating: 4.8, reviews: 263,
    badge: "Seasonal",
    description: "Chase the aurora borealis, soak in geothermal hot springs, and marvel at volcanic landscapes.",
    highlights: ["Aurora chasing tour","Blue Lagoon spa","Golden Circle","Glacier hike"]
  },
  {
    id: 8, title: "Safari Kenya & Tanzania", destination: "Kenya", region: "africa",
    image: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=600&q=80",
    price: 3850, duration: "10 Days / 9 Nights", groupSize: "4–8", rating: 4.9, reviews: 176,
    badge: "Wildlife",
    description: "Witness the Great Wildebeest Migration and the Big Five in Masai Mara and Serengeti.",
    highlights: ["Great Migration","Masai Mara safari","Ngorongoro Crater","Maasai village visit"]
  },
  {
    id: 9, title: "Amalfi Coast Drive", destination: "Italy", region: "europe",
    image: "https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?w=600&q=80",
    price: 1750, duration: "9 Days / 8 Nights", groupSize: "2–10", rating: 4.7, reviews: 344,
    badge: "Romantic",
    description: "Wind along breathtaking coastal cliffs, explore colorful fishing villages, and taste true Italian cuisine.",
    highlights: ["Positano village","Ravello gardens","Pompeii ruins","Limoncello tasting"]
  }
];

/* ============================================================
   2. UTILITY FUNCTIONS
   ============================================================ */
function generateRef() {
  return 'TMS-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2,6).toUpperCase();
}
function formatPrice(n) { return '$' + Number(n).toLocaleString(); }

function showToast(message, type = 'info') {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const icons = { success:'✅', error:'❌', info:'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

function getBookings()       { return JSON.parse(localStorage.getItem('tms_bookings') || '[]'); }
function saveBookings(data)  { localStorage.setItem('tms_bookings', JSON.stringify(data)); }
function getFavorites()      { return JSON.parse(localStorage.getItem('tms_favorites') || '[]'); }

function toggleFavorite(id) {
  let favs = getFavorites();
  if (favs.includes(id)) { favs = favs.filter(f => f !== id); showToast('Removed from favorites', 'info'); }
  else                   { favs.push(id); showToast('Added to favorites ❤️', 'success'); }
  localStorage.setItem('tms_favorites', JSON.stringify(favs));
  return favs;
}

function getPackageById(id) { return packages.find(p => p.id === Number(id)); }

function renderStars(rating) {
  const full = Math.floor(rating), half = rating % 1 >= 0.5;
  let s = '';
  for (let i = 0; i < full; i++) s += '★';
  if (half) s += '½';
  return `<span style="color:#f59e0b;font-size:.85rem;">${s}</span> <span style="color:var(--text-muted);font-size:.8rem;">(${rating})</span>`;
}

/* ============================================================
   3. NAVIGATION
   ============================================================ */
function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const links  = document.querySelector('.nav-links');
  if (toggle && links) toggle.addEventListener('click', () => links.classList.toggle('open'));
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
}

/* ============================================================
   4. PACKAGE CARD RENDERER
   ============================================================ */
function renderPackageCard(pkg) {
  const isFav = getFavorites().includes(pkg.id);
  return `
    <article class="pkg-card fade-in">
      <div class="pkg-img-wrap">
        <img src="${pkg.image}" alt="${pkg.title}" loading="lazy">
        <span class="pkg-badge">${pkg.badge}</span>
        <button class="pkg-fav-btn ${isFav ? 'active' : ''}" onclick="handleFavorite(${pkg.id}, this)" title="Favorite">
          ${isFav ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="pkg-body">
        <p class="pkg-location">📍 ${pkg.destination}</p>
        <h3 class="pkg-title">${pkg.title}</h3>
        <div class="pkg-meta">
          <span>🕐 ${pkg.duration}</span>
          <span>👥 ${pkg.groupSize}</span>
          <span>${renderStars(pkg.rating)}</span>
        </div>
        <p class="pkg-desc">${pkg.description}</p>
        <div class="pkg-footer">
          <div class="pkg-price">
            <div class="per">From</div>
            <div class="amt">${formatPrice(pkg.price)} <span>/ person</span></div>
          </div>
          <a href="booking.html?id=${pkg.id}" class="btn btn-primary">Book Now →</a>
        </div>
      </div>
    </article>`;
}

function handleFavorite(id, btn) {
  const favs = toggleFavorite(id);
  const isFav = favs.includes(id);
  btn.innerHTML = isFav ? '❤️' : '🤍';
  btn.classList.toggle('active', isFav);
  if (typeof renderFavoritesWidget === 'function') renderFavoritesWidget();
}

/* ============================================================
   5. HOME PAGE
   ============================================================ */
function initHomePage() {
  const grid = document.getElementById('featuredGrid');
  if (grid) grid.innerHTML = packages.slice(0, 3).map(p => renderPackageCard(p)).join('');

  const heroForm = document.getElementById('heroSearchForm');
  if (heroForm) {
    heroForm.addEventListener('submit', e => {
      e.preventDefault();
      const params = new URLSearchParams();
      const dest = document.getElementById('heroDestination').value.trim();
      if (dest) params.set('dest', dest);
      window.location.href = `packages.html?${params.toString()}`;
    });
  }

  const newsForm = document.getElementById('newsletterForm');
  if (newsForm) {
    newsForm.addEventListener('submit', e => {
      e.preventDefault();
      showToast('🎉 Subscribed! Check your inbox.', 'success');
      newsForm.reset();
    });
  }
}

/* ============================================================
   6. PACKAGES PAGE
   ============================================================ */
function initPackagesPage() {
  const grid      = document.getElementById('packagesGrid');
  const searchIn  = document.getElementById('pkgSearch');
  const regionSel = document.getElementById('pkgRegion');
  const sortSel   = document.getElementById('pkgSort');
  const countLbl  = document.getElementById('resultsCount');
  if (!grid) return;

  // Pre-fill from URL
  const urlDest = new URLSearchParams(window.location.search).get('dest');
  if (urlDest && searchIn) searchIn.value = urlDest;

  function filterAndRender() {
    const q      = searchIn ? searchIn.value.toLowerCase().trim() : '';
    const region = regionSel ? regionSel.value : '';
    const sort   = sortSel ? sortSel.value : '';

    let filtered = packages.filter(p => {
      const matchQ = !q || p.title.toLowerCase().includes(q) || p.destination.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      const matchR = !region || p.region === region;
      return matchQ && matchR;
    });

    if (sort === 'price-asc')  filtered.sort((a,b) => a.price - b.price);
    if (sort === 'price-desc') filtered.sort((a,b) => b.price - a.price);
    if (sort === 'rating')     filtered.sort((a,b) => b.rating - a.rating);

    grid.innerHTML = filtered.length
      ? filtered.map(p => renderPackageCard(p)).join('')
      : `<div class="empty-state" style="grid-column:1/-1">
           <div class="empty-icon">🔍</div>
           <h3>No packages found</h3>
           <p>Try adjusting your search or filters.</p>
         </div>`;
    if (countLbl) countLbl.textContent = `${filtered.length} package${filtered.length !== 1 ? 's' : ''} found`;
  }

  if (searchIn)  searchIn.addEventListener('input', filterAndRender);
  if (regionSel) regionSel.addEventListener('change', filterAndRender);
  if (sortSel)   sortSel.addEventListener('change', filterAndRender);
  filterAndRender();
}

/* ============================================================
   7. BOOKING PAGE
   ============================================================ */
function initBookingPage() {
  const pkg = getPackageById(new URLSearchParams(window.location.search).get('id'));
  if (!pkg) {
    const main = document.getElementById('bookingMain');
    if (main) main.innerHTML = `<div class="empty-state" style="padding:120px 0"><div class="empty-icon">⚠️</div><h3>Package not found</h3><p><a href="packages.html" style="color:var(--terra)">Browse packages</a></p></div>`;
    return;
  }

  // Populate summary
  document.getElementById('summaryImg').src              = pkg.image;
  document.getElementById('summaryTitle').textContent    = pkg.title;
  document.getElementById('summaryLoc').textContent      = `📍 ${pkg.destination}`;
  document.getElementById('summaryDuration').textContent = pkg.duration;
  document.getElementById('summaryGroup').textContent    = pkg.groupSize;
  document.getElementById('summaryPriceBase').textContent = formatPrice(pkg.price) + '/person';

  // Live price calculator
  const travelersInput = document.getElementById('numTravelers');
  const totalEl        = document.getElementById('summaryTotal');
  const totalPriceEl   = document.getElementById('totalPriceDisplay');

  function updatePrice() {
    const n = Math.max(1, parseInt(travelersInput.value) || 1);
    const total = pkg.price * n;
    if (totalEl) totalEl.textContent = formatPrice(total);
    if (totalPriceEl) totalPriceEl.textContent = formatPrice(total);
  }
  if (travelersInput) { travelersInput.addEventListener('input', updatePrice); updatePrice(); }

  // Validation
  const form = document.getElementById('bookingForm');
  if (!form) return;

  function validateField(group, input) {
    const val  = input.value.trim();
    const type = input.type;
    const name = input.name;
    let valid  = true, msg = '';

    if (!val) { valid = false; msg = 'This field is required.'; }
    else if (type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) { valid = false; msg = 'Enter a valid email.'; }
    else if (type === 'tel'   && !/^[\d\s+\-()]{7,15}$/.test(val))         { valid = false; msg = 'Enter a valid phone number.'; }
    else if (name === 'travelDate') {
      const today = new Date(); today.setHours(0,0,0,0);
      if (new Date(val) < today) { valid = false; msg = 'Date must be in the future.'; }
    }

    group.classList.toggle('invalid', !valid);
    const errEl = group.querySelector('.error-msg');
    if (errEl) errEl.textContent = msg;
    return valid;
  }

  form.querySelectorAll('input, select').forEach(input => {
    const group = input.closest('.form-group');
    if (!group) return;
    input.addEventListener('blur', () => validateField(group, input));
    input.addEventListener('input', () => { if (group.classList.contains('invalid')) validateField(group, input); });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let allValid = true;
    form.querySelectorAll('input, select').forEach(input => {
      const group = input.closest('.form-group');
      if (group && !validateField(group, input)) allValid = false;
    });
    if (!allValid) { showToast('Please fix the errors above.', 'error'); return; }

    const n = parseInt(travelersInput.value) || 1;
    const booking = {
      id: generateRef(), packageId: pkg.id, packageName: pkg.title,
      destination: pkg.destination, image: pkg.image,
      price: pkg.price * n, pricePerPerson: pkg.price, travelers: n,
      duration: pkg.duration, name: form.fullName.value.trim(),
      email: form.email.value.trim(), phone: form.phone.value.trim(),
      travelDate: form.travelDate.value, roomType: form.roomType.value,
      requests: form.requests ? form.requests.value.trim() : '',
      bookedAt: new Date().toISOString(), status: 'Confirmed'
    };

    const bookings = getBookings();
    bookings.unshift(booking);
    saveBookings(bookings);
    showConfirmationModal(booking);
  });
}

function showConfirmationModal(booking) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal-box">
      <div class="modal-icon">🎉</div>
      <h2>Booking Confirmed!</h2>
      <p>Thank you, <strong>${booking.name}</strong>! Your trip to <strong>${booking.destination}</strong> is all set.</p>
      <div class="modal-ref">Reference: <strong>${booking.id}</strong></div>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
        <a href="bookings.html" class="btn btn-primary">View My Bookings</a>
        <a href="packages.html" class="btn btn-outline">Explore More</a>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
}

/* ============================================================
   8. MY BOOKINGS PAGE
   ============================================================ */
function initBookingsPage() {
  if (!document.getElementById('bookingsList')) return;
  renderBookingsList();
  renderFavoritesWidget();
}

function renderBookingsList() {
  const list     = document.getElementById('bookingsList');
  if (!list) return;
  const bookings = getBookings();
  if (!bookings.length) {
    list.innerHTML = `<div class="empty-state"><div class="empty-icon">🧳</div><h3>No bookings yet</h3><p>You haven't booked any trips yet.</p><a href="packages.html" class="btn btn-primary" style="margin-top:20px">Browse Packages</a></div>`;
    return;
  }
  list.innerHTML = bookings.map(b => `
    <div class="booking-card" id="booking-${b.id}">
      <img class="booking-img" src="${b.image}" alt="${b.packageName}">
      <div class="booking-info">
        <span class="booking-status">✓ ${b.status}</span>
        <h3>${b.packageName}</h3>
        <p class="dest">📍 ${b.destination}</p>
        <div class="booking-details">
          <span>📅 ${new Date(b.travelDate).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</span>
          <span>👥 ${b.travelers} traveler${b.travelers > 1 ? 's' : ''}</span>
          <span>🕐 ${b.duration}</span>
          <span>🛏️ ${b.roomType || 'Standard'}</span>
        </div>
        <div style="margin-top:10px;font-size:.78rem;color:var(--text-muted)">
          Ref: <strong>${b.id}</strong> &nbsp;|&nbsp; Booked: ${new Date(b.bookedAt).toLocaleDateString()}
        </div>
      </div>
      <div class="booking-actions">
        <div>
          <div class="booking-date-lbl">Total Price</div>
          <div class="booking-price">${formatPrice(b.price)}</div>
        </div>
        <button class="btn btn-danger btn-sm" onclick="deleteBooking('${b.id}')">🗑 Cancel</button>
      </div>
    </div>`).join('');
}

function deleteBooking(id) {
  if (!confirm('Cancel this booking?')) return;
  const card = document.getElementById(`booking-${id}`);
  if (card) { card.style.opacity='0'; card.style.transform='scale(0.95)'; card.style.transition='.3s ease'; }
  setTimeout(() => {
    saveBookings(getBookings().filter(b => b.id !== id));
    renderBookingsList();
    showToast('Booking cancelled.', 'info');
  }, 300);
}

function renderFavoritesWidget() {
  const widget = document.getElementById('favoritesWidget');
  if (!widget) return;
  const favPkgs = getFavorites().map(id => getPackageById(id)).filter(Boolean);
  if (!favPkgs.length) {
    widget.innerHTML = `<p style="color:var(--text-muted);font-size:.88rem;">No favorites yet. Click ❤️ on any package!</p>`;
    return;
  }
  widget.innerHTML = favPkgs.map(p =>
    `<span class="fav-pill">❤️ ${p.title}
      <button onclick="handleFavorite(${p.id}, document.createElement('span'))">✕</button>
    </span>`
  ).join('');
}

/* ============================================================
   9. CONTACT FORM
   ============================================================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    showToast("Message sent! We'll reply within 24 hours.", 'success');
    form.reset();
  });
}

/* ============================================================
   10. SCROLL ANIMATIONS
   ============================================================ */
function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('fade-in'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.pkg-card, .feature-card, .booking-card').forEach(el => observer.observe(el));
}

/* ============================================================
   11. ANIMATED COUNTERS
   ============================================================ */
function animateCounter(el, target, duration = 1600) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target.toLocaleString() + (el.dataset.suffix || ''); clearInterval(timer); }
    else el.textContent = Math.floor(start).toLocaleString() + (el.dataset.suffix || '');
  }, 16);
}

function initStats() {
  const nums = document.querySelectorAll('.stat-num');
  if (!nums.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { animateCounter(entry.target, parseInt(entry.target.dataset.target)); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.5 });
  nums.forEach(el => obs.observe(el));
}

/* ============================================================
   12. INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initScrollAnimations();
  initStats();
  const page = window.location.pathname.split('/').pop() || 'index.html';
  if (page === '' || page === 'index.html') initHomePage();
  if (page === 'packages.html')             initPackagesPage();
  if (page === 'booking.html')              initBookingPage();
  if (page === 'bookings.html')             initBookingsPage();
  if (page === 'about.html')                initContactForm();
});