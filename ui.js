function renderTasks(tasks) {
  const list = document.getElementById("taskList");
  const count = document.getElementById("taskCount");

  list.innerHTML = "";

  if (tasks.length === 0) {
    list.innerHTML = `<p class="empty">No tasks yet 🚀</p>`;
    count.innerText = "0 Tasks";
    return;
  }

  let remaining = tasks.filter(t => !t.completed).length;
  count.innerText = `${remaining} Tasks Remaining`;

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    li.classList.add(task.priority);

    li.innerHTML = `
      <span class="${task.completed ? 'completed' : ''}" 
        onclick="toggleComplete(${index})">
        ${task.text}
      </span>
      <button onclick="deleteTask(${index})">✖</button>
    `;

    list.appendChild(li);
  });
}