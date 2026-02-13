document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');

    // Load tasks from localStorage (Bonus feature for "Real World" feel)
    let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];

    function saveTasks() {
        localStorage.setItem('myTasks', JSON.stringify(tasks));
    }

    function renderTasks() {
        todoList.innerHTML = '';
        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = 'todo-item';
            
            // Edit Mode Check
            if (task.isEditing) {
                li.innerHTML = `
                    <div class="todo-content">
                        <input type="text" id="edit-input-${index}" value="${task.text}">
                    </div>
                    <button class="action-btn edit" onclick="saveEdit(${index})" aria-label="Save">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </button>
                `;
            } else {
                li.innerHTML = `
                    <div class="todo-content ${task.completed ? 'completed' : ''}" onclick="toggleComplete(${index})">
                        ${task.text}
                    </div>
                    <button class="action-btn edit" onclick="enableEdit(${index})" aria-label="Edit">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                    </button>
                    <button class="action-btn delete" onclick="deleteTask(${index})" aria-label="Delete">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                `;
            }
            todoList.appendChild(li);
        });
    }

    function addTask() {
        const text = todoInput.value.trim();
        if (text) {
            tasks.push({ text, completed: false, isEditing: false });
            todoInput.value = '';
            saveTasks();
            renderTasks();
        }
    }

    window.deleteTask = (index) => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    };

    window.enableEdit = (index) => {
        tasks[index].isEditing = true;
        renderTasks();
        // Focus the input
        setTimeout(() => {
            const input = document.getElementById(`edit-input-${index}`);
            if (input) {
                input.focus();
                input.setSelectionRange(input.value.length, input.value.length);
                
                // Add enter key listener for the edit input
                input.addEventListener('keypress', function (e) {
                    if (e.key === 'Enter') {
                        saveEdit(index);
                    }
                });
            }
        }, 0);
    };

    window.saveEdit = (index) => {
        const input = document.getElementById(`edit-input-${index}`);
        if (input) {
            const newText = input.value.trim();
            if (newText) {
                tasks[index].text = newText;
                tasks[index].isEditing = false;
                saveTasks();
                renderTasks();
            }
        }
    };

    window.toggleComplete = (index) => {
        if (!tasks[index].isEditing) {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        }
    }

    addBtn.addEventListener('click', addTask);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });

    // Initial render
    renderTasks();
});
