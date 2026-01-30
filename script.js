// Replace this with your WhatsApp number in international format (no +, no dashes).
// Example: for +1 555-123-4567 use "15551234567"
const WHATSAPP_NUMBER = "9876543210";

// Product Data
// Product Data
// Product Data
// Product Data
const womenData = [
  { id: '002', title: 'Women10', price: '₹1500', image: 'images/women/002%20-%20Women10%20-%201500.jpeg' },
  { id: '003', title: 'Women11', price: '₹1300', image: 'images/women/003%20-%20Women11%20-%201300.jpeg' },
  { id: '004', title: 'Women12', price: '₹1200', image: 'images/women/004%20-%20Women12%20-%201200.jpeg' },
  { id: '005', title: 'Women13', price: '₹1600', image: 'images/women/005%20-%20Women13%20-%201600.jpeg' },
  { id: '006', title: 'Women14', price: '₹1200', image: 'images/women/006%20-%20Women14%20-%201200.jpeg' },
  { id: '007', title: 'Women15', price: '₹1245', image: 'images/women/007%20-%20Women15%20-%201245.jpeg' },
  { id: '100', title: 'Women1', price: '₹1500', image: 'images/women/100%20-%20Women1%20-%201500.jpeg' },
  { id: 'w16', title: 'Women16', price: '₹1200', image: 'images/women/Women16%20-%201200.jpeg' },
  { id: 'w17', title: 'Women17', price: '₹1600', image: 'images/women/Women17%20-%201600.jpeg' },
  { id: 'w18', title: 'Women18', price: '₹1300', image: 'images/women/Women18%20-%201300.jpeg' },
  { id: 'w19', title: 'Women19', price: '₹1250', image: 'images/women/Women19%20-%201250.jpeg' },
  { id: 'w2', title: 'Women2', price: '₹2000', image: 'images/women/Women2%20-%202000.jpeg' },
  { id: 'w20', title: 'Women20', price: '₹100', image: 'images/women/Women20%20-%20100.jpeg' },
  { id: 'w21', title: 'Women21', price: '₹1200', image: 'images/women/Women21%20-%201200.jpeg' },
  { id: 'w22', title: 'Women22', price: '₹1320', image: 'images/women/Women22%20-%201320.jpeg' },
  { id: 'w23', title: 'Women23', price: '₹1420', image: 'images/women/Women23%20-%201420.jpeg' },
  { id: 'w24', title: 'Women24', price: '₹1000', image: 'images/women/Women24%20-%201000.jpeg' },
  { id: 'w25', title: 'Women25', price: '₹1300', image: 'images/women/Women25%20-%201300.jpeg' },
  { id: 'w26', title: 'Women26', price: '₹1420', image: 'images/women/Women26%20-%201420.jpeg' },
  { id: 'w27', title: 'Women27', price: '₹1530', image: 'images/women/Women27%20-%201530.jpeg' },
  { id: 'w28', title: 'Women28', price: '₹1200', image: 'images/women/Women28%20-%201200.jpeg' },
  { id: 'w29', title: 'Women29', price: '₹1300', image: 'images/women/Women29%20-%201300.jpeg' },
  { id: 'w3', title: 'Women3', price: '₹1000', image: 'images/women/Women3%20-%201000.jpeg' },
  { id: 'w30', title: 'Women30', price: '₹1400', image: 'images/women/Women30%20-%201400.jpeg' },
  { id: 'w31', title: 'Women31', price: '₹1250', image: 'images/women/Women31%20-%201250.jpeg' },
  { id: 'w32', title: 'Women32', price: '₹1100', image: 'images/women/Women32%20-%201100.jpeg' },
  { id: 'w32b', title: 'Women32', price: '₹1200', image: 'images/women/Women32%20-%201200.jpeg' },
  { id: 'w4', title: 'Women4', price: '₹1500', image: 'images/women/Women4%20-%201500.jpeg' },
  { id: 'w5', title: 'Women5', price: '₹1200', image: 'images/women/Women5%20-%201200.jpeg' },
  { id: 'w6', title: 'Women6', price: '₹1500', image: 'images/women/Women6%20-%201500.jpeg' },
  { id: 'w7', title: 'Women7', price: '₹2000', image: 'images/women/Women7%20-%202000.jpeg' },
  { id: 'w8', title: 'Women8', price: '₹1000', image: 'images/women/Women8%20-%201000.jpeg' },
  { id: 'w9', title: 'Women9', price: '₹1200', image: 'images/women/Women9%20-%201200.jpeg' },
];

const childrenData = [
  { id: 'c1', title: 'Kids Wear 1', price: '₹1500', image: 'images/kids/1-1500.png' },
  { id: 'c10', title: 'Kids Wear 10', price: '₹1520', image: 'images/kids/10-1520.png' },
  { id: 'c11', title: 'Kids Wear 11', price: '₹1750', image: 'images/kids/11-1750.png' },
  { id: 'c12', title: 'Kids Wear 12', price: '₹3000', image: 'images/kids/12-3000.png' },
  { id: 'c2', title: 'Kids Wear 2', price: '₹1850', image: 'images/kids/2-1850.png' },
  { id: 'c3', title: 'Kids Wear 3', price: '₹2350', image: 'images/kids/3-2350.png' },
  { id: 'c4', title: 'Kids Wear 4', price: '₹1450', image: 'images/kids/4-1450.png' },
  { id: 'c5', title: 'Kids Wear 5', price: '₹2300', image: 'images/kids/5-2300.png' },
  { id: 'c6', title: 'Kids Wear 6', price: '₹1250', image: 'images/kids/6-1250.png' },
  { id: 'c7', title: 'Kids Wear 7', price: '₹1000', image: 'images/kids/7-1000.png' },
  { id: 'c8', title: 'Kids Wear 8', price: '₹2500', image: 'images/kids/8-2500.png' },
  { id: 'c9', title: 'Kids Wear 9', price: '₹1450', image: 'images/kids/9-1450.png' },
];

const allProducts = [...womenData, ...childrenData];

const CART_STORAGE_KEY = 'janyafashions_cart';
const state = {
  cart: []
};


/* DOM refs */
// Updated refs for new structure
const womenContainer = document.getElementById('women-container');
const childrenContainer = document.getElementById('children-container');

// ... existing cart refs ...
const cartBtn = document.getElementById('cart-btn');
const cartCount = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartList = document.getElementById('cart-list');
const closeCartBtn = document.getElementById('close-cart');
const clearCartBtn = document.getElementById('clear-cart');
const sendWhatsAppBtn = document.getElementById('send-whatsapp');
const heroWhatsApp = document.getElementById('hero-whatsapp');
const contactPhone = document.getElementById('contact-phone');
const yearSpan = document.getElementById('year');
const nav = document.querySelector('.nav');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = Array.from(document.querySelectorAll('.nav a'));
const floatingWasher = document.querySelector('.floating-washer');

// ... (navCloseOnOutside, etc. remain the same) ...
const navCloseOnOutside = (e) => {
  if (!nav || !menuToggle) return;
  if (!nav.classList.contains('open')) return;
  const clickedInsideMenu = nav.contains(e.target) || menuToggle.contains(e.target);
  if (!clickedInsideMenu) {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
};
const navSectionLinks = navLinks.filter(link => {
  const href = link.getAttribute('href');
  return href && href.startsWith('#');
});
const sectionTargets = navSectionLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
if (contactPhone) {
  contactPhone.textContent = WHATSAPP_NUMBER === "REPLACE_WITH_PHONE_NUMBER" ? "Replace with business number" : `+${WHATSAPP_NUMBER}`;
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return;
    const ids = JSON.parse(raw);
    if (!Array.isArray(ids)) return;
    state.cart = ids
      .map(id => allProducts.find(s => s.id === id)) // Search in all products
      .filter(Boolean);
  } catch {
    state.cart = [];
  }
}

function saveCart() {
  const ids = state.cart.map(item => item.id);
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(ids));
}

function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';
  // Add click event to open modal
  card.onclick = (e) => {
    // Prevent opening modal if clicking the add button directly
    if (e.target.tagName === 'BUTTON') return;
    openProductModal(product);
  };

  card.innerHTML = `
    <div class="product-image-container">
      <img src="${product.image}" alt="${product.title}" class="product-image" loading="lazy">
      <button class="mobile-add-btn" data-add="${product.id}" aria-label="Add to cart">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 5v14M5 12h14"/>
        </svg>
      </button>
    </div>
    <div class="product-details">
      <h4 class="product-title">${product.title}</h4>
      <div class="product-price">${product.price}</div>
      <div class="product-actions">
        <button class="btn btn-accent" data-add="${product.id}">Add to Cart</button>
      </div>
    </div>
  `;
  return card;
}

/* Product Modal Logic */
const productModal = document.getElementById('product-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalPrice = document.getElementById('modal-price');
const modalId = document.getElementById('modal-id');
const modalAddBtn = document.getElementById('modal-add-btn');
const closeModalBtn = document.getElementById('close-modal');

function openProductModal(product) {
  if (!productModal) return;

  modalImg.src = product.image;
  modalTitle.textContent = product.title;
  modalPrice.textContent = product.price;
  modalId.textContent = `Product ID: ${product.id}`;

  // Set onclick event (overwrites previous one)
  // We need to re-fetch the button in case it was somehow replaced or dynamic,
  // but since we are not replacing it anymore, the const ref 'modalAddBtn' is fine
  // IF the DOM wasn't re-rendered.
  // However, safely we can just use the reference we have.

  modalAddBtn.onclick = () => {
    addToCart(product.id);
    closeProductModal();
  };

  productModal.classList.add('show');
  productModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeProductModal() {
  if (!productModal) return;
  productModal.classList.remove('show');
  productModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

if (closeModalBtn) {
  closeModalBtn.addEventListener('click', closeProductModal);
}
// Close on click outside
if (productModal) {
  productModal.addEventListener('click', (e) => {
    if (e.target === productModal) closeProductModal();
  });
}

/* Render services */
function renderServices() {
  // Render Women's
  if (womenContainer) {
    womenContainer.innerHTML = '';
    womenData.forEach(p => {
      womenContainer.appendChild(createProductCard(p));
    });
  }

  // Render Children's
  if (childrenContainer) {
    childrenContainer.innerHTML = '';
    childrenData.forEach(p => {
      childrenContainer.appendChild(createProductCard(p));
    });
  }

  // Attach event listeners to all Add buttons in both containers
  document.querySelectorAll('[data-add]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation(); // Prevent card click
      const id = e.currentTarget.getAttribute('data-add');
      addToCart(id);
    });
  });
}


function addToCart(id) {
  const product = allProducts.find(p => p.id === id); // Search in all products
  if (!product) return;
  state.cart.push(product);
  updateCartUI();
  saveCart();
  // Cart will NOT open automatically now.
  // Optionally show a small toast or badge animation here if desired, but user asked for simple behavior.
}

function removeFromCart(index) {
  state.cart.splice(index, 1);
  updateCartUI();
  saveCart();
}

function clearCart() {
  state.cart = [];
  updateCartUI();
  saveCart();
}

function updateCartUI() {
  if (!cartCount || !cartList) return;
  cartCount.textContent = state.cart.length;
  cartList.innerHTML = '';
  if (state.cart.length === 0) {
    cartList.innerHTML = '<p class="empty muted">No services added yet.</p>';
    return;
  }

  state.cart.forEach((item, idx) => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div>
        <div style="font-weight:600">${item.title}</div>
        <div class="muted" style="font-size:0.95rem">${item.price}</div>
      </div>
      <div>
        <button class="remove muted" data-remove="${idx}" title="Remove">✕</button>
      </div>
    `;
    cartList.appendChild(el);
  });

  cartList.querySelectorAll('[data-remove]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = Number(e.currentTarget.getAttribute('data-remove'));
      removeFromCart(idx);
    });
  });
}

/* Modal open/close */
function openCart() {
  if (!cartModal) return;
  cartModal.setAttribute('aria-hidden', 'false');
}
function closeCart() {
  if (!cartModal) return;
  cartModal.setAttribute('aria-hidden', 'true');
}

/* Build WhatsApp message & open */
function sendToWhatsApp() {
  if (WHATSAPP_NUMBER === "REPLACE_WITH_PHONE_NUMBER") {
    alert('Please set your WhatsApp number in script.js (WHATSAPP_NUMBER) before sending.');
    return;
  }
  if (state.cart.length === 0) {
    alert('No services selected. Add services before sending.');
    return;
  }

  const lines = [];
  lines.push('New order for Janya Fashions');
  lines.push('');
  lines.push('Items:');
  state.cart.forEach((it, i) => {
    lines.push(`${i + 1}. ${it.title} — ${it.price}`);
  });
  lines.push('');
  lines.push('Pickup address:'); // user can fill in
  lines.push('Preferred time:');
  lines.push('');
  lines.push('Please confirm pickup & price.');
  const message = encodeURIComponent(lines.join('\n'));
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  window.open(url, '_blank');
}

/* wire up */
loadCart();
renderServices();
updateCartUI();

if (cartBtn) cartBtn.addEventListener('click', openCart);
if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
if (clearCartBtn) {
  clearCartBtn.addEventListener('click', () => {
    if (confirm('Clear all selected services?')) clearCart();
  });
}
if (sendWhatsAppBtn) sendWhatsAppBtn.addEventListener('click', sendToWhatsApp);
if (heroWhatsApp) {
  heroWhatsApp.addEventListener('click', () => {
    // quick contact if user hasn't selected services
    if (WHATSAPP_NUMBER === "REPLACE_WITH_PHONE_NUMBER") {
      alert('Please set your WhatsApp number in script.js (WHATSAPP_NUMBER).');
      return;
    }
    const txt = encodeURIComponent('Hello Janya Fashions! I would like to enquire about your services.');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${txt}`, '_blank');
  });
}

/* close when clicking outside panel */
if (cartModal) {
  cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) closeCart();
  });
}

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.addEventListener('click', navCloseOnOutside);
}

function updateFloatingWasher() {
  if (!floatingWasher) return;
  const shouldShow = window.scrollY > 120;
  floatingWasher.classList.toggle('show', shouldShow);
}

updateFloatingWasher();
window.addEventListener('scroll', updateFloatingWasher, { passive: true });

/* highlight current section in nav */
function updateActiveNav() {
  if (sectionTargets.length === 0 || navSectionLinks.length === 0) return;
  let activeIndex = 0;
  sectionTargets.forEach((section, idx) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom > 120) {
      activeIndex = idx;
    }
  });
  navSectionLinks.forEach((link, idx) => {
    link.classList.toggle('active', idx === activeIndex);
  });
}

updateActiveNav();
window.addEventListener('scroll', updateActiveNav, { passive: true });
window.addEventListener('resize', updateActiveNav);