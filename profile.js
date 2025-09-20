// Profile page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }
    
    initializeProfile();
    setupProfileEventListeners();
    loadProfileData();
});

// Initialize profile page
function initializeProfile() {
    // Update user info in header
    const userName = document.getElementById('userName');
    const profileUserName = document.getElementById('profileUserName');
    const profileUserEmail = document.getElementById('profileUserEmail');
    
    if (currentUser) {
        userName.textContent = currentUser.name;
        profileUserName.textContent = currentUser.name;
        profileUserEmail.textContent = currentUser.email;
    }
    
    // Load initial data
    loadOrders();
    loadAddresses();
    loadWishlistPreview();
}

// Setup event listeners
function setupProfileEventListeners() {
    // Profile navigation
    document.querySelectorAll('.profile-nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.id === 'logoutBtn') {
                handleLogout();
                return;
            }
            
            e.preventDefault();
            const section = this.dataset.section;
            switchProfileSection(section);
        });
    });
    
    // Profile editing
    document.getElementById('editProfileBtn').addEventListener('click', enableProfileEditing);
    document.getElementById('saveProfileBtn').addEventListener('click', saveProfile);
    document.getElementById('cancelEditBtn').addEventListener('click', cancelProfileEditing);
    
    // Address management
    document.getElementById('addAddressBtn').addEventListener('click', openAddressModal);
    document.getElementById('closeAddressModal').addEventListener('click', closeAddressModal);
    document.getElementById('cancelAddressBtn').addEventListener('click', closeAddressModal);
    document.getElementById('addressForm').addEventListener('submit', handleAddressSubmit);
    
    // Password change
    document.getElementById('changePasswordBtn').addEventListener('click', openPasswordModal);
    document.getElementById('closePasswordModal').addEventListener('click', closePasswordModal);
    document.getElementById('cancelPasswordBtn').addEventListener('click', closePasswordModal);
    document.getElementById('passwordForm').addEventListener('submit', handlePasswordChange);
    
    // Settings
    document.getElementById('setup2FABtn').addEventListener('click', setup2FA);
    
    // Cart functionality
    document.getElementById('cartIcon').addEventListener('click', toggleCart);
    document.getElementById('closeCart').addEventListener('click', toggleCart);
    document.getElementById('checkoutBtn').addEventListener('click', handleCheckout);
    
    // Wishlist functionality
    document.getElementById('wishlistIcon').addEventListener('click', function() {
        window.location.href = 'wishlist.html';
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === document.getElementById('addressModal')) closeAddressModal();
        if (event.target === document.getElementById('passwordModal')) closePasswordModal();
    });
}

// Switch profile sections
function switchProfileSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.profile-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all nav links
    document.querySelectorAll('.profile-nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Add active class to clicked nav link
    document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');
}

// Enable profile editing
function enableProfileEditing() {
    const inputs = document.querySelectorAll('#profileForm input, #profileForm select');
    inputs.forEach(input => {
        input.removeAttribute('readonly');
        input.disabled = false;
    });
    
    document.getElementById('editProfileBtn').style.display = 'none';
    document.getElementById('profileFormActions').style.display = 'flex';
}

// Cancel profile editing
function cancelProfileEditing() {
    const inputs = document.querySelectorAll('#profileForm input, #profileForm select');
    inputs.forEach(input => {
        input.setAttribute('readonly', 'readonly');
        input.disabled = true;
    });
    
    document.getElementById('editProfileBtn').style.display = 'block';
    document.getElementById('profileFormActions').style.display = 'none';
    
    // Reset form values
    loadProfileData();
}

// Save profile changes
function saveProfile() {
    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        dateOfBirth: document.getElementById('dateOfBirth').value,
        gender: document.getElementById('gender').value
    };
    
    // Update current user
    currentUser = { ...currentUser, ...formData };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // Update display
    document.getElementById('profileUserName').textContent = `${formData.firstName} ${formData.lastName}`;
    document.getElementById('profileUserEmail').textContent = formData.email;
    document.getElementById('userName').textContent = `${formData.firstName} ${formData.lastName}`;
    
    cancelProfileEditing();
    showNotification('Profile updated successfully!');
}

// Load profile data
function loadProfileData() {
    if (currentUser) {
        document.getElementById('firstName').value = currentUser.firstName || 'John';
        document.getElementById('lastName').value = currentUser.lastName || 'Doe';
        document.getElementById('email').value = currentUser.email || 'john.doe@example.com';
        document.getElementById('phone').value = currentUser.phone || '+1 (555) 123-4567';
        document.getElementById('dateOfBirth').value = currentUser.dateOfBirth || '1990-01-01';
        document.getElementById('gender').value = currentUser.gender || 'male';
    }
}

// Load orders
function loadOrders() {
    const ordersList = document.getElementById('ordersList');
    
    // Sample orders data
    const orders = [
        {
            id: 'ORD-001',
            date: '2024-01-15',
            status: 'Delivered',
            total: 299.99,
            items: [
                { name: 'iPhone 15 Pro Max', quantity: 1, price: 299.99 }
            ]
        },
        {
            id: 'ORD-002',
            date: '2024-01-10',
            status: 'Shipped',
            total: 149.99,
            items: [
                { name: 'Nike Air Max 270', quantity: 1, price: 149.99 }
            ]
        },
        {
            id: 'ORD-003',
            date: '2024-01-05',
            status: 'Processing',
            total: 89.99,
            items: [
                { name: 'Levi\'s 501 Original Jeans', quantity: 1, price: 89.99 }
            ]
        }
    ];
    
    if (orders.length === 0) {
        ordersList.innerHTML = '<div class="empty-state"><p>No orders found</p></div>';
        return;
    }
    
    ordersList.innerHTML = orders.map(order => `
        <div class="order-item">
            <div class="order-header">
                <div class="order-info">
                    <h3>Order #${order.id}</h3>
                    <p>Placed on ${new Date(order.date).toLocaleDateString()}</p>
                </div>
                <div class="order-status status-${order.status.toLowerCase()}">
                    ${order.status}
                </div>
            </div>
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item-detail">
                        <span>${item.name} x${item.quantity}</span>
                        <span>$${item.price}</span>
                    </div>
                `).join('')}
            </div>
            <div class="order-footer">
                <div class="order-total">
                    <strong>Total: $${order.total}</strong>
                </div>
                <div class="order-actions">
                    <button class="btn-secondary btn-sm">View Details</button>
                    <button class="btn-primary btn-sm">Track Order</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load addresses
function loadAddresses() {
    const addressesList = document.getElementById('addressesList');
    
    // Sample addresses data
    const addresses = [
        {
            id: 1,
            firstName: 'John',
            lastName: 'Doe',
            addressLine1: '123 Main Street',
            addressLine2: 'Apt 4B',
            city: 'New York',
            state: 'NY',
            zipCode: '10001',
            country: 'US',
            phone: '+1 (555) 123-4567',
            isDefault: true
        },
        {
            id: 2,
            firstName: 'John',
            lastName: 'Doe',
            addressLine1: '456 Oak Avenue',
            addressLine2: '',
            city: 'Los Angeles',
            state: 'CA',
            zipCode: '90210',
            country: 'US',
            phone: '+1 (555) 987-6543',
            isDefault: false
        }
    ];
    
    if (addresses.length === 0) {
        addressesList.innerHTML = '<div class="empty-state"><p>No addresses found</p></div>';
        return;
    }
    
    addressesList.innerHTML = addresses.map(address => `
        <div class="address-item">
            <div class="address-content">
                <div class="address-header">
                    <h3>${address.firstName} ${address.lastName}</h3>
                    ${address.isDefault ? '<span class="default-badge">Default</span>' : ''}
                </div>
                <div class="address-details">
                    <p>${address.addressLine1}</p>
                    ${address.addressLine2 ? `<p>${address.addressLine2}</p>` : ''}
                    <p>${address.city}, ${address.state} ${address.zipCode}</p>
                    <p>${address.country}</p>
                    <p>Phone: ${address.phone}</p>
                </div>
            </div>
            <div class="address-actions">
                <button class="btn-secondary btn-sm" onclick="editAddress(${address.id})">Edit</button>
                <button class="btn-danger btn-sm" onclick="deleteAddress(${address.id})">Delete</button>
                ${!address.isDefault ? `<button class="btn-primary btn-sm" onclick="setDefaultAddress(${address.id})">Set Default</button>` : ''}
            </div>
        </div>
    `).join('');
}

// Load wishlist preview
function loadWishlistPreview() {
    const wishlistPreview = document.getElementById('wishlistPreview');
    
    if (wishlist.length === 0) {
        wishlistPreview.innerHTML = '<div class="empty-state"><p>Your wishlist is empty</p></div>';
        return;
    }
    
    const previewItems = wishlist.slice(0, 3); // Show only first 3 items
    
    wishlistPreview.innerHTML = `
        <div class="wishlist-preview-items">
            ${previewItems.map(item => `
                <div class="wishlist-preview-item">
                    <img src="${item.image}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/80x80?text=No+Image'">
                    <div class="item-info">
                        <h4>${item.title}</h4>
                        <p>$${item.price}</p>
                    </div>
                </div>
            `).join('')}
        </div>
        ${wishlist.length > 3 ? `<p class="view-more"><a href="wishlist.html">View all ${wishlist.length} items</a></p>` : ''}
    `;
}

// Open address modal
function openAddressModal() {
    document.getElementById('addressModal').style.display = 'block';
    document.getElementById('addressModalTitle').textContent = 'Add New Address';
    document.getElementById('addressForm').reset();
}

// Close address modal
function closeAddressModal() {
    document.getElementById('addressModal').style.display = 'none';
}

// Handle address form submission
function handleAddressSubmit(e) {
    e.preventDefault();
    
    const formData = {
        firstName: document.getElementById('addressFirstName').value,
        lastName: document.getElementById('addressLastName').value,
        addressLine1: document.getElementById('addressLine1').value,
        addressLine2: document.getElementById('addressLine2').value,
        city: document.getElementById('city').value,
        state: document.getElementById('state').value,
        zipCode: document.getElementById('zipCode').value,
        country: document.getElementById('country').value,
        phone: document.getElementById('addressPhone').value,
        isDefault: document.getElementById('isDefaultAddress').checked
    };
    
    // In a real app, this would save to the server
    showNotification('Address saved successfully!');
    closeAddressModal();
    loadAddresses(); // Refresh addresses list
}

// Open password modal
function openPasswordModal() {
    document.getElementById('passwordModal').style.display = 'block';
    document.getElementById('passwordForm').reset();
}

// Close password modal
function closePasswordModal() {
    document.getElementById('passwordModal').style.display = 'none';
}

// Handle password change
function handlePasswordChange(e) {
    e.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (newPassword !== confirmPassword) {
        showNotification('New passwords do not match!');
        return;
    }
    
    if (newPassword.length < 8) {
        showNotification('Password must be at least 8 characters long!');
        return;
    }
    
    // In a real app, this would validate current password and update
    showNotification('Password updated successfully!');
    closePasswordModal();
}

// Setup 2FA
function setup2FA() {
    showNotification('2FA setup feature coming soon!');
}

// Handle logout
function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    showNotification('Logged out successfully!');
    window.location.href = 'index.html';
}

// Address management functions
function editAddress(addressId) {
    showNotification('Edit address feature coming soon!');
}

function deleteAddress(addressId) {
    if (confirm('Are you sure you want to delete this address?')) {
        showNotification('Address deleted successfully!');
        loadAddresses();
    }
}

function setDefaultAddress(addressId) {
    showNotification('Default address updated!');
    loadAddresses();
}
