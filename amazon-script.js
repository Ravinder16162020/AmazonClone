// Amazon Clone JavaScript - Full Functionality

// Global variables
let currentUser = null;
let cart = [];
let products = [];
let currentCategory = null;

// Product data - simulating a real database
const productDatabase = {
    electronics: [
        {
            id: 'e1',
            name: 'iPhone 15 Pro',
            price: 999.99,
            rating: 4.8,
            reviews: 1247,
            image: 'https://via.placeholder.com/300x300/007AFF/FFFFFF?text=iPhone+15+Pro',
            description: 'Latest iPhone with A17 Pro chip, titanium design, and advanced camera system.',
            category: 'electronics'
        },
        {
            id: 'e2',
            name: 'Samsung Galaxy S24',
            price: 899.99,
            rating: 4.7,
            reviews: 892,
            image: 'https://via.placeholder.com/300x300/1428A0/FFFFFF?text=Galaxy+S24',
            description: 'Premium Android smartphone with AI features and stunning display.',
            category: 'electronics'
        },
        {
            id: 'e3',
            name: 'MacBook Air M3',
            price: 1199.99,
            rating: 4.9,
            reviews: 567,
            image: 'https://via.placeholder.com/300x300/000000/FFFFFF?text=MacBook+Air',
            description: 'Ultra-thin laptop with M3 chip for incredible performance.',
            category: 'electronics'
        },
        {
            id: 'e4',
            name: 'Sony WH-1000XM5',
            price: 349.99,
            rating: 4.6,
            reviews: 2341,
            image: 'https://via.placeholder.com/300x300/000000/FFFFFF?text=Sony+Headphones',
            description: 'Premium noise-cancelling wireless headphones.',
            category: 'electronics'
        }
    ],
    fashion: [
        {
            id: 'f1',
            name: 'Nike Air Max 270',
            price: 129.99,
            rating: 4.5,
            reviews: 1892,
            image: 'https://via.placeholder.com/300x300/FF6B35/FFFFFF?text=Nike+Air+Max',
            description: 'Comfortable running shoes with Air Max technology.',
            category: 'fashion'
        },
        {
            id: 'f2',
            name: 'Levi\'s 501 Jeans',
            price: 59.99,
            rating: 4.3,
            reviews: 3421,
            image: 'https://via.placeholder.com/300x300/0033CC/FFFFFF?text=Levi\'s+501',
            description: 'Classic straight-fit jeans for everyday wear.',
            category: 'fashion'
        },
        {
            id: 'f3',
            name: 'Adidas Ultraboost',
            price: 179.99,
            rating: 4.7,
            reviews: 1567,
            image: 'https://via.placeholder.com/300x300/000000/FFFFFF?text=Adidas+Ultraboost',
            description: 'High-performance running shoes with Boost technology.',
            category: 'fashion'
        },
        {
            id: 'f4',
            name: 'Ray-Ban Aviator',
            price: 154.99,
            rating: 4.4,
            reviews: 892,
            image: 'https://via.placeholder.com/300x300/FFD700/000000?text=Ray-Ban+Aviator',
            description: 'Iconic aviator sunglasses with UV protection.',
            category: 'fashion'
        }
    ],
    home: [
        {
            id: 'h1',
            name: 'Instant Pot Duo',
            price: 89.99,
            rating: 4.6,
            reviews: 4567,
            image: 'https://via.placeholder.com/300x300/FF6B6B/FFFFFF?text=Instant+Pot',
            description: '7-in-1 electric pressure cooker for quick meals.',
            category: 'home'
        },
        {
            id: 'h2',
            name: 'Dyson V15 Detect',
            price: 699.99,
            rating: 4.8,
            reviews: 1234,
            image: 'https://via.placeholder.com/300x300/FF6B35/FFFFFF?text=Dyson+V15',
            description: 'Cordless vacuum with laser dust detection.',
            category: 'home'
        },
        {
            id: 'h3',
            name: 'KitchenAid Stand Mixer',
            price: 379.99,
            rating: 4.7,
            reviews: 2341,
            image: 'https://via.placeholder.com/300x300/FF6B6B/FFFFFF?text=KitchenAid',
            description: 'Professional stand mixer for baking enthusiasts.',
            category: 'home'
        },
        {
            id: 'h4',
            name: 'Philips Hue Starter Kit',
            price: 199.99,
            rating: 4.5,
            reviews: 892,
            image: 'https://via.placeholder.com/300x300/00BFFF/FFFFFF?text=Philips+Hue',
            description: 'Smart lighting system with voice control.',
            category: 'home'
        }
    ],
    beauty: [
        {
            id: 'b1',
            name: 'La Mer Moisturizing Cream',
            price: 349.99,
            rating: 4.9,
            reviews: 567,
            image: 'https://via.placeholder.com/300x300/87CEEB/FFFFFF?text=La+Mer+Cream',
            description: 'Luxury moisturizing cream for all skin types.',
            category: 'beauty'
        },
        {
            id: 'b2',
            name: 'Dyson Airwrap',
            price: 599.99,
            rating: 4.7,
            reviews: 1234,
            image: 'https://via.placeholder.com/300x300/FF69B4/FFFFFF?text=Dyson+Airwrap',
            description: 'Multi-styler for hair styling and drying.',
            category: 'beauty'
        },
        {
            id: 'b3',
            name: 'Charlotte Tilbury Magic Cream',
            price: 129.99,
            rating: 4.6,
            reviews: 892,
            image: 'https://via.placeholder.com/300x300/FFB6C1/FFFFFF?text=Magic+Cream',
            description: 'Cult-favorite moisturizer with anti-aging benefits.',
            category: 'beauty'
        },
        {
            id: 'b4',
            name: 'Foreo Luna 3',
            price: 199.99,
            rating: 4.5,
            reviews: 567,
            image: 'https://via.placeholder.com/300x300/FF69B4/FFFFFF?text=Foreo+Luna',
            description: 'Smart facial cleansing device with app connectivity.',
            category: 'beauty'
        }
    ],
    toys: [
        {
            id: 't1',
            name: 'LEGO Star Wars Millennium Falcon',
            price: 159.99,
            rating: 4.8,
            reviews: 2341,
            image: 'https://via.placeholder.com/300x300/FFD700/000000?text=LEGO+Millennium+Falcon',
            description: 'Detailed Star Wars LEGO set with 1,329 pieces.',
            category: 'toys'
        },
        {
            id: 't2',
            name: 'Nintendo Switch OLED',
            price: 349.99,
            rating: 4.7,
            reviews: 4567,
            image: 'https://via.placeholder.com/300x300/FF0000/FFFFFF?text=Nintendo+Switch',
            description: 'Handheld gaming console with OLED display.',
            category: 'toys'
        },
        {
            id: 't3',
            name: 'Hot Wheels Ultimate Garage',
            price: 79.99,
            rating: 4.4,
            reviews: 892,
            image: 'https://via.placeholder.com/300x300/FF0000/FFFFFF?text=Hot+Wheels+Garage',
            description: 'Multi-level car garage playset with vehicles.',
            category: 'toys'
        },
        {
            id: 't4',
            name: 'Barbie Dreamhouse',
            price: 199.99,
            rating: 4.6,
            reviews: 1234,
            image: 'https://via.placeholder.com/300x300/FF69B4/FFFFFF?text=Barbie+Dreamhouse',
            description: 'Three-story dollhouse with furniture and accessories.',
            category: 'toys'
        }
    ],
    health: [
        {
            id: 'he1',
            name: 'Fitbit Charge 6',
            price: 159.99,
            rating: 4.5,
            reviews: 2341,
            image: 'https://via.placeholder.com/300x300/FF6B35/FFFFFF?text=Fitbit+Charge',
            description: 'Advanced fitness tracker with heart rate monitoring.',
            category: 'health'
        },
        {
            id: 'he2',
            name: 'Oral-B iO Series 9',
            price: 299.99,
            rating: 4.7,
            reviews: 892,
            image: 'https://via.placeholder.com/300x300/00BFFF/FFFFFF?text=Oral-B+iO',
            description: 'Smart electric toothbrush with AI technology.',
            category: 'health'
        },
        {
            id: 'he3',
            name: 'Vitamix 5200 Blender',
            price: 449.99,
            rating: 4.8,
            reviews: 1567,
            image: 'https://via.placeholder.com/300x300/32CD32/FFFFFF?text=Vitamix+5200',
            description: 'Professional-grade blender for smoothies and food processing.',
            category: 'health'
        },
        {
            id: 'he4',
            name: 'Theragun Elite',
            price: 399.99,
            rating: 4.6,
            reviews: 567,
            image: 'https://via.placeholder.com/300x300/000000/FFFFFF?text=Theragun+Elite',
            description: 'Professional percussion therapy device.',
            category: 'health'
        }
    ],
    pets: [
        {
            id: 'p1',
            name: 'Furbo Dog Camera',
            price: 199.99,
            rating: 4.4,
            reviews: 892,
            image: 'https://via.placeholder.com/300x300/FFD700/000000?text=Furbo+Dog+Camera',
            description: 'Smart pet camera with treat dispenser and barking alerts.',
            category: 'pets'
        },
        {
            id: 'p2',
            name: 'PetSafe Automatic Feeder',
            price: 89.99,
            rating: 4.3,
            reviews: 567,
            image: 'https://via.placeholder.com/300x300/32CD32/FFFFFF?text=PetSafe+Feeder',
            description: 'Programmable automatic pet food dispenser.',
            category: 'pets'
        },
        {
            id: 'p3',
            name: 'Dyson V8 Animal',
            price: 399.99,
            rating: 4.7,
            reviews: 1234,
            image: 'https://via.placeholder.com/300x300/FF6B35/FFFFFF?text=Dyson+V8+Animal',
            description: 'Cordless vacuum designed for pet hair removal.',
            category: 'pets'
        },
        {
            id: 'p4',
            name: 'PetCube Play 2',
            price: 179.99,
            rating: 4.5,
            reviews: 456,
            image: 'https://via.placeholder.com/300x300/00BFFF/FFFFFF?text=PetCube+Play',
            description: 'Interactive pet camera with laser pointer and treat dispenser.',
            category: 'pets'
        }
    ]
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load cart from localStorage
    loadCart();
    
    // Set up event listeners
    setupEventListeners();
    
    // Update cart display
    updateCartDisplay();
    
    // Load all products
    loadAllProducts();
}

function setupEventListeners() {
    // Search functionality
    document.getElementById('searchBtn').addEventListener('click', performSearch);
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Modal functionality
    document.getElementById('accountBtn').addEventListener('click', showLoginModal);
    document.getElementById('cartBtn').addEventListener('click', showCartModal);
    document.getElementById('dealsBtn').addEventListener('click', showDeals);
    
    // Category navigation
    document.querySelectorAll('.box').forEach(box => {
        box.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            showCategoryProducts(category);
        });
    });

    // Modal close buttons
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });

    // Form submissions
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    
    // Modal navigation
    document.getElementById('showRegister').addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('loginModal').style.display = 'none';
        document.getElementById('registerModal').style.display = 'block';
    });
    
    document.getElementById('showLogin').addEventListener('click', function(e) {
        e.preventDefault();
        document.getElementById('registerModal').style.display = 'none';
        document.getElementById('loginModal').style.display = 'block';
    });

    // Checkout button
    document.getElementById('checkoutBtn').addEventListener('click', handleCheckout);
}

function loadAllProducts() {
    // Combine all products from all categories
    products = [];
    Object.values(productDatabase).forEach(categoryProducts => {
        products.push(...categoryProducts);
    });
}

function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('searchCategory').value;
    
    if (!searchTerm.trim()) {
        alert('Please enter a search term');
        return;
    }

    let filteredProducts = products;
    
    // Filter by category if not "all"
    if (category !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === category);
    }
    
    // Filter by search term
    filteredProducts = filteredProducts.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );

    displaySearchResults(filteredProducts, searchTerm);
}

function displaySearchResults(results, searchTerm) {
    const searchResultsSection = document.getElementById('searchResults');
    const searchResultsGrid = document.getElementById('searchResultsGrid');
    const mainShop = document.getElementById('mainShop');
    const categoryProducts = document.getElementById('categoryProducts');
    const dealsSection = document.getElementById('dealsSection');

    // Hide other sections
    mainShop.style.display = 'none';
    categoryProducts.style.display = 'none';
    dealsSection.style.display = 'none';

    // Show search results
    searchResultsSection.style.display = 'block';
    
    if (results.length === 0) {
        searchResultsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                <h3>No products found for "${searchTerm}"</h3>
                <p>Try different keywords or browse our categories</p>
            </div>
        `;
        return;
    }

    searchResultsGrid.innerHTML = results.map(product => createProductCard(product)).join('');
}

function showCategoryProducts(category) {
    const products = productDatabase[category] || [];
    const categoryProductsSection = document.getElementById('categoryProducts');
    const categoryGrid = document.getElementById('categoryGrid');
    const categoryTitle = document.getElementById('categoryTitle');
    const mainShop = document.getElementById('mainShop');
    const searchResults = document.getElementById('searchResults');
    const dealsSection = document.getElementById('dealsSection');

    // Hide other sections
    mainShop.style.display = 'none';
    searchResults.style.display = 'none';
    dealsSection.style.display = 'none';

    // Show category products
    categoryProductsSection.style.display = 'block';
    
    // Set category title
    const categoryNames = {
        'electronics': 'Electronics',
        'fashion': 'Fashion',
        'home': 'Home & Kitchen',
        'beauty': 'Beauty & Cosmetics',
        'toys': 'Toys & Games',
        'health': 'Health & Personal Care',
        'pets': 'Pet Care'
    };
    
    categoryTitle.textContent = categoryNames[category] || category;
    
    // Display products
    categoryGrid.innerHTML = products.map(product => createProductCard(product)).join('');
}

function showDeals() {
    const dealsSection = document.getElementById('dealsSection');
    const dealsGrid = document.getElementById('dealsGrid');
    const mainShop = document.getElementById('mainShop');
    const searchResults = document.getElementById('searchResults');
    const categoryProducts = document.getElementById('categoryProducts');

    // Hide other sections
    mainShop.style.display = 'none';
    searchResults.style.display = 'none';
    categoryProducts.style.display = 'none';

    // Show deals section
    dealsSection.style.display = 'block';

    // Create deals (products with discounts)
    const deals = products.map(product => ({
        ...product,
        originalPrice: product.price * 1.2,
        discount: Math.floor(Math.random() * 30) + 10
    })).slice(0, 8);

    dealsGrid.innerHTML = deals.map(deal => createDealCard(deal)).join('');
}

function createProductCard(product) {
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    
    return `
        <div class="product-card" onclick="showProductDetail('${product.id}')">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-title">${product.name}</div>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <div class="product-rating">
                <span class="stars">${stars}</span>
                <span class="rating-count">(${product.reviews})</span>
            </div>
            <button class="add-to-cart-btn" onclick="addToCart('${product.id}'); event.stopPropagation();">
                Add to Cart
            </button>
        </div>
    `;
}

function createDealCard(deal) {
    const stars = '★'.repeat(Math.floor(deal.rating)) + '☆'.repeat(5 - Math.floor(deal.rating));
    
    return `
        <div class="deal-card" onclick="showProductDetail('${deal.id}')">
            <div class="deal-badge">${deal.discount}% OFF</div>
            <img src="${deal.image}" alt="${deal.name}" class="product-image">
            <div class="product-title">${deal.name}</div>
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
                <span class="product-price">$${deal.price.toFixed(2)}</span>
                <span style="text-decoration: line-through; color: #666;">$${deal.originalPrice.toFixed(2)}</span>
            </div>
            <div class="product-rating">
                <span class="stars">${stars}</span>
                <span class="rating-count">(${deal.reviews})</span>
            </div>
            <button class="add-to-cart-btn" onclick="addToCart('${deal.id}'); event.stopPropagation();">
                Add to Cart
            </button>
        </div>
    `;
}

function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const productDetail = document.getElementById('productDetail');
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));

    productDetail.innerHTML = `
        <div class="product-detail">
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-detail-info">
                <h1 class="product-detail-title">${product.name}</h1>
                <div class="product-detail-rating">
                    <span class="stars">${stars}</span>
                    <span class="rating-count">${product.rating} out of 5 (${product.reviews} reviews)</span>
                </div>
                <div class="product-detail-price">$${product.price.toFixed(2)}</div>
                <p class="product-detail-description">${product.description}</p>
                <div class="product-detail-actions">
                    <button class="add-to-cart-detail" onclick="addToCart('${product.id}')">
                        Add to Cart
                    </button>
                    <button class="buy-now" onclick="buyNow('${product.id}')">
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('productModal').style.display = 'block';
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartDisplay();
    
    // Show confirmation
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
    updateCartModal();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartDisplay();
        updateCartModal();
    }
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function updateCartModal() {
    const cartItems = document.getElementById('cartItems');
    const totalAmount = document.getElementById('totalAmount');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        totalAmount.textContent = '0.00';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart('${item.id}')">Remove</button>
                </div>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalAmount.textContent = total.toFixed(2);
}

function showCartModal() {
    updateCartModal();
    document.getElementById('cartModal').style.display = 'block';
}

function showLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
}

function handleLogin(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelector('input[type="password"]').value;

    // Simulate login validation
    if (email && password) {
        currentUser = {
            name: email.split('@')[0],
            email: email
        };
        
        document.getElementById('accountBtn').innerHTML = `
            <p><span>Hello, ${currentUser.name}</span></p>
            <p class="nav-second">Account & Lists</p>
        `;
        
        document.getElementById('loginModal').style.display = 'none';
        showNotification('Successfully logged in!');
    } else {
        alert('Please enter valid credentials');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('Full Name');
    const email = formData.get('Email');
    const password = formData.get('Password');
    const confirmPassword = formData.get('Confirm Password');

    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }

    if (name && email && password) {
        currentUser = { name, email };
        
        document.getElementById('accountBtn').innerHTML = `
            <p><span>Hello, ${currentUser.name}</span></p>
            <p class="nav-second">Account & Lists</p>
        `;
        
        document.getElementById('registerModal').style.display = 'none';
        showNotification('Account created successfully!');
    } else {
        alert('Please fill in all fields');
    }
}

function handleCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }

    if (!currentUser) {
        alert('Please log in to checkout');
        document.getElementById('cartModal').style.display = 'none';
        showLoginModal();
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    alert(`Order placed successfully!\nTotal: $${total.toFixed(2)}\nThank you for your purchase, ${currentUser.name}!`);
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartDisplay();
    updateCartModal();
    document.getElementById('cartModal').style.display = 'none';
}

function buyNow(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (!currentUser) {
        alert('Please log in to purchase');
        document.getElementById('productModal').style.display = 'none';
        showLoginModal();
        return;
    }

    alert(`Order placed successfully!\nProduct: ${product.name}\nTotal: $${product.price.toFixed(2)}\nThank you for your purchase, ${currentUser.name}!`);
    document.getElementById('productModal').style.display = 'none';
}

function saveCart() {
    localStorage.setItem('amazonCart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('amazonCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 10000;
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    // Add animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add smooth scrolling for "Back to Top"
document.querySelector('.foot-panel1').addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}); 