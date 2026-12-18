
async function addTask() {
    const subject = document.getElementById("subject").value;
    const topic = document.getElementById("topic").value;
    const date = document.getElementById("date").value;
    const message = document.getElementById("message");

    const token = localStorage.getItem("token");

    if (!subject || !topic || !date) {
        message.innerText = "Please fill in all fields";
        message.style.color = "red";
        return;
    }

    try {
        const response = await fetch("https://smart-study-planner-api-yf5i.onrender.com/api/tasks/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                subject: subject,
                topic: topic,
                date: date
            })
        });

        const data = await response.json();

        if (response.ok) {
            message.innerText = "Study task added successfully!";
            message.style.color = "green";

            document.getElementById("subject").value = "";
            document.getElementById("topic").value = "";
            document.getElementById("date").value = "";
        } else {
            message.innerText = data.message;
            message.style.color = "red";
        }

    } catch (error) {
        message.innerText = "Unable to connect to server";
        message.style.color = "red";
    }
}

function goToDashboard() {
    window.location.href = "dashboard.html";
}
