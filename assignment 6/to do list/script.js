
let tasks = [];

function addTask() {

    let input = document.getElementById("taskInput");

    let taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: taskName,
        done: false
    });

    input.value = "";

    displayTasks();
}

function displayTasks() {

    let list = document.getElementById("taskList");

    list.innerHTML = "";

    let completedCount = 0;

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        let checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.done;

        checkbox.onchange = function() {
            task.done = checkbox.checked;
            displayTasks();
        };

        let span = document.createElement("span");

        span.innerText = task.name;
        span.className = "task-text";

        if (task.done) {
            span.classList.add("completed");
            completedCount++;
        }

        let deleteBtn = document.createElement("button");

        deleteBtn.innerText = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.onclick = function() {
            tasks.splice(index, 1);
            displayTasks();
        };

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        list.appendChild(li);

    });

    document.getElementById("total").innerText = tasks.length;

    document.getElementById("completed").innerText = completedCount;
}
