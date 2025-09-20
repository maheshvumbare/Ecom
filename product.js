// Product page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get product ID from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (productId) {
        loadProductDetails(productId);
        loadRelatedProducts(productId);
    } else {
        // Redirect to home page if no product ID
        window.location.href = 'index.html';
    }
    
    // Setup event listeners
    setupProductEventListeners();
});

// Load product details
function loadProductDetails(productId) {
    const product = sampleData.products.find(p => p.id === productId);
    
    if (!product) {
        // Product not found, redirect to home
        window.location.href = 'index.html';
        return;
    }
    
    // Update page title
    document.getElementById('pageTitle').textContent = `${product.title} - ShopKart`;
    
    // Update breadcrumb
    document.getElementById('categoryLink').textContent = product.category;
    document.getElementById('categoryLink').href = `category.html?cat=${encodeURIComponent(product.category)}`;
    document.getElementById('productName').textContent = product.title;
    
    // Update product images
    updateProductImages(product);
    
    // Update product information
    updateProductInfo(product);
    
    // Update product features
    updateProductFeatures(product);
    
    // Update wishlist button state
    updateWishlistButton(isInWishlist(productId));
}

// Update product images
function updateProductImages(product) {
    const mainImage = document.getElementById('mainProductImage');
    const thumbnailContainer = document.getElementById('thumbnailImages');
    
    // Set main image
    mainImage.src = product.image;
    mainImage.alt = product.title;
    
    // Create thumbnails (using the same image for now, but could be expanded)
    const thumbnails = [
        product.image,
        product.image, // In a real app, you'd have multiple images
        product.image,
        product.image
    ];
    
    thumbnailContainer.innerHTML = thumbnails.map((img, index) => `
        <div class="thumbnail ${index === 0 ? 'active' : ''}" onclick="changeMainImage('${img}')">
            <img src="${img}" alt="${product.title}">
        </div>
    `).join('');
}

// Change main image when thumbnail is clicked
function changeMainImage(imageSrc) {
    const mainImage = document.getElementById('mainProductImage');
    mainImage.src = imageSrc;
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach(thumb => thumb.classList.remove('active'));
    event.currentTarget.classList.add('active');
}

// Update product information
function updateProductInfo(product) {
    // Title
    document.getElementById('productTitle').textContent = product.title;
    
    // Rating
    const ratingStars = document.getElementById('ratingStars');
    const ratingText = document.getElementById('ratingText');
    const ratingNumber = document.getElementById('ratingNumber');
    
    ratingStars.innerHTML = generateStars(product.rating);
    ratingText.textContent = `(${product.reviews} reviews)`;
    ratingNumber.textContent = product.rating;
    
    // Price
    const currentPrice = document.getElementById('currentPrice');
    const originalPrice = document.getElementById('originalPrice');
    const discount = document.getElementById('discount');
    
    currentPrice.textContent = `$${product.price}`;
    
    if (product.originalPrice > product.price) {
        originalPrice.textContent = `$${product.originalPrice}`;
        const discountPercent = Math.round((1 - product.price / product.originalPrice) * 100);
        discount.textContent = `${discountPercent}% OFF`;
        originalPrice.style.display = 'inline';
        discount.style.display = 'inline';
    } else {
        originalPrice.style.display = 'none';
        discount.style.display = 'none';
    }
    
    // Description
    document.getElementById('productDescription').textContent = product.description;
}

// Update product features
function updateProductFeatures(product) {
    const featuresContainer = document.getElementById('productFeatures');
    
    // Generate features based on product category
    const features = generateProductFeatures(product);
    
    featuresContainer.innerHTML = features.map(feature => `
        <div class="feature-item">
            <i class="fas fa-check"></i>
            <span>${feature}</span>
        </div>
    `).join('');
}

// Generate product features based on category
function generateProductFeatures(product) {
    const features = {
        'Electronics': [
            '1-year manufacturer warranty',
            'Free shipping on orders over $50',
            '30-day return policy',
            'Technical support included',
            'Original packaging included'
        ],
        'Fashion': [
            'Free size exchange within 30 days',
            'Premium quality materials',
            'Machine washable',
            'Free shipping on orders over $50',
            '30-day return policy'
        ],
        'Home & Furniture': [
            'Free assembly service',
            '1-year warranty on furniture',
            'Free delivery within city limits',
            '30-day return policy',
            'Professional installation available'
        ],
        'Books': [
            'Brand new condition',
            'Free shipping on orders over $25',
            '30-day return policy',
            'Original publisher packaging',
            'Digital version available'
        ],
        'Sports': [
            'Professional grade quality',
            'Free shipping on orders over $50',
            '30-day return policy',
            '1-year warranty',
            'Instruction manual included'
        ],
        'Beauty': [
            'Cruelty-free products',
            'Free shipping on orders over $30',
            '30-day return policy',
            'Original packaging',
            'Expiry date clearly marked'
        ],
        'Grocery': [
            'Fresh products guaranteed',
            'Free delivery on orders over $40',
            '7-day return policy',
            'Temperature controlled shipping',
            'Organic certification'
        ],
        'Toys': [
            'Age-appropriate safety tested',
            'Free shipping on orders over $30',
            '30-day return policy',
            'Original packaging',
            'Educational value guaranteed'
        ]
    };
    
    return features[product.category] || [
        'High quality product',
        'Free shipping on orders over $50',
        '30-day return policy',
        'Customer satisfaction guaranteed'
    ];
}

// Load related products
function loadRelatedProducts(currentProductId) {
    const currentProduct = sampleData.products.find(p => p.id === currentProductId);
    if (!currentProduct) return;
    
    // Get related products from the same category, excluding current product
    const relatedProducts = sampleData.products
        .filter(p => p.category === currentProduct.category && p.id !== currentProductId)
        .slice(0, 4); // Show 4 related products
    
    const relatedGrid = document.getElementById('relatedProductsGrid');
    
    if (relatedProducts.length === 0) {
        relatedGrid.innerHTML = '<p>No related products found.</p>';
        return;
    }
    
    relatedGrid.innerHTML = relatedProducts.map(product => `
        <div class="product-card" onclick="goToProduct(${product.id})">
            <img src="${product.image}" alt="${product.title}" class="product-image" onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'">
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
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

// Go to product page
function goToProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// Setup event listeners for product page
function setupProductEventListeners() {
    // Quantity controls
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');
    const quantityInput = document.getElementById('quantity');
    
    decreaseBtn.addEventListener('click', () => {
        let currentQty = parseInt(quantityInput.value);
        if (currentQty > 1) {
            quantityInput.value = currentQty - 1;
        }
    });
    
    increaseBtn.addEventListener('click', () => {
        let currentQty = parseInt(quantityInput.value);
        if (currentQty < 10) {
            quantityInput.value = currentQty + 1;
        }
    });
    
    // Add to cart
    const addToCartBtn = document.getElementById('addToCartBtn');
    addToCartBtn.addEventListener('click', addToCartFromProductPage);
    
    // Buy now
    const buyNowBtn = document.getElementById('buyNowBtn');
    buyNowBtn.addEventListener('click', buyNowFromProductPage);
    
    // Wishlist button
    const wishlistBtn = document.getElementById('wishlistBtn');
    wishlistBtn.addEventListener('click', toggleWishlistFromProductPage);
    
    // Cart functionality
    const cartIcon = document.getElementById('cartIcon');
    cartIcon.addEventListener('click', toggleCart);
    document.getElementById('closeCart').addEventListener('click', toggleCart);
    document.getElementById('checkoutBtn').addEventListener('click', handleCheckout);
    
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
}

// Add to cart from product page
function addToCartFromProductPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const quantity = parseInt(document.getElementById('quantity').value);
    
    addToCart(productId, quantity);
    showNotification('Product added to cart!');
}

// Buy now from product page
function buyNowFromProductPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const quantity = parseInt(document.getElementById('quantity').value);
    
    // Add to cart first
    addToCart(productId, quantity);
    
    // Then proceed to checkout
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
    }, 2000);
}

// Toggle wishlist from product page
function toggleWishlistFromProductPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (isInWishlist(productId)) {
        removeFromWishlist(productId);
        updateWishlistButton(false);
    } else {
        addToWishlist(productId);
        updateWishlistButton(true);
    }
}

// Update wishlist button on product page
function updateWishlistButton(isInWishlist) {
    const wishlistBtn = document.getElementById('wishlistBtn');
    if (wishlistBtn) {
        if (isInWishlist) {
            wishlistBtn.innerHTML = '<i class="fas fa-heart"></i> Remove from Wishlist';
            wishlistBtn.classList.add('active');
        } else {
            wishlistBtn.innerHTML = '<i class="far fa-heart"></i> Add to Wishlist';
            wishlistBtn.classList.remove('active');
        }
    }
}

// Generate stars HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let stars = '';
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}
