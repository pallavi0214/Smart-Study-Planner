
function showLogin() {
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("message").innerText = "";
}

function showRegister() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
    document.getElementById("message").innerText = "";
}

async function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("message");

    if (!email || !password) {
        message.innerText = "Please fill in all fields";
        message.style.color = "red";
        return;
    }

    try {
        const response = await fetch("https://smart-study-planner-api-yf5i.onrender.com/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            window.location.href = "dashboard.html";
        } else {
            message.innerText = data.message;
            message.style.color = "red";
        }
    } catch (error) {
        message.innerText = "Unable to connect to server";
        message.style.color = "red";
    }
}

async function register() {
    const name = document.getElementById("registerName").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;
    const message = document.getElementById("message");

    if (!name || !email || !password) {
        message.innerText = "Please fill in all fields";
        message.style.color = "red";
        return;
    }

    try {
        const response = await fetch("https://smart-study-planner-api-yf5i.onrender.com/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (response.ok) {
            message.innerText = "Registration successful! Please login.";
            message.style.color = "green";

            document.getElementById("registerName").value = "";
            document.getElementById("registerEmail").value = "";
            document.getElementById("registerPassword").value = "";

            showLogin();
            message.innerText = "Registration successful! Please login.";
            message.style.color = "green";
        } else {
            message.innerText = data.message;
            message.style.color = "red";
        }
    } catch (error) {
        message.innerText = "Unable to connect to server";
        message.style.color = "red";
    }
}
