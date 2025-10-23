document.getElementById("addBtn").addEventListener("click", addTask);

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if (taskText === "") return;

  const taskList = document.getElementById("taskList");

  const li = document.createElement("li");
  li.className = "task";

  const span = document.createElement("span");
  span.textContent = taskText;

  const editInput = document.createElement("input");
  editInput.type = "text";
  editInput.style.display = "none";

  const actions = document.createElement("div");
  actions.className = "actions";

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  editBtn.addEventListener("click", () => {
    if (editBtn.textContent === "Edit") {
      editInput.value = span.textContent;
      span.style.display = "none";
      editInput.style.display = "inline-block";
      editBtn.textContent = "Save";
    } else {
      const newText = editInput.value.trim();
      if (newText) {
        span.textContent = newText;
      }
      span.style.display = "inline";
      editInput.style.display = "none";
      editBtn.textContent = "Edit";
    }
  });

  deleteBtn.addEventListener("click", () => {
    taskList.removeChild(li);
  });

  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(editInput);
  li.appendChild(actions);
  taskList.appendChild(li);

  taskInput.value = "";
}
