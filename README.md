# ShopKart - E-commerce Website

A modern, responsive e-commerce website similar to Flipkart, built with HTML, CSS, JavaScript, and Node.js.

## Features

### 🛍️ Shopping Experience
- **Product Catalog**: Browse through a wide range of products across multiple categories
- **Search & Filter**: Advanced search functionality with category filtering and sorting options
- **Product Details**: Detailed product pages with image galleries and specifications
- **Shopping Cart**: Add/remove items, update quantities, and manage cart contents
- **Responsive Design**: Fully responsive design that works on all devices

### 👤 User Management
- **User Registration**: Create new accounts with email and password
- **User Login**: Secure authentication system
- **Profile Management**: Manage user information and preferences
- **Order History**: View past orders and track current orders

### 🛒 E-commerce Features
- **Product Categories**: Electronics, Fashion, Home & Furniture, Books, Sports, Beauty, Grocery, Toys
- **Price Display**: Show original prices, discounted prices, and savings
- **Rating System**: Product ratings and customer reviews
- **Stock Management**: Real-time inventory tracking
- **Checkout Process**: Complete checkout flow with order confirmation

### 🎨 UI/UX Features
- **Modern Design**: Clean, modern interface inspired by Flipkart
- **Interactive Elements**: Smooth animations and hover effects
- **Modal Windows**: Product details and authentication modals
- **Sidebar Cart**: Slide-out shopping cart for easy access
- **Notifications**: Real-time feedback for user actions

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Styling**: Custom CSS with Flexbox and Grid
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Inter)
- **Images**: Unsplash (placeholder images)

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation Steps

1. **Clone or download the project**
   ```bash
   # If you have git installed
   git clone <repository-url>
   cd flipkart-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Alternative: Run without backend
If you want to run just the frontend without the Node.js server:

1. Open `index.html` directly in your browser
2. The website will work with sample data and localStorage

## Project Structure

```
flipkart-clone/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # Frontend JavaScript
├── server.js           # Backend server
├── package.json        # Dependencies and scripts
└── README.md          # Project documentation
```

## Usage Guide

### For Customers

1. **Browse Products**
   - Use the search bar to find specific products
   - Filter by categories using the navigation menu
   - Sort products by price, rating, or newest first

2. **View Product Details**
   - Click on any product card to view detailed information
   - See product images, descriptions, ratings, and reviews
   - Select quantity and add to cart

3. **Manage Shopping Cart**
   - Click the cart icon to view your cart
   - Update quantities or remove items
   - Proceed to checkout when ready

4. **User Account**
   - Click "Sign Up" to create a new account
   - Click "Login" to access existing account
   - View order history and manage profile

### For Developers

1. **Adding New Products**
   - Edit the `products` array in `server.js`
   - Add product details including title, price, category, etc.
   - Include product images (use Unsplash or your own images)

2. **Customizing Categories**
   - Modify the `categories` array in `server.js`
   - Update category icons using Font Awesome classes
   - Add or remove categories as needed

3. **Styling Customization**
   - Edit `styles.css` to change colors, fonts, and layout
   - Modify the color scheme by updating CSS variables
   - Add new animations or effects

4. **Backend API Endpoints**
   - `GET /api/products` - Get all products
   - `GET /api/products/:id` - Get single product
   - `GET /api/categories` - Get all categories
   - `POST /api/auth/register` - User registration
   - `POST /api/auth/login` - User login
   - `POST /api/orders` - Create new order
   - `GET /api/orders/:userId` - Get user orders

## Features in Detail

### Product Management
- **Product Display**: Grid layout with product cards showing images, titles, prices, and ratings
- **Search Functionality**: Real-time search across product titles, descriptions, and categories
- **Filtering**: Filter products by category with visual category cards
- **Sorting**: Sort by price (low to high, high to low), rating, and newest first

### Shopping Cart
- **Add to Cart**: Add products with specified quantities
- **Cart Sidebar**: Slide-out cart showing all items
- **Quantity Management**: Increase/decrease quantities or remove items
- **Price Calculation**: Automatic total calculation with itemized pricing
- **Persistent Storage**: Cart contents saved in localStorage

### User Authentication
- **Registration Form**: Create new user accounts
- **Login Form**: Authenticate existing users
- **Modal Interface**: Clean modal-based authentication
- **Session Management**: Maintain user session across page reloads

### Responsive Design
- **Mobile-First**: Optimized for mobile devices
- **Tablet Support**: Responsive layout for tablet screens
- **Desktop Experience**: Full-featured desktop interface
- **Touch-Friendly**: Large buttons and touch-optimized interactions

## Customization Options

### Color Scheme
The website uses a blue color scheme similar to Flipkart. To change colors:
1. Update the CSS variables in `styles.css`
2. Modify the primary color (`#2874f0`) throughout the file
3. Adjust secondary colors and accent colors as needed

### Adding New Features
- **Payment Integration**: Add payment gateway integration
- **User Reviews**: Implement user review and rating system
- **Wishlist**: Add wishlist functionality
- **Product Comparison**: Allow users to compare products
- **Advanced Filters**: Add price range, brand, and other filters

## Browser Support
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimization
- **Image Optimization**: Use compressed images for better loading
- **Lazy Loading**: Implement lazy loading for product images
- **Caching**: Add browser caching for static assets
- **CDN**: Use CDN for faster content delivery

## Security Considerations
- **Input Validation**: Validate all user inputs
- **Password Hashing**: Hash passwords before storing
- **HTTPS**: Use HTTPS in production
- **CORS**: Configure CORS properly for API endpoints

## Future Enhancements
- [ ] Payment gateway integration
- [ ] User review and rating system
- [ ] Wishlist functionality
- [ ] Product comparison feature
- [ ] Advanced search filters
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Inventory management
- [ ] Order tracking
- [ ] Multi-language support

## Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License
This project is licensed under the MIT License - see the LICENSE file for details.

## Support
For support or questions, please contact [your-email@example.com] or create an issue in the repository.

---

**Happy Shopping! 🛍️**
