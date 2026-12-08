const express = require('express');
const Database = require('better-sqlite3');

const app = express();
const db = new Database('todo.db');

app.use(express.static('public'));
app.use(express.json());

db.exec('CREATE TABLE IF NOT EXISTS tasks(id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL)');

app.get('/tasks', (req,res) => {
    const allTasks = db.prepare('SELECT * FROM tasks').all();
    res.json(allTasks);
});

app.post('/tasks', (req, res) => {
    const { title } = req.body;
    db.prepare('INSERT INTO tasks (title) VALUES (?)').run(title);
    res.sendStatus(201);
});

app.put('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const { title } = req.body;
    db.prepare('UPDATE tasks SET title = ? WHERE id = ?').run(title, id);
    res.sendStatus(200);
});

app.delete('/tasks/:id', (req, res) => {
    const { id } = req.params;
    db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
    res.sendStatus(200);
}); 

app.listen(3000, () => {
    console.log('success http://localhost:3000');
})