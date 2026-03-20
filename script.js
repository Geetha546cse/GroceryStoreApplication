let cart = [];

function addToCart(productName, productPrice) {
    // Check if product already exists in the cart
    const existingProduct = cart.find(item => item.name === productName);

    if (existingProduct) {
        // Increase quantity if the product is already in the cart
        existingProduct.quantity += 1;
    } else {
        // Add new product to cart with quantity 1
        cart.push({ name: productName, price: productPrice, quantity: 1 });
    }

    // Update cart display
    displayCart();
}

function removeFromCart(productName) {
    cart = cart.filter(item => item.name !== productName);
    displayCart();
}

function increaseQuantity(productName) {
    const product = cart.find(item => item.name === productName);
    if (product) {
        product.quantity += 1;
        displayCart();
    }
}

function decreaseQuantity(productName) {
    const product = cart.find(item => item.name === productName);
    if (product && product.quantity > 1) {
        product.quantity -= 1;
    } else if (product && product.quantity === 1) {
        removeFromCart(productName);  // Remove product if quantity is 1 and user wants to decrease
    }
    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    // Clear previous cart items
    cartItems.innerHTML = '';

    // Calculate total price
    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;

        // Create a list item for each product in the cart
        const li = document.createElement('li');
        li.innerHTML = `
            ${item.name} - $${item.price.toFixed(2)} x ${item.quantity}
            <button onclick="increaseQuantity('${item.name}')">+</button>
            <button onclick="decreaseQuantity('${item.name}')">-</button>
            <button onclick="removeFromCart('${item.name}')">Remove</button>
        `;
        cartItems.appendChild(li);
    });

    // Update total price in the UI
    totalElement.textContent = total.toFixed(2);
}
