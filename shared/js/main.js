/* ============================================
   Shared Main JS - Common utilities for all sites
   ============================================ */
(function () {
  'use strict';

  // Persian digits
  var faDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  window.toFa = function (n) {
    return String(n).replace(/\d/g, function (d) { return faDigits[d]; });
  };

  // Price formatting
  window.formatPrice = function (n) {
    return toFa(Number(n).toLocaleString('en-US')) + ' تومان';
  };

  // Scroll animations
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  // Counter animation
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

  // Simple Cart using localStorage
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
      return Cart.get().reduce(function (s, i) { return s + i.price * (i.qty || 1); }, 0);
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

  // Mobile menu toggle
  window.toggleMenu = function (id) {
    var nav = document.getElementById(id || 'mainNav');
    if (nav) nav.classList.toggle('active');
  };

  // Init on DOM ready
  document.addEventListener('DOMContentLoaded', function () {
    // Observe scroll animations
    document.querySelectorAll('.animate-on-scroll').forEach(function (el) {
      observer.observe(el);
    });

    // Animate counters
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

  // Image replacement - تبدیل خودکار Picsum به Unsplash
  var IMAGE_MAP = {
    // سوپرمارکت
    'grocery-apple': 'https://images.unsplash.com/photo-1560806647-819fab18fc5f?w=400&h=300&fit=crop&q=80',
    'grocery-milk': 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop&q=80',
    'grocery-bread': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop&q=80',
    'grocery-chicken': 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop&q=80',
    'grocery-yogurt': 'https://images.unsplash.com/photo-1488477181946-6428a0291840?w=400&h=300&fit=crop&q=80',
    'grocery-eggs': 'https://images.unsplash.com/photo-1585203566735-cbb0a6a99cff?w=400&h=300&fit=crop&q=80',
    'grocery-tomato-paste': 'https://images.unsplash.com/photo-1585032226651-759b8d3734a0?w=400&h=300&fit=crop&q=80',
    'grocery-oil': 'https://images.unsplash.com/photo-1587734414456-e4e5dd1a30f5?w=400&h=300&fit=crop&q=80',
    'grocery-tea': 'https://images.unsplash.com/photo-1597318972632-c0adc85b45c7?w=400&h=300&fit=crop&q=80',
    'grocery-sugar': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop&q=80',
    'grocery-banana': 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop&q=80',
    'grocery-cheese': 'https://images.unsplash.com/photo-1452894905811-1fef6c470e58?w=400&h=300&fit=crop&q=80',
    'grocery-orange-juice': 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop&q=80',
    'grocery-potato': 'https://images.unsplash.com/photo-1596803686933-86bbb8b7ae5e?w=400&h=300&fit=crop&q=80',
    'grocery-chocolate': 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64b73?w=400&h=300&fit=crop&q=80',
    'grocery-cake': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop&q=80',

    // تجهیزات ورزشی
    'gym-treadmill': 'https://images.unsplash.com/photo-1552821524-6362d424d2f9?w=400&h=300&fit=crop&q=80',
    'gym-dumbbell': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop&q=80',
    'gym-crossfit': 'https://images.unsplash.com/photo-1521898294496-eb7305d2c601?w=400&h=300&fit=crop&q=80',
    'gym-bike': 'https://images.unsplash.com/photo-1552821524-6362d424d2f9?w=400&h=300&fit=crop&q=80',
    'gym-bench': 'https://images.unsplash.com/photo-1595524677697-6fa67dd01b4c?w=400&h=300&fit=crop&q=80',
    'gym-resistance': 'https://images.unsplash.com/photo-1596436559318-45fbe4b8e4e6?w=400&h=300&fit=crop&q=80',
    'gym-cable': 'https://images.unsplash.com/photo-1600618528822-5ffaa6b6b3fa?w=400&h=300&fit=crop&q=80',
    'gym-rowing': 'https://images.unsplash.com/photo-1602491479798-dd4b5e65e33c?w=400&h=300&fit=crop&q=80',
    'gym-foamroller': 'https://images.unsplash.com/photo-1607286605519-64a4b0f17788?w=400&h=300&fit=crop&q=80',
    'gym-massager': 'https://images.unsplash.com/photo-1576091160550-112173f31446?w=400&h=300&fit=crop&q=80',
    'gym-medicineball': 'https://images.unsplash.com/photo-1597535278787-4ffc57ddeadf?w=400&h=300&fit=crop&q=80',
    'gym-gloves': 'https://images.unsplash.com/photo-1596436559318-45fbe4b8e4e6?w=400&h=300&fit=crop&q=80',

    // قطعات خودرو
    'autopart-brake-disc': 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop&q=80',
    'autopart-motor-oil': 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=400&h=300&fit=crop&q=80',
    'autopart-air-filter': 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop&q=80',
    'autopart-tire': 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=300&fit=crop&q=80',
    'autopart-battery': 'https://images.unsplash.com/photo-1557821552-17105176677c?w=400&h=300&fit=crop&q=80',
    'autopart-shock': 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop&q=80',

    // سالن زیبایی
    'salon-interior': 'https://images.unsplash.com/photo-1552821554-5fefe8c9ef14?w=400&h=300&fit=crop&q=80',
    'salon-haircut': 'https://images.unsplash.com/photo-1582391124215-c3a9bc9b3dba?w=400&h=300&fit=crop&q=80',
    'salon-color': 'https://images.unsplash.com/photo-1562322503-e12fb7d0d60d?w=400&h=300&fit=crop&q=80',
    'salon-massage': 'https://images.unsplash.com/photo-1552821554-5fefe8c9ef14?w=400&h=300&fit=crop&q=80',
    'salon-eyebrow': 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&h=300&fit=crop&q=80',
    'salon-skincare': 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=300&fit=crop&q=80',
    'salon-bridal': 'https://images.unsplash.com/photo-1522335671259-ce8e9b21e25e?w=400&h=300&fit=crop&q=80',
    'salon-gal-haircut': 'https://images.unsplash.com/photo-1582391124215-c3a9bc9b3dba?w=400&h=300&fit=crop&q=80',
    'salon-gal-color': 'https://images.unsplash.com/photo-1562322503-e12fb7d0d60d?w=400&h=300&fit=crop&q=80',
    'salon-gal-massage': 'https://images.unsplash.com/photo-1552821554-5fefe8c9ef14?w=400&h=300&fit=crop&q=80',
    'salon-gal-bridal': 'https://images.unsplash.com/photo-1522335671259-ce8e9b21e25e?w=400&h=300&fit=crop&q=80',
    'salon-gal-eyebrow': 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&h=300&fit=crop&q=80',
    'salon-gal-skin': 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=300&fit=crop&q=80',

    // کافه گیمینگ
    'gaming-ps5-setup': 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=300&fit=crop&q=80',
    'gaming-pc-room': 'https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?w=400&h=300&fit=crop&q=80',
    'gaming-vr': 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=400&h=300&fit=crop&q=80',
    'gaming-lounge': 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop&q=80',
    'gaming-setup': 'https://images.unsplash.com/photo-1538481143235-b716cc3fb5e7?w=400&h=300&fit=crop&q=80',
    'gaming-cafe': 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=300&fit=crop&q=80',
    'gaming-esports': 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop&q=80',

    // املاک
    'real-estate-luxury': 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop&q=80',
    'real-estate-modern': 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop&q=80',
    'real-estate-villa': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop&q=80',
    'real-estate-apartment': 'https://images.unsplash.com/photo-1512917774080-9b274b5ce838?w=400&h=300&fit=crop&q=80',
    'real-estate-penthouse': 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=400&h=300&fit=crop&q=80',
    'real-estate-interior': 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=400&h=300&fit=crop&q=80',

    // پارک بازی
    'playground-slide': 'https://images.unsplash.com/photo-1564429189104-53ce3f86db6f?w=400&h=300&fit=crop&q=80',
    'playground-swing': 'https://images.unsplash.com/photo-1570186881210-acf17e48b9f9?w=400&h=300&fit=crop&q=80',
    'playground-carousel': 'https://images.unsplash.com/photo-1564429238817-393bd320ce01?w=400&h=300&fit=crop&q=80',
    'playground-kids': 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=300&fit=crop&q=80',
    'playground-trampoline': 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&h=300&fit=crop&q=80',
    'playground-ball-pit': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&q=80'
  };

  function replaceAllPicsumImages() {
    var images = document.querySelectorAll('img');
    images.forEach(function (img) {
      var src = img.src || '';
      if (src.includes('picsum.photos')) {
        var match = src.match(/seed\/([^\/]+)/);
        if (match) {
          var seed = match[1];
          var newSrc = IMAGE_MAP[seed] || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop&q=80';
          img.src = newSrc;
          img.onerror = function() {
            this.src = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop&q=80';
          };
        }
      }
    });
  }

  // اجرا وقتی DOM ready باشد
  document.addEventListener('DOMContentLoaded', replaceAllPicsumImages);

  // اجرا مجدد برای images بعدی
  setTimeout(replaceAllPicsumImages, 2000);
