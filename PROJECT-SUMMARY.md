# Project Summary: User-Scoped Todo List API

## What I Built

A secure **Task Management API** using **Node.js, Express, and MongoDB** where each user can only see and manage their own tasks. No user can access another user's tasks.

---

## Key Features

1. **User Authentication** - Users register/login and get a JWT token
2. **Task CRUD Operations** - Create, Read, Update, Delete tasks
3. **User Isolation** - Each user only sees their own tasks
4. **Security** - Authorization checks prevent users from accessing others' tasks

---

## Project Structure (MVC Pattern)

```
src/
├── models/
│   ├── User.js          # User database schema
│   └── Task.js          # Task schema (with owner reference)
├── controllers/
│   ├── authController.js    # Register/Login logic
│   └── taskController.js    # CRUD operations for tasks
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   └── taskRoutes.js        # Task endpoints
├── middleware/
│   ├── authMiddleware.js       # Verifies JWT token
│   └── sanitizeTaskBody.js     # Prevents owner manipulation
└── config/
    └── db.js              # MongoDB connection
```

---

## How It Works

### 1. **Authentication Flow**
- User registers → gets a JWT token
- User logs in → gets a JWT token
- Token is sent in `Authorization: Bearer <token>` header for all task requests

### 2. **Task Operations**
- **Create Task**: Owner is automatically set from the JWT (user cannot set it manually)
- **Get Tasks**: Returns only tasks where `owner` matches the authenticated user
- **Update Task**: Checks if user owns the task before allowing update (403 if not owner)
- **Delete Task**: Checks if user owns the task before allowing delete (403 if not owner)

### 3. **Security Measures**
- JWT verification on all task routes
- Owner field is stripped from request body (user cannot change it)
- 404 error if task doesn't exist
- 403 error if user tries to access/edit someone else's task

---

## API Endpoints

### Auth
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login and get token

### Tasks (all require JWT token)
- `POST /tasks` - Create a task
- `GET /tasks` - Get all user's tasks
- `PUT /tasks/:id` - Update a task (only if owner)
- `DELETE /tasks/:id` - Delete a task (only if owner)

---

## Database Schema

### User Model
- `email` (unique)
- `password`
- `name`

### Task Model
- `title` (required)
- `description`
- `isCompleted` (boolean, default: false)
- `owner` (references User, required, set automatically)

---

## What I Learned/Demonstrated

1. **MVC Architecture** - Separated models, controllers, and routes
2. **JWT Authentication** - Token-based auth system
3. **Authorization** - User-scoped resources with ownership checks
4. **Security Best Practices** - Preventing client-side manipulation of owner field
5. **Error Handling** - Proper 404/403 responses
6. **RESTful API Design** - Standard HTTP methods and status codes

---

## Testing

- Used **Postman** to test all endpoints
- Verified user isolation (User A cannot see User B's tasks)
- Tested authorization (403 when trying to update/delete others' tasks)
- Tested error cases (404 for non-existent tasks)

---

## Technologies Used

- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database (via Mongoose)
- **JWT (jsonwebtoken)** - Authentication
- **dotenv** - Environment variables

---

## How to Run

1. Install dependencies: `npm install`
2. Set up `.env` file with MongoDB URI and JWT secret
3. Start MongoDB
4. Run server: `npm start`
5. Test with Postman or curl

---

## Key Achievement

Built a **production-ready API** with proper authentication, authorization, and user data isolation. Each user's tasks are completely private and secure.
