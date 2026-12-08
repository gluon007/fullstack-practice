const form = document.getElementById('taskForm');
const input = document.getElementById('taskInput');
const tableBody = document.getElementById('taskTableBody');

async function loadTasks() {
    const response = await fetch('/tasks');
    const tasks = await response.json();

    tableBody.innerHTML = '';

    tasks.forEach(task => {
        const tr = document.createElement('tr');

        const titleId = document.createElement('td');
        titleId.textContent = task.title;

        const actionTd = document.createElement('td');

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', () => editTask(task.id, task.title));
        
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => deleteTask(task.id));

        actionTd.appendChild(editBtn);
        actionTd.appendChild(deleteBtn);

        tr.appendChild(titleId);
        tr.appendChild(actionTd);
        tableBody.appendChild(tr);

    });
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    await fetch('/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: input.value })
    });
    input.value = '';
    loadTasks();
});

// this is the edit task code
async function editTask(id, oldTitle) {
    const newTitle = prompt('Edit task title:', oldTitle);
    if (!newTitle || newTitle.trim() === '')return;

    await fetch(`/tasks/${id}`,{
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({title: newTitle})
    });
    loadTasks();
}

// this is the delete task code
async function deleteTask(id) {
    await fetch(`/tasks/${id}`, {
        method: 'DELETE'
    });
    loadTasks();
}

loadTasks();