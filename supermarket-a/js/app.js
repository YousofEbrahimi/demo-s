const PRODUCT_IMAGES = {
  'apple': 'https://images.unsplash.com/photo-1560806647-819fab18fc5f?w=400&h=300&fit=crop&q=80',
  'milk': 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop&q=80',
  'bread': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop&q=80',
  'chicken': 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop&q=80',
  'yogurt': 'https://images.unsplash.com/photo-1488477181946-6428a0291840?w=400&h=300&fit=crop&q=80',
  'eggs': 'https://images.unsplash.com/photo-1585203566735-cbb0a6a99cff?w=400&h=300&fit=crop&q=80',
  'tomato-paste': 'https://images.unsplash.com/photo-1585032226651-759b8d3734a0?w=400&h=300&fit=crop&q=80',
  'oil': 'https://images.unsplash.com/photo-1587734414456-e4e5dd1a30f5?w=400&h=300&fit=crop&q=80',
  'tea': 'https://images.unsplash.com/photo-1597318972632-c0adc85b45c7?w=400&h=300&fit=crop&q=80',
  'sugar': 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop&q=80',
  'banana': 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop&q=80',
  'cheese': 'https://images.unsplash.com/photo-1452894905811-1fef6c470e58?w=400&h=300&fit=crop&q=80',
  'juice': 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop&q=80',
  'potato': 'https://images.unsplash.com/photo-1596803686933-86bbb8b7ae5e?w=400&h=300&fit=crop&q=80',
  'chocolate': 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64b73?w=400&h=300&fit=crop&q=80',
  'cake': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop&q=80'
};

const PRODUCTS = [
  { id: 1, name: 'سیب قرمز ۱ کیلو', price: 85000, oldPrice: 95000, category: 'میوه و سبزی', img: 'apple', badge: '۱۰٪ تخفیف' },
  { id: 2, name: 'شیر ۱ لیتری', price: 32000, oldPrice: null, category: 'لبنیات', img: 'milk', badge: null },
  { id: 3, name: 'نان سنگک', price: 25000, oldPrice: null, category: 'نان و شیرینی', img: 'bread', badge: null },
  { id: 4, name: 'مرغ کامل', price: 120000, oldPrice: 135000, category: 'گوشت و مرغ', img: 'chicken', badge: '۱۱٪ تخفیف' },
  { id: 5, name: 'ماست ۵۰۰ گرمی', price: 45000, oldPrice: null, category: 'لبنیات', img: 'yogurt', badge: null },
  { id: 6, name: 'تخم‌مرغ ۱۲ عددی', price: 65000, oldPrice: 72000, category: 'لبنیات', img: 'eggs', badge: '۱۰٪ تخفیف' },
  { id: 7, name: 'رب گوجه ۸۰۰ گرم', price: 78000, oldPrice: null, category: 'خانه', img: 'tomato-paste', badge: null },
  { id: 8, name: 'روغن لادن ۱ لیتر', price: 185000, oldPrice: 210000, category: 'خانه', img: 'oil', badge: '۱۲٪ تخفیف' },
  { id: 9, name: 'چای احمد', price: 95000, oldPrice: null, category: 'نوشیدنی', img: 'tea', badge: null },
  { id: 10, name: 'شکر ۱ کیلو', price: 55000, oldPrice: null, category: 'خانه', img: 'sugar', badge: null },
  { id: 11, name: 'موز ۱ کیلو', price: 72000, oldPrice: 80000, category: 'میوه و سبزی', img: 'banana', badge: '۱۰٪ تخفیف' },
  { id: 12, name: 'پنیر ۴۰۰ گرمی', price: 68000, oldPrice: null, category: 'لبنیات', img: 'cheese', badge: null },
  { id: 13, name: 'آب پرتقال ۱ لیتر', price: 48000, oldPrice: null, category: 'نوشیدنی', img: 'juice', badge: 'جدید' },
  { id: 14, name: 'سیب‌زمینی ۱ کیلو', price: 35000, oldPrice: null, category: 'میوه و سبزی', img: 'potato', badge: null },
  { id: 15, name: 'شکلات تخته‌ای', price: 42000, oldPrice: 50000, category: 'اسنک و شکلات', img: 'chocolate', badge: '۱۶٪ تخفیف' },
  { id: 16, name: 'کیک شکلاتی', price: 89000, oldPrice: null, category: 'نان و شیرینی', img: 'cake', badge: 'جدید' }
];

function productImg(product, cls) {
  var c = cls ? ' class="' + cls + '"' : '';
  var imgUrl = PRODUCT_IMAGES[product.img] || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop&q=80';
  return '<img src="' + imgUrl + '" loading="lazy" alt="' + product.name + '"' + c + '>';
}

function getCart() {
  try { return JSON.parse(localStorage.getItem('freshmarket_cart')) || []; }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem('freshmarket_cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId) {
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart(cart);
  const btn = document.querySelector(`[data-product-id="${productId}"]`);
  if (btn) {
    btn.textContent = '✓ اضافه شد';
    btn.classList.add('added');
    setTimeout(() => {
      btn.textContent = 'افزودن به سبد';
      btn.classList.remove('added');
    }, 1500);
  }
}

function removeFromCart(productId) {
  const cart = getCart().filter(item => item.id !== productId);
  saveCart(cart);
}

function updateQuantity(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) {
      removeFromCart(productId);
      return;
    }
  }
  saveCart(cart);
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const el = document.getElementById('cartCount');
  if (el) {
    el.textContent = toPersianNum(count);
    el.style.display = count > 0 ? '' : 'none';
  }
}

function toPersianNum(num) {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return num.toString().replace(/\d/g, d => persianDigits[d]);
}

function formatPrice(num) {
  return toPersianNum(num.toLocaleString('en-US')) + ' تومان';
}

function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

function renderProductCard(product) {
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
  return `
    <div class="product-card">
      ${product.badge ? `<span class="product-badge ${product.badge === 'جدید' ? 'new' : ''}">${product.badge}</span>` : ''}
      <div class="product-image">${productImg(product)}</div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <div class="product-price">
          <span class="price-current">${formatPrice(product.price)}</span>
          ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ''}
        </div>
        <button class="add-to-cart" data-product-id="${product.id}" onclick="addToCart(${product.id})">افزودن به سبد</button>
      </div>
    </div>
  `;
}

// Flash Sale Countdown
function startCountdown() {
  const now = new Date();
  const end = new Date();
  end.setHours(23, 59, 59, 999);

  function update() {
    const diff = end - new Date();
    if (diff <= 0) return;
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const hEl = document.getElementById('hours');
    const mEl = document.getElementById('minutes');
    const sEl = document.getElementById('seconds');
    if (hEl) hEl.textContent = toPersianNum(String(h).padStart(2, '0'));
    if (mEl) mEl.textContent = toPersianNum(String(m).padStart(2, '0'));
    if (sEl) sEl.textContent = toPersianNum(String(s).padStart(2, '0'));
  }
  update();
  setInterval(update, 1000);
}

// Init featured products on homepage
document.addEventListener('DOMContentLoaded', function() {
  updateCartCount();
  startCountdown();

  const featured = document.getElementById('featuredProducts');
  if (featured) {
    featured.innerHTML = PRODUCTS.slice(0, 8).map(renderProductCard).join('');
  }

  // Search
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('keyup', function(e) {
      if (e.key === 'Enter') {
        const q = this.value.trim();
        if (q) window.location.href = 'pages/shop.html?search=' + encodeURIComponent(q);
      }
    });
  }
});
