const taskInput = document.getElementById("task");

console.log("JS loaded"); 


function getTaskCount() {
    return document.querySelectorAll("#task-list li:not(.input-item)").length;
}

taskInput.addEventListener("keydown", function(event) { 

    if (event.key !== "Enter") return;

    if (getTaskCount() >= 9) {   
        alert("You can only add up to 9 tasks!");  
        return;   
    }

    const taskText = taskInput.value.trim();
    if (taskText === "") return; 

    const placeholder = document.querySelector(".placeholder"); 
    if (placeholder) placeholder.remove();

    const li = document.createElement("li");
    const leftDiv = document.createElement("div");  
    const rightDiv = document.createElement("div");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = taskText;

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    const editIcon = document.createElement("span");
    editIcon.classList.add("material-symbols-outlined");
    editIcon.textContent = "edit";

    const deleteIcon = document.createElement("span");
    deleteIcon.classList.add("material-symbols-outlined");
    deleteIcon.textContent = "delete";

    rightDiv.appendChild(editIcon);
    rightDiv.appendChild(deleteIcon);

    li.appendChild(leftDiv);
    li.appendChild(rightDiv);

    document.getElementById("task-list").appendChild(li);

    checkbox.addEventListener("change", function() {
        if (checkbox.checked) {
            span.style.textDecoration = "line-through";
        } else {
            span.style.textDecoration = "none";
        }
    });

    editIcon.addEventListener("click", function () {

    const newText = prompt("Edit task:", span.textContent);
    if (newText === null) return;

    const cleanText = newText.trim();
    if (cleanText === "") return;
    if (cleanText.length > 50) {
        alert("Task cannot exceed 50 characters!");
        return;
    }

    span.textContent = cleanText;
    });

    deleteIcon.addEventListener("click", function () {
        li.remove();
    });

    taskInput.value = "";
});