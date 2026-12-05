// ==================================================
// FOODIE RESTAURANT
// CUSTOMER WEBSITE + ADMIN CONNECTION
// FOOD IMAGES + BILLING + MY ORDERS TRACKING
// ==================================================

let cart = [];
let selectedCategory = "All";

const MENU_STORAGE_KEY = "restaurantMenu";
const ORDERS_STORAGE_KEY = "restaurantOrders";
const IMAGE_FOLDER = "foodie_food_images/food-images/";

// ==================================================
// DEFAULT FOOD MENU - 54 ITEMS
// ==================================================

const DEFAULT_MENU = [
    { id: 1, name: "Idli", category: "South Indian", price: 40 },
    { id: 2, name: "Medu Vada", category: "South Indian", price: 50 },
    { id: 3, name: "Plain Dosa", category: "South Indian", price: 50 },
    { id: 4, name: "Masala Dosa", category: "South Indian", price: 70 },
    { id: 5, name: "Mysore Masala Dosa", category: "South Indian", price: 90 },
    { id: 6, name: "Rava Dosa", category: "South Indian", price: 80 },
    { id: 7, name: "Onion Uttapam", category: "South Indian", price: 75 },
    { id: 8, name: "Poori Masala", category: "South Indian", price: 65 },
    { id: 9, name: "Pongal", category: "South Indian", price: 55 },
    { id: 10, name: "Kesari Bath", category: "South Indian", price: 45 },

    { id: 11, name: "Chapati", category: "North Indian", price: 30 },
    { id: 12, name: "Butter Naan", category: "North Indian", price: 35 },
    { id: 13, name: "Garlic Naan", category: "North Indian", price: 45 },
    { id: 14, name: "Paneer Butter Masala", category: "North Indian", price: 180 },
    { id: 15, name: "Palak Paneer", category: "North Indian", price: 160 },
    { id: 16, name: "Dal Tadka", category: "North Indian", price: 120 },

    { id: 17, name: "Paneer Tikka", category: "Starters", price: 160 },
    { id: 18, name: "Gobi Manchurian", category: "Starters", price: 120 },
    { id: 19, name: "Paneer 65", category: "Starters", price: 150 },
    { id: 20, name: "Chicken 65", category: "Starters", price: 170 },
    { id: 21, name: "Chicken Tikka", category: "Starters", price: 190 },
    { id: 22, name: "Chilli Chicken", category: "Starters", price: 180 },
    { id: 23, name: "French Fries", category: "Starters", price: 90 },
    { id: 24, name: "Veg Manchurian", category: "Starters", price: 130 },

    { id: 25, name: "Veg Biryani", category: "Rice Items", price: 140 },
    { id: 26, name: "Paneer Biryani", category: "Rice Items", price: 170 },
    { id: 27, name: "Chicken Biryani", category: "Rice Items", price: 180 },
    { id: 28, name: "Chicken Fried Rice", category: "Rice Items", price: 160 },
    { id: 29, name: "Veg Fried Rice", category: "Rice Items", price: 120 },
    { id: 30, name: "Jeera Rice", category: "Rice Items", price: 100 },

    { id: 31, name: "Veg Noodles", category: "Chinese", price: 120 },
    { id: 32, name: "Chicken Noodles", category: "Chinese", price: 150 },
    { id: 33, name: "Veg Manchurian Dry", category: "Chinese", price: 130 },
    { id: 34, name: "Chicken Manchurian", category: "Chinese", price: 180 },

    { id: 35, name: "Orange Juice", category: "Juices", price: 60 },
    { id: 36, name: "Mango Juice", category: "Juices", price: 70 },
    { id: 37, name: "Watermelon Juice", category: "Juices", price: 50 },
    { id: 38, name: "Apple Juice", category: "Juices", price: 70 },
    { id: 39, name: "Mosambi Juice", category: "Juices", price: 60 },
    { id: 40, name: "Banana Shake", category: "Juices", price: 70 },
    { id: 41, name: "Oreo Shake", category: "Juices", price: 100 },
    { id: 42, name: "Cold Coffee", category: "Juices", price: 90 },

    { id: 43, name: "Vanilla Ice Cream", category: "Ice Creams", price: 50 },
    { id: 44, name: "Chocolate Ice Cream", category: "Ice Creams", price: 60 },
    { id: 45, name: "Butterscotch Ice Cream", category: "Ice Creams", price: 60 },
    { id: 46, name: "Strawberry Ice Cream", category: "Ice Creams", price: 60 },
    { id: 47, name: "Kulfi Falooda", category: "Ice Creams", price: 90 },

    { id: 48, name: "Tea", category: "Beverages", price: 15 },
    { id: 49, name: "Coffee", category: "Beverages", price: 25 },
    { id: 50, name: "Horlicks / Boost", category: "Beverages", price: 35 },
    { id: 51, name: "Cold Drink", category: "Beverages", price: 40 },

    { id: 52, name: "Gulab Jamun", category: "Desserts", price: 50 },
    { id: 53, name: "Rasgulla", category: "Desserts", price: 50 },
    { id: 54, name: "Payasam", category: "Desserts", price: 60 }
];

// ==================================================
// HELPER FUNCTIONS
// ==================================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
        const replacements = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return replacements[character];
    });
}

function getOrders() {
    try {
        const orders = JSON.parse(
            localStorage.getItem(ORDERS_STORAGE_KEY) || "[]"
        );

        return Array.isArray(orders) ? orders : [];
    } catch (error) {
        console.error("Order loading error:", error);
        return [];
    }
}

function getLoggedInCustomer() {
    try {
        return JSON.parse(
            localStorage.getItem("loggedInCustomer") || "null"
        );
    } catch (error) {
        return null;
    }
}

// ==================================================
// FOOD IMAGE
// ==================================================

function slug(value) {
    return String(value || "")
        .toLowerCase()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function getFoodImage(food) {
    if (food.image) {
        return food.image;
    }

    return IMAGE_FOLDER + slug(food.name) + ".svg";
}

// ==================================================
// LOAD MENU
// ==================================================

function loadMenu() {
    try {
        const savedMenu = localStorage.getItem(MENU_STORAGE_KEY);

        if (savedMenu === null) {
            localStorage.setItem(
                MENU_STORAGE_KEY,
                JSON.stringify(DEFAULT_MENU)
            );

            return DEFAULT_MENU.map(food => ({ ...food }));
        }

        const parsedMenu = JSON.parse(savedMenu);

        if (!Array.isArray(parsedMenu)) {
            return DEFAULT_MENU.map(food => ({ ...food }));
        }

        return parsedMenu
            .filter(food =>
                food &&
                food.name &&
                food.category &&
                Number.isFinite(Number(food.price))
            )
            .map(food => ({
                ...food,
                price: Number(food.price)
            }));

    } catch (error) {
        console.error("Menu loading error:", error);
        return DEFAULT_MENU.map(food => ({ ...food }));
    }
}

let menu = loadMenu();

// ==================================================
// DISPLAY MENU
// ==================================================

function displayMenu() {
    const container = document.getElementById("menuContainer");
    const searchInput = document.getElementById("searchInput");

    if (!container) return;

    const searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const filteredFoods = menu.filter(food => {
        const matchesSearch =
            food.name.toLowerCase().includes(searchText) ||
            food.category.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            food.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (filteredFoods.length === 0) {
        container.innerHTML = "<p>No food items found.</p>";
        return;
    }

    container.innerHTML = filteredFoods.map(food => {
        const imageSource = getFoodImage(food);

        return `
            <div class="menu-card">

                <div class="menu-image">
                    <img
                        class="food-photo"
                        src="${imageSource}"
                        alt="${escapeHTML(food.name)}"
                        loading="lazy"
                        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                    >

                    <div class="menu-image-fallback" style="display:none;">
                        🍽️
                    </div>
                </div>

                <div class="menu-details">
                    <h3>${escapeHTML(food.name)}</h3>
                    <p>${escapeHTML(food.category)}</p>
                    <h4>₹${Number(food.price).toFixed(2)}</h4>

                    <button onclick='addToCart(${JSON.stringify(String(food.id))})'>
                        Add to Cart
                    </button>
                </div>

            </div>
        `;
    }).join("");
}

// ==================================================
// DISPLAY CATEGORIES
// ==================================================

function displayCategories() {
    const container = document.getElementById("categoryButtons");

    if (!container) return;

    const categories = [
        "All",
        ...new Set(menu.map(food => food.category))
    ];

    container.innerHTML = categories.map(category => `
        <button
            class="category-btn ${selectedCategory === category ? "active" : ""}"
            onclick='filterCategory(${JSON.stringify(category)})'>
            ${escapeHTML(category)}
        </button>
    `).join("");
}

function filterCategory(category) {
    selectedCategory = category;
    displayCategories();
    displayMenu();
}

// ==================================================
// ADD TO CART
// ==================================================

function addToCart(id) {
    const food = menu.find(
        item => String(item.id) === String(id)
    );

    if (!food) {
        alert("Food item not found!");
        return;
    }

    const existingItem = cart.find(
        item => String(item.id) === String(id)
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    displayCart();

    alert(food.name + " added to cart successfully!");
}

// ==================================================
// DISPLAY CART
// ==================================================

function displayCart() {
    const container = document.getElementById("cartItems");
    const count = document.getElementById("cartCount");

    if (!container) return;

    if (count) {
        count.textContent = cart.reduce(
            (sum, item) => sum + item.quantity,
            0
        );
    }

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
        updateBillSummary();
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">

            <div class="cart-item-info">
                <strong>${escapeHTML(item.name)}</strong>
                <p>₹${Number(item.price).toFixed(2)}</p>
            </div>

            <div class="quantity-controls">
                <button onclick='changeQuantity(${JSON.stringify(String(item.id))}, -1)'>−</button>
                <span>${item.quantity}</span>
                <button onclick='changeQuantity(${JSON.stringify(String(item.id))}, 1)'>+</button>
            </div>

            <strong>
                ₹${(item.price * item.quantity).toFixed(2)}
            </strong>

            <button
                class="remove-item"
                onclick='removeFromCart(${JSON.stringify(String(item.id))})'>
                ✖
            </button>

        </div>
    `).join("");

    updateBillSummary();
}

// ==================================================
// CHANGE QUANTITY
// ==================================================

function changeQuantity(id, amount) {
    const item = cart.find(
        food => String(food.id) === String(id)
    );

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(id);
    } else {
        displayCart();
    }
}

// ==================================================
// REMOVE FOOD
// ==================================================

function removeFromCart(id) {
    cart = cart.filter(
        item => String(item.id) !== String(id)
    );

    displayCart();
}

// ==================================================
// CLEAR CART
// ==================================================

function clearCart() {
    cart = [];
    displayCart();
}

// ==================================================
// SHOW CART
// ==================================================

function showCart() {
    const cartSection = document.getElementById("cartSection");

    if (cartSection) {
        cartSection.scrollIntoView({
            behavior: "smooth"
        });
    }
}

// ==================================================
// BILL CALCULATION
// ==================================================

function calculateBill() {
    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const gst = subtotal * 0.05;
    const total = subtotal + gst;

    return {
        subtotal,
        gst,
        total
    };
}

// ==================================================
// UPDATE BILL SUMMARY
// ==================================================

function updateBillSummary() {
    const bill = calculateBill();

    const subtotalElement = document.getElementById("subtotal");
    const gstElement = document.getElementById("gst");
    const totalElement = document.getElementById("total");

    if (subtotalElement) {
        subtotalElement.textContent = bill.subtotal.toFixed(2);
    }

    if (gstElement) {
        gstElement.textContent = bill.gst.toFixed(2);
    }

    if (totalElement) {
        totalElement.textContent = bill.total.toFixed(2);
    }
}

// ==================================================
// GENERATE BILL
// ==================================================

function generateBill() {
    if (cart.length === 0) {
        alert("Please add food items to your cart.");
        return;
    }

    const loggedInCustomer = getLoggedInCustomer();

    if (!loggedInCustomer) {
        sessionStorage.setItem("customerReturnTo", "index.html");
        alert("Please login before placing your order.");
        window.location.href = "customer-login.html";
        return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const orderType = document.getElementById("orderType").value;

    if (!name || !phone || !address) {
        alert("Please enter all customer details.");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    const bill = calculateBill();

    // Save preparation cost with each ordered item.
    const orderItems = cart.map(item => {
        const currentFood = menu.find(
            food => String(food.id) === String(item.id)
        );

        return {
            ...item,
            costPrice: currentFood &&
                currentFood.costPrice !== undefined &&
                currentFood.costPrice !== ""
                    ? Number(currentFood.costPrice)
                    : null
        };
    });

    const order = {
        id: "ORD" + Date.now(),
        customerName: name,
        customerPhone: phone,
        customerAddress: address,
        orderType: orderType,
        customerEmail: loggedInCustomer.email || "",
        items: orderItems,
        subtotal: bill.subtotal,
        gst: bill.gst,
        total: bill.total,
        date: new Date().toLocaleString(),
        status: "Pending"
    };

    const orders = getOrders();

    orders.push(order);

    try {
        localStorage.setItem(
            ORDERS_STORAGE_KEY,
            JSON.stringify(orders)
        );
    } catch (error) {
        alert("Unable to save your order. Browser storage may be full.");
        console.error(error);
        return;
    }

    showBillPreview(order);
}

// ==================================================
// BILL PREVIEW
// ==================================================

function showBillPreview(order) {
    const overlay = document.getElementById("billPreviewOverlay");

    if (!overlay) {
        alert("Bill preview section is missing from index.html.");
        return;
    }

    overlay.style.display = "flex";
    overlay.style.position = "fixed";
    overlay.style.inset = "0";
    overlay.style.background = "rgba(0,0,0,0.8)";
    overlay.style.zIndex = "5000";
    overlay.style.justifyContent = "center";
    overlay.style.alignItems = "center";
    overlay.style.padding = "15px";
    overlay.style.overflowY = "auto";

    const rows = order.items.map(item => `
        <tr>
            <td>${escapeHTML(item.name)}</td>
            <td>${item.quantity}</td>
            <td>₹${Number(item.price).toFixed(2)}</td>
            <td>₹${(item.price * item.quantity).toFixed(2)}</td>
        </tr>
    `).join("");

    overlay.innerHTML = `
        <div id="printableBill">

            <h1>FOODIE RESTAURANT</h1>
            <h3>Customer Bill</h3>
            <hr>

            <p><strong>Order ID:</strong> ${escapeHTML(order.id)}</p>
            <p><strong>Date:</strong> ${escapeHTML(order.date)}</p>
            <p><strong>Customer:</strong> ${escapeHTML(order.customerName)}</p>
            <p><strong>Phone:</strong> ${escapeHTML(order.customerPhone)}</p>
            <p><strong>Address:</strong> ${escapeHTML(order.customerAddress)}</p>
            <p><strong>Order Type:</strong> ${escapeHTML(order.orderType)}</p>

            <table>
                <thead>
                    <tr>
                        <th>Food</th>
                        <th>Qty</th>
                        <th>Price</th>
                        <th>Amount</th>
                    </tr>
                </thead>
                <tbody>
                    ${rows}
                </tbody>
            </table>

            <div class="bill-total">
                <p>Subtotal: ₹${order.subtotal.toFixed(2)}</p>
                <p>GST (5%): ₹${order.gst.toFixed(2)}</p>
                <h2>Total: ₹${order.total.toFixed(2)}</h2>
            </div>

            <h3 class="thank-you">
                Thank You! Visit Again.
            </h3>

            <div class="bill-buttons">
                <button onclick="printBill()">PRINT BILL</button>
                <button onclick="finishBill()">DONE / NO PRINT</button>
            </div>

        </div>
    `;
}

// ==================================================
// PRINT BILL
// ==================================================

function printBill() {
    const bill = document.getElementById("printableBill");

    if (!bill) return;

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
        alert("Please allow pop-ups to print the bill.");
        return;
    }

    const billCopy = bill.cloneNode(true);
    const buttons = billCopy.querySelector(".bill-buttons");

    if (buttons) {
        buttons.remove();
    }

    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Foodie Restaurant Bill</title>

            <style>
                body {
                    font-family: Arial;
                    padding: 25px;
                    color: #222;
                }

                h1, h3 {
                    text-align: center;
                    color: #176b3a;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 20px;
                }

                th, td {
                    border: 1px solid #ddd;
                    padding: 10px;
                    text-align: left;
                }

                th {
                    background: #176b3a;
                    color: white;
                }

                .bill-total {
                    text-align: right;
                    margin-top: 20px;
                }

                .thank-you {
                    margin-top: 30px;
                }
            </style>
        </head>

        <body>
            ${billCopy.outerHTML}
        </body>
        </html>
    `);

    printWindow.document.close();

    printWindow.onload = function() {
        printWindow.focus();
        printWindow.print();
    };
}

// ==================================================
// FINISH BILL
// ==================================================

function finishBill() {
    const overlay = document.getElementById("billPreviewOverlay");

    if (overlay) {
        overlay.style.display = "none";
        overlay.innerHTML = "";
    }

    cart = [];

    displayCart();

    const nameInput = document.getElementById("customerName");
    const phoneInput = document.getElementById("customerPhone");
    const addressInput = document.getElementById("customerAddress");

    if (nameInput) nameInput.value = "";
    if (phoneInput) phoneInput.value = "";
    if (addressInput) addressInput.value = "";

    displayMyOrders();

    alert("Thank you for ordering from Foodie Restaurant!");
}

// ==================================================
// CUSTOMER MY ORDERS
// ==================================================

function displayMyOrders() {
    const container = document.getElementById("customerOrders");

    if (!container) return;

    const customer = getLoggedInCustomer();

    if (!customer) {
        container.innerHTML = `
            <p>Please login to view your orders.</p>
            <a href="customer-login.html">
                <button type="button">Customer Login</button>
            </a>
        `;
        return;
    }

    const allOrders = getOrders();

    const customerEmail = String(customer.email || "")
        .trim()
        .toLowerCase();

    const customerPhone = String(customer.phone || "")
        .replace(/\D/g, "");

    const myOrders = allOrders.filter(order => {
        const orderEmail = String(order.customerEmail || "")
            .trim()
            .toLowerCase();

        const orderPhone = String(order.customerPhone || "")
            .replace(/\D/g, "");

        if (customerEmail && orderEmail) {
            return customerEmail === orderEmail;
        }

        return customerPhone !== "" &&
            customerPhone === orderPhone;
    });

    if (myOrders.length === 0) {
        container.innerHTML = `
            <div class="my-order-empty">
                <h3>No Orders Found</h3>
                <p>You have not placed any orders yet.</p>
            </div>
        `;
        return;
    }

    const sortedOrders = [...myOrders].reverse();

    container.innerHTML = sortedOrders.map(order => {
        const status = order.status || "Pending";

        const statusClass = status
            .toLowerCase()
            .replace(/\s+/g, "-");

        const itemsHTML = (order.items || []).map(item => `
            <li>
                ${escapeHTML(item.name)}
                × ${Number(item.quantity)}
                — ₹${(
                    Number(item.price) *
                    Number(item.quantity)
                ).toFixed(2)}
            </li>
        `).join("");

        return `
            <div class="customer-order-card">

                <div class="customer-order-header">
                    <div>
                        <h3>Order ${escapeHTML(order.id)}</h3>
                        <p>${escapeHTML(order.date)}</p>
                    </div>

                    <span class="order-status ${statusClass}">
                        ${escapeHTML(status)}
                    </span>
                </div>

                <hr>

                <p>
                    <strong>Order Type:</strong>
                    ${escapeHTML(order.orderType || "Not specified")}
                </p>

                <h4>Ordered Items</h4>

                <ul>
                    ${itemsHTML}
                </ul>

                <div class="customer-order-total">
                    <p>
                        Subtotal:
                        ₹${Number(order.subtotal || 0).toFixed(2)}
                    </p>

                    <p>
                        GST:
                        ₹${Number(order.gst || 0).toFixed(2)}
                    </p>

                    <h3>
                        Total:
                        ₹${Number(order.total || 0).toFixed(2)}
                    </h3>
                </div>

            </div>
        `;
    }).join("");
}

// ==================================================
// ADMIN MENU CONNECTION
// ==================================================

function refreshMenuFromAdmin() {
    menu = loadMenu();

    cart = cart.filter(item =>
        menu.some(food => String(food.id) === String(item.id))
    );

    cart = cart.map(item => {
        const updatedFood = menu.find(
            food => String(food.id) === String(item.id)
        );

        return {
            ...updatedFood,
            quantity: item.quantity
        };
    });

    if (!menu.some(food => food.category === selectedCategory)) {
        selectedCategory = "All";
    }

    displayCategories();
    displayMenu();
    displayCart();
}

// ==================================================
// REFRESH WHEN ADMIN OR CUSTOMER DATA CHANGES
// ==================================================

window.addEventListener("storage", function(event) {
    if (event.key === MENU_STORAGE_KEY) {
        refreshMenuFromAdmin();
    }

    if (event.key === ORDERS_STORAGE_KEY) {
        displayMyOrders();
    }

    if (event.key === "loggedInCustomer") {
        displayMyOrders();
    }
});

window.addEventListener("focus", function() {
    refreshMenuFromAdmin();
    displayMyOrders();
});

// ==================================================
// START WEBSITE
// ==================================================

function startWebsite() {
    displayCategories();
    displayMenu();
    displayCart();
    displayMyOrders();
}

document.addEventListener("DOMContentLoaded", startWebsite);