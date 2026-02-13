# Complete step-by-step: Run the app and use Postman

Do these steps in order. Your server is already running (you see "Server running on port 3000" and "MongoDB connected"), so you can start from **Part 2** if you want. Otherwise start from **Part 1**.

---

## Part 1: Run the app (from scratch)

### Step 1: Open terminal and go to the project folder
```bash
cd /Users/macbookpro/Documents/CODE/INSIGHTFUL-TECH/User-Scoped_Resource_System
```

### Step 2: Install dependencies
```bash
npm install
```

### Step 3: Create `.env` file
```bash
cp .env.example .env
```
*(If you already did this, skip.)*

### Step 4: Start MongoDB
- If you use **local MongoDB**: make sure the MongoDB service is running (e.g. start it from System Preferences or run `mongod`).
- If you use **MongoDB Atlas**: put your Atlas connection string in `.env` as `MONGODB_URI`.

### Step 5: Start the server
```bash
npm start
```
You must see:
- `Server running on port 3000`
- `MongoDB connected`

**Keep this terminal open.** Do not close it while you use Postman.

If you see **"address already in use"**, use a different port:
```bash
PORT=3001 npm start
```
Then in Postman use `http://localhost:3001` instead of `http://localhost:3000`.

---

## Part 2: Open the app in the browser (optional)

1. Open your browser.
2. Go to: **http://localhost:3000**
3. You should see a page that says **"User-Scoped Todo API"** and a list of endpoints. That means the server is running. There is no full web app — you use **Postman** to call the API.

---

## Part 3: Use Postman to call the APIs

### Step 6: Import the Postman collection
1. Open **Postman** (install from [postman.com](https://www.postman.com/downloads/) if needed).
2. Click **Import** (top left or File → Import).
3. Click **Upload Files** and choose this file from your project:
   ```
   User-Scoped_Resource_System/postman/User-Scoped-Todo-API.postman_collection.json
   ```
4. Click **Import**. You should see the collection **"User-Scoped Todo API"** in the left sidebar.

### Step 7: Set base URL (only if your server is on port 3001)
- If you ran `PORT=3001 npm start`, you must set the base URL in Postman:
  1. Click the collection **"User-Scoped Todo API"**.
  2. Open the **Variables** tab.
  3. Set **CURRENT** value of `baseUrl` to: `http://localhost:3001`
  4. Click **Save**.
- If your server is on port 3000, leave `baseUrl` as `http://localhost:3000`.

### Step 8: Get a token (register or login)
1. In the collection, open **Auth** → **Register**.
2. Click **Body** and edit the JSON so it has your email and password, for example:
   ```json
   {
     "email": "alice@example.com",
     "password": "secret123",
     "name": "Alice"
   }
   ```
3. Click **Send**.
4. You should get **Status 201** and a JSON response with `user` and `token`.
5. **Copy the `token` value** (the long string inside quotes).

**OR** use **Login** instead:
1. Open **Auth** → **Login**.
2. Set the body to the same email and password you used when registering:
   ```json
   {
     "email": "alice@example.com",
     "password": "secret123"
   }
   ```
3. Click **Send**.
4. The collection will **automatically save** the token. You don’t need to copy it if you use Login.

**If you used Register (not Login):** you must save the token in the collection:
1. Click the collection **"User-Scoped Todo API"**.
2. Go to **Variables**.
3. In **CURRENT** value of `token`, paste your copied token.
4. Click **Save**.

### Step 9: Create a task
1. Open **Tasks** → **Create Task**.
2. The **Authorization** header is already set to `Bearer {{token}}` (uses the token you saved).
3. You can change the body if you want, for example:
   ```json
   {
     "title": "My first task",
     "description": "Learn the API",
     "isCompleted": false
   }
   ```
4. Click **Send**.
5. You should get **Status 201** and the created task in the response. The collection will automatically save this task’s `_id` for Update/Delete.

### Step 10: Get all your tasks
1. Open **Tasks** → **Get All Tasks**.
2. Click **Send**.
3. You should get **Status 200** and a JSON array of your tasks.

### Step 11: Update a task
1. Open **Tasks** → **Update Task**.
2. The URL uses `{{taskId}}` — it’s already set if you ran **Create Task** or **Get All Tasks** (first task’s id is saved).
3. Change the body to what you want, e.g.:
   ```json
   {
     "title": "Updated title",
     "isCompleted": true
   }
   ```
4. Click **Send**.
5. You should get **Status 200** and the updated task.

### Step 12: Delete a task
1. Open **Tasks** → **Delete Task**.
2. Click **Send** (it uses the saved `taskId`).
3. You should get **Status 204** (no body). The task is deleted.

---

## Quick order summary

| Step | In Postman | What you do |
|------|------------|-------------|
| 1 | Auth → **Login** (or Register) | Send; token is saved (or paste token in collection variables after Register) |
| 2 | Tasks → **Create Task** | Send; creates a task and saves its id |
| 3 | Tasks → **Get All Tasks** | Send; see your tasks |
| 4 | Tasks → **Update Task** | Send; update the task (optional) |
| 5 | Tasks → **Delete Task** | Send; delete the task (optional) |

---

## If something goes wrong

- **"Could not get response" / connection error**  
  Server is not running or wrong URL. Check the terminal for "Server running on port 3000" (or 3001). In Postman, check `baseUrl` (collection Variables).

- **401 Unauthorized on /tasks**  
  Token is missing or wrong. Run **Login** again and Send, or paste a fresh token into the collection variable `token`.

- **404 or 403 on PUT/DELETE /tasks/:id**  
  Wrong or missing `taskId`. Run **Get All Tasks**, copy one task’s `_id`, then in the collection Variables set `taskId` to that id and try again.

- **Browser shows "Cannot GET /"**  
  You’re on an old run. Restart the server (`Ctrl+C` in terminal, then `npm start` again) and refresh the browser — you should then see the welcome page at http://localhost:3000.
