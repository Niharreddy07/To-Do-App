let tasks = getTasks();

renderTasks(tasks);

function handleAdd() {
  const value = getInputValue();
  if (!value) return;

  tasks.push({ text: value, completed: false });

  saveTasks(tasks);
  renderTasks(tasks);
  clearInput();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks(tasks);
  renderTasks(tasks);
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks(tasks);
  renderTasks(tasks);
}

document.getElementById("taskInput")
  .addEventListener("keypress", function(e) {
    if (e.key === "Enter") handleAdd();
  });