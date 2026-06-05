/* ===================================================
   ZELVORA — script.js (Fixed)
=================================================== */

// 1. PRODUCT CATALOG DATA
const PRODUCTS = [
  {
    id: 1,
    name: "Velvet Accent Chair",
    category: "living",
    categoryLabel: "Living Room",
    price: 24500,
    oldPrice: 29500,
    isSale: true,
    isNew: true,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80"
  },
  {
    id: 2,
    name: "Nordic Oak Dining Table",
    category: "dining",
    categoryLabel: "Dining Room",
    price: 48000,
    oldPrice: null,
    isSale: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?w=600&q=80"
  },
  {
    id: 3,
    name: "Tufted King Bedframe",
    category: "bedroom",
    categoryLabel: "Bedroom",
    price: 75000,
    oldPrice: 85000,
    isSale: true,
    isNew: false,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80"
  },
  {
    id: 4,
    name: "Minimalist Study Desk",
    category: "office",
    categoryLabel: "Office",
    price: 18500,
    oldPrice: null,
    isSale: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&q=80"
  },
  {
    id: 5,
    name: "Modern Sliding Wardrobe",
    category: "wardrobe",
    categoryLabel: "Wardrobes",
    price: 85000,
    oldPrice: 95000,
    isSale: true,
    isNew: true,
    image: "https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=600&q=80"
  },
  {
    id: 6,
    name: "Granite Kitchen Island",
    category: "kitchen",
    categoryLabel: "Kitchen",
    price: 120000,
    oldPrice: null,
    isSale: false,
    isNew: false,
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600&q=80"
  },
  {
    id: 7,
    name: "Chesterfield Velvet Sofa",
    category: "living",
    categoryLabel: "Living Room",
    price: 135000,
    oldPrice: 155000,
    isSale: true,
    isNew: false,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80"
  },
  {
    id: 8,
    name: "Floating Bedside Drawer",
    category: "bedroom",
    categoryLabel: "Bedroom",
    price: 9500,
    oldPrice: null,
    isSale: false,
    isNew: false,
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80"
  },
  {
    id: 9,
    name: "Walnut Credenza",
    category: "office",
    categoryLabel: "Office",
    price: 34000,
    oldPrice: 38000,
    isSale: true,
    isNew: false,
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80"
  },
  {
    id: 10,
    name: "Classic Oak Dining Chair",
    category: "dining",
    categoryLabel: "Dining Room",
    price: 16000,
    oldPrice: null,
    isSale: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1567016432779-094069958ea5?w=600&q=80"
  },
  {
    id: 11,
    name: "Dressing Table with Mirror",
    category: "bedroom",
    categoryLabel: "Bedroom",
    price: 42000,
    oldPrice: 48000,
    isSale: true,
    isNew: true,
    image: "https://images.unsplash.com/photo-1618221469555-7f3ad97540d6?w=600&q=80"
  },
  {
    id: 12,
    name: "Modular Glass Bookshelf",
    category: "office",
    categoryLabel: "Office",
    price: 29000,
    oldPrice: null,
    isSale: false,
    isNew: false,
    image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600&q=80"
  }
];

// Showroom contact phone number (WhatsApp format)
const SHOWROOM_WHATSAPP = "923001234567";

// 2. STATE MANAGEMENT (Wishlist & Inquiry List)
let wishlist = JSON.parse(localStorage.getItem('zelvora_wishlist')) || [];
let inquiryList = JSON.parse(localStorage.getItem('zelvora_inquiry')) || [];

// Update inquiry list on load
document.addEventListener('DOMContentLoaded', () => {
  initCommon();
  initHomeSlider();
  initHomeProducts();
  updateInquiryUI();
  updateWishlistUI();
});

// -------------------------------------------------------
// TOAST NOTIFICATION (FIX #1: replaces alert() calls)
// -------------------------------------------------------
function showToast(message, type = 'success') {
  // Remove any existing toast
  const existing = document.getElementById('zelvora-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'zelvora-toast';
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 28px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: ${type === 'success' ? '#2c2c2c' : '#b00'};
    color: #fff;
    padding: 12px 24px;
    border-radius: 6px;
    font-size: 13.5px;
    font-family: 'Jost', sans-serif;
    font-weight: 500;
    letter-spacing: 0.02em;
    z-index: 99999;
    opacity: 0;
    transition: opacity 0.25s ease, transform 0.25s ease;
    pointer-events: none;
    box-shadow: 0 4px 20px rgba(0,0,0,0.25);
  `;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// 3. COMMON INTERACTIVE ELEMENTS (Header, Mobile Nav, Search Overlay)
function initCommon() {
  // Sticky scroll header
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  const ham = document.getElementById('ham');
  const mobNav = document.getElementById('mob-nav');
  if (ham && mobNav) {
    ham.addEventListener('click', () => {
      mobNav.classList.toggle('open');
      ham.classList.toggle('active');
    });
  }

  // Search Toggle
  const searchBtn = document.getElementById('search-btn');
  const searchDrop = document.getElementById('search-drop');
  const searchInp = document.getElementById('search-inp');

  if (searchBtn && searchDrop) {
    searchBtn.addEventListener('click', () => {
      searchDrop.classList.add('open');
      if (searchInp) searchInp.focus();
    });
  }

  // Search submission (redirects to shop page with search query)
  if (searchInp) {
    searchInp.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && searchInp.value.trim() !== '') {
        window.location.href = `shop.html?search=${encodeURIComponent(searchInp.value.trim())}`;
      }
    });
  }

  // FIX #9: Target inquiry sidebar specifically by ID, not generic .cart-head h3 selector
  // The sidebar headings are already correct in HTML — no need to overwrite them here.

  // Setup sidebar toggles
  const cartBtn = document.getElementById('cart-btn');
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartBackdrop = document.getElementById('cart-backdrop');

  if (cartBtn && cartSidebar && cartBackdrop) {
    cartBtn.addEventListener('click', () => {
      cartSidebar.classList.add('open');
      cartBackdrop.classList.add('open');
    });
  }

  const wishlistBtn = document.getElementById('wishlist-btn');
  const wishlistSidebar = document.getElementById('wishlist-sidebar');
  const wishlistBackdrop = document.getElementById('wishlist-backdrop');

  if (wishlistBtn && wishlistSidebar && wishlistBackdrop) {
    wishlistBtn.addEventListener('click', () => {
      wishlistSidebar.classList.add('open');
      wishlistBackdrop.classList.add('open');
    });
  }

  const profileBtn = document.getElementById('profile-btn');
  const profileSidebar = document.getElementById('profile-sidebar');
  const profileBackdrop = document.getElementById('profile-backdrop');

  if (profileBtn && profileSidebar && profileBackdrop) {
    profileBtn.addEventListener('click', () => {
      const prof = JSON.parse(localStorage.getItem('zelvora_profile')) || {};
      const nameInp = document.getElementById('prof-name');
      const phoneInp = document.getElementById('prof-phone');
      const cityInp = document.getElementById('prof-city');
      const addressInp = document.getElementById('prof-address');
      
      if (nameInp) nameInp.value = prof.name || '';
      if (phoneInp) phoneInp.value = prof.phone || '';
      if (cityInp) cityInp.value = prof.city || '';
      if (addressInp) addressInp.value = prof.address || '';

      profileSidebar.classList.add('open');
      profileBackdrop.classList.add('open');
    });
  }
}

window.closeSearch = function() {
  const searchDrop = document.getElementById('search-drop');
  if (searchDrop) searchDrop.classList.remove('open');
};

window.closeCart = function() {
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartBackdrop = document.getElementById('cart-backdrop');
  if (cartSidebar) cartSidebar.classList.remove('open');
  if (cartBackdrop) cartBackdrop.classList.remove('open');
};

// 4. HERO CAROUSEL SLIDER MECHANICS
let currentSlide = 0;
let slideInterval;
const SLIDE_DURATION = 5000;

function initHomeSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hdot');
  if (slides.length === 0) return;

  window.goSlide = function(index) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    resetSlideTimer();
  };

  window.nextSlide = function() {
    window.goSlide(currentSlide + 1);
  };

  window.prevSlide = function() {
    window.goSlide(currentSlide - 1);
  };

  function resetSlideTimer() {
    clearInterval(slideInterval);
    slideInterval = setInterval(window.nextSlide, SLIDE_DURATION);
  }

  resetSlideTimer();
}

// 5. HOME PAGE PRODUCTS RENDERING
function initHomeProducts() {
  const prodGrid = document.getElementById('prod-grid');
  const bestGrid = document.getElementById('best-grid');
  
  if (!prodGrid && !bestGrid) return;

  // Render New Arrivals
  if (prodGrid) {
    renderGrid(PRODUCTS.slice(0, 8), prodGrid);

    // Tab filtering
    const tabs = document.querySelectorAll('#filter-tabs .ftab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        const filter = tab.getAttribute('data-f');
        let filteredProducts = PRODUCTS;

        if (filter === 'living' || filter === 'bedroom' || filter === 'dining') {
          filteredProducts = PRODUCTS.filter(p => p.category === filter);
        } else if (filter === 'sale') {
          filteredProducts = PRODUCTS.filter(p => p.isSale);
        }
        
        renderGrid(filteredProducts.slice(0, 8), prodGrid);
      });
    });
  }

  // Render Best Sellers (4 products)
  if (bestGrid) {
    const bestSellers = PRODUCTS.filter(p => !p.isNew || p.isSale).slice(0, 4);
    renderGrid(bestSellers, bestGrid);
  }
}

// Helper function to render a product grid
function renderGrid(productsList, container) {
  container.innerHTML = '';
  if (productsList.length === 0) {
    container.innerHTML = '<p class="cart-empty">No products found in this category.</p>';
    return;
  }

  productsList.forEach(product => {
    const isFav = wishlist.includes(product.id);
    const card = document.createElement('div');
    card.className = 'p-card';
    
    let badgeHtml = '';
    if (product.isNew) badgeHtml += `<span class="p-badge badge-new">New</span>`;
    if (product.isSale) badgeHtml += `<span class="p-badge badge-sale">Sale</span>`;

    let pricingHtml = '';
    if (product.isSale && product.oldPrice) {
      pricingHtml = `
        <span class="p-price">Rs. ${product.price.toLocaleString()}</span>
        <span class="p-old">Rs. ${product.oldPrice.toLocaleString()}</span>
        <span class="p-save">Save Rs. ${(product.oldPrice - product.price).toLocaleString()}</span>
      `;
    } else {
      pricingHtml = `<span class="p-price">Rs. ${product.price.toLocaleString()}</span>`;
    }

    card.innerHTML = `
      <div class="p-img">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${badgeHtml}
        <div class="p-actions">
          <button class="p-act-btn fav-btn ${isFav ? 'active' : ''}" onclick="toggleWishlist(${product.id}, this)" aria-label="Add to Wishlist">
            <svg width="14" height="14" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <span>Wishlist</span>
          </button>
          <button class="p-act-btn" onclick="directInquire(${product.id})">Quick Inquiry</button>
        </div>
      </div>
      <div class="p-info">
        <div class="p-cat">${product.categoryLabel}</div>
        <h3 class="p-name"><a href="shop.html?search=${encodeURIComponent(product.name)}">${product.name}</a></h3>
        <div class="p-pricing">
          ${pricingHtml}
        </div>
        <button class="p-cart-btn" onclick="toggleInquiryItem(${product.id})">
          ${inquiryList.includes(product.id) ? '✓ Added to Inquiry' : 'Add to Inquiry List'}
        </button>
      </div>
    `;
    container.appendChild(card);
  });
}

// 6. WISHLIST MANAGEMENT
// FIX #1: Replaced alert() with toast notifications
window.toggleWishlist = function(productId, btn) {
  const index = wishlist.indexOf(productId);
  if (index === -1) {
    wishlist.push(productId);
    showToast('Added to Wishlist ♥');
  } else {
    wishlist.splice(index, 1);
    showToast('Removed from Wishlist');
  }
  localStorage.setItem('zelvora_wishlist', JSON.stringify(wishlist));
  
  updateWishlistUI();
  
  if (btn) {
    const svg = btn.querySelector('svg');
    if (wishlist.includes(productId)) {
      btn.classList.add('active');
      svg.setAttribute('fill', 'currentColor');
    } else {
      btn.classList.remove('active');
      svg.setAttribute('fill', 'none');
    }
  }
};

function updateWishlistUI() {
  const countBadge = document.getElementById('wishlist-dot');
  const itemsContainer = document.getElementById('wishlist-items');

  if (countBadge) {
    countBadge.textContent = wishlist.length;
  }

  if (itemsContainer) {
    if (wishlist.length === 0) {
      itemsContainer.innerHTML = '<p class="cart-empty">Your wishlist is empty. Add items to save them here.</p>';
      return;
    }

    itemsContainer.innerHTML = '';
    wishlist.forEach(id => {
      const product = PRODUCTS.find(p => p.id === id);
      if (!product) return;

      const itemRow = document.createElement('div');
      itemRow.className = 'cart-item';
      itemRow.innerHTML = `
        <img src="${product.image}" class="cart-item-img" alt="${product.name}">
        <div class="cart-item-info">
          <h4 class="cart-item-name">${product.name}</h4>
          <div class="cart-item-price">Rs. ${product.price.toLocaleString()}</div>
        </div>
        <button class="cart-item-rm" onclick="toggleWishlist(${product.id}, null)" aria-label="Remove">✕</button>
      `;
      itemsContainer.appendChild(itemRow);
    });
  }
}

window.closeWishlistSidebar = function() {
  const wishlistSidebar = document.getElementById('wishlist-sidebar');
  const wishlistBackdrop = document.getElementById('wishlist-backdrop');
  if (wishlistSidebar) wishlistSidebar.classList.remove('open');
  if (wishlistBackdrop) wishlistBackdrop.classList.remove('open');
};

window.addAllWishlistToInquiry = function(e) {
  if (e) e.preventDefault();
  if (wishlist.length === 0) {
    showToast('Your wishlist is empty!', 'error');
    return;
  }

  let added = 0;
  wishlist.forEach(id => {
    if (!inquiryList.includes(id)) {
      inquiryList.push(id);
      added++;
    }
  });

  localStorage.setItem('zelvora_inquiry', JSON.stringify(inquiryList));
  updateInquiryUI();
  
  window.closeWishlistSidebar();
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartBackdrop = document.getElementById('cart-backdrop');
  if (cartSidebar && cartBackdrop) {
    cartSidebar.classList.add('open');
    cartBackdrop.classList.add('open');
  }

  // FIX #2: Only update button texts, don't full re-render grids
  updateAllInquiryButtons();

  showToast(`Added ${added} item${added !== 1 ? 's' : ''} to Inquiry List`);
};

window.closeProfileSidebar = function() {
  const profileSidebar = document.getElementById('profile-sidebar');
  const profileBackdrop = document.getElementById('profile-backdrop');
  if (profileSidebar) profileSidebar.classList.remove('open');
  if (profileBackdrop) profileBackdrop.classList.remove('open');
};

window.saveProfile = function(e) {
  if (e) e.preventDefault();
  const nameVal = document.getElementById('prof-name').value.trim();
  const phoneVal = document.getElementById('prof-phone').value.trim();
  const cityVal = document.getElementById('prof-city').value.trim();
  const addressVal = document.getElementById('prof-address').value.trim();

  const profileData = { name: nameVal, phone: phoneVal, city: cityVal, address: addressVal };
  localStorage.setItem('zelvora_profile', JSON.stringify(profileData));

  const savedMsg = document.getElementById('prof-saved-msg');
  if (savedMsg) {
    savedMsg.style.display = 'block';
    setTimeout(() => {
      savedMsg.style.display = 'none';
      window.closeProfileSidebar();
    }, 1500);
  }
};

// 7. INQUIRY SIDEBAR MANAGEMENT
// FIX #2: Update only the affected button instead of re-rendering entire grid
function updateAllInquiryButtons() {
  document.querySelectorAll('.p-cart-btn').forEach(btn => {
    const onclickAttr = btn.getAttribute('onclick');
    if (!onclickAttr) return;
    const match = onclickAttr.match(/toggleInquiryItem\((\d+)\)/);
    if (!match) return;
    const id = parseInt(match[1]);
    btn.textContent = inquiryList.includes(id) ? '✓ Added to Inquiry' : 'Add to Inquiry List';
  });
}

window.toggleInquiryItem = function(productId) {
  const index = inquiryList.indexOf(productId);
  if (index === -1) {
    inquiryList.push(productId);
    showToast('Added to Inquiry List');
  } else {
    inquiryList.splice(index, 1);
    showToast('Removed from Inquiry List');
  }
  localStorage.setItem('zelvora_inquiry', JSON.stringify(inquiryList));
  updateInquiryUI();

  // FIX #2: Just update buttons text, no full re-render
  updateAllInquiryButtons();

  // Shop page has its own render function — call that if available
  if (typeof window.renderShopCatalog === 'function') {
    window.renderShopCatalog();
  }
};

function updateInquiryUI() {
  const countBadge = document.getElementById('cart-dot');
  const itemsContainer = document.getElementById('cart-items');
  const totalVal = document.getElementById('cart-total-val');

  if (countBadge) {
    countBadge.textContent = inquiryList.length;
  }

  if (itemsContainer) {
    if (inquiryList.length === 0) {
      itemsContainer.innerHTML = '<p class="cart-empty">Your inquiry list is empty. Add furniture items to inquire about multiple pieces.</p>';
      if (totalVal) totalVal.textContent = "Rs. 0";
      return;
    }

    itemsContainer.innerHTML = '';
    let totalEstimated = 0;

    inquiryList.forEach(id => {
      const product = PRODUCTS.find(p => p.id === id);
      if (!product) return;

      totalEstimated += product.price;

      const itemRow = document.createElement('div');
      itemRow.className = 'cart-item';
      itemRow.innerHTML = `
        <img src="${product.image}" class="cart-item-img" alt="${product.name}">
        <div class="cart-item-info">
          <h4 class="cart-item-name">${product.name}</h4>
          <div class="cart-item-price">Rs. ${product.price.toLocaleString()}</div>
        </div>
        <button class="cart-item-rm" onclick="toggleInquiryItem(${product.id})" aria-label="Remove">✕</button>
      `;
      itemsContainer.appendChild(itemRow);
    });

    if (totalVal) {
      totalVal.textContent = `Rs. ${totalEstimated.toLocaleString()}`;
    }
  }
}

// 8. WHATSAPP INQUIRY FLOWS
window.directInquire = function(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const prof = JSON.parse(localStorage.getItem('zelvora_profile')) || {};
  let customerIntro = prof.name
    ? `Hi Zelvora, my name is ${prof.name}${prof.city ? ` from ${prof.city}` : ''}.\n\n`
    : `Hi Zelvora, `;

  const text = `${customerIntro}I am interested in inquiring about the following item:\n\n- *${product.name}* (Rs. ${product.price.toLocaleString()})\n\nPlease let me know if it is available and what the custom order time is. Thank you!`;
  const url = `https://wa.me/${SHOWROOM_WHATSAPP}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
};

// FIX #3: Accept and prevent default on the event parameter
function sendInquiryWhatsApp(event) {
  if (event) event.preventDefault();

  if (inquiryList.length === 0) {
    showToast('Please add items to your Inquiry List first!', 'error');
    return;
  }

  const prof = JSON.parse(localStorage.getItem('zelvora_profile')) || {};
  let customerIntro = prof.name
    ? `Hi Zelvora, my name is ${prof.name}${prof.city ? ` from ${prof.city}` : ''}.\n\n`
    : `Hi Zelvora, `;

  let text = `${customerIntro}I am interested in inquiring about the following custom furniture pieces:\n\n`;
  let totalInquiryPrice = 0;

  inquiryList.forEach((id, idx) => {
    const product = PRODUCTS.find(p => p.id === id);
    if (product) {
      text += `${idx + 1}. *${product.name}* — Rs. ${product.price.toLocaleString()}\n`;
      totalInquiryPrice += product.price;
    }
  });

  text += `\n*Total Estimated Price:* Rs. ${totalInquiryPrice.toLocaleString()}\n\nPlease provide information regarding availability and shipment costs. Thank you!`;
  
  const url = `https://wa.me/${SHOWROOM_WHATSAPP}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
}

// 9. CONTACT FORM — FIX #5: Send form data via WhatsApp instead of silently resetting
window.sendMsg = function(event) {
  event.preventDefault();
  const form = event.target;
  const okMsg = document.getElementById('form-ok');

  const name = form.querySelector('input[type="text"]').value.trim();
  const phone = form.querySelector('input[type="tel"]').value.trim();
  const email = form.querySelector('input[type="email"]').value.trim();
  const interest = form.querySelector('select').value;
  const message = form.querySelector('textarea').value.trim();

  const text = `Hi Zelvora! I have a showroom inquiry.\n\n*Name:* ${name}\n*Phone:* ${phone || 'N/A'}\n*Email:* ${email}\n*Interested In:* ${interest}\n*Message:* ${message || 'N/A'}\n\nPlease get back to me. Thank you!`;
  const url = `https://wa.me/${SHOWROOM_WHATSAPP}?text=${encodeURIComponent(text)}`;

  if (okMsg) {
    okMsg.style.display = 'block';
    setTimeout(() => {
      okMsg.style.display = 'none';
      form.reset();
    }, 4000);
  }

  window.open(url, '_blank');
};

// Export variables and functions for the shop page
window.PRODUCTS = PRODUCTS;
window.inquiryList = inquiryList;
window.wishlist = wishlist;
window.updateInquiryUI = updateInquiryUI;
window.sendInquiryWhatsApp = sendInquiryWhatsApp;
window.renderGrid = renderGrid;
window.updateWishlistUI = updateWishlistUI;
window.closeProfileSidebar = closeProfileSidebar;
window.saveProfile = saveProfile;
window.showToast = showToast;
window.updateAllInquiryButtons = updateAllInquiryButtons;
