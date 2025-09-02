document.addEventListener("DOMContentLoaded", function () {
    const checkoutForm = document.getElementById("checkout-form");
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
    const cartList = document.getElementById("cart-items");
    const totalPrice = document.getElementById("total-price");

    // Load cart items into checkout
    function loadCartItems() {
        let total = 0;
        cartList.innerHTML = "";

        cartItems.forEach((item, index) => {
            let li = document.createElement("li");
            li.innerHTML = `${item.name} - ₦${item.price} x ${item.quantity}`;
            cartList.appendChild(li);
            total += item.price * item.quantity;
        });

        totalPrice.textContent = total.toLocaleString(); // Format price
    }

    loadCartItems(); // Display cart items on checkout

    // Generate Order ID (Random)
function generateOrderID() {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"; // Possible alphabets
    const randomLetter = letters[Math.floor(Math.random() * letters.length)]; // Pick a random letter
    const randomNumber = Math.floor(100000 + Math.random() * 900000); // 6-digit random number
    return `#CL-${randomLetter}${randomNumber}`; // Example: #CLX123456
}


    // Handle Order Submission
    checkoutForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // Get customer details
        const fullName = document.getElementById("fullname").value;
        const phone = document.getElementById("phone").value;
        const address = document.getElementById("address").value;
        const paymentMethod = document.querySelector("input[name='payment']:checked").value;
        const orderID = generateOrderID();

        if (!fullName || !phone || !address) {
            Swal.fire("Error", "Please fill all required fields!", "error");
            return;
        }

        // Order details
        const orderDetails = {
            orderID,
            fullName,
            phone,
            address,
            paymentMethod,
            cartItems,
            totalPrice: totalPrice.textContent
        };

        // Save order to localStorage (for receipt)
        localStorage.setItem("orderDetails", JSON.stringify(orderDetails));

        // Show SweetAlert confirmation
        Swal.fire({
            title: "Order Confirmed!",
            text: `Your Order ID is ${orderID}.`,
            icon: "success",
            confirmButtonText: "View Receipt"
        }).then((result) => {
            if (result.isConfirmed) {
                window.location.href = "receipt.html"; // Redirect to receipt page
            }
        });

        // Clear cart after checkout
        localStorage.removeItem("cart");
    });
});
