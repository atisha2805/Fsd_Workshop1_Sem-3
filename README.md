# Fsd_Workshop1_Sem-3
This repository contains the assignments and practical experiments completed as part of the **Full Stack Development (FSD) Workshop – Semester 3** at ABES Engineering College.
The work focuses on understanding JavaScript, Node.js, Express.js, MongoDB, backend development, API creation, and database operations through hands-on implementation.

## Technologies & Tools Used

- **JavaScript** – Programming language
- **Node.js** – JavaScript runtime environment
- **Express.js** – Backend web framework
- **MongoDB** – NoSQL database
- **Mongoose** – MongoDB object modeling tool
- **GraphQL** – API query language
- **HTML & CSS** – Web development
- **Git & GitHub** – Version control
- **VS Code** – Code editor

---

# Assignments

### Assignment 1: Quiz Challenge

Developed a quiz challenge to practice programming concepts and improve logical thinking and problem-solving skills.

### Assignment 2: Event-Driven Programming using Node.js EventEmitter

Implemented event-driven programming using Node.js's built-in `EventEmitter` module.

**Events implemented:**
- **Login:** Displays a successful login message with the user's name.
- **Assignment:** Displays an assignment submission confirmation.
- **Logout:** Displays a logout confirmation with the user's name.
- **Exit:** Displays an application exit message.

This assignment demonstrates how custom events can be created, registered, and triggered using `on()` and `emit()` methods.

### Assignment 3: Building a REST API using Express.js with CRUD Operations

Created a basic REST API using Express.js to manage student records.

**Operations implemented:**

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/students` | Retrieve all student records |
| POST | `/students` | Add a new student |
| PUT | `/students/:id` | Update student details by ID |
| DELETE | `/students/:id` | Delete a student by ID |

The application uses an in-memory array to store student records and demonstrates basic API routing, request handling, and CRUD operations.

---

# Experiments

### Experiment 1: Event Handling and Event Loop in Node.js

- Created a custom EventEmitter to trigger `greet` and `exit` events.
- Simulated DOM-like event handling in Node.js using events.
- Visualized the event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

### Experiment 2: File System Operations using fs Module

Performed CRUD operations on files using the built-in Node.js File System (`fs`) module.

- Create files
- Read file contents
- Update file contents
- Delete files

### Experiment 3: Creating an HTTP Server using Node.js

- Created a basic HTTP server using `http.createServer()`.
- Responded with a "Hello World" message.
- Returned appropriate HTTP headers and status codes.

### Experiment 4: Creating a Basic GraphQL API

- Set up a basic GraphQL API using Express and GraphQL.
- Configured the API to handle GraphQL queries.

### Experiment 5: HTTP Methods and Routing in Node.js

Created routes to handle different HTTP methods in Node.js.

- GET
- POST
- PUT
- DELETE

### Experiment 6: Express.js Server with Multiple Routes

Created a simple Express.js server to serve separate HTML files using the `fs` module.

**Routes implemented:**
- `/` – Home page
- `/about` – About page
- `/contact` – Contact page

### Experiment 7: MongoDB Database and Collection Setup

- Set up MongoDB locally or using MongoDB Atlas.
- Created a database named `studentDB`.
- Created a collection named `students`.

### Experiment 8: CRUD Operations in MongoDB

Performed CRUD operations on the `studentDB.students` collection.

- Inserted five student records.
- Retrieved students whose age is greater than 20.
- Updated a student's age using the `$set` operator.
- Deleted a student record.

### Experiment 9: REST API using Express.js and MongoDB

Developed a REST API using Express.js and MongoDB to manage student records.

**API endpoints implemented:**

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Add a new student |
| GET | `/students` | Retrieve all students |
| PUT | `/students/:id` | Update a student by ID |
| DELETE | `/students/:id` | Delete a student by ID |

### Experiment 10: GitHub Repository Management

Uploaded the MongoDB and Express.js project to GitHub.

- Organized the project using a proper folder structure.
- Created and maintained a `README.md` file.
- Configured `.gitignore` to exclude unnecessary files.
- Used Git commands to track changes and push the project to GitHub.

---

## Key Learnings

Through these assignments and experiments, I gained practical experience in:

- JavaScript programming and event-driven architecture.
- Node.js modules and asynchronous programming.
- Event handling and the Node.js event loop.
- File handling using the `fs` module.
- Creating HTTP servers and handling requests.
- Express.js routing and middleware.
- REST API development and CRUD operations.
- GraphQL API fundamentals.
- MongoDB database and collection management.
- Connecting MongoDB with Node.js using Mongoose.
- Version control and project management using Git and GitHub.

---

## How to Run the Projects

1. Clone the repository:

   ```bash
   git clone https://github.com/atisha2805/Fsd_Workshop1_Sem-3.git
   ```

2. Navigate to the repository:

   ```bash
   cd Fsd_Workshop1_Sem-3
   ```

3. Open the required Assignment or Experiment folder.

4. Install the required dependencies:

   ```bash
   npm install
   ```

5. Run the JavaScript file:

   ```bash
   node filename.js
   ```

**Note:** Some experiments require additional setup, such as a running MongoDB instance or specific dependencies. Follow the requirements of the respective experiment.

---

## Author

**Atisha Baranwal**

B.Tech – Computer Science and Engineering (Data Science)  
ABES Engineering College

GitHub: [@atisha2805](https://github.com/atisha2805)

---

*This repository is maintained as part of the Full Stack Development Workshop – Semester 3.*
