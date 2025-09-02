document.addEventListener("DOMContentLoaded", function () {
    displayCart();
});

// Function to display cart items
function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartContainer = document.getElementById("cart-items");
    let subtotalElement = document.getElementById("subtotal");
    let taxElement = document.getElementById("tax");
    let totalElement = document.getElementById("total");

    cartContainer.innerHTML = ""; // Clear cart before loading

    if (cart.length === 0) {
        cartContainer.innerHTML = "<tr><td colspan='6'>Your cart is empty.</td></tr>";
        subtotalElement.innerText = "₦0.00";
        taxElement.innerText = "₦0.00";
        totalElement.innerText = "₦0.00";
        return;
    }

    let subtotal = 0;

    cart.forEach((item, index) => {
        let totalItemPrice = item.price * item.quantity;
        subtotal += totalItemPrice;

        let cartItem = document.createElement("tr");
        cartItem.innerHTML = `
            <td><img src="${item.image}" alt="${item.name}" class="cart-item-image"></td>
            <td>${item.name}</td>
            <td>₦${item.price}</td>
            <td>
                <button onclick="changeQuantity(${index}, -1)">-</button>
                ${item.quantity}
                <button onclick="changeQuantity(${index}, 1)">+</button>
            </td>
            <td>₦${totalItemPrice}</td>
            <td><button onclick="removeFromCart(${index})">Remove</button></td>
        `;

        cartContainer.appendChild(cartItem);
    });

    let tax = subtotal * 0.015;
    let total = subtotal + tax;

    subtotalElement.innerText = `₦${subtotal.toFixed(2)}`;
    taxElement.innerText = `₦${tax.toFixed(2)}`;
    totalElement.innerText = `₦${total.toFixed(2)}`;
}

// Function to change quantity
function changeQuantity(index, amount) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart[index].quantity + amount > 0) {
        cart[index].quantity += amount;
    } else {
        cart.splice(index, 1); // Remove if quantity is 0
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// Function to remove item from cart
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// Handle checkout button
document.getElementById("checkout-btn").addEventListener("click", function () {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        Swal.fire("Oops!", "Your cart is empty!", "warning");
    } else {
        window.location.href = "checkout.html";
    }
});
