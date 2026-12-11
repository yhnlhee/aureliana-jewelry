// This file will contain the JavaScript logic for the shopping cart.

// Initialize Socket.IO connection for real-time updates
let socket = io();

// Socket.IO event listeners for real-time inventory updates
socket.on('inventory_updated', function(data) {
    console.log('Inventory updated:', data);
    
    // Update the local inventory stock cache
    if (data.inventory_ID) {
        inventoryStock[data.inventory_ID] = data.current_stock;
    }
    
    // Update product stock display if on a product page
    if (data.inventory_ID) {
        updateProductStockDisplay(data.inventory_ID, data.current_stock);
    }
    
    // Reload cart if on cart page to reflect updated stock
    if (document.getElementById('cart-items-container')) {
        loadCart();
    }
    
    // Show notification to user
    showInventoryUpdateNotification(data);
});

// Function to show inventory update notification
function showInventoryUpdateNotification(data) {
    let message = '';
    let icon = '';
    let bgColor = '';
    
    if (data.action === 'stock_update') {
        if (data.current_stock === 0) {
            message = `⚠️ <strong>${data.name}</strong> is now out of stock!`;
            icon = 'fas fa-exclamation-triangle';
            bgColor = '#f8d7da';
        } else if (data.current_stock < 5) {
            message = `⚠️ <strong>${data.name}</strong> stock is running low (${data.current_stock} left)!`;
            icon = 'fas fa-exclamation-triangle';
            bgColor = '#fff3cd';
        } else {
            message = `✅ <strong>${data.name}</strong> stock updated to ${data.current_stock}!`;
            icon = 'fas fa-check-circle';
            bgColor = '#d4edda';
        }
    } else if (data.action === 'inventory_update') {
        message = `🔄 <strong>${data.name}</strong> information has been updated!`;
        icon = 'fas fa-sync-alt';
        bgColor = '#d1ecf1';
    }
    
    if (message) {
        showAddedToCartPrompt(data.name, 'inventory_update');
    }
}

// Fetch inventory stock data and cache it
let inventoryStock = {};
fetch('/api/inventory')
    .then(res => res.json())
    .then(data => {
        data.forEach(item => {
            inventoryStock[item.inventory_ID] = item.current_stock;
        });
    });

// Assume isAdmin is set by the backend (e.g., window.isAdmin = true/false)
let isAdmin = window.isAdmin || false;

function addToCart(productId, productName, productPrice, productImage, currentStock) {
    // First, check if the user is logged in.
    fetch('/api/check_login')
        .then(response => response.json())
        .then(data => {
            if (data.logged_in) {
                // User is logged in, proceed to add to cart.
                let cart = JSON.parse(localStorage.getItem('cart')) || [];
                
                // Check if product is already in cart
                const existingProductIndex = cart.findIndex(item => item.id === productId);
                const maxStock = parseInt(currentStock) || inventoryStock[productId] || 0;

                if (existingProductIndex > -1) {
                    if (cart[existingProductIndex].quantity < maxStock) {
                        // Product exists, increment quantity
                        cart[existingProductIndex].quantity += 1;
                        showAddedToCartPrompt(productName, 'updated');
                    } else {
                        showAddedToCartPrompt(productName, 'stock_limit');
                        return;
                    }
                } else {
                    if (maxStock > 0) {
                        // Product does not exist, add new item
                        const product = {
                            id: productId,
                            name: productName,
                            price: productPrice,
                            image: productImage,
                            quantity: 1,
                            currentStock: maxStock
                        };
                        cart.push(product);
                        showAddedToCartPrompt(productName, 'added');
                    } else {
                        showAddedToCartPrompt(productName, 'out_of_stock');
                        return;
                    }
                }

                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartCount();
                
                // Update the button's stock display in real-time
                updateProductStockDisplay(productId, maxStock - 1);
            } else {
                // User is not logged in, prompt to login.
                if (confirm("You need to be logged in to add items to your cart. Click OK to go to the login page.")) {
                    window.location.href = '/login';
                }
            }
        })
        .catch(error => {
            console.error('Error checking login status:', error);
            alert('An error occurred. Please try again later.');
        });
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = count;
        // Hide cart count if it's 0
        if (count === 0) {
            cartCountElement.style.display = 'none';
        } else {
            cartCountElement.style.display = 'inline';
        }
    }
}

// Check login status and clear cart if not logged in
function checkLoginAndClearCart() {
    fetch('/api/check_login')
        .then(response => response.json())
        .then(data => {
            if (!data.logged_in) {
                // User is not logged in, clear cart
                localStorage.removeItem('cart');
                updateCartCount();
            }
        })
        .catch(error => {
            console.error('Error checking login status:', error);
        });
}

// Update cart count on page load and check login status
document.addEventListener('DOMContentLoaded', () => {
    checkLoginAndClearCart();
    updateCartCount();
});

function showAddedToCartPrompt(productName, action) {
    // Remove any existing prompts
    const existingPrompts = document.querySelectorAll('.custom-cart-prompt');
    existingPrompts.forEach(prompt => prompt.remove());
    
    let prompt = document.createElement('div');
    prompt.className = 'custom-cart-prompt';
    
    let message = '';
    let icon = '';
    let bgColor = '';
    
    switch(action) {
        case 'added':
            message = `✔️ <strong>${productName}</strong> added to cart!`;
            icon = 'fas fa-check-circle';
            bgColor = '#d4edda';
            break;
        case 'updated':
            message = `🔄 <strong>${productName}</strong> quantity updated in cart!`;
            icon = 'fas fa-sync-alt';
            bgColor = '#d1ecf1';
            break;
        case 'stock_limit':
            message = `⚠️ Cannot add more <strong>${productName}</strong> - stock limit reached!`;
            icon = 'fas fa-exclamation-triangle';
            bgColor = '#fff3cd';
            break;
        case 'out_of_stock':
            message = `❌ <strong>${productName}</strong> is out of stock!`;
            icon = 'fas fa-times-circle';
            bgColor = '#f8d7da';
            break;
        case 'inventory_update':
            message = `🔄 <strong>${productName}</strong> information has been updated!`;
            icon = 'fas fa-sync-alt';
            bgColor = '#d1ecf1';
            break;
        default:
            message = `✔️ <strong>${productName}</strong> added to cart!`;
            icon = 'fas fa-check-circle';
            bgColor = '#d4edda';
    }
    
    prompt.innerHTML = `
        <div class="prompt-content">
            <i class="${icon}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Apply dynamic styling based on action
    prompt.style.background = bgColor;
    
    document.body.appendChild(prompt);
    
    // Animate in
    setTimeout(() => {
        prompt.classList.add('show');
    }, 10);
    
    // Auto remove after delay
    setTimeout(() => {
        prompt.classList.add('hide');
        setTimeout(() => prompt.remove(), 400);
    }, 3000);
}

function updateQuantity(productId, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const itemIndex = cart.findIndex(item => item.id === productId);
    const maxStock = inventoryStock[productId] || cart[itemIndex]?.currentStock || 0;
    if (itemIndex > -1) {
        let newQty = cart[itemIndex].quantity + change;
        if (newQty > maxStock) {
            showAddedToCartPrompt(cart[itemIndex].name, 'stock_limit');
            return;
        }
        cart[itemIndex].quantity = newQty;
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

// In loadCart, display stock status for each item
function loadCart() {
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalElement = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('proceed-checkout-btn');
    const emptyCartContainer = document.getElementById('empty-cart-container');
    const cartWithItems = document.getElementById('cart-with-items');
    
    if (!cartItemsContainer) return; // Not on cart page
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if cart is empty
    if (cart.length === 0) {
        if (emptyCartContainer) emptyCartContainer.style.display = 'block';
        if (cartWithItems) cartWithItems.style.display = 'none';
        return;
    }
    
    // Show cart with items
    if (emptyCartContainer) emptyCartContainer.style.display = 'none';
    if (cartWithItems) cartWithItems.style.display = 'block';
    
    cartItemsContainer.innerHTML = '';
    cart.forEach((item, idx) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        let stock = inventoryStock[item.id] || item.currentStock || 0;
        let stockStatus = '';
        if (isAdmin) {
            if (stock === 0) stockStatus = '<span style="color:red;font-weight:bold;">Out of Stock</span>';
            else if (stock < 10) stockStatus = '<span style="color:orange;font-weight:bold;">Low on Stock</span>';
            else stockStatus = '<span style="color:green;font-weight:bold;">In Stock</span>';
        }
        let disablePlus = item.quantity >= stock;
        itemDiv.innerHTML = `
            <input type="checkbox" class="cart-item-checkbox" data-index="${idx}" style="margin-right:12px;">
            <img src="${item.image}" class="cart-item-img" alt="${item.name}">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₱${item.price.toFixed(2)}</div>
                <div class="cart-item-qty">
                    <button onclick="updateQuantity('${item.id}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity('${item.id}', 1)" ${disablePlus ? 'disabled title="Max stock reached"' : ''}>+</button>
                </div>
                <div class="cart-item-stock-qty">Stock: ${stock}</div>
                ${isAdmin ? `<div class="cart-item-stock-status">${stockStatus}</div>` : ''}
            </div>
            <div class="cart-item-total">₱${(item.price * item.quantity).toFixed(2)}</div>
            <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">Remove</button>
        `;
        cartItemsContainer.appendChild(itemDiv);
    });
}

// Add enhanced CSS for the cart prompt
const style = document.createElement('style');
style.textContent = `
.custom-cart-prompt {
    position: fixed;
    top: 30px;
    left: 50%;
    transform: translateX(-50%) translateY(-100px);
    background: #d4edda;
    color: #155724;
    border: 1.5px solid #c3e6cb;
    border-radius: 12px;
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    padding: 16px 24px;
    font-size: 1.1rem;
    font-family: 'Montserrat', sans-serif;
    z-index: 9999;
    opacity: 0;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    max-width: 400px;
    text-align: center;
    backdrop-filter: blur(10px);
}

.custom-cart-prompt.show {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
}

.custom-cart-prompt.hide {
    opacity: 0;
    transform: translateX(-50%) translateY(-100px);
}

.custom-cart-prompt .prompt-content {
    display: flex;
    align-items: center;
    gap: 12px;
    justify-content: center;
}

.custom-cart-prompt i {
    font-size: 1.2rem;
    flex-shrink: 0;
}

.custom-cart-prompt span {
    font-weight: 500;
    line-height: 1.4;
}

.custom-cart-prompt strong {
    font-weight: 700;
}

@media (max-width: 768px) {
    .custom-cart-prompt {
        left: 20px;
        right: 20px;
        transform: translateY(-100px);
        max-width: none;
        font-size: 1rem;
        padding: 14px 20px;
    }
    
    .custom-cart-prompt.show {
        transform: translateY(0);
    }
    
    .custom-cart-prompt.hide {
        transform: translateY(-100px);
    }
}
`;
document.head.appendChild(style);

// Function to update product stock display in real-time
function updateProductStockDisplay(productId, newStock) {
    const buttons = document.querySelectorAll(`[data-product-id="${productId}"]`);
    buttons.forEach(button => {
        const stockStatus = button.closest('.cart-actions').querySelector('.stock-status');
        const addToCartBtn = button;
        
        if (newStock <= 0) {
            // Out of stock
            stockStatus.innerHTML = '<span class="stock-out-of-stock"><i class="fas fa-times-circle"></i> Out of Stock</span>';
            addToCartBtn.disabled = true;
            addToCartBtn.innerHTML = '<i class="fas fa-times"></i> Out of Stock';
        } else if (newStock <= 5) {
            // Low stock
            stockStatus.innerHTML = `<span class="stock-low"><i class="fas fa-exclamation-triangle"></i> Low Stock (${newStock} left)</span>`;
            addToCartBtn.disabled = false;
            addToCartBtn.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart';
        } else {
            // In stock
            stockStatus.innerHTML = `<span class="stock-in-stock"><i class="fas fa-check-circle"></i> In Stock (${newStock} available)</span>`;
            addToCartBtn.disabled = false;
            addToCartBtn.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart';
        }
        
        // Update the data attribute
        button.dataset.currentStock = newStock;
    });
} 