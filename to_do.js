let addBtn = document.getElementById("addBtn");
let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");
let emptyMessage = document.getElementById("emptyMessage");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks();


addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
});

function addTask() {
    let taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    
    if (tasks.some(t => t.text.toLowerCase() === taskText.toLowerCase())) {
        alert("Task already exists!");
        return;
    }

    tasks.push({ text: taskText, completed: false });
    taskInput.value = "";
    saveTasks();
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.classList.toggle("completed", task.completed);

       
        let taskSpan = document.createElement("span");
        taskSpan.textContent = task.text;

       
        taskSpan.addEventListener("click", () => {
            li.classList.toggle("completed");
            task.completed = li.classList.contains("completed");
            saveTasks();
        });

       
        taskSpan.addEventListener("dblclick", () => editTask(li, index));

        li.appendChild(taskSpan);

       
        let delBtn = document.createElement("button");
        delBtn.textContent = "X";
        delBtn.classList.add("delete-btn");
        delBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}

function editTask(li, index) {
    let currentText = tasks[index].text;
    let input = document.createElement("input");
    input.type = "text";
    input.value = currentText;
    input.classList.add("edit-input");

    let taskSpan = li.querySelector("span");
    taskSpan.replaceWith(input);
    input.focus();
    input.select();

    function saveEdit() {
        let newText = input.value.trim();

        if (newText === "") {
            alert("Task cannot be empty!");
            renderTasks();
            return;
        }

        if (tasks.some((t, i) => i !== index && t.text.toLowerCase() === newText.toLowerCase())) {
            alert("Task already exists!");
            renderTasks();
            return;
        }

        tasks[index].text = newText;
        saveTasks();
        renderTasks();
    }

    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") saveEdit();
    });
    input.addEventListener("blur", saveEdit);
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
