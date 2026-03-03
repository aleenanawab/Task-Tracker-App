const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks;

  if (currentFilter === "completed") {
    filteredTasks = tasks.filter(task => task.completed);
  } else if (currentFilter === "pending") {
    filteredTasks = tasks.filter(task => !task.completed);
  }

  filteredTasks.forEach((task) => {

    const realIndex = tasks.indexOf(task);

    const li = document.createElement("li");
    li.className =
      "flex justify-between items-center p-3 bg-gray-100 dark:bg-gray-800 rounded-lg";

    li.innerHTML = `
      <span class="${
        task.completed
          ? "line-through text-gray-500"
          : "text-gray-800 dark:text-white"
      }">
        ${task.text}
      </span>

      <div class="flex gap-2">
        <button data-index="${realIndex}" class="complete-btn bg-green-500 text-white px-2 py-1 rounded text-sm">
          ${task.completed ? "Undo" : "Done"}
        </button>

        <button data-index="${realIndex}" class="delete-btn bg-red-500 text-white px-2 py-1 rounded text-sm">
          Delete
        </button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

addTaskBtn.addEventListener("click", () => {
  if (taskInput.value.trim() === "") return;

  tasks.push({
    text: taskInput.value,
    completed: false
  });

  taskInput.value = "";
  saveTasks();
  renderTasks();
});

taskList.addEventListener("click", (e) => {

  const index = e.target.dataset.index;
  if (index === undefined) return;

  if (e.target.classList.contains("complete-btn")) {
    tasks[index].completed = !tasks[index].completed;
  }

  if (e.target.classList.contains("delete-btn")) {
    tasks.splice(index, 1);
  }

  saveTasks();
  renderTasks();
});

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

renderTasks();