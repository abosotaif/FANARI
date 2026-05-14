/* =============================================
   VISION TECHNO — MAIN JAVASCRIPT
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ─────────────────────────────────────────
     1. STICKY HEADER & BACK TO TOP
  ───────────────────────────────────────── */
  const header = document.getElementById('header');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 80) {
      header.classList.add('scrolled');
      backToTop.classList.add('visible');
    } else {
      header.classList.remove('scrolled');
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ─────────────────────────────────────────
     2. HAMBURGER MENU
  ───────────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navbar = document.getElementById('navbar');

  hamburger.addEventListener('click', function () {
    navbar.classList.toggle('open');
    const icon = hamburger.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
  });

  // Dropdown toggle on mobile
  const hasDropdowns = document.querySelectorAll('.has-dropdown');
  hasDropdowns.forEach(function (item) {
    const link = item.querySelector('a');
    link.addEventListener('click', function (e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        item.classList.toggle('open');
      }
    });
  });

  // Close navbar on outside click
  document.addEventListener('click', function (e) {
    if (!header.contains(e.target)) {
      navbar.classList.remove('open');
      const icon = hamburger.querySelector('i');
      icon.classList.add('fa-bars');
      icon.classList.remove('fa-times');
    }
  });

  /* ─────────────────────────────────────────
     3. HERO SLIDER
  ───────────────────────────────────────── */
  const slidesWrapper = document.getElementById('slidesWrapper');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  let currentSlide = 0;
  const totalSlides = document.querySelectorAll('.slide').length;
  let autoPlayTimer;

  function goToSlide(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    currentSlide = index;
    slidesWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach(function (dot) { dot.classList.remove('active'); });
    dots[currentSlide].classList.add('active');
  }

  function startAutoPlay() {
    autoPlayTimer = setInterval(function () {
      goToSlide(currentSlide + 1);
    }, 4500);
  }

  function resetAutoPlay() {
    clearInterval(autoPlayTimer);
    startAutoPlay();
  }

  nextBtn.addEventListener('click', function () { goToSlide(currentSlide + 1); resetAutoPlay(); });
  prevBtn.addEventListener('click', function () { goToSlide(currentSlide - 1); resetAutoPlay(); });

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      goToSlide(parseInt(dot.dataset.index));
      resetAutoPlay();
    });
  });

  // Touch/swipe support for slider
  let touchStartX = 0;
  let touchEndX = 0;
  const slider = document.getElementById('heroSlider');

  slider.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  slider.addEventListener('touchend', function (e) {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) { goToSlide(currentSlide + 1); }
      else { goToSlide(currentSlide - 1); }
      resetAutoPlay();
    }
  }, { passive: true });

  startAutoPlay();

  /* ─────────────────────────────────────────
     4. PRODUCT TABS FILTER
  ───────────────────────────────────────── */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const productCards = document.querySelectorAll('#featuredGrid .product-card');

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      tabBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      const tab = btn.dataset.tab;

      productCards.forEach(function (card) {
        if (tab === 'all' || card.dataset.category === tab) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeIn 0.3s ease';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ─────────────────────────────────────────
     5. CART FUNCTIONALITY
  ───────────────────────────────────────── */
  const cartToggle = document.getElementById('cartToggle');
  const closeCart = document.getElementById('closeCart');
  const cartSidebar = document.getElementById('cartSidebar');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartBadge = document.getElementById('cartBadge');
  const cartBody = document.getElementById('cartBody');
  const cartTotal = document.getElementById('cartTotal');

  let cart = [];

  function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeCartFn() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  cartToggle.addEventListener('click', function (e) {
    e.preventDefault();
    openCart();
  });

  closeCart.addEventListener('click', closeCartFn);
  cartOverlay.addEventListener('click', closeCartFn);

  function renderCart() {
    if (cart.length === 0) {
      cartBody.innerHTML = '<div class="cart-empty"><i class="fas fa-shopping-cart"></i><p>Your cart is empty</p></div>';
      cartTotal.textContent = '$0.00';
      cartBadge.textContent = '0';
      return;
    }

    let total = 0;
    let html = '';

    cart.forEach(function (item, index) {
      total += item.price;
      html += `
        <div class="cart-item">
          <div class="cart-item-icon"><i class="fas fa-box"></i></div>
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <span>$${item.price.toLocaleString()}</span>
          </div>
          <span class="cart-item-remove" data-index="${index}"><i class="fas fa-trash-alt"></i></span>
        </div>
      `;
    });

    cartBody.innerHTML = html;
    cartTotal.textContent = '$' + total.toLocaleString();
    cartBadge.textContent = cart.length;

    // Remove item listeners
    document.querySelectorAll('.cart-item-remove').forEach(function (btn) {
      btn.addEventListener('click', function () {
        cart.splice(parseInt(btn.dataset.index), 1);
        renderCart();
      });
    });
  }

  // Add to cart buttons
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('.btn-cart');
    if (!btn) return;
    const name = btn.dataset.name;
    const price = parseInt(btn.dataset.price);
    cart.push({ name, price });
    renderCart();
    openCart();

    // Button feedback
    btn.innerHTML = '<i class="fas fa-check"></i> Added!';
    btn.style.background = '#00b894';
    setTimeout(function () {
      btn.innerHTML = '<i class="fas fa-cart-plus"></i> Add to Cart';
      btn.style.background = '';
    }, 1500);
  });

  /* ─────────────────────────────────────────
     6. WISHLIST TOGGLE
  ───────────────────────────────────────── */
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('.wishlist-btn');
    if (!btn) return;
    btn.classList.toggle('active');
    const icon = btn.querySelector('i');
    if (btn.classList.contains('active')) {
      icon.classList.remove('far');
      icon.classList.add('fas');
    } else {
      icon.classList.remove('fas');
      icon.classList.add('far');
    }
  });

  /* ─────────────────────────────────────────
     7. FLASH SALE COUNTDOWN TIMER
  ───────────────────────────────────────── */
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  // Set countdown to 23:59:59 from page load
  let totalSeconds = 23 * 3600 + 59 * 60 + 59;

  function updateCountdown() {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    hoursEl.textContent = String(h).padStart(2, '0');
    minutesEl.textContent = String(m).padStart(2, '0');
    secondsEl.textContent = String(s).padStart(2, '0');

    if (totalSeconds > 0) {
      totalSeconds--;
    } else {
      totalSeconds = 23 * 3600 + 59 * 60 + 59; // reset
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ─────────────────────────────────────────
     8. NEWSLETTER FORM
  ───────────────────────────────────────── */
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
    });

    const subscribeBtn = newsletterForm.querySelector('.btn');
    const emailInput = newsletterForm.querySelector('input[type="email"]');

    subscribeBtn.addEventListener('click', function () {
      const email = emailInput.value.trim();
      if (!email || !email.includes('@')) {
        emailInput.style.borderColor = '#e74c3c';
        emailInput.placeholder = 'Please enter a valid email';
        setTimeout(function () {
          emailInput.style.borderColor = '';
          emailInput.placeholder = 'Enter your email address...';
        }, 2000);
        return;
      }
      subscribeBtn.textContent = 'Subscribed!';
      subscribeBtn.style.background = '#00b894';
      emailInput.value = '';
      setTimeout(function () {
        subscribeBtn.textContent = 'Subscribe';
        subscribeBtn.style.background = '';
      }, 3000);
    });
  }

  /* ─────────────────────────────────────────
     9. SMOOTH SCROLL FOR NAV LINKS
  ───────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ─────────────────────────────────────────
     10. FADE-IN ANIMATION ON SCROLL
  ───────────────────────────────────────── */
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(16px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .animate-in {
      animation: fadeIn 0.5s ease both;
    }
  `;
  document.head.appendChild(style);

  const observerTargets = document.querySelectorAll(
    '.product-card, .feature-box, .category-item, .brand-logo'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    observerTargets.forEach(function (el) { observer.observe(el); });
  }

});
