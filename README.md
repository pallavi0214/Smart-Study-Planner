Smart Study Planner 📚

 Project Overview

Smart Study Planner is a web-based application designed to help students organize and manage their study schedules efficiently. It allows users to register, log in, add study tasks, update tasks, mark tasks as completed, and track their study progress.

The application provides a simple and user-friendly interface to make studying more organized and productive.

 Features

- User Registration and Login

- Secure Password Hashing

- JWT-Based Authentication

- Add New Study Tasks
- View All Study Tasks

- Edit Existing Tasks

- Delete Study Tasks

- Mark Tasks as Completed

- Filter Completed and Pending Tasks

- Dashboard with Study Statistics

- User-Specific Task Management

 Technologies Used

 Frontend

- HTML

- CSS

- JavaScript

-  Backend

 -  Node.js

-  Express.js

 Database

- MongoDB

- Mongoose


 Authentication and Security

- JSON Web Token (JWT)

- bcryptjs

 API Testing

- Postman

 Project Folder Structure

text
server/
│
├── config/
│   └── db.js
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── dashboard.html
│   ├── dashboard.js
│   ├── add-task.html
│   ├── add-task.js
│   ├── view-tasks.html
│   └── view-tasks.js
│
├── middleware/
│   └── authMiddleware.js
│
├── model/
│   ├── user.js
│   └── studyTask.js
│
├── routes/
│   ├── authRoutes.js
│   ├── studyRoutes.js
│   └── taskRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js

 Installation and Setup

 1. Clone the Repository

```bash

git clone https://github.com/pallavi0214/Smart-Study-Planner.git

```

### 2. Open the Project Folder

```bash

cd Smart-Study-Planner

```


### 3. Install Dependencies

```bash

npm install

```

### 4. Configure Environment Variables

Create a `.env` file in the server folder and add:

```env

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

```

Replace the placeholder values with your own MongoDB connection string and secret key.

### 5. Start the Backend Server

```bash
node server.js
```

The server runs on:

`http://localhost:5000`

### 6. Run the Frontend

Open the `frontend/index.html` file using VS Code Live Server.

API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login user |
| GET | /api/study/dashboard | Get dashboard data |
| POST | /api/tasks/add | Add a study task |
| GET | /api/tasks/all | View all tasks |
| GET | /api/tasks/:id | Get a specific task |
| PUT | /api/tasks/update/:id | Update a task |
| PUT | /api/tasks/complete/:id | Mark task completed |
| DELETE | /api/tasks/delete/:id | Delete a task |
| GET | /api/tasks/filter | Filter tasks |
| GET | /api/tasks/stats | Get task statistics |

Security Features


- Passwords are hashed using bcryptjs.

- JWT is used for user authentication.

- Protected routes require a valid authentication token.

- Users can access only their own study tasks.

- Environment variables are stored separately in `.env`.

- `.env` and `node_modules` are excluded using `.gitignore`.

 Future Enhancements


- Study reminders and notifications.

- Weekly and monthly study reports.

- Calendar-based study scheduling.

- Study progress visualization.

- Mobile-friendly interface.


Conclusion

Smart Study Planner helps students manage their academic activities in an organized way. It provides secure login, task management, and progress tracking features. This project helped me understand frontend development, backend development, database connectivity, REST APIs, and authentication.

 Developed By

**Pallavi Thiruveedhi**

GitHub: https://github.com/pallavi0214
