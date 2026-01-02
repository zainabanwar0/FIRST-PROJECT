// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(itemInfo) {
    // Parse item info (you might want to update this to use data attributes)
    const name = itemInfo.split(' - ')[0];
    const price = parseFloat(itemInfo.split('$')[1]);
    
    cart.push({ name, price });
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const totalElement = document.getElementById('total');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        totalElement.textContent = '';
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        html += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>$${item.price.toFixed(2)}</span>
                <button onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
        total += item.price;
    });
    
    cartItems.innerHTML = html;
    totalElement.textContent = `Total: $${total.toFixed(2)}`;
    
    // Also update checkout order summary
    updateOrderSummary();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
}

function updateOrderSummary() {
    const orderItems = document.getElementById('orderItems');
    const subtotalElement = document.getElementById('subtotal');
    const taxElement = document.getElementById('tax');
    const orderTotalElement = document.getElementById('orderTotal');
    
    if (cart.length === 0) {
        orderItems.innerHTML = '<p>Your cart is empty</p>';
        subtotalElement.textContent = '$0.00';
        taxElement.textContent = '$0.00';
        orderTotalElement.textContent = '$0.00';
        return;
    }
    
    let html = '';
    let subtotal = 0;
    
    cart.forEach(item => {
        html += `
            <div class="order-item">
                <span>${item.name}</span>
                <span>$${item.price.toFixed(2)}</span>
            </div>
        `;
        subtotal += item.price;
    });
    
    const tax = subtotal * 0.10;
    const total = subtotal + tax;
    
    orderItems.innerHTML = html;
    subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    taxElement.textContent = `$${tax.toFixed(2)}`;
    orderTotalElement.textContent = `$${total.toFixed(2)}`;
}

function placeOrder(event) {
    event.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        zipCode: document.getElementById('zipCode').value,
        payment: document.getElementById('payment').value
    };
    
    // Create order object
    const order = {
        ...formData,
        items: [...cart],
        date: new Date().toLocaleString(),
        total: document.getElementById('orderTotal').textContent
    };
    
    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Clear cart
    cart = [];
    localStorage.removeItem('cart');
    
    // Show success message
    const successMessage = document.getElementById('successMessage');
    successMessage.textContent = 'Order placed successfully! Thank you for your purchase.';
    successMessage.style.color = 'green';
    
    // Update displays
    updateCartDisplay();
    
    // Reset form
    document.getElementById('checkoutForm').reset();
    
    // Scroll to success message
    successMessage.scrollIntoView({ behavior: 'smooth' });
}

// Initialize cart display when page loads
document.addEventListener('DOMContentLoaded', function() {
    updateCartDisplay();
    
    // Add form submission for contact form
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const confirmation = document.getElementById('confirmation');
        confirmation.textContent = `Thank you, ${name}! We'll contact you soon.`;
        confirmation.style.color = 'green';
        this.reset();
    });
});