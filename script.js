let tasks = getTasks();

renderTasks(tasks);

function handleAdd() {
  const input = document.getElementById("taskInput");
  const priority = document.getElementById("priority").value;
  const dueDate = document.getElementById("dueDate").value;

  if (!input.value.trim()) return;

  tasks.push({
    text: input.value,
    completed: false,
    priority: priority,
    dueDate: dueDate
  });

  saveTasks(tasks);
  renderTasks(tasks);
  input.value = "";
}

function deleteTask(index, btn) {
  const li = btn.parentElement;

  li.classList.add("fade-out");

  setTimeout(() => {
    tasks.splice(index, 1);
    saveTasks(tasks);
    renderTasks(tasks);
  }, 300);
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks(tasks);
  renderTasks(tasks);
}

document.getElementById("searchInput")
  .addEventListener("input", function(e) {
    const value = e.target.value.toLowerCase();
    const filtered = tasks.filter(t =>
      t.text.toLowerCase().includes(value)
    );
    renderTasks(filtered);
  });

document.getElementById("taskInput")
  .addEventListener("keypress", function(e) {
    if (e.key === "Enter") handleAdd();
  });