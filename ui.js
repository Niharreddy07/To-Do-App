function renderTasks(tasks) {
  const list = document.getElementById("taskList");
  const count = document.getElementById("taskCount");

  list.innerHTML = "";

  if (tasks.length === 0) {
    list.innerHTML = "<p>No tasks yet 🚀</p>";
    count.innerText = "0 Tasks";
    return;
  }

  let remaining = tasks.filter(t => !t.completed).length;
  count.innerText = remaining + " Tasks Remaining";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    li.setAttribute("draggable", true);

    const overdue =
      task.dueDate &&
      new Date(task.dueDate) < new Date() &&
      !task.completed;

    li.className = `${task.priority} ${overdue ? 'overdue' : ''}`;

    li.innerHTML = `
      <div>
        <span class="${task.completed ? 'completed' : ''}"
          onclick="toggleComplete(${index})">
          ${task.text}
        </span>
        <br>
        <small>${task.dueDate || ""}</small>
      </div>
      <button onclick="deleteTask(${index}, this)">✖</button>
    `;

    addDragEvents(li);
    list.appendChild(li);
  });
}