function loadTodos() {
  return JSON.parse(localStorage.getItem("todos")) || [];
}

function saveTodos(todos) {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function addTodo() {
  const input = document.querySelector(".task-input");
  const text = input.value.trim();

  if (text === "") return;

  const todos = loadTodos();

  const newTodo = {
    id: Date.now(),
    text: text,
    completed: false,
  };

  todos.push(newTodo);
  saveTodos(todos);

  Toastify({
    text: "Task added successfully!",
    duration: 1000,
    close: true,
    gravity: "top", 
    position: "right",
    backgroundColor: "linear-gradient(to right, #00b09b, #96c93d)"
  }).showToast();

  input.value = "";
  displayTodos();
}

function toggleTodo(id) {
  const todos = loadTodos();

  const updated = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );

  saveTodos(updated);
  displayTodos();
}

let deleteId=null;

function deleteTodo(id) {

  const todos = loadTodos();
  const todo = todos.find(t => t.id === id);
  
deleteId=id;

document.getElementById("delete-input").innerHTML=`you want to delete this task 
<br>${todo.text}`;

 document.getElementById("delete-modal").classList.remove("hidden");
}

document.getElementById("save-delete").onclick=function(){
  const todos = loadTodos();
   const updated = todos.filter((todo) => todo.id !== deleteId);

  saveTodos(updated);

  
  displayTodos();

  document.getElementById("delete-modal").classList.add("hidden");

  Toastify({
    text: "Task deleted successfully!",
    duration: 1000,
    close: true,
    gravity: "top",
    position: "right",
    backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)"
  }).showToast();

}

document.getElementById("cancel-delete").onclick = function () {
  document.getElementById("delete-modal").classList.add("hidden");

  Toastify({
    text: "Delete cancelled",
    duration: 1200,
    gravity: "top",
    position: "right",
    style: { background: "gray" }
  }).showToast();
};


let editingId = null;

function editTodo(id) {
  const todos = loadTodos();
  const todo = todos.find(t => t.id === id);

  editingId = id;

  document.getElementById("edit-input").value = todo.text;

  document.getElementById("edit-modal").classList.remove("hidden");
}

document.getElementById("save-edit").onclick = function () {
  const newText = document.getElementById("edit-input").value.trim();
  if (newText === "") return;

  const todos = loadTodos();
  const updated = todos.map(todo =>
    todo.id === editingId ? { ...todo, text: newText } : todo
  );

  saveTodos(updated);
  displayTodos();

  document.getElementById("edit-modal").classList.add("hidden");

  Toastify({
    text: "Task updated!",
    duration: 1500,
    gravity: "top",
    position: "right",
    style: { background: "green" }
  }).showToast();
};

document.getElementById("cancel-edit").onclick = function () {
  document.getElementById("edit-modal").classList.add("hidden");

  Toastify({
    text: "Edit cancelled",
    duration: 1200,
    gravity: "top",
    position: "right",
    style: { background: "gray" }
  }).showToast();
};


function displayTodos() {
  const todos = loadTodos();

  const notCompletedTable = document.querySelector(".task-notcompleted");
  const completedTable = document.querySelector(".task-completed");

  notCompletedTable.innerHTML = `
    <tr>
      <th>Task</th>
      <th>Status</th>
      <th>Edit</th>
      <th>Delete</th>
    </tr>
  `;

  completedTable.innerHTML = `
    <tr>
      <th>Task</th>
      <th>Status</th>
      <th>Delete</th>
    </tr>
  `;

  todos.forEach((todo) => {
    if (!todo.completed) {
      notCompletedTable.innerHTML += `
    <tr class="task-row">
  <td class="task-text">${todo.text}</td>
  <td><div onclick="toggleTodo(${todo.id})">
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-book-check-icon lucide-book-check"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><path d="m9 9.5 2 2 4-4"/></svg>
  </div></td>
  <td><div onclick="editTodo(${todo.id})">
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pencil-icon lucide-pencil"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg></div></td>
  <td><div class="btn-delete" onclick="deleteTodo(${todo.id})">
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash2-icon lucide-trash-2"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>

  </div></td>
</tr>

      `;
    } else {
      completedTable.innerHTML += `
       <tr class="task-row completed-row">
  <td class="task-text completed-text">${todo.text}</td>
  <td><div onclick="toggleTodo(${todo.id})">
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-undo2-icon lucide-undo-2"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/></svg></div></td>
  <td><div  onclick="deleteTodo(${todo.id})">
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash2-icon lucide-trash-2"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
</div></td>
</tr>

      `;
    }
  });

const notCompletedWrapper = document.querySelector(".notcompleted");
const completedWrapper = document.querySelector(".completed");


if (notCompletedTable.children.length > 1) {
  notCompletedWrapper.classList.remove("hidden");
} else {
  notCompletedWrapper.classList.add("hidden");
}

if (completedTable.children.length > 1) {
  completedWrapper.classList.remove("hidden");
} else {
  completedWrapper.classList.add("hidden");
}

}

window.onload = displayTodos;

