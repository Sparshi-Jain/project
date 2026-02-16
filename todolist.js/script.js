let todo = [];

const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add Task
addBtn.addEventListener("click", () => {
  const task = input.value.trim();
  if (task !== "") {
    todo.push(task);
    input.value = "";
    displayTasks();
  }
});

// Display Tasks
function displayTasks() {
  taskList.innerHTML = "";
  todo.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;

    // Delete on click
    li.addEventListener("click", () => {
      todo.splice(index, 1);
      displayTasks();
    });

    taskList.appendChild(li);
  });
}
