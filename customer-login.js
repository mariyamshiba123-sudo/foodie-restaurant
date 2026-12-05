// FOODIE RESTAURANT - CUSTOMER LOGIN SYSTEM

function showRegister() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
    document.getElementById("message").textContent = "";
}

function showLogin() {
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("message").textContent = "";
}


// CUSTOMER REGISTRATION
function registerCustomer() {

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const phone = document.getElementById("registerPhone").value.trim();
    const password = document.getElementById("registerPassword").value;

    const message = document.getElementById("message");

    if (!name || !email || !phone || !password) {
        message.style.color = "red";
        message.textContent = "Please fill in all fields.";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.style.color = "red";
        message.textContent = "Please enter a valid email address.";
        return;
    }

    if (!/^\d{10}$/.test(phone)) {
        message.style.color = "red";
        message.textContent = "Enter a valid 10-digit phone number.";
        return;
    }

    if (password.length < 6) {
        message.style.color = "red";
        message.textContent = "Password must contain at least 6 characters.";
        return;
    }

    let customers = JSON.parse(
        localStorage.getItem("restaurantCustomers") || "[]"
    );

    const existingCustomer = customers.find(
        customer => customer.email === email
    );

    if (existingCustomer) {
        message.style.color = "red";
        message.textContent = "This email is already registered.";
        return;
    }

    customers.push({
        name: name,
        email: email,
        phone: phone,
        password: password
    });

    localStorage.setItem(
        "restaurantCustomers",
        JSON.stringify(customers)
    );

    message.style.color = "green";
    message.textContent = "Registration successful! Please login.";

    document.getElementById("registerName").value = "";
    document.getElementById("registerEmail").value = "";
    document.getElementById("registerPhone").value = "";
    document.getElementById("registerPassword").value = "";

    setTimeout(showLogin, 1200);
}


// CUSTOMER LOGIN
function loginCustomer() {

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const message = document.getElementById("message");

    let customers = JSON.parse(
        localStorage.getItem("restaurantCustomers") || "[]"
    );

    const customer = customers.find(
        item => item.email === email && item.password === password
    );

    if (!customer) {
        message.style.color = "red";
        message.textContent = "Incorrect email or password.";
        return;
    }

    localStorage.setItem(
        "loggedInCustomer",
        JSON.stringify({
            name: customer.name,
            email: customer.email,
            phone: customer.phone
        })
    );

    message.style.color = "green";
    message.textContent = "Login successful!";

    const returnTo = sessionStorage.getItem("customerReturnTo");

    if (returnTo) {
        sessionStorage.removeItem("customerReturnTo");
        window.location.href = returnTo;
    } else {
        window.location.href = "index.html";
    }
}