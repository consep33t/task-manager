const darkModeToggle = document.getElementById('darkModeToggle');

// Load saved preference
if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark-mode');
    darkModeToggle.classList.add('active');
}

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    darkModeToggle.classList.toggle('active');
    
    // Save preference
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
    } else {
        localStorage.setItem('darkMode', 'disabled');
    }
});

const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

function addTask() {
    if (taskInput.value.trim() === '') return;
    
    const li = document.createElement('li');
    li.className = 'task-item';
    li.innerHTML = `
        <span onclick="this.parentElement.classList.toggle('completed')">${taskInput.value}</span>
        <button class="delete-btn" onclick="this.parentElement.remove()">Delete</button>
    `;
    taskList.appendChild(li);
    taskInput.value = '';
}

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});