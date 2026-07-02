let cartItems = [];

function addToCart(btn) {
  cartItems.push(1);
  updateCartCount();
  const icon = btn.closest('.cart-icon, .product-card, .product-detail-info, .detail-actions');
  btn.style.transform = 'scale(1.3)';
  btn.textContent = '✓';
  btn.style.background = '#16A34A';
  setTimeout(() => {
    btn.style.transform = '';
    btn.textContent = btn.classList.contains('add-cart-btn') ? '+' : 'افزودن به سبد خرید';
    if (btn.classList.contains('add-cart-btn')) {
      btn.style.background = '';
    }
  }, 1000);
}

function updateCartCount() {
  const countEl = document.getElementById('cartCount');
  if (countEl) {
    countEl.textContent = cartItems.length.toLocaleString('fa-IR');
    countEl.style.transform = 'scale(1.3)';
    setTimeout(() => { countEl.style.transform = ''; }, 200);
  }
}

function filterProducts() {
  const checkedCategories = [...document.querySelectorAll('.filter-group:nth-child(1) input:checked')].map(c => c.value);
  const checkedBrands = [...document.querySelectorAll('.filter-group:nth-child(2) input:checked')].map(b => b.value);
  const products = document.querySelectorAll('.product-card[data-category]');

  products.forEach(card => {
    const cat = card.dataset.category;
    const brand = card.dataset.brand;
    const catMatch = checkedCategories.length === 0 || checkedCategories.includes(cat);
    const brandMatch = checkedBrands.length === 0 || checkedBrands.includes(brand);
    card.style.display = (catMatch && brandMatch) ? '' : 'none';
  });
}

function sortProducts(value) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  const cards = [...grid.querySelectorAll('.product-card')];
  cards.sort((a, b) => {
    if (value === 'price-low') return parseInt(a.dataset.price) - parseInt(b.dataset.price);
    if (value === 'price-high') return parseInt(b.dataset.price) - parseInt(a.dataset.price);
    return 0;
  });
  cards.forEach(card => grid.appendChild(card));
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
  document.getElementById('tab-' + tabId).classList.add('active');
  event.target.classList.add('active');
}

document.addEventListener('DOMContentLoaded', function () {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
  }
});
