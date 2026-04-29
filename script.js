// ==================== script.js ====================
// Nathan Electronics - Kampala, Uganda
// All data stored in localStorage 

// ========== CURRENCY FORMATTER ==========
const formatUGX = (amount) => {
    return new Intl.NumberFormat('en-UG', { 
        style: 'currency', 
        currency: 'UGX', 
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
};

// ========== PRODUCT DATABASE ==========
const products = [
    // iPhones
    { id: 1, name: 'iPhone 12', price: 2200000, category: 'iPhone', discount: 15, image_url: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-12.jpg', isFlashSale: false, isBestSeller: true },
    { id: 2, name: 'iPhone 13', price: 2600000, category: 'iPhone', discount: 10, image_url: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13.jpg', isFlashSale: true, isBestSeller: true },
    { id: 3, name: 'iPhone 14', price: 3000000, category: 'iPhone', discount: 10, image_url: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14.jpg', isFlashSale: false, isBestSeller: true },
    { id: 4, name: 'iPhone 15', price: 3500000, category: 'iPhone', discount: 5, image_url: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15.jpg', isFlashSale: true, isBestSeller: false },
    { id: 5, name: 'iPhone 16', price: 4000000, category: 'iPhone', discount: 0, image_url: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16.jpg', isFlashSale: false, isBestSeller: false },
    { id: 6, name: 'iPhone 17', price: 4800000, category: 'iPhone', discount: 0, image_url: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-17.jpg', isFlashSale: false, isBestSeller: false },
    
    // Samsung Phones
    { id: 7, name: 'Samsung Galaxy A05', price: 450000, category: 'Samsung', discount: 5, image_url: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a05.jpg', isFlashSale: true, isBestSeller: true },
    { id: 8, name: 'Samsung Galaxy A15', price: 650000, category: 'Samsung', discount: 10, image_url: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a15.jpg', isFlashSale: false, isBestSeller: true },
    { id: 9, name: 'Samsung Galaxy S9', price: 850000, category: 'Samsung', discount: 20, image_url: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s9.jpg', isFlashSale: false, isBestSeller: false },
    { id: 10, name: 'Samsung Galaxy S10', price: 1200000, category: 'Samsung', discount: 15, image_url: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s10.jpg', isFlashSale: false, isBestSeller: false },
    { id: 11, name: 'Samsung Galaxy S21', price: 1800000, category: 'Samsung', discount: 10, image_url: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s21.jpg', isFlashSale: true, isBestSeller: true },
    { id: 12, name: 'Samsung Galaxy S22', price: 2200000, category: 'Samsung', discount: 5, image_url: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s22.jpg', isFlashSale: false, isBestSeller: false },
    { id: 13, name: 'Samsung Galaxy S23 Ultra', price: 3200000, category: 'Samsung', discount: 0, image_url: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s23-ultra.jpg', isFlashSale: false, isBestSeller: true },
    
    // Laptops
    { id: 14, name: 'Acer Aspire 5', price: 1850000, category: 'Laptop', discount: 15, image_url: 'https://via.placeholder.com/200?text=Acer+Aspire', isFlashSale: false, isBestSeller: true },
    { id: 15, name: 'HP Pavilion 15', price: 2200000, category: 'Laptop', discount: 10, image_url: 'https://via.placeholder.com/200?text=HP+Pavilion', isFlashSale: true, isBestSeller: false },
    { id: 16, name: 'Dell XPS 13', price: 3500000, category: 'Laptop', discount: 5, image_url: 'https://via.placeholder.com/200?text=Dell+XPS', isFlashSale: false, isBestSeller: true },
    { id: 17, name: 'ASUS ROG Zephyrus', price: 5500000, category: 'Laptop', discount: 0, image_url: 'https://via.placeholder.com/200?text=ASUS+ROG', isFlashSale: false, isBestSeller: false },
    { id: 18, name: 'MacBook Pro 14', price: 7500000, category: 'Laptop', discount: 5, image_url: 'https://via.placeholder.com/200?text=MacBook+Pro', isFlashSale: false, isBestSeller: true },
    { id: 19, name: 'Lenovo ThinkPad', price: 2800000, category: 'Laptop', discount: 10, image_url: 'https://via.placeholder.com/200?text=Lenovo', isFlashSale: false, isBestSeller: false },
    
    // JBL Speakers
    { id: 20, name: 'JBL Flip 5', price: 350000, category: 'Speaker', discount: 20, image_url: 'https://via.placeholder.com/200?text=JBL+Flip+5', isFlashSale: true, isBestSeller: true },
    { id: 21, name: 'JBL Flip 6', price: 420000, category: 'Speaker', discount: 15, image_url: 'https://via.placeholder.com/200?text=JBL+Flip+6', isFlashSale: false, isBestSeller: true },
    { id: 22, name: 'JBL Charge 5', price: 550000, category: 'Speaker', discount: 10, image_url: 'https://via.placeholder.com/200?text=JBL+Charge+5', isFlashSale: false, isBestSeller: false },
    { id: 23, name: 'JBL Charge 9', price: 650000, category: 'Speaker', discount: 0, image_url: 'https://via.placeholder.com/200?text=JBL+Charge+9', isFlashSale: false, isBestSeller: false },
    { id: 24, name: 'JBL Boombox 3', price: 1200000, category: 'Speaker', discount: 5, image_url: 'https://via.placeholder.com/200?text=JBL+Boombox', isFlashSale: true, isBestSeller: false },
    
    // Accessories
    { id: 25, name: 'Samsung Galaxy Buds2', price: 280000, category: 'Accessories', discount: 15, image_url: 'https://via.placeholder.com/200?text=Buds2', isFlashSale: false, isBestSeller: true },
    { id: 26, name: 'Apple Watch Series 9', price: 1200000, category: 'Wearables', discount: 10, image_url: 'https://via.placeholder.com/200?text=Apple+Watch', isFlashSale: false, isBestSeller: true },
    { id: 27, name: 'Power Bank 20000mAh', price: 120000, category: 'Accessories', discount: 0, image_url: 'https://via.placeholder.com/200?text=Power+Bank', isFlashSale: false, isBestSeller: true }
];

// ========== SPECIAL OFFERS ==========
const specialOffers = [
    { id: 1, title: 'iPhone 15 Pro', discount: '20% OFF', description: 'Latest model with A17 chip', validUntil: 'April 30, 2026' },
    { id: 2, title: 'Samsung S23 Ultra', discount: '15% OFF', description: '200MP camera + S Pen', validUntil: 'April 30, 2026' },
    { id: 3, title: 'MacBook Pro', discount: '10% OFF', description: 'M3 Pro chip, 18GB RAM', validUntil: 'April 30, 2026' },
    { id: 4, title: 'JBL Speakers', discount: '25% OFF', description: 'All JBL models on sale', validUntil: 'April 30, 2026' }
];

const bundleDeals = [
    { id: 1, name: 'iPhone + AirPods Bundle', price: 2800000, originalPrice: 3200000, savings: 400000 },
    { id: 2, name: 'Samsung + Buds Bundle', price: 2200000, originalPrice: 2600000, savings: 400000 },
    { id: 3, name: 'Laptop + Mouse + Bag', price: 2000000, originalPrice: 2400000, savings: 400000 }
];

// ========== GLOBAL STATE ==========
let currentUser = null;
let cart = [];

// ========== HELPER FUNCTIONS ==========
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.innerHTML = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function updateCartCount() {
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartSpans = document.querySelectorAll('#cart-count');
    cartSpans.forEach(span => {
        if (span) span.innerText = total;
    });
}

function saveCart() {
    localStorage.setItem('nathan_cart', JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem('nathan_cart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartCount();
    }
}

function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    updateCartCount();
    showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    if (window.location.pathname.includes('cart.html')) {
        renderCartPage();
    }
    showToast('Item removed from cart');
}

function updateQuantity(productId, newQty) {
    if (newQty <= 0) {
        removeFromCart(productId);
        return;
    }
    const item = cart.find(i => i.id === productId);
    if (item) item.quantity = newQty;
    saveCart();
    updateCartCount();
    if (window.location.pathname.includes('cart.html')) {
        renderCartPage();
    }
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// ========== USER AUTHENTICATION ==========
function registerUser(name, email, password, phone, location) {
    let users = JSON.parse(localStorage.getItem('nathan_users') || '[]');
    
    if (users.find(u => u.email === email)) {
        return { success: false, message: 'Email already registered!' };
    }
    
    users.push({ 
        id: Date.now(), 
        name, 
        email, 
        password, 
        phone, 
        location,
        registeredAt: new Date().toLocaleString()
    });
    localStorage.setItem('nathan_users', JSON.stringify(users));
    return { success: true, message: 'Registration successful! Please login.' };
}

function loginUser(email, password) {
    let users = JSON.parse(localStorage.getItem('nathan_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = { id: user.id, name: user.name, email: user.email, phone: user.phone, location: user.location };
        localStorage.setItem('nathan_current_user', JSON.stringify(currentUser));
        updateUserStatus();
        return { success: true, message: `Welcome back to Nathan Electronics, ${user.name}!` };
    }
    return { success: false, message: 'Invalid email or password!' };
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem('nathan_current_user');
    updateUserStatus();
    showToast('Logged out successfully');
    if (window.location.pathname.includes('login.html')) {
        window.location.href = 'index.html';
    }
}

function loadCurrentUser() {
    const saved = localStorage.getItem('nathan_current_user');
    if (saved) {
        currentUser = JSON.parse(saved);
        updateUserStatus();
    }
}

function updateUserStatus() {
    const userSpans = document.querySelectorAll('#user-status');
    userSpans.forEach(span => {
        if (span) {
            if (currentUser) {
                span.innerHTML = `<i class="fas fa-user-check"></i> ${currentUser.name}`;
            } else {
                span.innerHTML = `<i class="fas fa-user-circle"></i> Account`;
            }
        }
    });
}

// ========== ORDER MANAGEMENT ==========
function placeOrder(deliveryMethod, paymentMethod, deliveryLocation) {
    if (!currentUser) {
        showToast('Please login to place an order');
        window.location.href = 'login.html';
        return false;
    }
    
    if (cart.length === 0) {
        showToast('Your cart is empty');
        return false;
    }
    
    const order = {
        id: Date.now(),
        orderNumber: 'NE' + Date.now(),
        date: new Date().toLocaleString(),
        user: { name: currentUser.name, email: currentUser.email, phone: currentUser.phone },
        items: [...cart],
        subtotal: getCartTotal(),
        deliveryFee: getCartTotal() > 500000 ? 0 : 15000,
        total: getCartTotal() + (getCartTotal() > 500000 ? 0 : 15000),
        deliveryMethod: deliveryMethod,
        paymentMethod: paymentMethod,
        deliveryLocation: deliveryLocation,
        status: 'Confirmed',
        estimatedDelivery: getCartTotal() > 500000 ? 'Next Day (Free Delivery)' : '2-3 Business Days'
    };
    
    let orders = JSON.parse(localStorage.getItem('nathan_orders') || '[]');
    orders.unshift(order);
    localStorage.setItem('nathan_orders', JSON.stringify(orders));
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartCount();
    
    // Store current order for confirmation page
    localStorage.setItem('last_order', JSON.stringify(order));
    
    return order;
}

// ========== PAGE-SPECIFIC RENDERING ==========

// Homepage rendering
function renderHomepage() {
    // Special offers
    const offersContainer = document.getElementById('special-offers');
    if (offersContainer) {
        offersContainer.innerHTML = specialOffers.map(offer => `
            <div class="offer-card">
                <h3>${offer.title}</h3>
                <h2>${offer.discount}</h2>
                <p>${offer.description}</p>
                <small>Valid until: ${offer.validUntil}</small>
                <br><br>
                <a href="products.html" class="btn-outline" style="background: white;">Shop Now</a>
            </div>
        `).join('');
    }
    
    // Flash sale products
    const flashSaleContainer = document.getElementById('flash-sale-products');
    if (flashSaleContainer) {
        const flashProducts = products.filter(p => p.isFlashSale).slice(0, 4);
        flashSaleContainer.innerHTML = flashProducts.map(p => `
            <div class="product-card">
                ${p.discount ? `<span class="discount-badge">-${p.discount}%</span>` : ''}
                <img class="product-img" src="${p.image_url}" alt="${p.name}">
                <h3 class="product-title">${p.name}</h3>
                <p class="product-price">${formatUGX(p.price)}</p>
                <button class="btn-primary add-to-cart" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-img="${p.image_url}">Add to Cart</button>
            </div>
        `).join('');
    }
    
    // Best sellers
    const bestSellersContainer = document.getElementById('best-sellers');
    if (bestSellersContainer) {
        const bestProducts = products.filter(p => p.isBestSeller).slice(0, 4);
        bestSellersContainer.innerHTML = bestProducts.map(p => `
            <div class="product-card">
                ${p.discount ? `<span class="discount-badge">-${p.discount}%</span>` : ''}
                <img class="product-img" src="${p.image_url}" alt="${p.name}">
                <h3 class="product-title">${p.name}</h3>
                <p class="product-price">${formatUGX(p.price)}</p>
                <button class="btn-secondary add-to-cart" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-img="${p.image_url}">Add to Cart</button>
            </div>
        `).join('');
    }
    
    // Bundle deals
    const bundleContainer = document.getElementById('bundle-deals');
    if (bundleContainer) {
        bundleContainer.innerHTML = bundleDeals.map(b => `
            <div class="bundle-card">
                <h3>${b.name}</h3>
                <p class="bundle-price">${formatUGX(b.price)}</p>
                <p><s>${formatUGX(b.originalPrice)}</s></p>
                <p>Save ${formatUGX(b.savings)}!</p>
                <button class="btn-primary add-bundle" data-bundle='${JSON.stringify(b)}'>Shop Bundle</button>
            </div>
        `).join('');
    }
    
    // Attach event listeners
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            addToCart({
                id: parseInt(btn.dataset.id),
                name: btn.dataset.name,
                price: parseFloat(btn.dataset.price),
                image_url: btn.dataset.img
            });
        });
    });
    
    // Countdown timer
    if (document.getElementById('countdown-timer')) {
        startCountdown();
    }
}

function startCountdown() {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);
    
    function updateTimer() {
        const now = new Date();
        const diff = endDate - now;
        
        if (diff <= 0) {
            document.getElementById('countdown-timer').innerHTML = "Offer Expired!";
            return;
        }
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (86400000)) / 3600000);
        const minutes = Math.floor((diff % 3600000) / 60000);
        const seconds = Math.floor((diff % 60000) / 1000);
        
        document.getElementById('countdown-timer').innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }
    
    updateTimer();
    setInterval(updateTimer, 1000);
}

// Products page rendering
let currentPage = 1;
let currentCategory = 'all';
let currentPriceFilter = 'all';
let currentSearch = '';
const productsPerPage = 12;

function renderProductsPage() {
    let filtered = [...products];
    
    if (currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }
    
    if (currentPriceFilter !== 'all') {
        if (currentPriceFilter === 'under500k') {
            filtered = filtered.filter(p => p.price < 500000);
        } else if (currentPriceFilter === '500k-1m') {
            filtered = filtered.filter(p => p.price >= 500000 && p.price <= 1000000);
        } else if (currentPriceFilter === '1m-2m') {
            filtered = filtered.filter(p => p.price > 1000000 && p.price <= 2000000);
        } else if (currentPriceFilter === 'above2m') {
            filtered = filtered.filter(p => p.price > 2000000);
        }
    }
    
    if (currentSearch) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(currentSearch.toLowerCase()));
    }
    
    const totalPages = Math.ceil(filtered.length / productsPerPage);
    const start = (currentPage - 1) * productsPerPage;
    const paginated = filtered.slice(start, start + productsPerPage);
    
    const container = document.getElementById('products-container');
    if (container) {
        container.innerHTML = paginated.map(p => `
            <div class="product-card">
                ${p.discount ? `<span class="discount-badge">-${p.discount}%</span>` : ''}
                <img class="product-img" src="${p.image_url}" alt="${p.name}">
                <h3 class="product-title">${p.name}</h3>
                <p class="product-price">${formatUGX(p.price)}</p>
                <button class="btn-primary add-to-cart" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-img="${p.image_url}">Add to Cart</button>
            </div>
        `).join('');
    }
    
    // Pagination
    const paginationDiv = document.getElementById('pagination');
    if (paginationDiv) {
        let paginationHtml = '';
        for (let i = 1; i <= totalPages; i++) {
            paginationHtml += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
        }
        paginationDiv.innerHTML = paginationHtml;
        
        document.querySelectorAll('.page-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                currentPage = parseInt(btn.dataset.page);
                renderProductsPage();
            });
        });
    }
    
    // Attach cart buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            addToCart({
                id: parseInt(btn.dataset.id),
                name: btn.dataset.name,
                price: parseFloat(btn.dataset.price),
                image_url: btn.dataset.img
            });
        });
    });
}

// Cart page rendering
function renderCartPage() {
    const container = document.getElementById('cart-container');
    if (!container) return;
    
    const total = getCartTotal();
    const deliveryFee = total > 500000 ? 0 : 15000;
    const finalTotal = total + deliveryFee;
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="order-success">
                <i class="fas fa-shopping-cart"></i>
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added any items yet.</p>
                <a href="products.html" class="btn-primary">Continue Shopping →</a>
            </div>
        `;
        return;
    }
    
    container.innerHTML = `
        <div class="cart-items">
            ${cart.map(item => `
                <div class="cart-item">
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <img src="${item.image_url}" width="60" style="border-radius: 10px;">
                        <div>
                            <h4>${item.name}</h4>
                            <p>${formatUGX(item.price)} each</p>
                        </div>
                    </div>
                    <div style="display: flex; align-items: center; gap: 15px;">
                        <input type="number" min="1" value="${item.quantity}" class="cart-qty" data-id="${item.id}" style="width: 70px; padding: 8px;">
                        <p style="font-weight: bold; min-width: 100px;">${formatUGX(item.price * item.quantity)}</p>
                        <button class="btn-outline remove-item" data-id="${item.id}"><i class="fas fa-trash"></i> Remove</button>
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="cart-summary">
            <h3>Order Summary</h3>
            <p><strong>Subtotal:</strong> ${formatUGX(total)}</p>
            <p><strong>Delivery Fee:</strong> ${deliveryFee === 0 ? 'FREE' : formatUGX(deliveryFee)}</p>
            ${total > 500000 ? '<p><span style="color: green;">✓ You qualify for free delivery!</span></p>' : `<p><small>Add ${formatUGX(500000 - total)} more for free delivery</small></p>`}
            <hr>
            <h3><strong>Total:</strong> ${formatUGX(finalTotal)}</h3>
            <p><strong>Tentative Delivery Date:</strong> ${new Date(Date.now() + 2*24*60*60*1000).toLocaleDateString()}</p>
            
            <div style="margin: 20px 0;">
                <h4><i class="fas fa-gift"></i> You may also like:</h4>
                <div style="display: flex; gap: 10px; margin-top: 10px; flex-wrap: wrap;">
                    <button class="btn-secondary suggest-item" data-name="Screen Protector" data-price="50000">Screen Protector - 50,000 UGX</button>
                    <button class="btn-secondary suggest-item" data-name="Fast Charger" data-price="75000">Fast Charger - 75,000 UGX</button>
                    <button class="btn-secondary suggest-item" data-name="Phone Case" data-price="45000">Phone Case - 45,000 UGX</button>
                </div>
            </div>
            
            <a href="checkout.html" class="btn-primary" style="width: 100%; text-align: center; text-decoration: none;">
                <i class="fas fa-credit-card"></i> Proceed to Checkout
            </a>
        </div>
    `;
    
    document.querySelectorAll('.cart-qty').forEach(input => {
        input.addEventListener('change', (e) => {
            updateQuantity(parseInt(input.dataset.id), parseInt(input.value));
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            removeFromCart(parseInt(btn.dataset.id));
        });
    });
    
    document.querySelectorAll('.suggest-item').forEach(btn => {
        btn.addEventListener('click', () => {
            addToCart({
                id: Date.now(),
                name: btn.dataset.name,
                price: parseInt(btn.dataset.price),
                image_url: 'https://via.placeholder.com/200'
            });
        });
    });
}

// Checkout page rendering
function renderCheckoutPage() {
    const container = document.getElementById('checkout-container');
    if (!container) return;
    
    if (!currentUser) {
        container.innerHTML = `
            <div class="order-success">
                <i class="fas fa-lock"></i>
                <h2>Please Login to Continue</h2>
                <p>You need to be logged in to complete your purchase.</p>
                <a href="login.html" class="btn-primary">Login Now</a>
            </div>
        `;
        return;
    }
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="order-success">
                <i class="fas fa-shopping-cart"></i>
                <h2>Your cart is empty</h2>
                <a href="products.html" class="btn-primary">Shop Now</a>
            </div>
        `;
        return;
    }
    
    const total = getCartTotal();
    const deliveryFee = total > 500000 ? 0 : 15000;
    const finalTotal = total + deliveryFee;
    
    container.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
            <div class="cart-summary">
                <h3>Order Summary</h3>
                ${cart.map(item => `
                    <div style="display: flex; justify-content: space-between; margin: 10px 0;">
                        <span>${item.name} x ${item.quantity}</span>
                        <span>${formatUGX(item.price * item.quantity)}</span>
                    </div>
                `).join('')}
                <hr>
                <div style="display: flex; justify-content: space-between; margin: 10px 0;">
                    <span>Subtotal:</span>
                    <span>${formatUGX(total)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin: 10px 0;">
                    <span>Delivery Fee:</span>
                    <span>${deliveryFee === 0 ? 'FREE' : formatUGX(deliveryFee)}</span>
                </div>
                <hr>
                <div style="display: flex; justify-content: space-between; font-size: 1.3rem; font-weight: bold;">
                    <span>Total:</span>
                    <span>${formatUGX(finalTotal)}</span>
                </div>
            </div>
            
            <div class="cart-summary">
                <h3>Delivery & Payment</h3>
                <form id="checkout-form">
                    <div class="form-group">
                        <label>Full Name</label>
                        <input type="text" id="delivery-name" value="${currentUser.name}" readonly>
                    </div>
                    <div class="form-group">
                        <label>Phone Number</label>
                        <input type="tel" id="delivery-phone" value="${currentUser.phone || ''}" placeholder="Your phone number" required>
                    </div>
                    <div class="form-group">
                        <label>Delivery Location</label>
                        <select id="delivery-location" required>
                            <option value="">Select location in Kampala</option>
                            <option value="Kampala Central">Kampala Central</option>
                            <option value="Najjanankumbi">Najjanankumbi</option>
                            <option value="Nakawa">Nakawa</option>
                            <option value="Kira">Kira</option>
                            <option value="Ntinda">Ntinda</option>
                            <option value="Muyenga">Muyenga</option>
                            <option value="Kololo">Kololo</option>
                            <option value="Naguru">Naguru</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Delivery Method</label>
                        <select id="delivery-method" required>
                            <option value="Standard Delivery">Standard Delivery (2-3 days)</option>
                            <option value="Express Delivery">Express Delivery (Next Day) + 20,000 UGX</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Payment Method</label>
                        <select id="payment-method" required>
                            <option value="Cash on Delivery">Cash on Delivery (Pay when you receive)</option>
                            <option value="MTN Mobile Money">MTN Mobile Money</option>
                            <option value="Airtel Money">Airtel Money</option>
                            <option value="Credit Card">Credit/Debit Card</option>
                        </select>
                    </div>
                    <button type="submit" class="btn-primary" style="width: 100%;">Place Order</button>
                </form>
            </div>
        </div>
    `;
    
    document.getElementById('checkout-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const order = placeOrder(
            document.getElementById('delivery-method').value,
            document.getElementById('payment-method').value,
            document.getElementById('delivery-location').value
        );
        if (order) {
            window.location.href = 'order-confirmation.html';
        }
    });
}

// Login page rendering
function renderLoginPage() {
    const container = document.getElementById('auth-container');
    if (!container) return;
    
    if (currentUser) {
        container.innerHTML = `
            <div class="auth-card" style="text-align: center;">
                <i class="fas fa-user-circle" style="font-size: 4rem; color: #e94560;"></i>
                <h2>Welcome back, ${currentUser.name}!</h2>
                <p>Email: ${currentUser.email}</p>
                <p>Phone: ${currentUser.phone || 'Not provided'}</p>
                <p>Location: ${currentUser.location || 'Not provided'}</p>
                <button id="logout-btn" class="btn-primary" style="margin-top: 20px;">Logout</button>
                <a href="index.html" class="btn-secondary" style="margin-top: 10px; display: inline-block;">Continue Shopping</a>
            </div>
        `;
        document.getElementById('logout-btn')?.addEventListener('click', logoutUser);
        return;
    }
    
    container.innerHTML = `
        <div class="auth-card">
            <div class="auth-tabs">
                <button class="auth-tab active" data-tab="login">Login</button>
                <button class="auth-tab" data-tab="register">Register</button>
            </div>
            
            <div id="login-form" class="auth-form">
                <h3>Welcome Back!</h3>
                <form id="login-form-element">
                    <div class="form-group">
                        <input type="email" id="login-email" placeholder="Email Address" required>
                    </div>
                    <div class="form-group">
                        <input type="password" id="login-password" placeholder="Password" required>
                    </div>
                    <button type="submit" class="btn-primary" style="width: 100%;">Login</button>
                </form>
            </div>
            
            <div id="register-form" class="auth-form" style="display: none;">
                <h3>Create Account</h3>
                <form id="register-form-element">
                    <div class="form-group">
                        <input type="text" id="reg-name" placeholder="Full Name" required>
                    </div>
                    <div class="form-group">
                        <input type="email" id="reg-email" placeholder="Email Address" required>
                    </div>
                    <div class="form-group">
                        <input type="tel" id="reg-phone" placeholder="Phone Number (e.g., 0700123456)" required>
                    </div>
                    <div class="form-group">
                        <select id="reg-location" required>
                            <option value="">Select your location in Kampala</option>
                            <option value="Kampala Central">Kampala Central</option>
                            <option value="Najjanankumbi">Najjanankumbi</option>
                            <option value="Nakawa">Nakawa</option>
                            <option value="Kira">Kira</option>
                            <option value="Ntinda">Ntinda</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <input type="password" id="reg-password" placeholder="Password (min 6 characters)" required>
                    </div>
                    <button type="submit" class="btn-primary" style="width: 100%;">Register</button>
                </form>
            </div>
            
            <div id="auth-message" style="margin-top: 15px; text-align: center;"></div>
        </div>
    `;
    
    // Tab switching
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const formType = tab.dataset.tab;
            document.getElementById('login-form').style.display = formType === 'login' ? 'block' : 'none';
            document.getElementById('register-form').style.display = formType === 'register' ? 'block' : 'none';
        });
    });
    
    // Login handler
    document.getElementById('login-form-element')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const result = loginUser(email, password);
        const messageDiv = document.getElementById('auth-message');
        if (result.success) {
            messageDiv.innerHTML = `<p style="color: green;">${result.message} Redirecting...</p>`;
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            messageDiv.innerHTML = `<p style="color: red;">${result.message}</p>`;
        }
    });
    
    // Register handler
    document.getElementById('register-form-element')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('reg-name').value;
        const email = document.getElementById('reg-email').value;
        const phone = document.getElementById('reg-phone').value;
        const location = document.getElementById('reg-location').value;
        const password = document.getElementById('reg-password').value;
        
        if (password.length < 6) {
            document.getElementById('auth-message').innerHTML = '<p style="color: red;">Password must be at least 6 characters</p>';
            return;
        }
        
        const result = registerUser(name, email, password, phone, location);
        const messageDiv = document.getElementById('auth-message');
        if (result.success) {
            messageDiv.innerHTML = `<p style="color: green;">${result.message}</p>`;
            document.getElementById('reg-name').value = '';
            document.getElementById('reg-email').value = '';
            document.getElementById('reg-phone').value = '';
            document.getElementById('reg-location').value = '';
            document.getElementById('reg-password').value = '';
            // Switch to login tab
            document.querySelector('.auth-tab[data-tab="login"]').click();
        } else {
            messageDiv.innerHTML = `<p style="color: red;">${result.message}</p>`;
        }
    });
}

// Order confirmation page rendering
function renderOrderConfirmation() {
    const container = document.getElementById('checkout-container');
    if (!container) return;
    
    const lastOrder = JSON.parse(localStorage.getItem('last_order') || 'null');
    
    if (!lastOrder) {
        container.innerHTML = `
            <div class="order-success">
                <i class="fas fa-shopping-cart"></i>
                <h2>No recent order found</h2>
                <a href="products.html" class="btn-primary">Start Shopping</a>
            </div>
        `;
        return;
    }
    
    container.innerHTML = `
        <div class="order-success">
            <i class="fas fa-check-circle"></i>
            <h1>Order Confirmed!</h1>
            <h2>Thank you for shopping at Nathan Electronics, Kampala!</h2>
            <p>Order #: <strong>${lastOrder.orderNumber}</strong></p>
            <p>Order Date: ${lastOrder.date}</p>
            <p>Delivery to: ${lastOrder.deliveryLocation}</p>
            <p>Delivery Method: ${lastOrder.deliveryMethod}</p>
            <p>Payment Method: ${lastOrder.paymentMethod}</p>
            <p>Estimated Delivery: ${lastOrder.estimatedDelivery}</p>
            <p>Total Amount: <strong>${formatUGX(lastOrder.total)}</strong></p>
            <hr>
            <h3>Order Items:</h3>
            ${lastOrder.items.map(item => `
                <p>${item.name} x ${item.quantity} = ${formatUGX(item.price * item.quantity)}</p>
            `).join('')}
            <br><br>
            <a href="products.html" class="btn-primary">Continue Shopping</a>
            <a href="index.html" class="btn-secondary">Back to Home</a>
        </div>
    `;
    
    // Clear last order after showing
    localStorage.removeItem('last_order');
}

// Contact form handler
function setupContactForm() {
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Message sent! We will get back to you within 24 hours.');
            form.reset();
        });
    }
}

// ========== PAGE INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    loadCurrentUser();
    updateCartCount();
    updateUserStatus();
    
    const path = window.location.pathname;
    
    if (path.includes('index.html') || path === '/' || path.endsWith('/nathan-electronics/')) {
        renderHomepage();
    } else if (path.includes('products.html')) {
        renderProductsPage();
        // Setup filters
        const categoryFilter = document.getElementById('category-filter');
        const priceFilter = document.getElementById('price-filter');
        const searchBtn = document.getElementById('search-btn');
        const resetBtn = document.getElementById('reset-filters');
        const searchInput = document.getElementById('search-input');
        
        categoryFilter?.addEventListener('change', (e) => {
            currentCategory = e.target.value;
            currentPage = 1;
            renderProductsPage();
        });
        
        priceFilter?.addEventListener('change', (e) => {
            currentPriceFilter = e.target.value;
            currentPage = 1;
            renderProductsPage();
        });
        
        searchBtn?.addEventListener('click', () => {
            currentSearch = searchInput?.value || '';
            currentPage = 1;
            renderProductsPage();
        });
        
        resetBtn?.addEventListener('click', () => {
            currentCategory = 'all';
            currentPriceFilter = 'all';
            currentSearch = '';
            currentPage = 1;
            if (categoryFilter) categoryFilter.value = 'all';
            if (priceFilter) priceFilter.value = 'all';
            if (searchInput) searchInput.value = '';
            renderProductsPage();
        });
    } else if (path.includes('cart.html')) {
        renderCartPage();
    } else if (path.includes('checkout.html')) {
        renderCheckoutPage();
    } else if (path.includes('login.html')) {
        renderLoginPage();
    } else if (path.includes('about.html') || path.includes('contact.html')) {
        setupContactForm();
    }
});