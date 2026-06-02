function renderTasks(tasks) {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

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