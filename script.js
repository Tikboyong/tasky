const input = document.getElementById("taskInput");
const button = document.getElementById("addbtn");
const list = document.getElementById("taskList");

button.addEventListener("click", function() {
    const task = input.value;

    if (task==="") return;

    const li = document.createElement("li");
    li.innerText = task;

    li.addEventListener("click", function() {
        li.style.textDecoration = "line-through";
    });

    list.appendChild(li);
    input.value = "";
});