// Sample data for the e-commerce website
const sampleData = {
    categories: [
        { id: 1, name: 'Electronics', icon: 'fas fa-laptop', description: 'Laptops, phones, gadgets' },
        { id: 2, name: 'Fashion', icon: 'fas fa-tshirt', description: 'Clothing & accessories' },
        { id: 3, name: 'Home & Furniture', icon: 'fas fa-home', description: 'Furniture & decor' },
        { id: 4, name: 'Books', icon: 'fas fa-book', description: 'Books & magazines' },
        { id: 5, name: 'Sports', icon: 'fas fa-dumbbell', description: 'Sports & fitness' },
        { id: 6, name: 'Beauty', icon: 'fas fa-palette', description: 'Beauty & cosmetics' },
        { id: 7, name: 'Grocery', icon: 'fas fa-shopping-basket', description: 'Food & groceries' },
        { id: 8, name: 'Toys', icon: 'fas fa-gamepad', description: 'Toys & games' }
    ],
    products: [
        {
            id: 1,
            title: 'iPhone 15 Pro Max',
            category: 'Electronics',
            price: 1199.99,
            originalPrice: 1299.99,
            rating: 4.8,
            reviews: 1250,
            image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop',
            description: 'Latest iPhone with advanced camera system and A17 Pro chip.',
            inStock: true
        },
        {
            id: 2,
            title: 'Samsung Galaxy S24 Ultra',
            category: 'Electronics',
            price: 1099.99,
            originalPrice: 1199.99,
            rating: 4.7,
            reviews: 980,
            image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop',
            description: 'Premium Android smartphone with S Pen and 200MP camera.',
            inStock: true
        },
        {
            id: 3,
            title: 'MacBook Pro 16-inch',
            category: 'Electronics',
            price: 2499.99,
            originalPrice: 2799.99,
            rating: 4.9,
            reviews: 756,
            image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop',
            description: 'Powerful laptop with M3 Pro chip and Liquid Retina XDR display.',
            inStock: true
        },
        {
            id: 4,
            title: 'Nike Air Max 270',
            category: 'Fashion',
            price: 129.99,
            originalPrice: 150.00,
            rating: 4.5,
            reviews: 2340,
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
            description: 'Comfortable running shoes with Max Air cushioning.',
            inStock: true
        },
        {
            id: 5,
            title: 'Levi\'s 501 Original Jeans',
            category: 'Fashion',
            price: 89.99,
            originalPrice: 120.00,
            rating: 4.6,
            reviews: 1890,
            image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=300&fit=crop',
            description: 'Classic straight-fit jeans in authentic denim.',
            inStock: true
        },
        {
            id: 6,
            title: 'Modern Coffee Table',
            category: 'Home & Furniture',
            price: 299.99,
            originalPrice: 399.99,
            rating: 4.4,
            reviews: 456,
            image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
            description: 'Sleek wooden coffee table perfect for modern living rooms.',
            inStock: true
        },
        {
            id: 7,
            title: 'The Great Gatsby',
            category: 'Books',
            price: 12.99,
            originalPrice: 16.99,
            rating: 4.7,
            reviews: 2340,
            image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop',
            description: 'Classic American novel by F. Scott Fitzgerald.',
            inStock: true
        },
        {
            id: 8,
            title: 'Yoga Mat Premium',
            category: 'Sports',
            price: 49.99,
            originalPrice: 69.99,
            rating: 4.8,
            reviews: 1234,
            image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop',
            description: 'Non-slip yoga mat with excellent grip and cushioning.',
            inStock: true
        },
        {
            id: 9,
            title: 'Skincare Set',
            category: 'Beauty',
            price: 79.99,
            originalPrice: 99.99,
            rating: 4.6,
            reviews: 890,
            image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop',
            description: 'Complete skincare routine with cleanser, toner, and moisturizer.',
            inStock: true
        },
        {
            id: 10,
            title: 'Organic Coffee Beans',
            category: 'Grocery',
            price: 24.99,
            originalPrice: 29.99,
            rating: 4.5,
            reviews: 567,
            image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=300&fit=crop',
            description: 'Premium organic coffee beans from Colombia.',
            inStock: true
        },
        {
            id: 11,
            title: 'LEGO Creator Set',
            category: 'Toys',
            price: 89.99,
            originalPrice: 119.99,
            rating: 4.9,
            reviews: 2340,
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
            description: 'Creative building set with 2000+ pieces.',
            inStock: true
        },
        {
            id: 12,
            title: 'Wireless Headphones',
            category: 'Electronics',
            price: 199.99,
            originalPrice: 249.99,
            rating: 4.7,
            reviews: 1890,
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
            description: 'High-quality wireless headphones with noise cancellation.',
            inStock: true
        }
    ]
};

// Global state
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let filteredProducts = [...sampleData.products];

// DOM elements
const productsGrid = document.getElementById('productsGrid');
const categoryGrid = document.getElementById('categoryGrid');
const cartIcon = document.getElementById('cartIcon');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const productModal = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    renderCategories();
    renderProducts();
    updateCartUI();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', handleSearch);
    
    // Sort functionality
    sortSelect.addEventListener('change', handleSort);
    
    // Cart functionality
    cartIcon.addEventListener('click', toggleCart);
    document.getElementById('closeCart').addEventListener('click', toggleCart);
    document.getElementById('checkoutBtn').addEventListener('click', handleCheckout);
    
    // Wishlist functionality
    const wishlistIcon = document.getElementById('wishlistIcon');
    if (wishlistIcon) {
        wishlistIcon.addEventListener('click', function() {
            window.location.href = 'wishlist.html';
        });
    }
    
    // Modal functionality
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.getElementById('closeLoginModal').addEventListener('click', closeLoginModal);
    document.getElementById('closeSignupModal').addEventListener('click', closeSignupModal);
    
    // Auth functionality
    document.getElementById('loginBtn').addEventListener('click', openLoginModal);
    document.getElementById('signupBtn').addEventListener('click', openSignupModal);
    document.getElementById('switchToSignup').addEventListener('click', switchToSignup);
    document.getElementById('switchToLogin').addEventListener('click', switchToLogin);
    
    // Form submissions
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('signupForm').addEventListener('submit', handleSignup);
    
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === productModal) closeModal();
        if (event.target === loginModal) closeLoginModal();
        if (event.target === signupModal) closeSignupModal();
    });
}

// Render categories
function renderCategories() {
    categoryGrid.innerHTML = sampleData.categories.map(category => `
        <div class="category-card" onclick="filterByCategory('${category.name}')">
            <i class="${category.icon}"></i>
            <h4>${category.name}</h4>
            <p>${category.description}</p>
        </div>
    `).join('');
}

// Render products
function renderProducts() {
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">No products found matching your criteria.</div>';
        return;
    }
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" onclick="goToProduct(${product.id})">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.title}" class="product-image" onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'">
                <button class="wishlist-icon ${isInWishlist(product.id) ? 'active' : ''}" 
                        data-product-id="${product.id}" 
                        onclick="event.stopPropagation(); toggleWishlist(${product.id})">
                    <i class="${isInWishlist(product.id) ? 'fas' : 'far'} fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <div class="product-rating">
                    <div class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</div>
                    <span class="rating-text">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price}</span>
                    ${product.originalPrice > product.price ? `
                        <span class="original-price">$${product.originalPrice}</span>
                        <span class="discount">${Math.round((1 - product.price / product.originalPrice) * 100)}% OFF</span>
                    ` : ''}
                </div>
                <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Filter by category
function filterByCategory(categoryName) {
    // Navigate to category page instead of filtering on home page
    window.location.href = `category.html?cat=${encodeURIComponent(categoryName)}`;
}

// Handle search
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    filteredProducts = sampleData.products.filter(product => 
        product.title.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
    renderProducts();
}

// Handle sort
function handleSort() {
    const sortValue = sortSelect.value;
    
    switch(sortValue) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => b.id - a.id);
            break;
        default:
            filteredProducts.sort((a, b) => a.id - b.id);
    }
    renderProducts();
}

// Open product modal
function openProductModal(productId) {
    const product = sampleData.products.find(p => p.id === productId);
    if (!product) return;
    
    modalBody.innerHTML = `
        <div class="product-detail">
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.title}" onerror="this.src='https://via.placeholder.com/400x400?text=No+Image'">
            </div>
            <div class="product-detail-info">
                <h2 class="product-detail-title">${product.title}</h2>
                <div class="product-detail-rating">
                    <div class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</div>
                    <span class="rating-text">${product.rating} (${product.reviews} reviews)</span>
                </div>
                <div class="product-detail-price">$${product.price}</div>
                <p class="product-detail-description">${product.description}</p>
                <div class="quantity-selector">
                    <label>Quantity:</label>
                    <button class="quantity-btn" onclick="updateQuantity(-1)">-</button>
                    <input type="number" class="quantity-input" id="quantityInput" value="1" min="1" max="10">
                    <button class="quantity-btn" onclick="updateQuantity(1)">+</button>
                </div>
                <button class="btn-primary btn-large" onclick="addToCartFromModal(${product.id})">
                    Add to Cart - $${product.price}
                </button>
            </div>
        </div>
    `;
    
    productModal.style.display = 'block';
}

// Update quantity in modal
function updateQuantity(change) {
    const quantityInput = document.getElementById('quantityInput');
    let newQuantity = parseInt(quantityInput.value) + change;
    if (newQuantity < 1) newQuantity = 1;
    if (newQuantity > 10) newQuantity = 10;
    quantityInput.value = newQuantity;
}

// Add to cart from modal
function addToCartFromModal(productId) {
    const quantity = parseInt(document.getElementById('quantityInput').value);
    addToCart(productId, quantity);
    closeModal();
}

// Add to cart
function addToCart(productId, quantity = 1) {
    const product = sampleData.products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }
    
    updateCartUI();
    showNotification(`${product.title} added to cart!`);
}

// Add to wishlist
function addToWishlist(productId) {
    const product = sampleData.products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = wishlist.find(item => item.id === productId);
    if (existingItem) {
        showNotification('Product already in wishlist!');
        return;
    }
    
    wishlist.push(product);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistUI();
    showNotification(`${product.title} added to wishlist!`);
}

// Remove from wishlist
function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistUI();
    showNotification('Product removed from wishlist');
}

// Check if product is in wishlist
function isInWishlist(productId) {
    return wishlist.some(item => item.id === productId);
}

// Update wishlist UI
function updateWishlistUI() {
    // Update wishlist count in header
    const wishlistCount = document.getElementById('wishlistCount');
    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
    }
    
    // Update wishlist icons on product cards
    document.querySelectorAll('.wishlist-icon').forEach(icon => {
        const productId = parseInt(icon.dataset.productId);
        if (isInWishlist(productId)) {
            icon.classList.add('active');
            icon.innerHTML = '<i class="fas fa-heart"></i>';
        } else {
            icon.classList.remove('active');
            icon.innerHTML = '<i class="far fa-heart"></i>';
        }
    });
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    showNotification('Item removed from cart');
}

// Update cart quantity
function updateCartQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            updateCartUI();
        }
    }
}

// Update cart UI
function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<div style="text-align: center; padding: 40px; color: #666;">Your cart is empty</div>';
        cartTotal.textContent = '0.00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/80x80?text=No+Image'">
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.title}</h4>
                <div class="cart-item-price">$${item.price}</div>
                <div class="cart-item-controls">
                    <div class="quantity-control">
                        <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Toggle cart sidebar
function toggleCart() {
    cartSidebar.classList.toggle('open');
}

// Close modal
function closeModal() {
    productModal.style.display = 'none';
}

// Close login modal
function closeLoginModal() {
    loginModal.style.display = 'none';
}

// Close signup modal
function closeSignupModal() {
    signupModal.style.display = 'none';
}

// Open login modal
function openLoginModal() {
    loginModal.style.display = 'block';
}

// Open signup modal
function openSignupModal() {
    signupModal.style.display = 'block';
}

// Switch to signup
function switchToSignup() {
    closeLoginModal();
    openSignupModal();
}

// Switch to login
function switchToLogin() {
    closeSignupModal();
    openLoginModal();
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = e.target[0].value;
    const password = e.target[1].value;
    
    // Simple validation (in real app, this would be server-side)
    if (email && password) {
        currentUser = { email, name: email.split('@')[0] };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateAuthUI();
        closeLoginModal();
        showNotification('Login successful!');
    }
}

// Handle signup
function handleSignup(e) {
    e.preventDefault();
    const name = e.target[0].value;
    const email = e.target[1].value;
    const password = e.target[2].value;
    
    // Simple validation (in real app, this would be server-side)
    if (name && email && password) {
        currentUser = { email, name };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateAuthUI();
        closeSignupModal();
        showNotification('Account created successfully!');
    }
}

// Update auth UI
function updateAuthUI() {
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const userProfile = document.getElementById('userProfile');
    
    if (currentUser) {
        loginBtn.textContent = 'Login';
        signupBtn.textContent = 'Sign Up';
        signupBtn.onclick = openSignupModal;
        
        // Show user profile
        if (userProfile) {
            userProfile.style.display = 'flex';
            userProfile.onclick = () => window.location.href = 'profile.html';
        }
    } else {
        loginBtn.textContent = 'Login';
        signupBtn.textContent = 'Sign Up';
        signupBtn.onclick = openSignupModal;
        
        // Hide user profile
        if (userProfile) {
            userProfile.style.display = 'none';
        }
    }
}

// Handle checkout
function handleCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    if (!currentUser) {
        showNotification('Please login to proceed with checkout');
        openLoginModal();
        return;
    }
    
    // Simulate checkout process
    showNotification('Redirecting to checkout...');
    setTimeout(() => {
        showNotification('Order placed successfully!');
        cart = [];
        updateCartUI();
        toggleCart();
    }, 2000);
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2874f0;
        color: white;
        padding: 15px 20px;
        border-radius: 6px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Toggle wishlist
function toggleWishlist(productId) {
    if (isInWishlist(productId)) {
        removeFromWishlist(productId);
    } else {
        addToWishlist(productId);
    }
}

// Go to product page
function goToProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// Initialize auth UI
updateAuthUI();

// Initialize wishlist UI
updateWishlistUI();
