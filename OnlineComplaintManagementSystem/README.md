# 🛡️ Online Complaint Management System

A full-stack Complaint Management System built using **Spring Boot** and **React**. The application allows users to register, log in, submit complaints, track complaint status, and communicate through comments. Administrators can manage complaints by assigning them, updating statuses, and viewing all submitted complaints.

---

## 🚀 Features

### 👤 User Features
- User Registration
- User Login
- Token-based Authentication (`X-Auth`)
- Create New Complaint
- View Own Complaints
- View Complaint Details
- Add Comments to Complaints

### 👨‍💼 Admin Features
- View All Complaints
- Search Complaints
- Assign Complaints to Admins
- Update Complaint Status
- Manage Complaint Workflow

---

## 📌 Complaint Workflow

```
OPEN
   │
   ▼
IN_PROGRESS
   │
   ▼
RESOLVED
   │
   ▼
CLOSED
```

---

## 🛠️ Tech Stack

### Backend
- Java 21
- Spring Boot 3
- Spring Web
- Spring Validation
- Maven
- ConcurrentHashMap (In-Memory Storage)

### Frontend
- React
- TypeScript
- Vite

### Tools
- VS Code
- Git
- GitHub
- Postman

---

## 📂 Project Structure

```
OnlineComplaintManagementSystem
│
├── ComplaintApp                 # Spring Boot Backend
│   ├── src
│   ├── pom.xml
│   └── target
│
├── src                          # React Frontend
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── package.json
├── vite.config.ts
└── README.md
```


---

## 🔑 Authentication

The application uses a simple token-based authentication system.

After successful login, users receive a token.

Example Request Header

```
X-Auth: your_generated_token
```

---

## 📡 REST APIs

### Authentication

| Method | Endpoint |
|---------|----------|
| POST | /auth/register |
| POST | /auth/login |

### User APIs

| Method | Endpoint |
|---------|----------|
| POST | /complaints |
| GET | /complaints |
| GET | /complaints/{id} |
| POST | /complaints/{id}/comments |

### Admin APIs

| Method | Endpoint |
|---------|----------|
| GET | /admin/complaints |
| PUT | /admin/complaints/{id}/assign |
| PUT | /admin/complaints/{id}/status |

---

## 📝 Complaint Categories

- Technical
- Network
- Electrical
- Hostel
- Library
- Other

---

## 🚨 Priority Levels

- Low
- Medium
- High
- Urgent

---

## 📊 Complaint Status

- OPEN
- IN_PROGRESS
- RESOLVED
- CLOSED

---

## ⚙️ How to Run the Backend

Navigate to the backend directory:

```bash
cd ComplaintApp
```

Run the application:

```bash
./mvnw spring-boot:run
```

Or on Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend runs at:

```
http://localhost:8080
```

---

## ⚙️ How to Run the Frontend

Navigate to the project root:

```bash
npm install
```

Run:

```bash
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## 🧪 API Testing

Use **Postman** to test the REST APIs.

Workflow:

1. Register User
2. Login
3. Copy Authentication Token
4. Add `X-Auth` Header
5. Create Complaint
6. View Complaints
7. Add Comment
8. Assign Complaint (Admin)
9. Update Status

---

## 💡 Future Enhancements

- MySQL/PostgreSQL Integration
- Spring Security + JWT Authentication
- Email Notifications
- File Attachments
- Dashboard & Analytics
- Role-Based Access Control (RBAC)
- Docker Support
- Cloud Deployment (Render/Railway/AWS)

---

## 📚 Learning Outcomes

This project demonstrates:

- Spring Boot REST APIs
- MVC Architecture
- Layered Architecture
- Authentication & Authorization
- DTO Pattern
- Exception Handling
- Validation
- Java Collections
- In-Memory Data Storage
- React Integration
- API Testing
- Git & GitHub

---

## 👩‍💻 Author

**Srijita Mukherjee**

B.Tech – Computer Science & Engineering

Guru Nanak Institute of Technology

