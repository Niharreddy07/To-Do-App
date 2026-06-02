function filterTasks(type) {
  let filtered;

  if (type === "completed") {
    filtered = tasks.filter(t => t.completed);
  } else if (type === "pending") {
    filtered = tasks.filter(t => !t.completed);
  } else {
    filtered = tasks;
  }

  renderTasks(filtered);
}