// ============================================
// COMMON.JS - Use on ALL pages (home + shop)
// ============================================

// Sample Products Data - Shared across all pages
const products = [
  { id: 1, name: 'Vanilla Dream Candle', category: 'candles', price: 2500, oldPrice: 3000, image: 'https://images.unsplash.com/photo-1602874801006-94c325d2c3ee?w=400', description: 'Warm vanilla scent with hints of caramel', badge: 'sale' },
  { id: 2, name: 'Lavender Bliss', category: 'candles', price: 2200, image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400', description: 'Calming lavender for peaceful evenings', badge: 'new' },
  { id: 3, name: 'Ocean Breeze Spray', category: 'sprays', price: 1800, image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400', description: 'Fresh ocean scent for any room' },
  { id: 4, name: 'Rose Garden Diffuser', category: 'diffusers', price: 3200, image: 'https://images.unsplash.com/photo-1602874801006-94c325d2c3ee?w=400', description: 'Elegant rose fragrance diffuser', badge: 'new' },
  { id: 5, name: 'Citrus Burst Candle', category: 'candles', price: 2400, oldPrice: 2800, image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400', description: 'Energizing citrus blend', badge: 'sale' },
  { id: 6, name: 'Sandalwood Scentick', category: 'scenticks', price: 1500, image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400', description: 'Premium sandalwood aroma stick' },
  { id: 7, name: 'Jasmine Night Spray', category: 'sprays', price: 1900, image: 'https://images.unsplash.com/photo-1602874801006-94c325d2c3ee?w=400', description: 'Exotic jasmine room spray', badge: 'new' },
  { id: 8, name: 'Amber Wood Candle', category: 'candles', price: 2800, image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400', description: 'Rich amber and wood notes' },
  { id: 9, name: 'Mint Fresh Diffuser', category: 'diffusers', price: 2900, image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400', description: 'Refreshing mint diffuser' },
  { id: 10, name: 'Cinnamon Spice Candle', category: 'candles', price: 2300, oldPrice: 2700, image: 'https://images.unsplash.com/photo-1602874801006-94c325d2c3ee?w=400', description: 'Warm cinnamon spice blend', badge: 'sale' },
  { id: 11, name: 'Cherry Blossom Spray', category: 'sprays', price: 2000, image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400', description: 'Delicate cherry blossom scent', badge: 'new' },
  { id: 12, name: 'Eucalyptus Scentick', category: 'scenticks', price: 1600, image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400', description: 'Therapeutic eucalyptus aroma' }
];

// Cart - Shared across all pages
let cart = JSON.parse(localStorage.getItem('syedScentsCart')) || [];

// ============================================
// CART FUNCTIONS
// ============================================

function saveCart() {
  localStorage.setItem('syedScentsCart', JSON.stringify(cart));
}

function updateCartUI() {
  const cartBadge = document.getElementById('cartBadge');
  const cartItemCount = document.getElementById('cartItemCount');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartItems = document.getElementById('cartItems');
  const cartFooter = document.getElementById('cartFooter');
  const cartSubtotal = document.getElementById('cartSubtotal');

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cartBadge) cartBadge.textContent = totalItems;
  if (cartItemCount) cartItemCount.textContent = totalItems;

  if (!cartItems) return; // Cart sidebar doesn't exist on this page

  if (cart.length === 0) {
    cartEmpty.style.display = 'block';
    cartItems.style.display = 'none';
    cartFooter.style.display = 'none';
  } else {
    cartEmpty.style.display = 'none';
    cartItems.style.display = 'block';
    cartFooter.style.display = 'block';

    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-category">${item.category}</div>
          <div class="cart-item-price">Rs ${item.price.toLocaleString()}</div>
          <div class="cart-item-actions">
            <button class="qty-btn" onclick="decreaseQuantity(${item.id}); event.stopPropagation();" ${item.quantity <= 1 ? 'disabled' : ''}>
              <i class="bi bi-dash"></i>
            </button>
            <span class="qty-display">${item.quantity}</span>
            <button class="qty-btn" onclick="increaseQuantity(${item.id}); event.stopPropagation();">
              <i class="bi bi-plus"></i>
            </button>
            <button class="remove-item" onclick="removeFromCart(${item.id}); event.stopPropagation();" title="Remove">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');

    cartSubtotal.textContent = `Rs ${subtotal.toLocaleString()}`;
  }
}

window.openCart = function () {
  const cartSidebar = document.getElementById('cartSidebar');
  const cartOverlay = document.getElementById('cartOverlay');
  if (cartSidebar) {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
};

window.closeCart = function () {
  const cartSidebar = document.getElementById('cartSidebar');
  const cartOverlay = document.getElementById('cartOverlay');
  if (cartSidebar) {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
};

window.addToCart = function (productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCart();
  updateCartUI();

  // Show notification
  if (event && event.target) {
    const btn = event.target.closest('.add-to-cart-btn');
    if (btn) {
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<i class="bi bi-check2"></i>';
      btn.style.background = '#000';
      btn.style.color = '#fff';
      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        btn.style.color = '';
      }, 1000);
    }
  }
};

window.increaseQuantity = function (productId) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity += 1;
    saveCart();
    updateCartUI();
  }
};

window.decreaseQuantity = function (productId) {
  const item = cart.find(item => item.id === productId);
  if (item && item.quantity > 1) {
    item.quantity -= 1;
    saveCart();
    updateCartUI();
  }
};

window.removeFromCart = function (productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
};

window.checkout = function () {
  if (cart.length === 0) return;

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  alert(`Proceeding to checkout!\n\nTotal Items: ${cart.reduce((sum, item) => sum + item.quantity, 0)}\nTotal Amount: Rs ${total.toLocaleString()}\n\nThis would redirect to checkout page.`);
};

// ============================================
// SEARCH FUNCTIONS
// ============================================

// Debounce utility
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function renderSearchDropdown(results, dropdownElement, isMobile = false) {
  if (results.length === 0) {
    dropdownElement.innerHTML = `
      <div class="search-no-results">
        <i class="bi bi-search"></i>
        <div>No products found</div>
      </div>
    `;
  } else {
    const header = !isMobile ? '<div class="search-dropdown-header">Products</div>' : '';
    const items = results.map(product => `
      <div class="search-result-item" onclick="selectProduct(${product.id})">
        <img src="${product.image}" alt="${product.name}" class="search-result-image">
        <div class="search-result-info">
          <div class="search-result-name">${product.name}</div>
          <div class="search-result-category">${product.category}</div>
        </div>
        <div class="search-result-price">Rs ${product.price.toLocaleString()}</div>
      </div>
    `).join('');

    dropdownElement.innerHTML = header + items;
  }

  dropdownElement.classList.add('active');
}

function searchInDropdown(query, dropdownElement, isMobile = false) {
  if (!query || query.length < 2) {
    dropdownElement.classList.remove('active');
    return;
  }

  const results = products.filter(product =>
    product.name.toLowerCase().includes(query.toLowerCase()) ||
    product.description.toLowerCase().includes(query.toLowerCase()) ||
    product.category.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 5);

  renderSearchDropdown(results, dropdownElement, isMobile);
}

window.selectProduct = function (productId) {
  const product = products.find(p => p.id === productId);

  // Close dropdowns
  const desktopDropdown = document.getElementById('desktopSearchDropdown');
  const mobileDropdown = document.getElementById('mobileSearchDropdown');
  if (desktopDropdown) desktopDropdown.classList.remove('active');
  if (mobileDropdown) mobileDropdown.classList.remove('active');

  const searchModal = document.getElementById('searchModal');
  if (searchModal) {
    searchModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Clear inputs
  const desktopInput = document.getElementById('desktopSearchInput');
  const mobileInput = document.getElementById('mobileSearchInput');
  if (desktopInput) desktopInput.value = '';
  if (mobileInput) mobileInput.value = '';

  // Redirect to shop with search
  window.location.href = `shop.html?search=${encodeURIComponent(product.name)}`;
};

// ============================================
// NAVIGATION FUNCTIONS
// ============================================

window.filterByCategory = function (category) {
  window.location.href = `shop.html?category=${category}`;
};

window.closeMobileMenu = function () {
  const offcanvasElement = document.getElementById('mobileMenu');
  if (offcanvasElement) {
    const offcanvas = bootstrap.Offcanvas.getInstance(offcanvasElement);
    if (offcanvas) {
      offcanvas.hide();
    }
  }
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  // Update cart UI on page load
  updateCartUI();

  // Navbar scroll effect
  window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.main-navbar');
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });

  // Desktop search
  const desktopSearchInput = document.getElementById('desktopSearchInput');
  const desktopSearchDropdown = document.getElementById('desktopSearchDropdown');

  if (desktopSearchInput && desktopSearchDropdown) {
    const debouncedDesktopSearch = debounce((value) => {
      searchInDropdown(value, desktopSearchDropdown, false);
    }, 300);

    desktopSearchInput.addEventListener('input', (e) => {
      debouncedDesktopSearch(e.target.value);
    });

    document.addEventListener('click', (e) => {
      if (!desktopSearchInput.contains(e.target) && !desktopSearchDropdown.contains(e.target)) {
        desktopSearchDropdown.classList.remove('active');
      }
    });
  }

  // Mobile search
  const mobileSearchInput = document.getElementById('mobileSearchInput');
  const mobileSearchDropdown = document.getElementById('mobileSearchDropdown');

  if (mobileSearchInput && mobileSearchDropdown) {
    const debouncedMobileSearch = debounce((value) => {
      searchInDropdown(value, mobileSearchDropdown, true);
    }, 300);

    mobileSearchInput.addEventListener('input', (e) => {
      debouncedMobileSearch(e.target.value);
    });
  }

  // Mobile search modal
  const mobileSearchBtn = document.getElementById('mobileSearchBtn');
  const searchModal = document.getElementById('searchModal');
  const closeSearch = document.getElementById('closeSearch');

  if (mobileSearchBtn && searchModal) {
    mobileSearchBtn.addEventListener('click', function (e) {
      e.preventDefault();
      searchModal.classList.add('active');
      document.body.style.overflow = 'hidden';

      setTimeout(function () {
        if (mobileSearchInput) mobileSearchInput.focus();
      }, 100);
    });
  }

  if (closeSearch && searchModal) {
    closeSearch.addEventListener('click', function () {
      searchModal.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  if (searchModal) {
    searchModal.addEventListener('click', function (e) {
      if (e.target === searchModal) {
        searchModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // Cart modal
  const cartBtn = document.getElementById('cartBtn');
  const closeCartBtn = document.getElementById('closeCart');
  const cartOverlay = document.getElementById('cartOverlay');

  if (cartBtn) {
    cartBtn.addEventListener('click', function (e) {
      e.preventDefault();
      openCart();
    });
  }

  if (closeCartBtn) {
    closeCartBtn.addEventListener('click', function () {
      closeCart();
    });
  }

  if (cartOverlay) {
    cartOverlay.addEventListener('click', function () {
      closeCart();
    });
  }

  // Escape key to close modals
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeCart();
      if (searchModal) {
        searchModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    }
  });
});
















// ============================================
// SHOP.JS - Use ONLY on shop.html page
// ============================================
// Make sure common.js is loaded BEFORE this file

let filteredProducts = [...products];
let currentSearch = '';
let currentPage = 1;
const itemsPerPage = 8;

// ============================================
// URL STATE MANAGEMENT
// ============================================

function loadStateFromURL() {
  const urlParams = new URLSearchParams(window.location.search);
  const category = urlParams.get('category');
  const search = urlParams.get('search');

  const categoryFilter = document.getElementById('categoryFilter');
  if (categoryFilter && category) {
    categoryFilter.value = category;
  }

  if (search) {
    currentSearch = search;
  }

  filterProducts();
}

function updateURL() {
  const categoryFilter = document.getElementById('categoryFilter');
  const category = categoryFilter ? categoryFilter.value : '';
  const params = new URLSearchParams();

  if (category) {
    params.set('category', category);
  }

  if (currentSearch) {
    params.set('search', currentSearch);
  }

  const newURL = params.toString() ? `?${params.toString()}` : window.location.pathname;
  window.history.replaceState({}, '', newURL);
}

// ============================================
// PRODUCT RENDERING
// ============================================

function renderProducts(productList) {
  const grid = document.getElementById('productsGrid');
  const loadingSpinner = document.getElementById('loadingSpinner');
  const noResults = document.getElementById('noResults');
  const productCount = document.getElementById('productCount');

  if (!grid) return; // Not on shop page

  loadingSpinner.classList.remove('d-none');
  grid.innerHTML = '';
  noResults.classList.add('d-none');

  setTimeout(() => {
    loadingSpinner.classList.add('d-none');

    if (productList.length === 0) {
      noResults.classList.remove('d-none');
      productCount.textContent = 'No products found';
      renderPagination(0);
      return;
    }

    // Calculate pagination
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedProducts = productList.slice(startIndex, endIndex);

    productCount.textContent = `Showing ${productList.length} product${productList.length !== 1 ? 's' : ''}`;

    paginatedProducts.forEach(product => {
      const badgeHtml = product.badge ? `<div class="product-badge badge-${product.badge}">${product.badge}</div>` : '';
      const oldPriceHtml = product.oldPrice ? `<span class="product-old-price">Rs ${product.oldPrice.toLocaleString()}</span>` : '';

      const card = `
        <div class="product-card">
          <div class="product-card-image" onclick="viewProduct(${product.id})">
            ${badgeHtml}
            <img src="${product.image}" alt="${product.name}">
          </div>
          <div class="product-card-body">
            <div class="product-category">${product.category}</div>
            <h3 onclick="viewProduct(${product.id})">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-card-footer">
              <div class="product-price-group">
                <h2>Rs ${product.price.toLocaleString()}</h2>
                ${oldPriceHtml}
              </div>
              <button class="add-to-cart-btn" onclick="addToCart(${product.id}); event.stopPropagation();" title="Add to Cart" aria-label="Add ${product.name} to cart">
                <i class="bi bi-bag-plus"></i>
              </button>
            </div>
          </div>
        </div>
      `;
      grid.innerHTML += card;
    });

    renderPagination(productList.length);
  }, 300);
}

// ============================================
// PAGINATION
// ============================================

function renderPagination(totalItems) {
  const paginationContainer = document.getElementById('paginationContainer');
  if (!paginationContainer) return;

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (totalPages <= 1) {
    paginationContainer.style.display = 'none';
    return;
  }

  paginationContainer.style.display = 'flex';

  let paginationHTML = '';

  // Previous button
  paginationHTML += `
    <button class="pagination-btn" onclick="goToPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''} aria-label="Previous page">
      <i class="bi bi-chevron-left"></i>
    </button>
  `;

  // Page numbers
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) {
      paginationHTML += `
        <button class="pagination-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})" aria-label="Page ${i}">
          ${i}
        </button>
      `;
    }
  } else {
    // First page
    paginationHTML += `
      <button class="pagination-btn ${currentPage === 1 ? 'active' : ''}" onclick="goToPage(1)" aria-label="Page 1">
        1
      </button>
    `;

    if (currentPage > 3) {
      paginationHTML += `<span class="pagination-dots">...</span>`;
    }

    // Pages around current page
    let startPage = Math.max(2, currentPage - 1);
    let endPage = Math.min(totalPages - 1, currentPage + 1);

    for (let i = startPage; i <= endPage; i++) {
      paginationHTML += `
        <button class="pagination-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})" aria-label="Page ${i}">
          ${i}
        </button>
      `;
    }

    if (currentPage < totalPages - 2) {
      paginationHTML += `<span class="pagination-dots">...</span>`;
    }

    // Last page
    paginationHTML += `
      <button class="pagination-btn ${currentPage === totalPages ? 'active' : ''}" onclick="goToPage(${totalPages})" aria-label="Page ${totalPages}">
        ${totalPages}
      </button>
    `;
  }

  // Next button
  paginationHTML += `
    <button class="pagination-btn" onclick="goToPage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''} aria-label="Next page">
      <i class="bi bi-chevron-right"></i>
    </button>
  `;

  paginationContainer.innerHTML = paginationHTML;
}

window.goToPage = function (page) {
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  if (page < 1 || page > totalPages) return;

  currentPage = page;
  renderProducts(filteredProducts);

  // Smooth scroll to top of products
  const grid = document.getElementById('productsGrid');
  if (grid) {
    grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

// ============================================
// FILTERING & SORTING
// ============================================

function filterProducts() {
  const categoryFilter = document.getElementById('categoryFilter');
  const sortFilter = document.getElementById('sortFilter');
  
  if (!categoryFilter || !sortFilter) return;

  const category = categoryFilter.value;
  const sort = sortFilter.value;

  // Reset to page 1 when filtering
  currentPage = 1;

  // Update URL with current filters
  updateURL();

  filteredProducts = products.filter(product => {
    const matchCategory = !category || product.category === category || (category === 'new' && product.badge === 'new');
    const matchSearch = !currentSearch ||
      product.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
      product.description.toLowerCase().includes(currentSearch.toLowerCase());
    return matchCategory && matchSearch;
  });

  // Sorting
  if (sort === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sort === 'name') {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  renderProducts(filteredProducts);
}

// ============================================
// PRODUCT VIEW
// ============================================

window.viewProduct = function (productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  // You can redirect to a product detail page here
  // For now, showing an alert
  alert(`Viewing: ${product.name}\nPrice: Rs ${product.price.toLocaleString()}\n\nThis would open the product detail page.`);
  
  // Example: window.location.href = `product.html?id=${productId}`;
};

// ============================================
// INITIALIZATION - Shop Page Only
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  // Check if we're on the shop page
  const productsGrid = document.getElementById('productsGrid');
  if (!productsGrid) return; // Not on shop page, exit

  // Set up filter event listeners
  const categoryFilter = document.getElementById('categoryFilter');
  const sortFilter = document.getElementById('sortFilter');

  if (categoryFilter) {
    categoryFilter.addEventListener('change', filterProducts);
  }

  if (sortFilter) {
    sortFilter.addEventListener('change', filterProducts);
  }

  // Load state from URL and render products
  loadStateFromURL();
});








// ============================================
// HOME.JS - Use ONLY on index.html (homepage)
// ============================================
// Make sure common.js is loaded BEFORE this file

// ============================================
// FEATURED PRODUCTS - Homepage Only
// ============================================

function renderFeaturedProducts() {
  const container = document.getElementById('featuredProducts');
  if (!container) return; // Not on homepage

  // Get first 8 products for featured section
  const featuredProducts = products.slice(0, 8);

  container.innerHTML = featuredProducts.map(product => {
    const badgeHtml = product.badge 
      ? `<div class="product-badge badge-${product.badge}">${product.badge}</div>` 
      : '';
    
    const oldPriceHtml = product.oldPrice 
      ? `<span class="product-old-price">Rs ${product.oldPrice.toLocaleString()}</span>` 
      : '';
    
    return `
      <div class="product-card">
        <div class="product-image-container" onclick="viewFeaturedProduct(${product.id})">
          ${badgeHtml}
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-info">
          <div class="product-category">${product.category}</div>
          <div class="product-name" onclick="viewFeaturedProduct(${product.id})">${product.name}</div>
          <div class="product-description">${product.description}</div>
          <div class="product-footer">
            <div class="price-group">
              <div class="product-price">Rs ${product.price.toLocaleString()}</div>
              ${oldPriceHtml}
            </div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id}); event.stopPropagation();" title="Add to Cart" aria-label="Add ${product.name} to cart">
              <i class="bi bi-bag-plus"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// View featured product (can redirect to shop or product detail)
window.viewFeaturedProduct = function(productId) {
  // Option 1: Redirect to shop page with product search
  const product = products.find(p => p.id === productId);
  if (product) {
    window.location.href = `shop.html?search=${encodeURIComponent(product.name)}`;
  }
  
  // Option 2: Open product detail page
  // window.location.href = `product.html?id=${productId}`;
};

// ============================================
// HERO SLIDER (if you have carousel)
// ============================================

function initHeroSlider() {
  // Bootstrap carousel is already initialized automatically
  // Add any custom carousel logic here if needed
}

// ============================================
// SCROLL ANIMATIONS (Optional)
// ============================================

function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe featured products
  const productCards = document.querySelectorAll('.product-card');
  productCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });
}

// ============================================
// INITIALIZATION - Homepage Only
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  // Check if we're on homepage
  const featuredContainer = document.getElementById('featuredProducts');
  if (!featuredContainer) return; // Not on homepage, exit

  // Render featured products
  renderFeaturedProducts();

  // Initialize hero slider if exists
  initHeroSlider();

  // Optional: Add scroll animations
  setTimeout(() => {
    initScrollAnimations();
  }, 100);
});




// video reel slider
  const videos = [
      "https://cdn.shopify.com/videos/c/o/v/8dff49fde55e42559fc545f738155a62.mp4",
      "https://cdn.shopify.com/videos/c/o/v/0fabe23d86de4cc2bea2e117c69fc6b1.mp4",
      "https://cdn.shopify.com/videos/c/o/v/de94ac9236c84b99ad056c3bc95fcea4.mp4",
      "https://cdn.shopify.com/videos/c/o/v/e1196e41ee784ab0b55a5b8092cf68ca.mp4",
      "https://cdn.shopify.com/videos/c/o/v/320c9d15af264ddcbc509a3b990e0ff1.mp4",
      "https://cdn.shopify.com/videos/c/o/v/8dff49fde55e42559fc545f738155a62.mp4",
      "https://cdn.shopify.com/videos/c/o/v/0fabe23d86de4cc2bea2e117c69fc6b1.mp4",
      "https://cdn.shopify.com/videos/c/o/v/de94ac9236c84b99ad056c3bc95fcea4.mp4",
      "https://cdn.shopify.com/videos/c/o/v/e1196e41ee784ab0b55a5b8092cf68ca.mp4",
      "https://cdn.shopify.com/videos/c/o/v/320c9d15af264ddcbc509a3b990e0ff1.mp4"
    ];

    const track = document.getElementById("videoSliderTrack");
    let index = 0;

    // Create video cards
    videos.forEach((src) => {
      const card = document.createElement("div");
      card.className = "video-card";
      card.innerHTML = `
        <video src="${src}" muted autoplay playsinline></video>
        <button class="mute-btn"><i class="fas fa-volume-mute"></i></button>
      `;
      track.appendChild(card);
    });

    function getCardWidth() {
      return document.querySelector(".video-card").offsetWidth + 16; // gap
    }

    function slide(direction) {
      const containerWidth = document.querySelector(".video-slider-container").offsetWidth;
      const cardWidth = getCardWidth();
      const totalCards = videos.length;
      const cardsPerView = Math.floor(containerWidth / cardWidth);
      const maxIndex = totalCards - cardsPerView;

      index += direction;
      if (index < 0) index = 0;
      if (index > maxIndex) index = maxIndex;

      centerSlider();
    }

    function centerSlider() {
      const containerWidth = document.querySelector(".video-slider-container").offsetWidth;
      const cardWidth = getCardWidth();
      const totalCards = videos.length;
      const visibleCards = Math.floor(containerWidth / cardWidth);

      let translateX;

      if (window.innerWidth <= 768) {
        // ✅ Mobile view — center slides
        const offsetX = (containerWidth - cardWidth * visibleCards) / 2;
        translateX = -(index * cardWidth) + offsetX;
      } else {
        // 💻 Desktop view — align to left (no gap)
        translateX = -(index * cardWidth);
      }

      track.style.transform = `translateX(${translateX}px)`;
    }

    window.addEventListener("resize", centerSlider);
    window.addEventListener("load", centerSlider);

    // Mute / unmute toggle
    document.addEventListener("click", (e) => {
      if (e.target.closest(".mute-btn")) {
        const btn = e.target.closest(".mute-btn");
        const video = btn.parentElement.querySelector("video");
        video.muted = !video.muted;
        btn.innerHTML = video.muted
          ? '<i class="fas fa-volume-mute"></i>'
          : '<i class="fas fa-volume-up"></i>';
      }
    });