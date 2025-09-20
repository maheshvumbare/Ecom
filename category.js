// Category page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get category from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const categoryName = urlParams.get('cat') || 'All';
    
    // Update page title and content
    updateCategoryInfo(categoryName);
    
    // Filter and display products for this category
    filterAndDisplayProducts(categoryName);
    
    // Setup event listeners
    setupCategoryEventListeners();
});

// Update category information on the page
function updateCategoryInfo(categoryName) {
    const pageTitle = document.getElementById('pageTitle');
    const categoryTitle = document.getElementById('categoryTitle');
    const categoryNameSpan = document.getElementById('categoryName');
    const categoryDescription = document.getElementById('categoryDescription');
    
    const categoryInfo = getCategoryInfo(categoryName);
    
    pageTitle.textContent = `${categoryName} - ShopKart`;
    categoryTitle.textContent = categoryName;
    categoryNameSpan.textContent = categoryName;
    categoryDescription.textContent = categoryInfo.description;
}

// Get category information
function getCategoryInfo(categoryName) {
    const categories = {
        'Electronics': {
            description: 'Discover the latest electronics, gadgets, and tech products',
            icon: 'fas fa-laptop'
        },
        'Fashion': {
            description: 'Shop trendy clothing, shoes, and accessories for every style',
            icon: 'fas fa-tshirt'
        },
        'Home & Furniture': {
            description: 'Transform your home with beautiful furniture and decor',
            icon: 'fas fa-home'
        },
        'Books': {
            description: 'Explore our vast collection of books and educational materials',
            icon: 'fas fa-book'
        },
        'Sports': {
            description: 'Gear up for your fitness journey with quality sports equipment',
            icon: 'fas fa-dumbbell'
        },
        'Beauty': {
            description: 'Enhance your beauty routine with premium cosmetics and skincare',
            icon: 'fas fa-palette'
        },
        'Grocery': {
            description: 'Fresh groceries and daily essentials delivered to your doorstep',
            icon: 'fas fa-shopping-basket'
        },
        'Toys': {
            description: 'Fun and educational toys for kids of all ages',
            icon: 'fas fa-gamepad'
        }
    };
    
    return categories[categoryName] || {
        description: 'Discover amazing products in this category',
        icon: 'fas fa-shopping-bag'
    };
}

// Filter and display products for the category
function filterAndDisplayProducts(categoryName) {
    let filteredProducts;
    
    if (categoryName === 'All') {
        filteredProducts = [...sampleData.products];
    } else {
        filteredProducts = sampleData.products.filter(product => product.category === categoryName);
    }
    
    // Update products count
    const productsCount = document.getElementById('productsCount');
    productsCount.textContent = `${filteredProducts.length} Products`;
    
    // Render products
    renderProducts(filteredProducts);
}

// Go to product page
function goToProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// Setup event listeners for category page
function setupCategoryEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', handleCategorySearch);
    
    // Sort functionality
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', handleCategorySort);
    
    // Cart functionality
    const cartIcon = document.getElementById('cartIcon');
    cartIcon.addEventListener('click', toggleCart);
    document.getElementById('closeCart').addEventListener('click', toggleCart);
    document.getElementById('checkoutBtn').addEventListener('click', handleCheckout);
    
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
        if (event.target === document.getElementById('productModal')) closeModal();
        if (event.target === document.getElementById('loginModal')) closeLoginModal();
        if (event.target === document.getElementById('signupModal')) closeSignupModal();
    });
}

// Handle search on category page
function handleCategorySearch() {
    const searchTerm = searchInput.value.toLowerCase();
    const urlParams = new URLSearchParams(window.location.search);
    const categoryName = urlParams.get('cat') || 'All';
    
    let filteredProducts;
    if (categoryName === 'All') {
        filteredProducts = sampleData.products;
    } else {
        filteredProducts = sampleData.products.filter(product => product.category === categoryName);
    }
    
    filteredProducts = filteredProducts.filter(product => 
        product.title.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
    
    // Update products count
    const productsCount = document.getElementById('productsCount');
    productsCount.textContent = `${filteredProducts.length} Products`;
    
    renderProducts(filteredProducts);
}

// Go to product page
function goToProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// Handle sort on category page
function handleCategorySort() {
    const sortValue = sortSelect.value;
    const urlParams = new URLSearchParams(window.location.search);
    const categoryName = urlParams.get('cat') || 'All';
    
    let filteredProducts;
    if (categoryName === 'All') {
        filteredProducts = sampleData.products;
    } else {
        filteredProducts = sampleData.products.filter(product => product.category === categoryName);
    }
    
    // Apply search filter if there's a search term
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product => 
            product.title.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply sorting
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
    
    renderProducts(filteredProducts);
}

// Go to product page
function goToProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}
