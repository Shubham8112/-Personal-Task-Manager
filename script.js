const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }
  const li = document.createElement("li");
  li.innerText = taskText;

  const actionDiv = document.createElement("div");
  actionDiv.classList.add("actions");

  const completeBtn = document.createElement("button");
  completeBtn.innerText = "✔";
  completeBtn.classList.add("complete");

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "❌";
  deleteBtn.classList.add("delete");

  completeBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  actionDiv.appendChild(completeBtn);
  actionDiv.appendChild(deleteBtn);
  li.appendChild(actionDiv);

  taskList.appendChild(li);
  taskInput.value = "";
}
