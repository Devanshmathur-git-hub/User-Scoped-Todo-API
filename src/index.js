require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const authRoutes = require('./routes/authRoutes');

connectDB();

const app = express();
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/', (req, res) => {
  res.send(`
    <h1>User-Scoped Todo API</h1>
    <p>Server is running. This app has no web UI — use <strong>Postman</strong> or <strong>curl</strong> to call the API.</p>
    <ul>
      <li><a href="/health">/health</a> — check server status</li>
      <li><strong>POST</strong> /auth/register — register</li>
      <li><strong>POST</strong> /auth/login — login (get token)</li>
      <li><strong>POST</strong> /tasks — create task (need token)</li>
      <li><strong>GET</strong> /tasks — list your tasks (need token)</li>
      <li><strong>PUT</strong> /tasks/:id — update task (need token)</li>
      <li><strong>DELETE</strong> /tasks/:id — delete task (need token)</li>
    </ul>
    <p>See <strong>POSTMAN-STEPS.md</strong> in the project for step-by-step Postman instructions.</p>
  `);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
