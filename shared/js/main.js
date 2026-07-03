/* ============================================
   Shared Main JS - Common utilities for all sites
   ============================================ */
(function () {
  'use strict';

  var faDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  window.toFa = function (n) {
    return String(n).replace(/\d/g, function (d) { return faDigits[d]; });
  };

  window.formatPrice = function (n) {
    return toFa(Number(n).toLocaleString('en-US')) + ' تومان';
  };

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  window.animateCounter = function (el, target) {
    var start = 0, duration = 1500, startTime = null;
    function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var val = Math.floor(progress * target);
      el.textContent = toFa(val.toLocaleString('en-US'));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  };

  window.Cart = {
    get: function () {
      try { return JSON.parse(localStorage.getItem('demo_cart') || '[]'); }
      catch (e) { return []; }
    },
    save: function (items) {
      localStorage.setItem('demo_cart', JSON.stringify(items));
      Cart.updateBadge();
    },
    add: function (item) {
      var items = Cart.get();
      var existing = items.find(function (i) { return i.id === item.id; });
      if (existing) existing.qty = (existing.qty || 1) + 1;
      else items.push(Object.assign({ qty: 1 }, item));
      Cart.save(items);
    },
    remove: function (id) {
      var items = Cart.get().filter(function (i) { return i.id !== id; });
      Cart.save(items);
    },
    count: function () {
      return Cart.get().reduce(function (s, i) { return s + (i.qty || 1); }, 0);
    },
    total: function () {
      return Cart.get().reduce(function (s, i) { return i.price * (i.qty || 1); }, 0);
    },
    updateBadge: function () {
      var badges = document.querySelectorAll('.cart-count');
      var c = Cart.count();
      badges.forEach(function (b) {
        b.textContent = toFa(c);
        b.style.display = c > 0 ? '' : 'none';
      });
    }
  };

  window.toggleMenu = function (id) {
    var nav = document.getElementById(id || 'mainNav');
    if (nav) nav.classList.toggle('active');
  };

  document.addEventListener('DOMContentLoaded', function () {
    // Header scroll detection
    var header = document.querySelector('.header');
    if (header) {
      window.addEventListener('scroll', function () {
        if (window.scrollY > 50) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
      });
    }

    // Mobile menu toggle
    var toggle = document.querySelector('.mobile-toggle');
    var nav = document.querySelector('.nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        nav.classList.toggle('active');
      });
      nav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { nav.classList.remove('active'); });
      });
    }

    // Scroll animations
    document.querySelectorAll('.animate-on-scroll').forEach(function (el) {
      observer.observe(el);
    });
    document.querySelectorAll('[data-count]').forEach(function (el) {
      var counterObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target, parseInt(entry.target.dataset.count, 10));
            counterObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      counterObs.observe(el);
    });
  });

  // Inline SVG image generator - works offline, no external services
  var SEED_MAP = {
    // Admin / User
    'admin-settings':  { bg: '#1a237e', fg: '#fff', label: 'داشبورد' },
    'user-profile':    { bg: '#4a148c', fg: '#fff', label: 'پروفایل' },

    // Supermarket
    'supermarket-cart':  { bg: '#2e7d32', fg: '#fff', label: 'سبد خرید' },
    'supermarket-store': { bg: '#1b5e20', fg: '#fff', label: 'فروشگاه' },
    'apple-fruit':      { bg: '#c62828', fg: '#fff', label: 'سیب' },
    'meat-red':         { bg: '#b71c1c', fg: '#fff', label: 'گوشت' },
    'cheese-block':     { bg: '#f9a825', fg: '#333', label: 'پنیر' },
    'bread-bakery':     { bg: '#d84315', fg: '#fff', label: 'نان' },
    'juice-drink':      { bg: '#ff6f00', fg: '#fff', label: 'آبمیوه' },
    'chocolate-bar':    { bg: '#4e342e', fg: '#fff', label: 'شکلات' },
    'soap-bottle':      { bg: '#00897b', fg: '#fff', label: 'بهداشتی' },
    'home-decor':       { bg: '#5d4037', fg: '#fff', label: 'خانه' },
    'fire-flame':       { bg: '#e65100', fg: '#fff', label: 'حراج' },
    'party-celebrate':  { bg: '#ad1457', fg: '#fff', label: 'تخفیف' },

    // Grocery products
    'grocery-apple':      { bg: '#c62828', fg: '#fff', label: 'سیب' },
    'grocery-milk':       { bg: '#1565c0', fg: '#fff', label: 'شیر' },
    'grocery-bread':      { bg: '#d84315', fg: '#fff', label: 'نان' },
    'grocery-chicken':    { bg: '#bf360c', fg: '#fff', label: 'مرغ' },
    'grocery-yogurt':     { bg: '#0277bd', fg: '#fff', label: 'ماست' },
    'grocery-eggs':       { bg: '#f57f17', fg: '#333', label: 'تخم‌مرغ' },
    'grocery-tomato-paste': { bg: '#c62828', fg: '#fff', label: 'رب' },
    'grocery-oil':        { bg: '#f9a825', fg: '#333', label: 'روغن' },
    'grocery-tea':        { bg: '#33691e', fg: '#fff', label: 'چای' },
    'grocery-sugar':      { bg: '#e0e0e0', fg: '#333', label: 'شکر' },
    'grocery-banana':     { bg: '#fdd835', fg: '#333', label: 'موز' },
    'grocery-cheese':     { bg: '#f9a825', fg: '#333', label: 'پنیر' },
    'grocery-orange-juice': { bg: '#ff6f00', fg: '#fff', label: 'آبپرتقال' },
    'grocery-potato':     { bg: '#795548', fg: '#fff', label: 'سیب‌زمینی' },
    'grocery-chocolate':  { bg: '#4e342e', fg: '#fff', label: 'شکلات' },
    'grocery-cake':       { bg: '#e91e63', fg: '#fff', label: 'کیک' },

    // Gym / Fitness
    'gym-treadmill':   { bg: '#1a237e', fg: '#fff', label: 'تردمیل' },
    'gym-dumbbell':    { bg: '#283593', fg: '#fff', label: 'دمبل' },
    'gym-crossfit':    { bg: '#b71c1c', fg: '#fff', label: 'کراسفیت' },
    'gym-bike':        { bg: '#1565c0', fg: '#fff', label: 'دوچرخه' },
    'gym-bench':       { bg: '#37474f', fg: '#fff', label: 'نیمکت' },
    'gym-resistance':  { bg: '#00695c', fg: '#fff', label: 'مقاومتی' },
    'gym-cable':       { bg: '#4527a0', fg: '#fff', label: 'کابل' },
    'gym-rowing':      { bg: '#0d47a1', fg: '#fff', label: 'پاروزنی' },
    'gym-foamroller':  { bg: '#00838f', fg: '#fff', label: 'فوم‌رولر' },
    'gym-massager':    { bg: '#6a1b9a', fg: '#fff', label: 'ماساژور' },
    'gym-medicineball': { bg: '#e65100', fg: '#fff', label: 'توپ طبی' },
    'gym-gloves':      { bg: '#212121', fg: '#fff', label: 'دستکش' },
    'gym-weights':     { bg: '#283593', fg: '#fff', label: 'وزنه' },
    'gym-muscle':      { bg: '#b71c1c', fg: '#fff', label: 'عضله' },
    'gym-yoga':        { bg: '#7b1fa2', fg: '#fff', label: 'یوگا' },
    'gym-yoga-mat':    { bg: '#9c27b0', fg: '#fff', label: 'tatami یوگا' },
    'gym-yoga-stretch': { bg: '#7b1fa2', fg: '#fff', label: 'کششی' },
    'gym-lightning':   { bg: '#f57f17', fg: '#333', label: 'انرژی' },
    'gym-accessories': { bg: '#37474f', fg: '#fff', label: 'لوازم جانبی' },
    'gym-home-equip':  { bg: '#1a237e', fg: '#fff', label: 'باشگاه خانگی' },
    'gym-about':       { bg: '#283593', fg: '#fff', label: 'درباره ما' },
    'gym-bike-spin':   { bg: '#1565c0', fg: '#fff', label: 'اسپین' },
    'runner-cardio':   { bg: '#00897b', fg: '#fff', label: 'هوازی' },
    'massager-gun':    { bg: '#6a1b9a', fg: '#fff', label: 'ماساژور' },
    'smartwatch-sport': { bg: '#212121', fg: '#fff', label: 'ساعت هوشمند' },

    // Olympic
    'olympic-treadmill':    { bg: '#1a237e', fg: '#fff', label: 'تردمیل' },
    'olympic-dumbbell':     { bg: '#283593', fg: '#fff', label: 'دمبل' },
    'olympic-bench':        { bg: '#37474f', fg: '#fff', label: 'نیمکت' },
    'olympic-barbell':      { bg: '#b71c1c', fg: '#fff', label: 'هالتر' },
    'olympic-bike':         { bg: '#1565c0', fg: '#fff', label: 'دوچرخه' },
    'olympic-rack':         { bg: '#4527a0', fg: '#fff', label: 'رک' },
    'olympic-foamroller':   { bg: '#00838f', fg: '#fff', label: 'فوم‌رولر' },
    'olympic-massager':     { bg: '#6a1b9a', fg: '#fff', label: 'ماساژور' },
    'olympic-massageball':  { bg: '#e65100', fg: '#fff', label: 'توپ طبی' },
    'olympic-hero':         { bg: '#283593', fg: '#fff', label: 'المپیک' },
    'olympic-band':         { bg: '#00695c', fg: '#fff', label: 'باند' },
    'olympic-bag':          { bg: '#37474f', fg: '#fff', label: 'کیف' },
    'olympic-watch':        { bg: '#212121', fg: '#fff', label: 'ساعت' },

    // Auto parts
    'autopart-brake-disc':  { bg: '#37474f', fg: '#fff', label: 'دیسک ترمز' },
    'autopart-motor-oil':   { bg: '#f57f17', fg: '#333', label: 'روغن موتور' },
    'autopart-air-filter':  { bg: '#78909c', fg: '#fff', label: 'فیلتر هوا' },
    'autopart-tire':        { bg: '#212121', fg: '#fff', label: 'لاستیک' },
    'autopart-battery':     { bg: '#1565c0', fg: '#fff', label: 'باتری' },
    'autopart-shock':       { bg: '#455a64', fg: '#fff', label: 'کمک‌فنر' },
    'autopart-wrench':      { bg: '#546e7a', fg: '#fff', label: 'آچار' },
    'autopart-lightning':   { bg: '#fdd835', fg: '#333', label: 'برقی' },
    'autopart-brake-pad':   { bg: '#37474f', fg: '#fff', label: 'لنت ترمز' },
    'autopart-spark-plug':  { bg: '#e65100', fg: '#fff', label: 'شمع' },

    // Modern Part
    'modernpart-brake-disc':  { bg: '#37474f', fg: '#fff', label: 'دیسک ترمز' },
    'modernpart-motor-oil':   { bg: '#f57f17', fg: '#333', label: 'روغن موتور' },
    'modernpart-air-filter':  { bg: '#78909c', fg: '#fff', label: 'فیلتر هوا' },
    'modernpart-tire':        { bg: '#212121', fg: '#fff', label: 'لاستیک' },
    'modernpart-battery':     { bg: '#1565c0', fg: '#fff', label: 'باتری' },
    'modernpart-shock':       { bg: '#455a64', fg: '#fff', label: 'کمک‌فنر' },
    'modernpart-brake-pad':   { bg: '#37474f', fg: '#fff', label: 'لنت ترمز' },
    'modernpart-spark-plug':  { bg: '#e65100', fg: '#fff', label: 'شمع' },

    // Beauty salon
    'salon-interior':   { bg: '#880e4f', fg: '#fff', label: 'فضای سالن' },
    'salon-haircut':    { bg: '#ad1457', fg: '#fff', label: 'کوتاهی مو' },
    'salon-color':      { bg: '#c2185b', fg: '#fff', label: 'رنگ مو' },
    'salon-massage':    { bg: '#6a1b9a', fg: '#fff', label: 'ماساژ' },
    'salon-eyebrow':    { bg: '#4a148c', fg: '#fff', label: 'ابرو' },
    'salon-skincare':   { bg: '#00897b', fg: '#fff', label: 'پوست' },
    'salon-bridal':     { bg: '#d81b60', fg: '#fff', label: 'عروس' },
    'salon-about':      { bg: '#880e4f', fg: '#fff', label: 'درباره ما' },
    'salon-gal-haircut': { bg: '#ad1457', fg: '#fff', label: 'کوتاهی' },
    'salon-gal-color':   { bg: '#c2185b', fg: '#fff', label: 'رنگ' },
    'salon-gal-massage': { bg: '#6a1b9a', fg: '#fff', label: 'ماساژ' },
    'salon-gal-bridal':  { bg: '#d81b60', fg: '#fff', label: 'عروس' },
    'salon-gal-eyebrow': { bg: '#4a148c', fg: '#fff', label: 'ابرو' },
    'salon-gal-skin':    { bg: '#00897b', fg: '#fff', label: 'پوست' },

    // Beauty
    'beauty-nails':    { bg: '#e91e63', fg: '#fff', label: 'ناخن' },
    'beauty-scissors': { bg: '#880e4f', fg: '#fff', label: 'قیچی' },

    // Studio
    'studio-interior':  { bg: '#880e4f', fg: '#fff', label: 'فضای استودیو' },
    'studio-about':     { bg: '#ad1457', fg: '#fff', label: 'درباره ما' },
    'studio-service1':  { bg: '#c2185b', fg: '#fff', label: 'خدمات ۱' },
    'studio-service2':  { bg: '#ad1457', fg: '#fff', label: 'خدمات ۲' },
    'studio-service3':  { bg: '#880e4f', fg: '#fff', label: 'خدمات ۳' },
    'studio-service4':  { bg: '#6a1b9a', fg: '#fff', label: 'خدمات ۴' },
    'studio-service5':  { bg: '#4a148c', fg: '#fff', label: 'خدمات ۵' },
    'studio-service6':  { bg: '#d81b60', fg: '#fff', label: 'خدمات ۶' },
    'studio-work1':     { bg: '#ad1457', fg: '#fff', label: 'نمونه کار ۱' },
    'studio-work2':     { bg: '#c2185b', fg: '#fff', label: 'نمونه کار ۲' },
    'studio-work3':     { bg: '#880e4f', fg: '#fff', label: 'نمونه کار ۳' },
    'studio-work4':     { bg: '#ad1457', fg: '#fff', label: 'نمونه کار ۴' },
    'studio-work5':     { bg: '#c2185b', fg: '#fff', label: 'نمونه کار ۵' },
    'studio-work6':     { bg: '#880e4f', fg: '#fff', label: 'نمونه کار ۶' },
    'studio-work7':     { bg: '#ad1457', fg: '#fff', label: 'نمونه کار ۷' },
    'studio-work8':     { bg: '#c2185b', fg: '#fff', label: 'نمونه کار ۸' },
    'studio-work9':     { bg: '#880e4f', fg: '#fff', label: 'نمونه کار ۹' },
    'studio-ba1-before': { bg: '#78909c', fg: '#fff', label: 'قبل ۱' },
    'studio-ba1-after':  { bg: '#ad1457', fg: '#fff', label: 'بعد ۱' },
    'studio-ba2-before': { bg: '#78909c', fg: '#fff', label: 'قبل ۲' },
    'studio-ba2-after':  { bg: '#c2185b', fg: '#fff', label: 'بعد ۲' },

    // Gallery
    'gallery-frame':    { bg: '#880e4f', fg: '#fff', label: 'قاب' },
    'gallery-work1':    { bg: '#ad1457', fg: '#fff', label: 'نمونه ۱' },
    'gallery-work2':    { bg: '#c2185b', fg: '#fff', label: 'نمونه ۲' },
    'gallery-work3':    { bg: '#880e4f', fg: '#fff', label: 'نمونه ۳' },
    'gallery-work4':    { bg: '#ad1457', fg: '#fff', label: 'نمونه ۴' },
    'gallery-work5':    { bg: '#c2185b', fg: '#fff', label: 'نمونه ۵' },
    'gallery-work6':    { bg: '#880e4f', fg: '#fff', label: 'نمونه ۶' },
    'gallery-work7':    { bg: '#ad1457', fg: '#fff', label: 'نمونه ۷' },
    'gallery-work8':    { bg: '#c2185b', fg: '#fff', label: 'نمونه ۸' },
    'gallery-work9':    { bg: '#880e4f', fg: '#fff', label: 'نمونه ۹' },
    'gallery-ba1-before': { bg: '#78909c', fg: '#fff', label: 'قبل ۱' },
    'gallery-ba1-after':  { bg: '#ad1457', fg: '#fff', label: 'بعد ۱' },
    'gallery-ba2-before': { bg: '#78909c', fg: '#fff', label: 'قبل ۲' },
    'gallery-ba2-after':  { bg: '#c2185b', fg: '#fff', label: 'بعد ۲' },

    // Gaming
    'gaming-ps5-setup':    { bg: '#1a237e', fg: '#fff', label: 'PS5' },
    'gaming-pc-room':      { bg: '#0d47a1', fg: '#fff', label: 'PC گیمینگ' },
    'gaming-vr':           { bg: '#6a1b9a', fg: '#fff', label: 'VR' },
    'gaming-lounge':       { bg: '#311b92', fg: '#fff', label: 'سالن گیم' },
    'gaming-setup':        { bg: '#01579b', fg: '#fff', label: 'ستاپ' },
    'gaming-cafe':         { bg: '#1a237e', fg: '#fff', label: 'کافه گیم' },
    'gaming-esports':      { bg: '#b71c1c', fg: '#fff', label: 'ورزش الکترونیک' },
    'gaming-controller':   { bg: '#212121', fg: '#fff', label: 'کنترلر' },
    'gaming-joystick':     { bg: '#37474f', fg: '#fff', label: 'جوی‌استیک' },
    'gaming-pc-setup':     { bg: '#0d47a1', fg: '#fff', label: 'PC' },
    'gaming-vr-setup':     { bg: '#6a1b9a', fg: '#fff', label: 'VR' },
    'gaming-mobile-setup': { bg: '#00695c', fg: '#fff', label: 'موبایل گیم' },
    'gaming-board-setup':  { bg: '#4e342e', fg: '#fff', label: 'بازی رومیزی' },

    // LevelUp
    'levelup-ps5-setup':    { bg: '#1a237e', fg: '#fff', label: 'PS5' },
    'levelup-pc-setup':     { bg: '#0d47a1', fg: '#fff', label: 'PC' },
    'levelup-vr-setup':     { bg: '#6a1b9a', fg: '#fff', label: 'VR' },
    'levelup-mobile-setup': { bg: '#00695c', fg: '#fff', label: 'موبایل' },
    'levelup-board-setup':  { bg: '#4e342e', fg: '#fff', label: 'رومیزی' },
    'levelup-drink1':  { bg: '#1565c0', fg: '#fff', label: 'نوشیدنی' },
    'levelup-drink2':  { bg: '#0277bd', fg: '#fff', label: 'نوشیدنی' },
    'levelup-drink3':  { bg: '#01579b', fg: '#fff', label: 'نوشیدنی' },
    'levelup-drink4':  { bg: '#1565c0', fg: '#fff', label: 'نوشیدنی' },
    'levelup-drink5':  { bg: '#0277bd', fg: '#fff', label: 'نوشیدنی' },
    'levelup-drink6':  { bg: '#01579b', fg: '#fff', label: 'نوشیدنی' },
    'levelup-drink7':  { bg: '#1565c0', fg: '#fff', label: 'نوشیدنی' },
    'levelup-food1':   { bg: '#e65100', fg: '#fff', label: 'غذا' },
    'levelup-food2':   { bg: '#bf360c', fg: '#fff', label: 'غذا' },
    'levelup-food3':   { bg: '#d84315', fg: '#fff', label: 'غذا' },
    'levelup-food4':   { bg: '#e65100', fg: '#fff', label: 'غذا' },
    'levelup-food5':   { bg: '#bf360c', fg: '#fff', label: 'غذا' },
    'levelup-food6':   { bg: '#d84315', fg: '#fff', label: 'غذا' },
    'levelup-snack1':  { bg: '#4e342e', fg: '#fff', label: 'اسنک' },
    'levelup-snack2':  { bg: '#3e2723', fg: '#fff', label: 'اسنک' },
    'levelup-snack3':  { bg: '#5d4037', fg: '#fff', label: 'اسنک' },
    'levelup-snack4':  { bg: '#4e342e', fg: '#fff', label: 'اسنک' },
    'levelup-snack5':  { bg: '#3e2723', fg: '#fff', label: 'اسنک' },
    'levelup-snack6':  { bg: '#5d4037', fg: '#fff', label: 'اسنک' },

    // Menu
    'menu-food1':   { bg: '#e65100', fg: '#fff', label: 'غذا' },
    'menu-food2':   { bg: '#bf360c', fg: '#fff', label: 'غذا' },
    'menu-food3':   { bg: '#d84315', fg: '#fff', label: 'غذا' },
    'menu-food4':   { bg: '#e65100', fg: '#fff', label: 'غذا' },
    'menu-food5':   { bg: '#bf360c', fg: '#fff', label: 'غذا' },
    'menu-food6':   { bg: '#d84315', fg: '#fff', label: 'غذا' },
    'menu-drink1':  { bg: '#1565c0', fg: '#fff', label: 'نوشیدنی' },
    'menu-drink2':  { bg: '#0277bd', fg: '#fff', label: 'نوشیدنی' },
    'menu-drink3':  { bg: '#01579b', fg: '#fff', label: 'نوشیدنی' },
    'menu-drink4':  { bg: '#1565c0', fg: '#fff', label: 'نوشیدنی' },
    'menu-drink5':  { bg: '#0277bd', fg: '#fff', label: 'نوشیدنی' },
    'menu-drink6':  { bg: '#01579b', fg: '#fff', label: 'نوشیدنی' },
    'menu-snack1':  { bg: '#4e342e', fg: '#fff', label: 'اسنک' },
    'menu-snack2':  { bg: '#3e2723', fg: '#fff', label: 'اسنک' },
    'menu-snack3':  { bg: '#5d4037', fg: '#fff', label: 'اسنک' },
    'menu-snack4':  { bg: '#4e342e', fg: '#fff', label: 'اسنک' },
    'menu-snack5':  { bg: '#3e2723', fg: '#fff', label: 'اسنک' },
    'menu-snack6':  { bg: '#5d4037', fg: '#fff', label: 'اسنک' },

    // Real estate
    'real-estate-luxury':     { bg: '#1a237e', fg: '#fdd835', label: 'لوکس' },
    'real-estate-modern':     { bg: '#263238', fg: '#fff', label: 'مدرن' },
    'real-estate-villa':      { bg: '#1b5e20', fg: '#fff', label: 'ویلایی' },
    'real-estate-apartment':  { bg: '#37474f', fg: '#fff', label: 'آپارتمان' },
    'real-estate-penthouse':  { bg: '#4a148c', fg: '#fdd835', label: 'پنت‌هاوس' },
    'real-estate-interior':   { bg: '#5d4037', fg: '#fff', label: 'دکوراسیون' },
    'realestate-home':        { bg: '#1b5e20', fg: '#fff', label: 'خانه' },
    'realestate-office':      { bg: '#263238', fg: '#fff', label: 'دفتر' },
    'realestate-office-building': { bg: '#37474f', fg: '#fff', label: 'ساختمان' },
    'realestate-map-tehran':  { bg: '#006064', fg: '#fff', label: 'نقشه تهران' },
    'realestate-map-office':  { bg: '#006064', fg: '#fff', label: 'نقشه' },
    'realestate-modern-apt':  { bg: '#263238', fg: '#fff', label: 'آپارتمان' },
    'realestate-villa':       { bg: '#1b5e20', fg: '#fff', label: 'ویلا' },
    'realestate-blog-buying': { bg: '#0d47a1', fg: '#fff', label: 'راهنمای خرید' },
    'realestate-blog-invest': { bg: '#1565c0', fg: '#fff', label: 'سرمایه‌گذاری' },
    'realestate-blog-market': { bg: '#1a237e', fg: '#fff', label: 'بازار مسکن' },
    'luxury-star':            { bg: '#1a237e', fg: '#fdd835', label: 'لوکس' },

    // Playground
    'playground-slide':        { bg: '#e65100', fg: '#fff', label: 'سرسره' },
    'playground-swing':        { bg: '#1565c0', fg: '#fff', label: 'تاب' },
    'playground-carousel':     { bg: '#ad1457', fg: '#fff', label: 'چرخ‌وند' },
    'playground-kids':         { bg: '#f57f17', fg: '#333', label: 'بازی کودک' },
    'playground-trampoline':   { bg: '#00897b', fg: '#fff', label: ' ترامپولین' },
    'playground-ball-pit':     { bg: '#e91e63', fg: '#fff', label: 'توپ‌bazی' },
    'playground-rollercoaster': { bg: '#b71c1c', fg: '#fff', label: ' rollercoaster' },
    'park-masks':              { bg: '#6a1b9a', fg: '#fff', label: 'تئاتر' },

    // Amusement
    'amusement-rollercoaster': { bg: '#b71c1c', fg: '#fff', label: 'rollercoaster' },
    'amusement-carousel':      { bg: '#ad1457', fg: '#fff', label: 'چرخ‌وند' },
    'amusement-ferris':        { bg: '#1565c0', fg: '#fff', label: 'چرخ فلکه' },
    'amusement-funhouse':      { bg: '#6a1b9a', fg: '#fff', label: 'خانه شادی' },
    'amusement-racing':        { bg: '#c62828', fg: '#fff', label: 'مسابقه' },
    'amusement-waterpark':     { bg: '#0277bd', fg: '#fff', label: 'پارک آبی' },

    // Game
    'game-family1':  { bg: '#f57f17', fg: '#333', label: 'خانوادگی' },
    'game-family2':  { bg: '#ff6f00', fg: '#fff', label: 'خانوادگی' },
    'game-ferris1':  { bg: '#1565c0', fg: '#fff', label: 'چرخ فلکه' },
    'game-race1':    { bg: '#c62828', fg: '#fff', label: 'مسابقه' },
    'game-race2':    { bg: '#b71c1c', fg: '#fff', label: 'مسابقه' },
    'game-tech1':    { bg: '#1a237e', fg: '#fff', label: 'تکنولوژی' },
    'game-tech2':    { bg: '#0d47a1', fg: '#fff', label: 'تکنولوژی' },
    'game-thrill1':  { bg: '#b71c1c', fg: '#fff', label: 'هیجان' },
    'game-water1':   { bg: '#0277bd', fg: '#fff', label: 'آبی' },
    'game-water2':   { bg: '#01579b', fg: '#fff', label: 'آبی' },

    // Xpark
    'xpark-ride1':       { bg: '#b71c1c', fg: '#fff', label: 'سواری ۱' },
    'xpark-ride2':       { bg: '#c62828', fg: '#fff', label: 'سواری ۲' },
    'xpark-ride3':       { bg: '#e65100', fg: '#fff', label: 'سواری ۳' },
    'xpark-ride4':       { bg: '#d84315', fg: '#fff', label: 'سواری ۴' },
    'xpark-ride5':       { bg: '#bf360c', fg: '#fff', label: 'سواری ۵' },
    'xpark-attraction1': { bg: '#6a1b9a', fg: '#fff', label: 'جاذبه ۱' },
    'xpark-attraction2': { bg: '#4a148c', fg: '#fff', label: 'جاذبه ۲' },
    'xpark-attraction3': { bg: '#7b1fa2', fg: '#fff', label: 'جاذبه ۳' },
    'xpark-attraction4': { bg: '#9c27b0', fg: '#fff', label: 'جاذبه ۴' },
    'xpark-attraction5': { bg: '#8e24aa', fg: '#fff', label: 'جاذبه ۵' },

    // Categories
    'cat-fruit-veg':  { bg: '#2e7d32', fg: '#fff', label: 'میوه و سبزی' },
    'cat-meat':       { bg: '#c62828', fg: '#fff', label: 'گوشت' },
    'cat-dairy':      { bg: '#f9a825', fg: '#333', label: 'لبنیات' },
    'cat-bakery':     { bg: '#d84315', fg: '#fff', label: 'نانوایی' },
    'cat-beverage':   { bg: '#1565c0', fg: '#fff', label: 'نوشیدنی' },
    'cat-snack':      { bg: '#4e342e', fg: '#fff', label: 'اسنک' },
    'cat-hygiene':    { bg: '#00897b', fg: '#fff', label: 'بهداشتی' },
    'cat-home':       { bg: '#5d4037', fg: '#fff', label: 'خانه' },

    // Products
    'classic-shirt':  { bg: '#1565c0', fg: '#fff', label: 'پیراهن' },
    'leather-bag':    { bg: '#5d4037', fg: '#fff', label: 'کیف چرم' },
    'cookware-set':   { bg: '#78909c', fg: '#fff', label: 'ظروف آشپزخانه' },
    'nike-air':       { bg: '#212121', fg: '#fff', label: 'کفش' },
    'galaxy-s24':     { bg: '#1a237e', fg: '#fff', label: 'موبایل' },
    'macbook-pro':    { bg: '#37474f', fg: '#fff', label: 'لپ‌تاپ' },
    'phone-case':     { bg: '#455a64', fg: '#fff', label: 'قاب موبایل' },
    'apple-watch':    { bg: '#212121', fg: '#fff', label: 'ساعت' },

    // Misc
    'code-settings':    { bg: '#263238', fg: '#4fc3f7', label: 'کد' },
    'design-palette':   { bg: '#6a1b9a', fg: '#fff', label: 'طراحی' },
    'search-icon':      { bg: '#455a64', fg: '#fff', label: 'جستجو' },
    'shield-icon':      { bg: '#1565c0', fg: '#fff', label: 'امنیت' },
    'target-icon':      { bg: '#c62828', fg: '#fff', label: 'هدف' },
    'lightning-bolt':   { bg: '#fdd835', fg: '#333', label: 'سریع' }
  };

  // SVG icon paths for small icons
  var ICON_PATHS = {
    'supermarket-cart': 'M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0020 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z',
    'phone-icon': 'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z',
    'email-icon': 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
    'location-icon': 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z',
    'clock-icon': 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
    'credit-card': 'M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z',
    'calendar-icon': 'M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM9 10H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z',
    'delivery-truck': 'M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
    'fire-flame': 'M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z',
    'search-icon': 'M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
    'shield-icon': 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z',
    'target-icon': 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
    'store-icon': 'M20 4H4v2h16V4zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6h1zm-9 4H6v-4h6v4z',
    'party-celebrate': 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z'
  };

  function makeSvg(w, h, bg, fg, label, isIcon) {
    w = parseInt(w) || 400;
    h = parseInt(h) || 300;
    var fontSize = isIcon ? Math.max(10, Math.floor(Math.min(w, h) * 0.35)) : Math.max(12, Math.floor(Math.min(w, h) * 0.12));
    var iconPath = (!isIcon && ICON_PATHS[label]) ? ICON_PATHS[label] : '';
    var iconSvg = '';
    if (isIcon && ICON_PATHS[label]) {
      var iconSize = Math.floor(Math.min(w, h) * 0.5);
      var ox = (w - iconSize) / 2;
      var oy = (h - iconSize) / 2 - 4;
      iconSvg = '<path d="' + ICON_PATHS[label] + '" fill="' + fg + '" transform="translate(' + ox + ',' + oy + ') scale(' + (iconSize / 24) + ')"/>';
    }
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '">' +
      '<rect width="' + w + '" height="' + h + '" fill="' + bg + '"/>' +
      iconSvg +
      '<text x="50%" y="' + (isIcon ? '85%' : '52%') + '" text-anchor="middle" dy=".3em" fill="' + fg + '" font-size="' + fontSize + '" font-family="Tahoma,Arial,sans-serif" font-weight="bold">' + label + '</text>' +
      '</svg>';
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }

  function seedInfo(seed) {
    if (SEED_MAP[seed]) return SEED_MAP[seed];
    // Auto-detect by prefix
    var prefixes = [
      ['grocery', { bg: '#2e7d32', fg: '#fff', label: 'محصول' }],
      ['gym',     { bg: '#283593', fg: '#fff', label: 'ورزشی' }],
      ['olympic', { bg: '#1a237e', fg: '#fff', label: 'ورزشی' }],
      ['autopart', { bg: '#37474f', fg: '#fff', label: 'خودرو' }],
      ['modernpart', { bg: '#455a64', fg: '#fff', label: 'خودرو' }],
      ['salon',   { bg: '#880e4f', fg: '#fff', label: 'زیبایی' }],
      ['studio',  { bg: '#ad1457', fg: '#fff', label: 'زیبایی' }],
      ['gallery', { bg: '#c2185b', fg: '#fff', label: 'نمونه کار' }],
      ['gaming',  { bg: '#1a237e', fg: '#fff', label: 'گیمینگ' }],
      ['levelup', { bg: '#0d47a1', fg: '#fff', label: 'گیمینگ' }],
      ['menu',    { bg: '#e65100', fg: '#fff', label: 'منو' }],
      ['realestate', { bg: '#1b5e20', fg: '#fff', label: 'ملک' }],
      ['amusement', { bg: '#b71c1c', fg: '#fff', label: 'تفریحی' }],
      ['playground', { bg: '#e65100', fg: '#fff', label: 'بازی' }],
      ['xpark',   { bg: '#6a1b9a', fg: '#fff', label: 'پارک' }],
      ['game',    { bg: '#c62828', fg: '#fff', label: 'بازی' }],
      ['cat',     { bg: '#2e7d32', fg: '#fff', label: 'دسته‌بندی' }],
      ['admin',   { bg: '#1a237e', fg: '#fff', label: 'مدیریت' }],
      ['user',    { bg: '#4a148c', fg: '#fff', label: 'کاربر' }]
    ];
    for (var i = 0; i < prefixes.length; i++) {
      if (seed.indexOf(prefixes[i][0]) === 0) return prefixes[i][1];
    }
    return { bg: '#455a64', fg: '#fff', label: seed.replace(/-/g, ' ') };
  }

  // Icon seeds (small images used as icons)
  var ICON_SEEDS = {
    'supermarket-cart': true, 'phone-icon': true, 'email-icon': true,
    'location-icon': true, 'clock-icon': true, 'credit-card': true,
    'calendar-icon': true, 'delivery-truck': true, 'fire-flame': true,
    'search-icon': true, 'shield-icon': true, 'target-icon': true,
    'store-icon': true, 'mobile-phone': true, 'lightning-bolt': true,
    'party-celebrate': true
  };

  function replaceAllPicsumImages() {
    var images = document.querySelectorAll('img');
    images.forEach(function (img) {
      var src = img.src || '';
      if (src.indexOf('picsum.photos') === -1) return;
      var match = src.match(/seed\/([^\/]+)/);
      var dims = src.match(/\/(\d+)\/(\d+)/);
      var w = dims ? dims[1] : '400';
      var h = dims ? dims[2] : '300';
      if (!match) return;
      var seed = match[1];
      var info = seedInfo(seed);
      var isIcon = ICON_SEEDS[seed] || parseInt(w) <= 32;
      img.src = makeSvg(w, h, info.bg, info.fg, info.label, isIcon);
      img.style.background = info.bg;
    });
  }

  document.addEventListener('DOMContentLoaded', replaceAllPicsumImages);
  setTimeout(replaceAllPicsumImages, 2000);

})();
