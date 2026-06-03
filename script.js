let tasks = getTasks();
let filteredTasks = [...tasks];

renderTasks(tasks);

// ADD
function handleAdd() {
  const input = document.getElementById("taskInput");
  const priority = document.getElementById("priority").value;

  if (!input.value.trim()) return;

  tasks.push({
    text: input.value,
    completed: false,
    priority: priority
  });

  saveTasks(tasks);
  filteredTasks = tasks;
  renderTasks(tasks);
  input.value = "";
}

// DELETE
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks(tasks);
  renderTasks(tasks);
}

// COMPLETE
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks(tasks);
  renderTasks(tasks);
}

// SEARCH
document.getElementById("searchInput")
  .addEventListener("input", function(e) {
    const value = e.target.value.toLowerCase();

    const filtered = tasks.filter(t =>
      t.text.toLowerCase().includes(value)
    );

    renderTasks(filtered);
  });

// ENTER KEY
document.getElementById("taskInput")
  .addEventListener("keypress", function(e) {
    if (e.key === "Enter") handleAdd();
  });