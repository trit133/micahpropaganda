// Northmade shared UI: header, footer, cart drawer, search overlay, wishlist.

const CART_KEY = "northmade_cart";
const WISHLIST_KEY = "northmade_wishlist";

// Render header and footer from a single function to keep them in sync
function renderHeader() {
  return `
    <div class="announcement-bar">Free shipping on orders over $75</div>
    <a href="#main" class="skip-link">Skip to content</a>
    <header>
      <nav>
        <a href="index.html" class="logo">Northmade</a>
        <div class="nav-links">
          <a href="shop.html">Shop</a>
          <a href="shop.html?gender=men">Men</a>
          <a href="shop.html?gender=women">Women</a>
          <a href="about.html">About</a>
        </div>
        <div class="nav-icons">
          <button class="icon-btn" onclick="toggleSearch()" aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </button>
          <button class="icon-btn" id="cartBtn" onclick="toggleCart()" aria-label="Bag, 0 items">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <span class="cart-badge" id="cartBadge" style="display:none">0</span>
          </button>
          <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>
    </header>
  `;
}

function renderFooter() {
  return `
    <footer>
      <div class="footer-content">
        <div class="footer-section">
          <h3>Shop</h3>
          <a href="shop.html">All Products</a>
          <a href="shop.html?category=tees">Tees</a>
          <a href="shop.html?category=trousers">Trousers</a>
          <a href="shop.html?category=outerwear">Outerwear</a>
        </div>
        <div class="footer-section">
          <h3>Help</h3>
          <a href="faq.html">FAQ</a>
          <a href="faq.html#shipping">Shipping</a>
          <a href="faq.html#returns">Returns</a>
          <a href="faq.html#sizing">Sizing</a>
        </div>
        <div class="footer-section">
          <h3>Company</h3>
          <a href="about.html">About</a>
          <a href="about.html#materials">Materials</a>
          <a href="about.html#factories">Factories</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 Northmade. All rights reserved.</p>
        <div class="footer-social">
          <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          <a href="https://x.com" target="_blank" rel="noopener" aria-label="X (Twitter)">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
            </svg>
          </a>
        </div>
      </div>
    </footer>
    <div class="overlay" id="overlay" onclick="toggleCart()"></div>
    <div class="cart-drawer" id="cartDrawer">
      <div class="cart-header">
        <h2>Your Bag</h2>
        <button class="close-btn" onclick="toggleCart()" aria-label="Close cart">&times;</button>
      </div>
      <div class="cart-body" id="cartBody"></div>
      <div class="cart-footer">
        <div class="cart-total">
          <span>Subtotal</span>
          <span id="cartTotal">$0.00</span>
        </div>
        <div class="free-shipping-progress">
          <div class="progress-bar">
            <div class="progress-fill" id="shippingProgress"></div>
          </div>
          <p class="progress-text" id="shippingText">Add $75.00 more for free shipping</p>
        </div>
        <button class="btn btn-primary btn-block" onclick="checkout()">Checkout</button>
      </div>
    </div>
    <div class="search-overlay" id="searchOverlay">
      <div class="search-content">
        <div class="search-header">
          <h2>Search</h2>
          <button class="close-btn" onclick="toggleSearch()" aria-label="Close search">&times;</button>
        </div>
        <input type="text" id="searchInput" class="search-input" placeholder="Search products..." autocomplete="off">
        <div id="searchResults" class="search-results"></div>
      </div>
    </div>
  `;
}

// Cart functions
function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId, size, color, quantity = 1) {
  const cart = getCart();
  const product = getProductById(productId);
  if (!product) return;

  const existingIndex = cart.findIndex(
    item => item.id === productId && item.size === size && item.color === color
  );

  if (existingIndex > -1) {
    cart[existingIndex].quantity += quantity;
  } else {
    cart.push({ id: productId, size, color, quantity });
  }

  saveCart(cart);
  updateCartBadge();
  showNotification(`${product.name} added to cart`);
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCartDrawer();
}

function updateQuantity(index, delta) {
  const cart = getCart();
  if (cart[index]) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
    saveCart(cart);
    renderCartDrawer();
  }
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((sum, item) => {
    const product = getProductById(item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function getCartCount() {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Wishlist functions
function getWishlist() {
  return JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
}

function toggleWishlist(productId) {
  let wishlist = getWishlist();
  const index = wishlist.indexOf(productId);
  
  if (index > -1) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push(productId);
  }
  
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  updateWishlistIcons();
}

function isInWishlist(productId) {
  return getWishlist().includes(productId);
}

// UI rendering
function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  const cartBtn = document.getElementById("cartBtn");
  if (badge) {
    const count = getCartCount();
    badge.textContent = count;
    badge.style.display = count > 0 ? "flex" : "none";
  }
  if (cartBtn) {
    const count = getCartCount();
    cartBtn.setAttribute("aria-label", `Bag, ${count} ${count === 1 ? 'item' : 'items'}`);
  }
}

function updateWishlistIcons() {
  document.querySelectorAll("[data-wishlist]").forEach(btn => {
    const id = btn.dataset.wishlist;
    const heart = btn.querySelector(".heart-icon");
    if (heart) {
      heart.style.fill = isInWishlist(id) ? "currentColor" : "none";
    }
  });
}

function renderCartDrawer() {
  const cart = getCart();
  const itemsContainer = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  const progressEl = document.getElementById("freeShippingProgress");

  if (!itemsContainer) return;

  if (cart.length === 0) {
    itemsContainer.innerHTML = '<p class="cart-empty">Your cart is empty</p>';
    if (totalEl) totalEl.textContent = "$0.00";
    if (progressEl) progressEl.style.width = "0%";
    return;
  }

  const FREE_SHIPPING_THRESHOLD = 75;
  const subtotal = getCartTotal();
  const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);

  if (progressEl) progressEl.style.width = `${progress}%`;

  itemsContainer.innerHTML = cart
    .map((item, index) => {
      const product = getProductById(item.id);
      if (!product) return "";
      const colorway = product.colorways.find(c => c.name === item.color) || product.colorways[0];
      const svgMarkup = garmentSVG(product.svg, colorway.hex);
      return `
        <div class="cart-item">
          <div class="cart-item-image">
            ${svgMarkup}
          </div>
          <div class="cart-item-info">
            <div class="cart-item-name">${product.name}</div>
            <div class="cart-item-meta">
              ${item.size} · ${item.color}
            </div>
            <div class="cart-item-price">${formatPrice(product.price)}</div>
            <div class="cart-item-controls">
              <div class="quantity-control">
                <button onclick="updateQuantity(${index}, -1)" aria-label="Decrease quantity">−</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${index}, 1)" aria-label="Increase quantity">+</button>
              </div>
              <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  if (totalEl) totalEl.textContent = formatPrice(subtotal);
}

function toggleCart() {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("overlay");
  
  if (drawer.classList.contains("open")) {
    drawer.classList.remove("open");
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  } else {
    renderCartDrawer();
    drawer.classList.add("open");
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }
}

function toggleSearch() {
  const overlay = document.getElementById("searchOverlay");
  if (overlay.classList.contains("open")) {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  } else {
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
    setTimeout(() => {
      const input = document.getElementById("searchInput");
      if (input) input.focus();
    }, 100);
  }
}

function showNotification(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => toast.classList.add("show"), 10);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function renderProductCard(product) {
  const inWishlist = isInWishlist(product.id);
  const primaryColor = product.colorways[0];
  const svgMarkup = garmentSVG(product.svg, primaryColor.hex);
  
  return `
    <article class="product-card" data-product-id="${product.id}">
      <a href="product.html?id=${product.id}" class="product-card-link">
        <div class="product-image">
          ${svgMarkup}
          ${product.isNew ? '<span class="badge">New</span>' : ''}
        </div>
        <div class="product-info">
          <h3 class="product-name">${product.name}</h3>
          <div class="product-price">${formatPrice(product.price)}</div>
          <div class="product-colors">
            ${product.colorways.slice(0, 3).map(c => 
              `<span class="color-dot" style="background:${c.hex}" title="${c.name}"></span>`
            ).join('')}
            ${product.colorways.length > 3 ? `<span class="color-more">+${product.colorways.length - 3}</span>` : ''}
          </div>
        </div>
      </a>
      <button class="wishlist-btn" data-wishlist="${product.id}" aria-label="Add to wishlist" onclick="event.preventDefault(); toggleWishlist('${product.id}')">
        <svg class="heart-icon" width="20" height="20" viewBox="0 0 24 24" fill="${inWishlist ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      </button>
    </article>
  `;
}

function initHeader() {
  // Mobile menu toggle
  const menuBtn = document.getElementById("mobileMenuBtn");
  const nav = document.querySelector(".nav-links");
  
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      nav.classList.toggle("open");
      menuBtn.classList.toggle("open");
    });
  }

  // Close mobile menu on link click
  nav?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn?.classList.remove("open");
    });
  });

  // Search overlay close on escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const searchOverlay = document.getElementById("searchOverlay");
      const cartDrawer = document.getElementById("cartDrawer");
      const overlay = document.getElementById("overlay");
      
      if (searchOverlay?.classList.contains("open")) {
        toggleSearch();
      } else if (cartDrawer?.classList.contains("open")) {
        toggleCart();
      }
    }
  });

  // Search functionality
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();
      const resultsContainer = document.getElementById("searchResults");
      
      if (!resultsContainer) return;
      
      if (query.length < 2) {
        resultsContainer.innerHTML = "";
        return;
      }
      
      const matches = PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.category.toLowerCase().includes(query)
      ).slice(0, 8);
      
      if (matches.length === 0) {
        resultsContainer.innerHTML = '<p class="search-no-results">No products found</p>';
        return;
      }
      
      resultsContainer.innerHTML = matches.map(p => {
        const svgMarkup = garmentSVG(p.svg, p.colorways[0].hex);
        return `
        <a href="product.html?id=${p.id}" class="search-result" onclick="toggleSearch()">
          <div class="search-result-image">${svgMarkup}</div>
          <div>
            <div class="search-result-name">${p.name}</div>
            <div class="search-result-price">${formatPrice(p.price)}</div>
          </div>
        </a>
      `;
      }).join("");
    });
  }
}

function checkout() {
  const cart = getCart();
  if (cart.length === 0) {
    showNotification('Your cart is empty');
    return;
  }
  
  // Create checkout modal
  const modal = document.createElement('div');
  modal.className = 'checkout-modal';
  modal.innerHTML = `
    <div class="checkout-overlay" onclick="closeCheckout()"></div>
    <div class="checkout-content">
      <div class="checkout-header">
        <h2>Checkout</h2>
        <button class="close-btn" onclick="closeCheckout()" aria-label="Close checkout">&times;</button>
      </div>
      <div class="checkout-body">
        <p class="checkout-note">This is a demo checkout. No payment will be processed.</p>
        
        <form id="checkoutForm" class="checkout-form">
          <div class="form-group">
            <label for="email">Email *</label>
            <input type="email" id="email" name="email" required>
          </div>
          
          <div class="form-group">
            <label for="name">Full Name *</label>
            <input type="text" id="name" name="name" required>
          </div>
          
          <div class="form-group">
            <label for="address">Shipping Address *</label>
            <input type="text" id="address" name="address" required>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label for="city">City *</label>
              <input type="text" id="city" name="city" required>
            </div>
            
            <div class="form-group">
              <label for="zip">ZIP Code *</label>
              <input type="text" id="zip" name="zip" required>
            </div>
          </div>
          
          <div class="checkout-summary">
            <h3>Order Summary</h3>
            <div class="summary-items">
              ${cart.map(item => {
                const product = getProductById(item.id);
                return `
                  <div class="summary-item">
                    <span>${product.name} (${item.size}, ${item.color}) × ${item.quantity}</span>
                    <span>${formatPrice(product.price * item.quantity)}</span>
                  </div>
                `;
              }).join('')}
            </div>
            <div class="summary-total">
              <strong>Total</strong>
              <strong>${formatPrice(getCartTotal())}</strong>
            </div>
          </div>
          
          <button type="submit" class="btn btn-primary" style="width:100%">Place Order</button>
        </form>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Handle form submission
  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Clear cart
    saveCart([]);
    updateCartBadge();
    
    // Show confirmation
    modal.querySelector('.checkout-body').innerHTML = `
      <div class="checkout-success">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--accent); margin-bottom: var(--space-md);">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
        <h2>Order Placed</h2>
        <p>Thank you for your order. This is a demo—no payment was processed.</p>
        <button class="btn btn-primary" onclick="closeCheckout()">Continue Shopping</button>
      </div>
    `;
  });
  
  // Trap focus
  setTimeout(() => {
    document.getElementById('email').focus();
  }, 100);
}

function closeCheckout() {
  const modal = document.querySelector('.checkout-modal');
  if (modal) {
    modal.remove();
    toggleCart(); // Close cart drawer if open
  }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  initHeader();
  updateWishlistIcons();
});
