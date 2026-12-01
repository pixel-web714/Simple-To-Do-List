//const quotes = document.getElementById("quote");
const taskList = document.getElementById("task-list");
const inputBox = document.getElementById("input");
const openInputBtn = document.getElementById("open-input-btn");
const closeBtn = document.getElementById("close-btn");
const saveBtn = document.getElementById("add-task-btn");
const themeBtn = document.getElementById("theme-btn");
const dateInput = document.getElementById("input-date");
const priorityInput = document.getElementById("input-priority");
const descInput = document.getElementById("input-desc");
const progressInput = document.getElementById("input-progress");


/** @type {Array<{date: string, priority: string, desc: string, progress: string, completed: boolean}>} */
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

let editIndex = -1;

const quotes = [
  "Small steps every day lead to big results.",
  "Focus on being productive instead of busy.",
  "Done is better than perfect.",
  "Your future is created by what you do today.",
  "One task at a time,Dont multi task."
];

const dayIndex = Math.floor(Date.now() / 86400000) % quotes.length;
const todayQuote = quotes[dayIndex];

document.getElementById("quote").textContent = `"${todayQuote}"`;


function clearInputs() {
  dateInput.value = "";
  priorityInput.value = "";
  descInput.value = "";
  progressInput.value = "";
}


themeBtn.onclick = function () {
  document.body.classList.toggle("dark");
};

openInputBtn.onclick = function () {
  editIndex = -1;
  clearInputs();
  dateInput.value = new Date().toISOString().split("T")[0];
  inputBox.classList.remove("hidden");
};

closeBtn.onclick = function () {
  inputBox.classList.add("hidden");
};

saveBtn.onclick = function () {
  if (descInput.value.trim() === "") {
    alert("Please enter a task!");
    return;
  }

  const taskData = {
    date: dateInput.value,
    priority: priorityInput.value.toUpperCase() || "D",
    desc: descInput.value,
    progress: progressInput.value || "Not started yet",
    completed: false
  };

  if (editIndex === -1) {
    tasks.push(taskData); 
  } else {
    taskData.completed = tasks[editIndex].completed;
    tasks[editIndex] = taskData; 
  }

  saveAndShow();
  inputBox.classList.add("hidden");
  clearInputs();
};

function showTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task, index) {
    const card = document.createElement("div");
    card.className = "task-card";

    card.innerHTML = `
      <div class="task-left">
        <input type="checkbox" class="task-check" ${task.completed ? "checked" : ""}>
        <div>
          <strong class="${task.completed ? "done" : ""}">${task.desc}</strong>
          <div class="task-meta">Priority: ${task.priority} | ${task.progress} | ${task.date}</div>
        </div>
      </div>
      <div>
        <button type="button" class="edit-btn">Edit</button>
        <button type="button" class="del-btn">Del</button>
      </div>
    `;

    card.querySelector(".task-check").addEventListener("change", function () {
      toggleDone(index);
    });

    card.querySelector(".edit-btn").addEventListener("click", function () {
      editTask(index);
    });

    card.querySelector(".del-btn").addEventListener("click", function () {
      deleteTask(index);
    });

    taskList.appendChild(card);
  });
}

/** @param {number} index */
function toggleDone(index) {
  tasks[index].completed = !tasks[index].completed;
  saveAndShow();
}

/** @param {number} index */
function editTask(index) {
  editIndex = index;
  const task = tasks[index];
  dateInput.value = task.date;
  priorityInput.value = task.priority;
  descInput.value = task.desc;
  progressInput.value = task.progress;
  inputBox.classList.remove("hidden");
}

/** @param {number} index */
function deleteTask(index) {
  tasks.splice(index, 1);
  saveAndShow();
}

function saveAndShow() {
  localStorage.setItem("myTasks", JSON.stringify(tasks));
  showTasks();
}


