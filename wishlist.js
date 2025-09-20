// Wishlist page functionality
document.addEventListener('DOMContentLoaded', function() {
    loadWishlistItems();
    setupWishlistEventListeners();
});

// Load wishlist items
function loadWishlistItems() {
    const wishlistItems = document.getElementById('wishlistItems');
    const wishlistEmpty = document.getElementById('wishlistEmpty');
    const wishlistCountText = document.getElementById('wishlistCountText');
    
    if (wishlist.length === 0) {
        wishlistItems.style.display = 'none';
        wishlistEmpty.style.display = 'block';
        wishlistCountText.textContent = '0 items in your wishlist';
        return;
    }
    
    wishlistItems.style.display = 'block';
    wishlistEmpty.style.display = 'none';
    wishlistCountText.textContent = `${wishlist.length} item${wishlist.length === 1 ? '' : 's'} in your wishlist`;
    
    wishlistItems.innerHTML = wishlist.map(item => `
        <div class="wishlist-item" data-product-id="${item.id}">
            <div class="wishlist-item-image">
                <img src="${item.image}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/200x200?text=No+Image'">
            </div>
            <div class="wishlist-item-info">
                <h3 class="wishlist-item-title">${item.title}</h3>
                <div class="wishlist-item-category">${item.category}</div>
                <div class="wishlist-item-rating">
                    <div class="stars">${'★'.repeat(Math.floor(item.rating))}${'☆'.repeat(5 - Math.floor(item.rating))}</div>
                    <span class="rating-text">(${item.reviews} reviews)</span>
                </div>
                <div class="wishlist-item-price">
                    <span class="current-price">$${item.price}</span>
                    ${item.originalPrice > item.price ? `
                        <span class="original-price">$${item.originalPrice}</span>
                        <span class="discount">${Math.round((1 - item.price / item.originalPrice) * 100)}% OFF</span>
                    ` : ''}
                </div>
                <div class="wishlist-item-actions">
                    <button class="btn-primary" onclick="addToCartFromWishlist(${item.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn-secondary" onclick="goToProduct(${item.id})">
                        <i class="fas fa-eye"></i> View Details
                    </button>
                </div>
            </div>
            <div class="wishlist-item-remove">
                <button class="remove-wishlist-item" onclick="removeFromWishlist(${item.id})" title="Remove from wishlist">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Add to cart from wishlist
function addToCartFromWishlist(productId) {
    addToCart(productId, 1);
    showNotification('Product added to cart from wishlist!');
}

// Setup event listeners for wishlist page
function setupWishlistEventListeners() {
    // Cart functionality
    const cartIcon = document.getElementById('cartIcon');
    cartIcon.addEventListener('click', toggleCart);
    document.getElementById('closeCart').addEventListener('click', toggleCart);
    document.getElementById('checkoutBtn').addEventListener('click', handleCheckout);
    
    // Wishlist icon click
    const wishlistIcon = document.getElementById('wishlistIcon');
    wishlistIcon.addEventListener('click', function() {
        // Already on wishlist page, just scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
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
        if (event.target === document.getElementById('loginModal')) closeLoginModal();
        if (event.target === document.getElementById('signupModal')) closeSignupModal();
    });
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', handleWishlistSearch);
}

// Handle search on wishlist page
function handleWishlistSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    
    if (!searchTerm) {
        loadWishlistItems();
        return;
    }
    
    const filteredWishlist = wishlist.filter(item => 
        item.title.toLowerCase().includes(searchTerm) ||
        item.category.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm)
    );
    
    const wishlistItems = document.getElementById('wishlistItems');
    const wishlistEmpty = document.getElementById('wishlistEmpty');
    const wishlistCountText = document.getElementById('wishlistCountText');
    
    if (filteredWishlist.length === 0) {
        wishlistItems.style.display = 'none';
        wishlistEmpty.style.display = 'block';
        wishlistEmpty.innerHTML = `
            <div class="empty-icon">
                <i class="fas fa-search"></i>
            </div>
            <h3>No items found</h3>
            <p>No items in your wishlist match your search</p>
            <button class="btn-primary" onclick="document.getElementById('searchInput').value=''; loadWishlistItems();">Clear Search</button>
        `;
        wishlistCountText.textContent = '0 items found';
        return;
    }
    
    wishlistItems.style.display = 'block';
    wishlistEmpty.style.display = 'none';
    wishlistCountText.textContent = `${filteredWishlist.length} item${filteredWishlist.length === 1 ? '' : 's'} found`;
    
    wishlistItems.innerHTML = filteredWishlist.map(item => `
        <div class="wishlist-item" data-product-id="${item.id}">
            <div class="wishlist-item-image">
                <img src="${item.image}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/200x200?text=No+Image'">
            </div>
            <div class="wishlist-item-info">
                <h3 class="wishlist-item-title">${item.title}</h3>
                <div class="wishlist-item-category">${item.category}</div>
                <div class="wishlist-item-rating">
                    <div class="stars">${'★'.repeat(Math.floor(item.rating))}${'☆'.repeat(5 - Math.floor(item.rating))}</div>
                    <span class="rating-text">(${item.reviews} reviews)</span>
                </div>
                <div class="wishlist-item-price">
                    <span class="current-price">$${item.price}</span>
                    ${item.originalPrice > item.price ? `
                        <span class="original-price">$${item.originalPrice}</span>
                        <span class="discount">${Math.round((1 - item.price / item.originalPrice) * 100)}% OFF</span>
                    ` : ''}
                </div>
                <div class="wishlist-item-actions">
                    <button class="btn-primary" onclick="addToCartFromWishlist(${item.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn-secondary" onclick="goToProduct(${item.id})">
                        <i class="fas fa-eye"></i> View Details
                    </button>
                </div>
            </div>
            <div class="wishlist-item-remove">
                <button class="remove-wishlist-item" onclick="removeFromWishlist(${item.id})" title="Remove from wishlist">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        </div>
    `).join('');
}

