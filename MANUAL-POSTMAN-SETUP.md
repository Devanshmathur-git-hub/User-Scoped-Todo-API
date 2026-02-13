# Manual Postman Setup (if import doesn't work)

If the collection import shows "empty", create the requests manually in Postman. Follow these steps:

---

## Step 1: Create a new collection

1. In Postman, click **New** → **Collection**.
2. Name it: **"User-Scoped Todo API"**.
3. Click the collection → **Variables** tab.
4. Add these variables:
   - `baseUrl` = `http://localhost:3000` (or `http://localhost:3001` if your server runs on 3001)
   - `token` = (leave empty for now)
   - `taskId` = (leave empty for now)
5. Click **Save**.

---

## Step 2: Create Auth requests

### Register Request
1. Right-click the collection → **Add Request**.
2. Name: **"Register"**.
3. Method: **POST**.
4. URL: `{{baseUrl}}/auth/register`
5. **Headers** tab:
   - `Content-Type` = `application/json`
6. **Body** tab → **raw** → **JSON**:
   ```json
   {
     "email": "you@example.com",
     "password": "secret123",
     "name": "Your Name"
   }
   ```
7. Click **Save**.

### Login Request
1. Right-click the collection → **Add Request**.
2. Name: **"Login"**.
3. Method: **POST**.
4. URL: `{{baseUrl}}/auth/login`
5. **Headers** tab:
   - `Content-Type` = `application/json`
6. **Body** tab → **raw** → **JSON**:
   ```json
   {
     "email": "you@example.com",
     "password": "secret123"
   }
   ```
7. **Tests** tab (to auto-save token):
   ```javascript
   var json = pm.response.json();
   if (json.token) {
     pm.collectionVariables.set('token', json.token);
     console.log('Token saved to collection variable');
   }
   ```
8. Click **Save**.

---

## Step 3: Create Task requests

### Create Task
1. Right-click the collection → **Add Request**.
2. Name: **"Create Task"**.
3. Method: **POST**.
4. URL: `{{baseUrl}}/tasks`
5. **Headers** tab:
   - `Content-Type` = `application/json`
   - `Authorization` = `Bearer {{token}}`
6. **Body** tab → **raw** → **JSON**:
   ```json
   {
     "title": "My first task",
     "description": "Optional description",
     "isCompleted": false
   }
   ```
7. **Tests** tab (to auto-save task id):
   ```javascript
   var json = pm.response.json();
   if (json._id) {
     pm.collectionVariables.set('taskId', json._id);
     console.log('taskId saved: ' + json._id);
   }
   ```
8. Click **Save**.

### Get All Tasks
1. Right-click the collection → **Add Request**.
2. Name: **"Get All Tasks"**.
3. Method: **GET**.
4. URL: `{{baseUrl}}/tasks`
5. **Headers** tab:
   - `Authorization` = `Bearer {{token}}`
6. **Tests** tab (to auto-save first task id):
   ```javascript
   var json = pm.response.json();
   if (Array.isArray(json) && json[0] && json[0]._id) {
     pm.collectionVariables.set('taskId', json[0]._id);
     console.log('taskId saved from list: ' + json[0]._id);
   }
   ```
7. Click **Save**.

### Update Task
1. Right-click the collection → **Add Request**.
2. Name: **"Update Task"**.
3. Method: **PUT**.
4. URL: `{{baseUrl}}/tasks/{{taskId}}`
5. **Headers** tab:
   - `Content-Type` = `application/json`
   - `Authorization` = `Bearer {{token}}`
6. **Body** tab → **raw** → **JSON**:
   ```json
   {
     "title": "Updated title",
     "description": "Updated description",
     "isCompleted": true
   }
   ```
7. Click **Save**.

### Delete Task
1. Right-click the collection → **Add Request**.
2. Name: **"Delete Task"**.
3. Method: **DELETE**.
4. URL: `{{baseUrl}}/tasks/{{taskId}}`
5. **Headers** tab:
   - `Authorization` = `Bearer {{token}}`
6. Click **Save**.

---

## Step 4: Use the requests

1. **Login** → Send (token is saved automatically).
2. **Create Task** → Send (task id is saved automatically).
3. **Get All Tasks** → Send (see your tasks).
4. **Update Task** → Send (updates the saved task).
5. **Delete Task** → Send (deletes the saved task).

---

## Alternative: Use curl commands

If Postman still doesn't work, use these curl commands in your terminal:

```bash
# Set your base URL
BASE_URL="http://localhost:3000"

# 1. Register
curl -X POST $BASE_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"secret123","name":"Alice"}'

# Copy the token from the response, then:
TOKEN="paste-your-token-here"

# 2. Create Task
curl -X POST $BASE_URL/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title":"My first task","description":"Learn API","isCompleted":false}'

# 3. Get All Tasks
curl -H "Authorization: Bearer $TOKEN" $BASE_URL/tasks

# 4. Update Task (replace TASK_ID with actual id from step 3)
curl -X PUT "$BASE_URL/tasks/TASK_ID" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"isCompleted":true}'

# 5. Delete Task (replace TASK_ID)
curl -X DELETE "$BASE_URL/tasks/TASK_ID" \
  -H "Authorization: Bearer $TOKEN"
```
