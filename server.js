const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('.'));

// In-memory storage (in production, use a database)
let users = [];
let orders = [];
let products = [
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
        inStock: true,
        stock: 50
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
        inStock: true,
        stock: 30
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
        inStock: true,
        stock: 20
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
        inStock: true,
        stock: 100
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
        inStock: true,
        stock: 75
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
        inStock: true,
        stock: 25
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
        inStock: true,
        stock: 200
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
        inStock: true,
        stock: 80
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
        inStock: true,
        stock: 60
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
        inStock: true,
        stock: 150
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
        inStock: true,
        stock: 40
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
        inStock: true,
        stock: 35
    }
];

// Routes

// Get all products
app.get('/api/products', (req, res) => {
    const { category, search, sort } = req.query;
    let filteredProducts = [...products];
    
    // Filter by category
    if (category && category !== 'All') {
        filteredProducts = filteredProducts.filter(p => p.category === category);
    }
    
    // Search functionality
    if (search) {
        const searchTerm = search.toLowerCase();
        filteredProducts = filteredProducts.filter(p => 
            p.title.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm) ||
            p.category.toLowerCase().includes(searchTerm)
        );
    }
    
    // Sort functionality
    if (sort) {
        switch(sort) {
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
        }
    }
    
    res.json(filteredProducts);
});

// Get single product
app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
});

// Get categories
app.get('/api/categories', (req, res) => {
    const categories = [
        { id: 1, name: 'Electronics', icon: 'fas fa-laptop', description: 'Laptops, phones, gadgets' },
        { id: 2, name: 'Fashion', icon: 'fas fa-tshirt', description: 'Clothing & accessories' },
        { id: 3, name: 'Home & Furniture', icon: 'fas fa-home', description: 'Furniture & decor' },
        { id: 4, name: 'Books', icon: 'fas fa-book', description: 'Books & magazines' },
        { id: 5, name: 'Sports', icon: 'fas fa-dumbbell', description: 'Sports & fitness' },
        { id: 6, name: 'Beauty', icon: 'fas fa-palette', description: 'Beauty & cosmetics' },
        { id: 7, name: 'Grocery', icon: 'fas fa-shopping-basket', description: 'Food & groceries' },
        { id: 8, name: 'Toys', icon: 'fas fa-gamepad', description: 'Toys & games' }
    ];
    res.json(categories);
});

// User registration
app.post('/api/auth/register', (req, res) => {
    const { name, email, password } = req.body;
    
    // Check if user already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        return res.status(400).json({ error: 'User already exists' });
    }
    
    const user = {
        id: uuidv4(),
        name,
        email,
        password, // In production, hash the password
        createdAt: new Date()
    };
    
    users.push(user);
    res.json({ message: 'User created successfully', user: { id: user.id, name: user.name, email: user.email } });
});

// User login
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    res.json({ message: 'Login successful', user: { id: user.id, name: user.name, email: user.email } });
});

// Create order
app.post('/api/orders', (req, res) => {
    const { userId, items, total, shippingAddress, paymentMethod } = req.body;
    
    // Validate products and check stock
    for (const item of items) {
        const product = products.find(p => p.id === item.id);
        if (!product) {
            return res.status(400).json({ error: `Product ${item.id} not found` });
        }
        if (product.stock < item.quantity) {
            return res.status(400).json({ error: `Insufficient stock for ${product.title}` });
        }
    }
    
    // Update stock
    for (const item of items) {
        const product = products.find(p => p.id === item.id);
        product.stock -= item.quantity;
    }
    
    const order = {
        id: uuidv4(),
        userId,
        items,
        total,
        shippingAddress,
        paymentMethod,
        status: 'pending',
        createdAt: new Date()
    };
    
    orders.push(order);
    res.json({ message: 'Order created successfully', order });
});

// Get user orders
app.get('/api/orders/:userId', (req, res) => {
    const userOrders = orders.filter(o => o.userId === req.params.userId);
    res.json(userOrders);
});

// Update order status
app.patch('/api/orders/:id', (req, res) => {
    const { status } = req.body;
    const order = orders.find(o => o.id === req.params.id);
    
    if (!order) {
        return res.status(404).json({ error: 'Order not found' });
    }
    
    order.status = status;
    order.updatedAt = new Date();
    
    res.json({ message: 'Order updated successfully', order });
});

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('E-commerce website is ready!');
});
