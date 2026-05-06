const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const clearAllBtn = document.getElementById("clearAllBtn");
const emptyMessage = document.getElementById("emptyMessage");
const errorMessage = document.getElementById("errorMessage");

function updateCounter() {
    const total = taskList.querySelectorAll("li").length;
    const completed = taskList.querySelectorAll(".completed").length;
    taskCount.textContent = `${total - completed} tasks remaining`;
    emptyMessage.style.display = total === 0 ? "block" : "none";
    document.getElementById("footer").style.display = total === 0 ? "none" : "flex";
}

function isDuplicate(taskText) {
    const tasks = Array.from(taskList.querySelectorAll("li span"));
    return tasks.some(t => t.textContent.toLowerCase() === taskText.toLowerCase());
}

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    if (isDuplicate(taskText)) {
        errorMessage.textContent = "Task already exists!";
        setTimeout(() => errorMessage.textContent = "", 2000);
        return;
    }

    errorMessage.textContent = "";

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;
    span.addEventListener("click", function () {
        span.classList.toggle("completed");
        updateCounter();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", function () {
        li.remove();
        updateCounter();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
    updateCounter();
}

clearAllBtn.addEventListener("click", function () {
    taskList.innerHTML = "";
    updateCounter();
});

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") addTask();
});

updateCounter();