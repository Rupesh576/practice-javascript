const input = document.querySelector("#input");
const btn = document.querySelector("#btn");
const lists = document.querySelector("#lists");

let tasks = JSON.parse(localStorage.getItem("tasks")) || []; // load saved tasks, or empty array if none exist

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTask(text) {
    const li = document.createElement("li");
    li.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
        li.remove();
        tasks = tasks.filter(t => t !== text); // remove this task from the array too
        saveTasks();
    });

    li.appendChild(deleteBtn);
    lists.appendChild(li);
}

btn.addEventListener("click", () => {
    const txt = input.value;
    if (txt === "") return;

    tasks.push(txt);
    saveTasks();
    renderTask(txt);
    input.value = "";
});

tasks.forEach(renderTask); // on page load, rebuild the list from saved tasks