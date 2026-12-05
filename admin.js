// ==================================================
// FOODIE RESTAURANT - ADMIN DASHBOARD
// FOOD MANAGEMENT + IMAGE UPLOAD
// ORDER MANAGEMENT + SALES
// ==================================================

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";

const MENU_STORAGE_KEY = "restaurantMenu";
const ORDER_STORAGE_KEY = "restaurantOrders";

let selectedImageData = "";
let removeExistingImage = false;

let foods = [];
let orders = [];

// ==================================================
// DEFAULT FOOD ITEMS
// ==================================================

const defaultFoods = [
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
// LOAD AND SAVE MENU
// ==================================================

function loadFoods() {
    try {
        const saved = localStorage.getItem(MENU_STORAGE_KEY);

        if (saved === null) {
            foods = defaultFoods.map(food => ({ ...food }));
            saveFoods();
        } else {
            const parsed = JSON.parse(saved);

            foods = Array.isArray(parsed)
                ? parsed.map(food => {
                    const { costPrice, ...foodWithoutCost } = food;
                    return foodWithoutCost;
                })
                : defaultFoods.map(food => ({ ...food }));
        }

    } catch (error) {
        console.error(error);
        foods = defaultFoods.map(food => ({ ...food }));
    }
}

function saveFoods() {
    try {
        localStorage.setItem(
            MENU_STORAGE_KEY,
            JSON.stringify(foods)
        );

        return true;

    } catch (error) {
        alert("Unable to save. Browser storage may be full. Try a smaller image.");
        console.error(error);
        return false;
    }
}

// ==================================================
// LOAD AND SAVE ORDERS
// ==================================================

function loadOrders() {
    try {
        const savedOrders = JSON.parse(
            localStorage.getItem(ORDER_STORAGE_KEY) || "[]"
        );

        orders = Array.isArray(savedOrders) ? savedOrders : [];

    } catch (error) {
        console.error("Order loading error:", error);
        orders = [];
    }
}

function saveOrders() {
    try {
        localStorage.setItem(
            ORDER_STORAGE_KEY,
            JSON.stringify(orders)
        );

        return true;

    } catch (error) {
        alert("Unable to save order changes.");
        console.error(error);
        return false;
    }
}

// ==================================================
// ADMIN LOGIN
// ==================================================

function adminLogin() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (
        username === ADMIN_USERNAME &&
        password === ADMIN_PASSWORD
    ) {
        sessionStorage.setItem("adminLoggedIn", "true");
        showDashboard();

    } else {
        document.getElementById("loginMessage").textContent =
            "Invalid username or password.";
    }
}

function showDashboard() {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("dashboardPage").style.display = "block";

    loadFoods();
    loadOrders();

    displayAdminFoods();
    displayAdminOrders();
    updateDashboardStats();
}

function adminLogout() {
    sessionStorage.removeItem("adminLoggedIn");

    document.getElementById("dashboardPage").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}

// ==================================================
// FOOD IMAGE PREVIEW
// ==================================================

document.getElementById("foodImage").addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image.");
        this.value = "";
        return;
    }

    if (file.size > 8 * 1024 * 1024) {
        alert("Please select an image smaller than 8 MB.");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
        const image = new Image();

        image.onload = function () {
            const canvas = document.createElement("canvas");

            const maxWidth = 500;
            const maxHeight = 400;

            let width = image.width;
            let height = image.height;

            const scale = Math.min(
                maxWidth / width,
                maxHeight / height,
                1
            );

            width = Math.round(width * scale);
            height = Math.round(height * scale);

            canvas.width = width;
            canvas.height = height;

            canvas.getContext("2d").drawImage(
                image, 0, 0, width, height
            );

            selectedImageData = canvas.toDataURL(
                "image/jpeg", 0.65
            );

            removeExistingImage = false;

            showImagePreview(selectedImageData);
        };

        image.onerror = function () {
            alert("Unable to read this image.");
        };

        image.src = event.target.result;
    };

    reader.readAsDataURL(file);
});

function showImagePreview(imageSource) {
    const preview = document.getElementById("imagePreview");
    const message = document.getElementById("previewMessage");

    preview.src = imageSource;
    preview.style.display = "block";
    message.style.display = "none";
}

function clearImagePreview() {
    const preview = document.getElementById("imagePreview");
    const message = document.getElementById("previewMessage");

    preview.src = "";
    preview.style.display = "none";
    message.style.display = "block";
}

function removeSelectedImage() {
    selectedImageData = "";

    document.getElementById("foodImage").value = "";

    const id = document.getElementById("foodId").value;

    if (id) {
        removeExistingImage = true;
    }

    clearImagePreview();
}

// ==================================================
// DISPLAY FOOD ITEMS
// ==================================================

function displayAdminFoods() {
    const tableBody = document.getElementById("foodTableBody");
    const searchInput = document.getElementById("adminSearch");

    if (!tableBody) return;

    const search = searchInput.value.toLowerCase();

    const filteredFoods = foods.filter(food =>
        food.name.toLowerCase().includes(search) ||
        food.category.toLowerCase().includes(search)
    );

    document.getElementById("totalFoods").textContent = foods.length;

    if (filteredFoods.length === 0) {
        tableBody.innerHTML = `
            <tr><td colspan="6">No food items found.</td></tr>
        `;
        return;
    }

    tableBody.innerHTML = filteredFoods.map(food => {

        const image = food.image
            ? `<img class="admin-food-image" src="${food.image}" alt="Food">`
            : "No image";

        return `
            <tr>
                <td>${escapeHTML(food.id)}</td>
                <td>${image}</td>
                <td>${escapeHTML(food.name)}</td>
                <td>${escapeHTML(food.category)}</td>
                <td>₹${Number(food.price).toFixed(2)}</td>

                <td>
                    <button class="edit-btn"
                        onclick="editFood(${Number(food.id)})">
                        Edit
                    </button>

                    <button class="delete-btn"
                        onclick="deleteFood(${Number(food.id)})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    }).join("");
}

// ==================================================
// ADD OR UPDATE FOOD
// ==================================================

document.getElementById("foodForm").addEventListener(
    "submit",
    function(event) {
        event.preventDefault();

        const idValue = document.getElementById("foodId").value;
        const name = document.getElementById("foodName").value.trim();
        const category = document.getElementById("foodCategory").value;
        const price = Number(
            document.getElementById("foodPrice").value
        );

        if (
            !name ||
            !category ||
            !Number.isFinite(price) ||
            price <= 0
        ) {
            alert("Please enter valid food details.");
            return;
        }

        if (idValue) {
            const food = foods.find(
                item => Number(item.id) === Number(idValue)
            );

            if (!food) return;

            food.name = name;
            food.category = category;
            food.price = price;

            delete food.costPrice;

            if (selectedImageData) {
                food.image = selectedImageData;

            } else if (removeExistingImage) {
                delete food.image;
            }

            alert("Food item updated successfully!");

        } else {
            const newFood = {
                id: foods.length
                    ? Math.max(
                        ...foods.map(item => Number(item.id) || 0)
                    ) + 1
                    : 1,

                name,
                category,
                price
            };

            if (selectedImageData) {
                newFood.image = selectedImageData;
            }

            foods.push(newFood);

            alert("Food item added successfully!");
        }

        if (!saveFoods()) return;

        resetFoodForm();
        displayAdminFoods();
    }
);

// ==================================================
// EDIT FOOD
// ==================================================

function editFood(id) {
    const food = foods.find(
        item => Number(item.id) === Number(id)
    );

    if (!food) return;

    document.getElementById("foodId").value = food.id;
    document.getElementById("foodName").value = food.name;
    document.getElementById("foodCategory").value = food.category;
    document.getElementById("foodPrice").value = food.price;

    selectedImageData = "";
    removeExistingImage = false;

    document.getElementById("foodImage").value = "";

    if (food.image) {
        showImagePreview(food.image);
    } else {
        clearImagePreview();
    }

    document.getElementById("formTitle").textContent = "Edit Food Item";
    document.getElementById("saveButton").textContent = "Update Food Item";
    document.getElementById("cancelButton").style.display = "block";

    document.getElementById("foodForm").scrollIntoView({
        behavior: "smooth"
    });
}

// ==================================================
// DELETE FOOD
// ==================================================

function deleteFood(id) {
    const food = foods.find(
        item => Number(item.id) === Number(id)
    );

    if (!food) return;

    if (!confirm("Are you sure you want to delete " + food.name + "?")) {
        return;
    }

    foods = foods.filter(
        item => Number(item.id) !== Number(id)
    );

    if (!saveFoods()) return;

    displayAdminFoods();

    alert("Food item deleted successfully!");
}

// ==================================================
// RESET FOOD FORM
// ==================================================

function resetFoodForm() {
    document.getElementById("foodForm").reset();

    document.getElementById("foodId").value = "";

    document.getElementById("formTitle").textContent = "Add New Food Item";
    document.getElementById("saveButton").textContent = "Add Food Item";
    document.getElementById("cancelButton").style.display = "none";

    selectedImageData = "";
    removeExistingImage = false;

    clearImagePreview();
}

function cancelEdit() {
    resetFoodForm();
}

// ==================================================
// ORDER MANAGEMENT
// ==================================================

function displayAdminOrders() {
    const tableBody = document.getElementById("orderTableBody");

    if (!tableBody) return;

    loadOrders();

    const filter = document.getElementById("orderStatusFilter").value;

    const filteredOrders = orders.filter(order =>
        filter === "All" ||
        (order.status || "Pending") === filter
    );

    if (filteredOrders.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="9">No orders available.</td>
            </tr>
        `;

        updateDashboardStats();
        return;
    }

    tableBody.innerHTML = filteredOrders.map(order => {

        const itemsText = (order.items || []).map(item =>
            `${escapeHTML(item.name)} × ${Number(item.quantity)}`
        ).join("<br>");

        const status = order.status || "Pending";

        return `
            <tr>
                <td>${escapeHTML(order.id)}</td>

                <td>${escapeHTML(order.customerName)}</td>

                <td>${escapeHTML(order.customerPhone)}</td>

                <td>${itemsText}</td>

                <td>${escapeHTML(order.orderType)}</td>

                <td>₹${Number(order.total || 0).toFixed(2)}</td>

                <td>${escapeHTML(order.date || "")}</td>

                <td>
                    <select onchange="updateOrderStatus('${escapeHTML(order.id)}', this.value)">
                        <option value="Pending" ${status === "Pending" ? "selected" : ""}>Pending</option>
                        <option value="Preparing" ${status === "Preparing" ? "selected" : ""}>Preparing</option>
                        <option value="Completed" ${status === "Completed" ? "selected" : ""}>Completed</option>
                        <option value="Cancelled" ${status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                    </select>
                </td>

                <td>
                    <button onclick="viewOrderDetails('${escapeHTML(order.id)}')">
                        View Bill
                    </button>
                </td>
            </tr>
        `;

    }).join("");

    updateDashboardStats();
}

// ==================================================
// UPDATE ORDER STATUS
// ==================================================

function updateOrderStatus(orderId, newStatus) {
    const order = orders.find(
        item => String(item.id) === String(orderId)
    );

    if (!order) return;

    order.status = newStatus;

    if (!saveOrders()) return;

    displayAdminOrders();
    updateDashboardStats();

    alert("Order status updated to " + newStatus + "!");
}

// ==================================================
// VIEW ORDER BILL
// ==================================================

function viewOrderDetails(orderId) {
    const order = orders.find(
        item => String(item.id) === String(orderId)
    );

    if (!order) return;

    const items = (order.items || []).map(item => `
        ${escapeHTML(item.name)} × ${Number(item.quantity)}
        = ₹${(
            Number(item.price) * Number(item.quantity)
        ).toFixed(2)}
    `).join("\n");

    alert(
        "ORDER DETAILS\n\n" +
        "Order ID: " + order.id + "\n" +
        "Customer: " + order.customerName + "\n" +
        "Phone: " + order.customerPhone + "\n" +
        "Address: " + (order.customerAddress || "") + "\n" +
        "Order Type: " + order.orderType + "\n\n" +
        "FOOD ITEMS:\n" + items + "\n\n" +
        "Subtotal: ₹" + Number(order.subtotal || 0).toFixed(2) + "\n" +
        "GST: ₹" + Number(order.gst || 0).toFixed(2) + "\n" +
        "Total: ₹" + Number(order.total || 0).toFixed(2) + "\n\n" +
        "Status: " + (order.status || "Pending")
    );
}

// ==================================================
// SALES DASHBOARD
// ==================================================

function updateDashboardStats() {
    const totalOrders = orders.length;

    const pending = orders.filter(order =>
        (order.status || "Pending") === "Pending"
    ).length;

    const completed = orders.filter(order =>
        order.status === "Completed"
    ).length;

    // Total sales include completed orders only.
    const totalSales = orders
        .filter(order => order.status === "Completed")
        .reduce(
            (sum, order) => sum + Number(order.total || 0),
            0
        );

    document.getElementById("totalOrders").textContent =
        totalOrders;

    document.getElementById("pendingOrders").textContent =
        pending;

    document.getElementById("completedOrders").textContent =
        completed;

    document.getElementById("totalSales").textContent =
        totalSales.toFixed(2);
}

// ==================================================
// SAFE TEXT DISPLAY
// ==================================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(character) {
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

// ==================================================
// AUTOMATIC ORDER REFRESH
// ==================================================

window.addEventListener("storage", function(event) {

    if (
        event.key === ORDER_STORAGE_KEY ||
        event.key === MENU_STORAGE_KEY
    ) {
        loadFoods();
        loadOrders();

        displayAdminFoods();
        displayAdminOrders();
        updateDashboardStats();
    }
});

window.addEventListener("focus", function() {

    if (sessionStorage.getItem("adminLoggedIn") === "true") {
        loadFoods();
        loadOrders();

        displayAdminFoods();
        displayAdminOrders();
        updateDashboardStats();
    }
});

// ==================================================
// START
// ==================================================

loadFoods();
loadOrders();

if (sessionStorage.getItem("adminLoggedIn") === "true") {
    showDashboard();
}