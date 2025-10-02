const taskList = document.getElementById('taskList');
const addTaskBtn = document.getElementById('addTaskBtn');

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem('studyTasks')) || [];
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const card = document.createElement('div');
    card.className = `task-card ${task.completed ? 'completed' : ''}`;
    card.innerHTML = `
      <h3>${task.title}</h3>
      <p>Due: ${task.date}</p>
      <button onclick="toggleComplete(${index})">✔️</button>
      <button onclick="deleteTask(${index})">🗑️</button>
    `;
    taskList.appendChild(card);
  });
}

function addTask() {
  const title = document.getElementById('taskTitle').value;
  const date = document.getElementById('taskDate').value;
  if (!title || !date) return alert('Please fill out both fields.');

  const tasks = JSON.parse(localStorage.getItem('studyTasks')) || [];
  tasks.push({ title, date, completed: false });
  localStorage.setItem('studyTasks', JSON.stringify(tasks));
  loadTasks();
}

function toggleComplete(index) {
  const tasks = JSON.parse(localStorage.getItem('studyTasks'));
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem('studyTasks', JSON.stringify(tasks));
  loadTasks();
}

function deleteTask(index) {
  const tasks = JSON.parse(localStorage.getItem('studyTasks'));
  tasks.splice(index, 1);
  localStorage.setItem('studyTasks', JSON.stringify(tasks));
  loadTasks();
}

addTaskBtn.addEventListener('click', addTask);
window.onload = loadTasks;