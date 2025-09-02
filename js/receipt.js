document.addEventListener("DOMContentLoaded", function () {
    const orderDetails = JSON.parse(localStorage.getItem("orderDetails"));

    if (!orderDetails) {
        document.getElementById("receipt-content").innerHTML = "<p>No order found.</p>";
        return;
    }

    document.getElementById("order-id").textContent = orderDetails.orderID;
    document.getElementById("customer-name").textContent = orderDetails.fullName;
    document.getElementById("customer-phone").textContent = orderDetails.phone;
    document.getElementById("customer-address").textContent = orderDetails.address;
    document.getElementById("payment-method").textContent = orderDetails.paymentMethod;
    document.getElementById("total-amount").textContent = "₦" + orderDetails.totalAmount;

    // Load items in receipt
    const itemsList = document.getElementById("receipt-items");
    itemsList.innerHTML = "";
    orderDetails.items.forEach((item) => {
        const li = document.createElement("li");
        li.innerHTML = `${item.name} - ${item.quantity} x ₦${item.price} = ₦${item.quantity * item.price}`;
        itemsList.appendChild(li);
    });
});

// Print function
function printReceipt() {
    window.print();
}
