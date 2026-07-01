
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';

const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const filterButtons = document.querySelectorAll('.filter-btn');

function saveToLocalStorage() {
  localStorage.setItem('todos', JSON.stringify(todos));
}


function renderTodos() {
  todoList.innerHTML = '';

  const filteredTodos = todos.filter(todo => {
    if (currentFilter === 'active') return !todo.completed;
    if (currentFilter === 'completed') return todo.completed;
    return true; // 'all'
  });

  filteredTodos.forEach(todo => {
    const li = document.createElement('li');
    li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
    li.style.cssText = "display: flex; align-items: center; justify-content: space-between; padding: 0.75rem; background-color: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: 4px;";
    li.setAttribute('data-id', todo.id);

    li.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.75rem; flex-grow: 1;">
        <input type="checkbox" class="toggle-checkbox" ${todo.completed ? 'checked' : ''} aria-label="Mark task as complete">
        <span class="todo-text" style="${todo.completed ? 'text-decoration: line-through; color: var(--text-muted);' : ''}">${todo.text}</span>
      </div>
      <div style="display: flex; gap: 0.5rem;">
        <button class="edit-btn" style="padding: 0.25rem 0.5rem; background-color: var(--text-muted); font-size: 0.85rem;" aria-label="Edit task">Edit</button>
        <button class="delete-btn" style="padding: 0.25rem 0.5rem; background-color: #dc3545;" aria-label="Delete task">Delete</button>
      </div>
    `;
    
    todoList.appendChild(li);
  });
}



todoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const taskText = todoInput.value.trim();
  if (!taskText) return;

  const newTodo = {
    id: Date.now().toString(),
    text: taskText,
    completed: false
  };

  todos.push(newTodo);
  saveToLocalStorage();
  renderTodos();
  todoInput.value = '';
});

todoList.addEventListener('click', (e) => {
  const target = e.target;
  const todoItem = target.closest('.todo-item');
  if (!todoItem) return;
  const id = todoItem.getAttribute('data-id');

  if (target.classList.contains('toggle-checkbox')) {
    todos = todos.map(todo => todo.id === id ? { ...todo, completed: target.checked } : todo);
    saveToLocalStorage();
    renderTodos();
  }

  if (target.classList.contains('delete-btn')) {
    todos = todos.filter(todo => todo.id !== id);
    saveToLocalStorage();
    renderTodos();
  }

  
  if (target.classList.contains('edit-btn')) {
    const todoSpan = todoItem.querySelector('.todo-text');
    const originalText = todoSpan.textContent;
    const newText = prompt('Update your task description:', originalText);
    
    if (newText !== null && newText.trim() !== '') {
      todos = todos.map(todo => todo.id === id ? { ...todo, text: newText.trim() } : todo);
      saveToLocalStorage();
      renderTodos();
    }
  }
});


filterButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    currentFilter = e.target.getAttribute('data-filter');
    renderTodos();
  });
});

// Initial Render on page boot
renderTodos();