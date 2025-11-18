let cart = [];
const cartCountElement = document.getElementById('cart-count');
const cartListElement = document.getElementById('cart-list');
const totalPriceElement = document.getElementById('total-price');
const checkoutButton = document.getElementById('checkout-button');

// Event listener to add items to the cart
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', (event) => {
        const productName = event.target.getAttribute('data-product');
        const productPrice = parseFloat(event.target.getAttribute('data-price'));

        // Add product to cart
        cart.push({ name: productName, price: productPrice });
        
        updateCart();
    });
});

// Update cart display
function updateCart() {
    // Update cart count
    cartCountElement.textContent = cart.length;

    // Display cart items
    cartListElement.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `${item.name} - $${item.price.toFixed(2)}`;
        cartListElement.appendChild(li);
        total += item.price;
    });

    // Display total price
    totalPriceElement.textContent = `Total: $${total.toFixed(2)}`;

    // Show checkout button if there are items in the cart
    checkoutButton.classList.toggle('hidden', cart.length === 0);
}

// Handle checkout
checkoutButton.addEventListener('click', () => {
    alert('Proceeding to checkout...');
    cart = [];
    updateCart();
});
