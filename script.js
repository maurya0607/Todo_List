
const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todolist = document.getElementById("todo-list");
const clearAllBtn = document.getElementById("clear-all");

document.addEventListener("DOMContentLoaded", loadTodos);
addBtn.addEventListener("click", addTodo);
clearAllBtn.addEventListener("click", clearAllTodos);

function getTodos() {
    return JSON.parse(localStorage.getItem("todos")) || [];
}

function saveTodos(todos) {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos() {
    const todos = getTodos();
    todolist.innerHTML = "";
    todos.forEach(displayTodo);
}

function addTodo() {
    const text = todoInput.value.trim();
    if (!text) return alert("Enter a task!");

    const todos = getTodos();
    const newtodo = {
        id: Date.now(),
        text,
        completed: false
    };
    todos.push(newtodo);
    saveTodos(todos);

    displayTodo(newtodo);
    todoInput.value = "";
}

function displayTodo(todo) {
    const li = document.createElement("li");
    li.classList.add("todo-item");

    const span = document.createElement("span");
    span.textContent = todo.text;
    span.classList.add("todo-text");
    if (todo.completed) span.classList.add("completed");

    span.addEventListener("click", () => toggleComplete(todo.id));

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.classList.add("delete-btn");
    delBtn.addEventListener("click", () => deletetodo(todo.id));

    li.appendChild(span);
    li.appendChild(delBtn);
    todolist.appendChild(li);
}


function toggleComplete(id) {
    const todos = getTodos();
    const updated = todos.map(todo =>
        todo.id === id ? {
            ...todo,
            completed: !todo.completed
        } : todo
    );
    saveTodos(updated);
    loadTodos();
}

function deletetodo(id) {
    let todos = getTodos().filter(todo => todo.id !== id);
    saveTodos(todos);
    loadTodos();
}

function clearAllTodos() {
    if (confirm("clear all tasks?")) {
        localStorage.removeItem("todos");
        todolist.innerHTML = "";
    }
}





//******************************************************************************************************************* */
/*
const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const clearAllBtn = document.getElementById("clear-all");

document.addEventListener("DOMContentLoaded", loadTodos);
addBtn.addEventListener("click", addTodo);
clearAllBtn.addEventListener("click", clearAllTodos);

// ✅ Get Todos from localStorage
function getTodos() {
  return JSON.parse(localStorage.getItem("todos")) || [];
}

// ✅ Save Todos to localStorage
function saveTodos(todos) {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// ✅ Load Todos on Page Load
function loadTodos() {
  const todos = getTodos();
  todoList.innerHTML = "";
  todos.forEach(displayTodo);
}

// ✅ Add New Todo
function addTodo() {
  const text = todoInput.value.trim(); // ✅ fixed
  if (!text) return alert("Enter a task!");

  const todos = getTodos();
  const newTodo = { id: Date.now(), text, completed: false };
  todos.push(newTodo);
  saveTodos(todos);

  displayTodo(newTodo);
  todoInput.value = "";
}

// ✅ Display a Todo Item
function displayTodo(todo) {
  const li = document.createElement("li");
  li.classList.add("todo-item");

  const span = document.createElement("span");
  span.textContent = todo.text;
  span.classList.add("todo-text");
  if (todo.completed) span.classList.add("completed");

  span.addEventListener("click", () => toggleComplete(todo.id));

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.classList.add("delete-btn");
  delBtn.addEventListener("click", () => deleteTodo(todo.id));

  li.appendChild(span);
  li.appendChild(delBtn);
  todoList.appendChild(li);
}

// ✅ Toggle Complete / Incomplete
function toggleComplete(id) {
  const todos = getTodos().map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos(todos);
  loadTodos();
}

// ✅ Delete Todo
function deleteTodo(id) {
  const todos = getTodos().filter(todo => todo.id !== id);
  saveTodos(todos);
  loadTodos();
}

// ✅ Clear All Todos
function clearAllTodos() {
  if (confirm("Clear all tasks?")) {
    localStorage.removeItem("todos");
    todoList.innerHTML = "";
  }
}
*/