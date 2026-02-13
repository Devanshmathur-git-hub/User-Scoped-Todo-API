# Using Postman with this API

## Step 1: Import the collection

1. Open **Postman**.
2. Click **Import** (or File → Import).
3. Choose **File** and select:
   - `User-Scoped-Todo-API.postman_collection.json`
4. The collection **"User-Scoped Todo API"** will appear in your sidebar.

## Step 2: Set the base URL (if needed)

- Default is `http://localhost:3000`.
- If your server runs on another port (e.g. 3001), edit the collection:
  - Click the collection → **Variables** → set `baseUrl` to `http://localhost:3001` → **Save**.

## Step 3: Get a token (Auth)

1. Open **Auth** → **Register** or **Auth** → **Login**.
2. In the body, set your `email` and `password` (e.g. match the examples).
3. Click **Send**.
4. **Login** automatically saves the returned `token` into the collection.  
   If you used **Register**, copy the `token` from the response, then:  
   Collection → **Variables** → paste into `token` → **Save**.

## Step 4: Call the task APIs

- **Create Task** – Send. The new task’s `_id` is saved so Update/Delete can use it.
- **Get All Tasks** – Send. If the list is not empty, the first task’s `_id` is saved as `taskId`.
- **Update Task** – Send (uses saved `taskId`). Change the body to edit title/description/isCompleted.
- **Delete Task** – Send (uses saved `taskId`).

To update or delete a different task: copy its `_id` from **Get All Tasks**, then set the collection variable `taskId` to that value and send **Update Task** or **Delete Task**.

## Summary

| Order | Request       | What it does                          |
|-------|---------------|----------------------------------------|
| 1     | Login (or Register) | Gets and stores your JWT token   |
| 2     | Create Task   | Creates a task, saves its id           |
| 3     | Get All Tasks | Lists your tasks, saves first id       |
| 4     | Update Task   | Updates the task in `taskId`           |
| 5     | Delete Task   | Deletes the task in `taskId`           |

All task requests use the stored `token`; no need to paste it each time.
