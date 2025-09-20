// Expanded product data for all categories
const expandedProducts = [
    // Electronics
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
    },
    {
        id: 13,
        title: 'Gaming Laptop',
        category: 'Electronics',
        price: 1599.99,
        originalPrice: 1899.99,
        rating: 4.6,
        reviews: 234,
        image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&h=300&fit=crop',
        description: 'High-performance gaming laptop with RTX graphics.',
        inStock: true
    },
    {
        id: 14,
        title: 'Smart Watch',
        category: 'Electronics',
        price: 299.99,
        originalPrice: 399.99,
        rating: 4.5,
        reviews: 567,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
        description: 'Advanced smartwatch with health monitoring features.',
        inStock: true
    },
    {
        id: 15,
        title: '4K Monitor',
        category: 'Electronics',
        price: 399.99,
        originalPrice: 499.99,
        rating: 4.8,
        reviews: 123,
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop',
        description: '27-inch 4K monitor with HDR support.',
        inStock: true
    },

    // Fashion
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
        id: 16,
        title: 'Designer Handbag',
        category: 'Fashion',
        price: 199.99,
        originalPrice: 299.99,
        rating: 4.7,
        reviews: 456,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop',
        description: 'Luxury leather handbag with elegant design.',
        inStock: true
    },
    {
        id: 17,
        title: 'Winter Jacket',
        category: 'Fashion',
        price: 149.99,
        originalPrice: 199.99,
        rating: 4.4,
        reviews: 789,
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop',
        description: 'Warm winter jacket with waterproof material.',
        inStock: true
    },
    {
        id: 18,
        title: 'Casual T-Shirt',
        category: 'Fashion',
        price: 24.99,
        originalPrice: 39.99,
        rating: 4.3,
        reviews: 1234,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop',
        description: 'Comfortable cotton t-shirt in various colors.',
        inStock: true
    },
    {
        id: 19,
        title: 'Formal Dress',
        category: 'Fashion',
        price: 89.99,
        originalPrice: 129.99,
        rating: 4.6,
        reviews: 234,
        image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=300&fit=crop',
        description: 'Elegant formal dress for special occasions.',
        inStock: true
    },

    // Home & Furniture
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
        id: 20,
        title: 'Dining Table Set',
        category: 'Home & Furniture',
        price: 599.99,
        originalPrice: 799.99,
        rating: 4.5,
        reviews: 123,
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
        description: 'Complete dining table set for 6 people.',
        inStock: true
    },
    {
        id: 21,
        title: 'Office Chair',
        category: 'Home & Furniture',
        price: 199.99,
        originalPrice: 299.99,
        rating: 4.3,
        reviews: 567,
        image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=300&fit=crop',
        description: 'Ergonomic office chair with lumbar support.',
        inStock: true
    },
    {
        id: 22,
        title: 'Bookshelf',
        category: 'Home & Furniture',
        price: 149.99,
        originalPrice: 199.99,
        rating: 4.2,
        reviews: 234,
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
        description: '5-tier wooden bookshelf for home or office.',
        inStock: true
    },
    {
        id: 23,
        title: 'Sofa Set',
        category: 'Home & Furniture',
        price: 899.99,
        originalPrice: 1199.99,
        rating: 4.7,
        reviews: 89,
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
        description: '3-seater sofa set with matching cushions.',
        inStock: true
    },

    // Books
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
        id: 24,
        title: 'Programming Guide',
        category: 'Books',
        price: 39.99,
        originalPrice: 49.99,
        rating: 4.8,
        reviews: 456,
        image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop',
        description: 'Complete guide to modern programming languages.',
        inStock: true
    },
    {
        id: 25,
        title: 'Cookbook Collection',
        category: 'Books',
        price: 24.99,
        originalPrice: 34.99,
        rating: 4.5,
        reviews: 789,
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
        description: '500+ recipes from around the world.',
        inStock: true
    },
    {
        id: 26,
        title: 'Children\'s Story Book',
        category: 'Books',
        price: 14.99,
        originalPrice: 19.99,
        rating: 4.6,
        reviews: 1234,
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
        description: 'Illustrated storybook for young readers.',
        inStock: true
    },

    // Sports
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
        id: 27,
        title: 'Dumbbell Set',
        category: 'Sports',
        price: 79.99,
        originalPrice: 99.99,
        rating: 4.6,
        reviews: 567,
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
        description: 'Adjustable dumbbell set for home workouts.',
        inStock: true
    },
    {
        id: 28,
        title: 'Running Shoes',
        category: 'Sports',
        price: 89.99,
        originalPrice: 119.99,
        rating: 4.7,
        reviews: 890,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
        description: 'Lightweight running shoes for all terrains.',
        inStock: true
    },
    {
        id: 29,
        title: 'Basketball',
        category: 'Sports',
        price: 29.99,
        originalPrice: 39.99,
        rating: 4.4,
        reviews: 234,
        image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=300&fit=crop',
        description: 'Official size basketball for indoor/outdoor play.',
        inStock: true
    },

    // Beauty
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
        id: 30,
        title: 'Makeup Kit',
        category: 'Beauty',
        price: 59.99,
        originalPrice: 79.99,
        rating: 4.5,
        reviews: 456,
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop',
        description: 'Complete makeup kit with all essentials.',
        inStock: true
    },
    {
        id: 31,
        title: 'Hair Care Set',
        category: 'Beauty',
        price: 39.99,
        originalPrice: 49.99,
        rating: 4.4,
        reviews: 678,
        image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop',
        description: 'Professional hair care products for all hair types.',
        inStock: true
    },
    {
        id: 32,
        title: 'Perfume Collection',
        category: 'Beauty',
        price: 89.99,
        originalPrice: 119.99,
        rating: 4.7,
        reviews: 234,
        image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=300&fit=crop',
        description: 'Luxury perfume collection with 3 different scents.',
        inStock: true
    },

    // Grocery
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
        id: 33,
        title: 'Fresh Vegetables Pack',
        category: 'Grocery',
        price: 19.99,
        originalPrice: 24.99,
        rating: 4.3,
        reviews: 345,
        image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop',
        description: 'Fresh organic vegetables delivered daily.',
        inStock: true
    },
    {
        id: 34,
        title: 'Protein Powder',
        category: 'Grocery',
        price: 49.99,
        originalPrice: 59.99,
        rating: 4.6,
        reviews: 789,
        image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&h=300&fit=crop',
        description: 'High-quality whey protein powder for fitness.',
        inStock: true
    },
    {
        id: 35,
        title: 'Snack Variety Pack',
        category: 'Grocery',
        price: 29.99,
        originalPrice: 39.99,
        rating: 4.4,
        reviews: 456,
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
        description: 'Assorted healthy snacks for the whole family.',
        inStock: true
    },

    // Toys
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
        id: 36,
        title: 'Remote Control Car',
        category: 'Toys',
        price: 59.99,
        originalPrice: 79.99,
        rating: 4.5,
        reviews: 567,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
        description: 'High-speed remote control car with LED lights.',
        inStock: true
    },
    {
        id: 37,
        title: 'Educational Puzzle',
        category: 'Toys',
        price: 24.99,
        originalPrice: 34.99,
        rating: 4.7,
        reviews: 234,
        image: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400&h=300&fit=crop',
        description: '1000-piece educational puzzle for all ages.',
        inStock: true
    },
    {
        id: 38,
        title: 'Art Supplies Kit',
        category: 'Toys',
        price: 39.99,
        originalPrice: 49.99,
        rating: 4.6,
        reviews: 345,
        image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop',
        description: 'Complete art supplies kit for creative kids.',
        inStock: true
    }
];

// Update the sampleData with expanded products
if (typeof sampleData !== 'undefined') {
    sampleData.products = expandedProducts;
}

