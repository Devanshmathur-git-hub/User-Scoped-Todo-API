# User-Scoped To-Do List (Node.js + Express + MongoDB)

A secure task management API where each user can only access and manage their own tasks.

## Structure (MVC)

```
src/
├── config/
│   └── db.js              # MongoDB connection
├── models/
│   ├── User.js
│   └── Task.js
├── controllers/
│   ├── authController.js
│   └── taskController.js
├── routes/
│   ├── authRoutes.js
│   └── taskRoutes.js
├── middleware/
│   ├── authMiddleware.js  # JWT verify, req.user
│   └── sanitizeTaskBody.js
└── index.js
```

## Step-by-step: Run the app

### 1. Install dependencies

```bash
npm install
```

### 2. Environment

Copy `.env.example` to `.env` and set:

- `PORT` – server port (default 3000)
- `MONGODB_URI` – MongoDB connection string (e.g. `mongodb://localhost:27017/user-scoped-todo`)
- `JWT_SECRET` – secret for signing JWTs (use a long random string in production)

```bash
cp .env.example .env
```

### 3. Start MongoDB

Ensure MongoDB is running locally (or use a cloud URI in `MONGODB_URI`).

### 4. Start the server

```bash
npm run dev
```

Or: `npm start`

### 5. Get a JWT (auth)

**Register:**

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com","password":"secret123","name":"You"}'
```

**Login:**

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com","password":"secret123"}'
```

Use the `token` from the response in the next steps.

### 6. Task API (all require `Authorization: Bearer <token>`)

- **Create:** `POST /tasks`  
  Body: `{ "title": "My task", "description": "Optional", "isCompleted": false }`  
  Owner is set from the JWT; `owner` in body is ignored.

- **List (yours only):** `GET /tasks`

- **Update (only if you own it):** `PUT /tasks/:id`  
  Body: `{ "title", "description", "isCompleted" }` (any subset)

- **Delete (only if you own it):** `DELETE /tasks/:id`

Example:

```bash
TOKEN="<paste-your-token>"

curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title":"Learn Node","description":"Finish the tutorial","isCompleted":false}'

curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/tasks
```

## Security & behavior

- **Auth:** `authMiddleware` verifies JWT, sets `req.user = { id: userId }`.
- **Owner:** Tasks are created with `owner: req.user.id`; client cannot set `owner` (stripped by `sanitizeTaskBody`).
- **Scoping:** `GET /tasks` returns only tasks where `owner` equals the authenticated user.
- **Update/Delete:** 404 if task not found; 403 if the task’s `owner` is not the authenticated user.

## Production notes

- Hash passwords (e.g. bcrypt) in `authController`; the current code stores plain text for simplicity.
- Use HTTPS and secure `JWT_SECRET`.
- Add rate limiting and request validation (e.g. express-validator) as needed.
