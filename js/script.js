let currentIndex = 0;

function moveSlide(step) {
    const carouselInner = document.querySelector('.carousel-inner');
    const items = document.querySelectorAll('.carousel-item');
    const totalSlides = items.length;

    currentIndex += step;

    if (currentIndex >= totalSlides) {
        currentIndex = 0;
    } else if (currentIndex < 0) {
        currentIndex = totalSlides - 1;
    }

    carouselInner.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// Toggle menu visibility on mobile
function toggleMenu() {
    const navMenu = document.getElementById("navMenu");
    navMenu.classList.toggle("active");
}

// Scroll animation
document.addEventListener("DOMContentLoaded", function () {
    const elements = document.querySelectorAll(".scroll-reveal");

    const scrollReveal = () => {
        elements.forEach((el) => {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (elementTop < windowHeight - 100) {
                el.classList.add("active");
            }
        });
    };

    window.addEventListener("scroll", scrollReveal);
    scrollReveal();
});


// Function to filter menu by category
function filterMenu(category) {
    let meals = document.querySelectorAll('.meal');
    let buttons = document.querySelectorAll('.filter-btn');

    // Remove active class from all buttons
    buttons.forEach(btn => btn.classList.remove('active'));

    // Add active class to clicked button
    event.target.classList.add('active');

    meals.forEach(meal => {
        if (category === 'all') {
            meal.style.display = "block";
        } else {
            meal.getAttribute('data-category') === category 
                ? meal.style.display = "block"
                : meal.style.display = "none";
        }
    });
}

// Function to search menu items
function searchMeals() {
    let input = document.getElementById("search-bar").value.toLowerCase();
    let meals = document.querySelectorAll('.meal');

    meals.forEach(meal => {
        let name = meal.getElementsByTagName("h3")[0].innerText.toLowerCase();
        name.includes(input) 
            ? meal.style.display = "block"
            : meal.style.display = "none";
    });
}


document.addEventListener("DOMContentLoaded", function() {
    displayCart();
});

// Function to display cart items in checkout page
function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartItemsContainer = document.getElementById("cart-items");
    let totalPriceElement = document.getElementById("total-price");
    let totalPrice = 0;

    cartItemsContainer.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");
        li.innerHTML = `${item.name} - ₦${item.price} x ${item.quantity}`;
        cartItemsContainer.appendChild(li);
        totalPrice += item.price * item.quantity;
    });

    totalPriceElement.innerText = totalPrice;
}

// Handle checkout form submission
document.getElementById("checkout-form").addEventListener("submit", function(event) {
    event.preventDefault();
    
    let name = document.getElementById("fullname").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;
    let paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    if (!name || !phone || !address) {
        alert("Please fill in all the required fields!");
        return;
    }

    // Simulate order confirmation
    alert(`Order placed successfully!\n\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\nPayment: ${paymentMethod}`);

    // Clear cart after successful order
    localStorage.removeItem("cart");
    window.location.href = "index.html"; // Redirect to homepage
});

// Function to add items to cart
function addToCart(itemName, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check if item is already in the cart
    let existingItem = cart.find(item => item.name === itemName);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name: itemName, price: price, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // Show SweetAlert success message
    Swal.fire({
        title: "Added to Cart!",
        text: itemName + " has been added successfully.",
        icon: "success",
        showCancelButton: true,
        confirmButtonText: "Go to Cart 🛒",
        cancelButtonText: "Continue Shopping",
    }).then((result) => {
        if (result.isConfirmed) {
            window.location.href = "cart.html"; // Redirect to cart page
        }
    });
}

function addToCart(itemName, price, imageUrl) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check if item is already in the cart
    let existingItem = cart.find(item => item.name === itemName);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name: itemName, price: price, quantity: 1, image: imageUrl });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // Show SweetAlert success message
    Swal.fire({
        title: "Added to Cart!",
        text: itemName + " has been added successfully.",
        icon: "success",
        showCancelButton: true,
        confirmButtonText: "Go to Cart 🛒",
        cancelButtonText: "Continue Shopping",
    }).then((result) => {
        if (result.isConfirmed) {
            window.location.href = "cart.html"; // Redirect to cart page
        }
    });
}

document.querySelector(".contact").addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent the form from reloading the page

    // Get form values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Please fill in all required fields!",
        });
        return;
    }

    // Simulate form submission success
    Swal.fire({
        icon: "success",
        title: "Message Sent!",
        text: "We will get back to you soon.",
        confirmButtonColor: "#28a745"
    });

    // Clear form fields after success
    document.querySelector(".contact").reset();
});
