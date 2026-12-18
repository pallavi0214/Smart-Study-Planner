
async function loadStatistics() {
    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "index.html";
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/api/tasks/stats", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (response.ok) {
            document.getElementById("totalTasks").innerText = data.totalTasks;
            document.getElementById("completedTasks").innerText = data.completedTasks;
            document.getElementById("pendingTasks").innerText = data.pendingTasks;
        } else {
            alert(data.message);
        }

    } catch (error) {
        alert("Unable to load dashboard statistics");
    }
}

function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "index.html";
}

loadStatistics();
