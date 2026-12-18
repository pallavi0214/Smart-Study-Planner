
async function loadTasks() {
    const token = localStorage.getItem("token");
    const taskList = document.getElementById("taskList");

    if (!token) {
        window.location.href = "index.html";
        return;
    }

    try {
        const response = await fetch("https://smart-study-planner-api-yf5i.onrender.com/api/tasks/all", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (response.ok) {
            taskList.innerHTML = "";

            if (data.tasks.length === 0) {
                taskList.innerHTML = "<p>No study tasks found.</p>";
                return;
            }

            data.tasks.forEach(task => {
                const taskItem = document.createElement("div");

                taskItem.innerHTML = `
                    <h3>${task.subject}</h3>
                    <p>Topic: ${task.topic}</p>
                    <p>Date: ${new Date(task.date).toLocaleDateString()}</p>
                    <p>Status: ${task.completed ? "Completed" : "Pending"}</p>
                    <button onclick="markCompleted('${task._id}')">
                        Mark as Completed
                    </button>
                    <button onclick="deleteTask('${task._id}')">
                        Delete Task
                    </button>
                    <button onclick="editTask('${task._id}')">
                        Edit Task
                    </button>
                    <hr>
                `;

                taskList.appendChild(taskItem);
            });

        } else {
            taskList.innerText = data.message;
        }

    } catch (error) {
        taskList.innerText = "Unable to load study tasks";
    }
}

async function markCompleted(taskId) {
    const token = localStorage.getItem("token");

    try {
        const response = await fetch(
            `https://smart-study-planner-api-yf5i.onrender.com/api/tasks/complete/${taskId}`,
            {
                method: "PUT",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (response.ok) {
            alert("Task marked as completed!");
            loadTasks();
        } else {
            alert(data.message);
        }

    } catch (error) {
        alert("Unable to update task");
    }
}

async function deleteTask(taskId) {
    const token = localStorage.getItem("token");

    const confirmDelete = confirm("Are you sure you want to delete this task?");

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(
            `https://smart-study-planner-api-yf5i.onrender.com/api/tasks/delete/${taskId}`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (response.ok) {
            alert("Task deleted successfully!");
            loadTasks();
        } else {
            alert(data.message);
        }

    } catch (error) {
        alert("Unable to delete task");
    }
}

async function editTask(taskId) {
    const token = localStorage.getItem("token");

    const subject = prompt("Enter new subject:");
    if (subject === null || !subject.trim()) return;

    const topic = prompt("Enter new topic:");
    if (topic === null || !topic.trim()) return;

    const date = prompt("Enter new date (YYYY-MM-DD):");
    if (date === null || !date.trim()) return;

    try {
        const response = await fetch(
            `https://smart-study-planner-api-yf5i.onrender.com/api/tasks/update/${taskId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    subject: subject,
                    topic: topic,
                    date: date
                })
            }
        );

        const data = await response.json();

        if (response.ok) {
            alert("Task updated successfully!");
            loadTasks();
        } else {
            alert(data.message);
        }

    } catch (error) {
        alert("Unable to update task");
    }
}

loadTasks();
