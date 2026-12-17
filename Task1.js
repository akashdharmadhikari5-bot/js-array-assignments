let tasks = [];

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function renderTasks() {
  taskList.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    const row = document.createElement("div");
    row.className = "task-item";

    const text = document.createElement("span");
    text.textContent = tasks[i];

    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.textContent = "Delete";
    delBtn.onclick = function () {
      deleteTask(i);
    };

    row.appendChild(text);
    row.appendChild(delBtn);
    taskList.appendChild(row);
  }
}

function addTask() {
  const value = taskInput.value.trim();
  if (value === "") return;

  tasks.push(value);
  taskInput.value = "";
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function clearAllTasks() {
  tasks = [];
  renderTasks();
}
