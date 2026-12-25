// Shopping Cart

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCart() {

    let cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.textContent = cart.length;
    }

    localStorage.setItem("cart", JSON.stringify(cart));
}

document.querySelectorAll(".add-to-cart").forEach(button => {

    button.addEventListener("click", function () {

        let name = this.dataset.name;
        let price = Number(this.dataset.price);

        cart.push({
            name: name,
            price: price
        });

        updateCart();

        alert(name + " added to cart!");

    });

});

updateCart();


// Contact Form Validation

let contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();

        let valid = true;

        document.getElementById("nameError").textContent = "";
        document.getElementById("emailError").textContent = "";
        document.getElementById("messageError").textContent = "";
        document.getElementById("successMessage").textContent = "";

        if (name === "") {
            document.getElementById("nameError").textContent =
                "Please enter your name.";
            valid = false;
        }

        if (email === "" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            document.getElementById("emailError").textContent =
                "Please enter a valid email.";
            valid = false;
        }

        if (message === "") {
            document.getElementById("messageError").textContent =
                "Please enter your message.";
            valid = false;
        }

        if (valid) {

            document.getElementById("successMessage").textContent =
                "Your message has been sent successfully!";

            contactForm.reset();
        }

    });

}


// Product Search

let searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        let searchValue = this.value.toLowerCase();

        document.querySelectorAll(".product-card").forEach(card => {

            let productName =
                card.querySelector("h3").textContent.toLowerCase();

            card.style.display =
                productName.includes(searchValue) ? "" : "none";

        });

    });

}