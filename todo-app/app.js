// State management
let tasks = [];
let currentFilter = 'all';

// DOM elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const exportBtn = document.getElementById('exportBtn');
const importFile = document.getElementById('importFile');
const filterButtons = document.querySelectorAll('.filter-btn');
const historyList = document.getElementById('historyList');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    renderTasks();
    updateStats();
    renderHistory();
});

// Add task event listeners
addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Filter event listeners
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

// Export/Import event listeners
exportBtn.addEventListener('click', exportTasks);
importFile.addEventListener('change', importTasks);

// Task functions
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString(),
        completedAt: null
    };

    tasks.unshift(task);
    saveTasks();
    renderTasks();
    updateStats();
    taskInput.value = '';
    taskInput.focus();
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        task.completedAt = task.completed ? new Date().toISOString() : null;
        saveTasks();
        renderTasks();
        updateStats();
        if (task.completed) {
            renderHistory();
        }
    }
}

function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        renderTasks();
        updateStats();
        renderHistory();
    }
}

function renderTasks() {
    let filteredTasks = tasks;

    if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(t => t.completed);
    } else if (currentFilter === 'pending') {
        filteredTasks = tasks.filter(t => !t.completed);
    }

    if (filteredTasks.length === 0) {
        taskList.innerHTML = '<div class="empty-message">No tasks to display</div>';
        return;
    }

    taskList.innerHTML = filteredTasks.map(task => `
        <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
            <input
                type="checkbox"
                class="task-checkbox"
                ${task.completed ? 'checked' : ''}
                onchange="toggleTask(${task.id})"
            >
            <span class="task-text">${escapeHtml(task.text)}</span>
            <span class="task-date">${formatDate(task.createdAt)}</span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        </li>
    `).join('');
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    document.getElementById('totalTasks').textContent = total;
    document.getElementById('completedTasks').textContent = completed;
    document.getElementById('pendingTasks').textContent = pending;
    document.getElementById('completionRate').textContent = completionRate + '%';

    const progressFill = document.getElementById('progressFill');
    progressFill.style.width = completionRate + '%';
}

function renderHistory() {
    const completedTasks = tasks
        .filter(t => t.completed && t.completedAt)
        .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
        .slice(0, 10);

    if (completedTasks.length === 0) {
        historyList.innerHTML = '<div class="empty-message">No completed tasks yet</div>';
        return;
    }

    historyList.innerHTML = completedTasks.map(task => `
        <li class="history-item">
            <span class="task-name">${escapeHtml(task.text)}</span>
            <span class="completion-time">Completed ${formatDate(task.completedAt)}</span>
        </li>
    `).join('');
}

// Storage functions
function saveTasks() {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = localStorage.getItem('todoTasks');
    if (savedTasks) {
        try {
            tasks = JSON.parse(savedTasks);
        } catch (e) {
            console.error('Error loading tasks:', e);
            tasks = [];
        }
    }
}

// Import/Export functions
function exportTasks() {
    if (tasks.length === 0) {
        alert('No tasks to export!');
        return;
    }

    const dataStr = JSON.stringify(tasks, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    const timestamp = new Date().toISOString().split('T')[0];

    link.href = url;
    link.download = `todo-list-${timestamp}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    alert('Tasks exported successfully!');
}

function importTasks(event) {
    const file = event.target.files[0];

    if (!file) {
        return;
    }

    if (file.type !== 'application/json') {
        alert('Please select a valid JSON file!');
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {
        try {
            const importedTasks = JSON.parse(e.target.result);

            if (!Array.isArray(importedTasks)) {
                throw new Error('Invalid format: expected an array of tasks');
            }

            // Validate task structure
            const isValid = importedTasks.every(task =>
                task.hasOwnProperty('id') &&
                task.hasOwnProperty('text') &&
                task.hasOwnProperty('completed')
            );

            if (!isValid) {
                throw new Error('Invalid task structure');
            }

            // Merge with existing tasks or replace
            const action = confirm(
                'Do you want to merge with existing tasks?\n\n' +
                'OK = Merge (add imported tasks to current list)\n' +
                'Cancel = Replace (replace current list with imported tasks)'
            );

            if (action) {
                // Merge: add imported tasks with new IDs to avoid conflicts
                const mergedTasks = importedTasks.map(task => ({
                    ...task,
                    id: Date.now() + Math.random()
                }));
                tasks = [...tasks, ...mergedTasks];
            } else {
                // Replace
                tasks = importedTasks;
            }

            saveTasks();
            renderTasks();
            updateStats();
            renderHistory();

            alert(`Successfully imported ${importedTasks.length} tasks!`);
        } catch (error) {
            alert('Error importing tasks: ' + error.message);
            console.error('Import error:', error);
        }
    };

    reader.onerror = function() {
        alert('Error reading file!');
    };

    reader.readAsText(file);

    // Reset file input
    event.target.value = '';
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) {
        return 'Just now';
    } else if (diffMins < 60) {
        return `${diffMins} min${diffMins > 1 ? 's' : ''} ago`;
    } else if (diffHours < 24) {
        return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    } else if (diffDays < 7) {
        return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    } else {
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
        });
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
