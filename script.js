
/* ==================================
   SHOPEASE JAVASCRIPT
================================== */

// PRODUCT DATABASE

const featuredProducts = [
    {
        name: "Premium Casual T-Shirt",
        brand: "Adidas",
        price: 799,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        name: "Classic White Shirt",
        brand: "Fashion Wear",
        price: 999,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600"
    },
    {
        name: "Modern Summer Outfit",
        brand: "Style Collection",
        price: 899,
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600"
    },
    {
        name: "Premium Black T-Shirt",
        brand: "Urban Fashion",
        price: 699,
        image: "https://images.unsplash.com/photo-1527719327859-c6ce80353573?w=600"
    },
    {
        name: "Elegant Casual Wear",
        brand: "Premium Style",
        price: 1199,
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
    },
    {
        name: "Trendy Fashion Shirt",
        brand: "New Collection",
        price: 849,
        image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=600"
    },
    {
        name: "Classic Denim Style",
        brand: "Denim House",
        price: 1499,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600"
    },
    {
        name: "Casual Premium Wear",
        brand: "Style Hub",
        price: 1099,
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600"
    }
];

const newProducts = [
    {
        name: "New Season T-Shirt",
        brand: "New Arrival",
        price: 899,
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600"
    },
    {
        name: "Modern White Outfit",
        brand: "New Arrival",
        price: 1199,
        image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=600"
    },
    {
        name: "Stylish Casual Wear",
        brand: "New Arrival",
        price: 999,
        image: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=600"
    },
    {
        name: "Premium Street Style",
        brand: "New Arrival",
        price: 1299,
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600"
    },
    {
        name: "Fashion Collection",
        brand: "New Arrival",
        price: 799,
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
    },
    {
        name: "Elegant Daily Wear",
        brand: "New Arrival",
        price: 1099,
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600"
    },
    {
        name: "Classic Denim Outfit",
        brand: "New Arrival",
        price: 1599,
        image: "https://images.unsplash.com/photo-1544441893-675973e31985?w=600"
    },
    {
        name: "Modern Fashion Look",
        brand: "New Arrival",
        price: 999,
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600"
    }
];


// DISPLAY PRODUCTS

function displayProducts(products, containerId) {

    const container = document.getElementById(containerId);

    container.innerHTML = products.map((product, index) => `

        <div class="product">

            <img
                class="product-image"
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
            >

            <div class="product-info">

                <span class="product-brand">
                    ${product.brand}
                </span>

                <h3>${product.name}</h3>

                <div class="stars">
                    ★★★★★
                </div>

                <div class="product-bottom">

                    <span class="product-price">
                        ₹${product.price.toLocaleString("en-IN")}
                    </span>

                    <button
                        class="add-cart"
                        data-list="${containerId}"
                        data-index="${index}"
                        aria-label="Add ${product.name} to cart"
                    >
                        <i class="fa-solid fa-cart-shopping"></i>
                    </button>

                </div>

            </div>

        </div>

    `).join("");

}


// INITIALIZE PRODUCTS

displayProducts(featuredProducts, "featuredProducts");
displayProducts(newProducts, "newProducts");


// SHOPPING CART

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("shopEaseCart")) || [];
    if (!Array.isArray(cart)) cart = [];
} catch (error) {
    cart = [];
}


// ADD PRODUCT TO CART

function addToCart(product) {

    const existingProduct = cart.find(
        item => item.name === product.name
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();

    showMessage("Product added to your shopping bag!");
}


// PRODUCT BUTTON EVENTS

document.addEventListener("click", function(event) {

    const button = event.target.closest(".add-cart");

    if (!button) return;

    const list = button.dataset.list;
    const index = Number(button.dataset.index);

    const products = list === "featuredProducts"
        ? featuredProducts
        : newProducts;

    const product = products[index];

    if (product) {
        addToCart(product);
    }

});


// SAVE CART

function saveCart() {

    localStorage.setItem(
        "shopEaseCart",
        JSON.stringify(cart)
    );

    updateCart();

}


// UPDATE CART

function updateCart() {

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.getElementById("cartCount").innerText = count;

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    document.getElementById("cartTotal").innerText =
        total.toLocaleString("en-IN");

    const cartItems = document.getElementById("cartItems");

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fa-solid fa-bag-shopping"
                   style="font-size:40px;margin-bottom:15px">
                </i>
                <p>Your shopping bag is empty.</p>
                <p>Start adding your favourite products!</p>
            </div>
        `;

        return;
    }

    cartItems.innerHTML = cart.map((item, index) => `

        <div class="cart-item">

            <div>
                <h4>${item.name}</h4>
                <p>
                    ₹${item.price.toLocaleString("en-IN")}
                    × ${item.quantity}
                </p>
            </div>

            <button data-remove="${index}">
                <i class="fa-solid fa-trash"></i>
                Remove
            </button>

        </div>

    `).join("");

}


// REMOVE PRODUCT

document.getElementById("cartItems").addEventListener(
    "click",
    function(event) {

        const button = event.target.closest("[data-remove]");

        if (!button) return;

        const index = Number(button.dataset.remove);

        cart.splice(index, 1);

        saveCart();

    }
);


// CART OPEN AND CLOSE

const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");

function openCart() {
    cartPanel.classList.add("open");
    cartOverlay.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeCart() {
    cartPanel.classList.remove("open");
    cartOverlay.classList.remove("show");
    document.body.style.overflow = "";
}

document.getElementById("openCart").addEventListener(
    "click",
    function(event) {
        event.preventDefault();
        openCart();
    }
);

document.getElementById("mobileCart").addEventListener(
    "click",
    openCart
);

document.getElementById("closeCart").addEventListener(
    "click",
    closeCart
);

cartOverlay.addEventListener("click", closeCart);


// CHECKOUT

document.getElementById("checkoutButton").addEventListener(
    "click",
    function() {

        if (cart.length === 0) {
            showMessage("Your shopping bag is empty!");
            return;
        }

        showMessage(
            "Demo checkout only. No payment has been processed."
        );

    }
);


// MOBILE MENU

const navbar = document.getElementById("navbar");

document.getElementById("menuBtn").addEventListener(
    "click",
    function() {
        navbar.classList.add("active");
    }
);

document.getElementById("closeMenu").addEventListener(
    "click",
    function() {
        navbar.classList.remove("active");
    }
);

document.querySelectorAll("#navbar a").forEach(link => {

    link.addEventListener("click", function() {

        navbar.classList.remove("active");

    });

});


// NEWSLETTER

document.getElementById("newsletterForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const email = this.querySelector("input").value;

        showMessage("Thank you for subscribing!");

        this.reset();

    }
);


// SIMPLE NOTIFICATION

function showMessage(message) {

    let toast = document.getElementById("toastMessage");

    if (!toast) {

        toast = document.createElement("div");

        toast.id = "toastMessage";

        toast.style.cssText = `
            position:fixed;
            bottom:25px;
            left:50%;
            transform:translateX(-50%);
            background:#07877d;
            color:white;
            padding:14px 25px;
            border-radius:8px;
            z-index:9999;
            font-size:13px;
            box-shadow:0 5px 20px #0002;
            text-align:center;
            max-width:90%;
        `;

        document.body.appendChild(toast);

    }

    toast.textContent = message;
    toast.style.display = "block";

    clearTimeout(window.shopToastTimer);

    window.shopToastTimer = setTimeout(() => {
        toast.style.display = "none";
    }, 2500);

}


// INITIAL CART LOAD

updateCart();
