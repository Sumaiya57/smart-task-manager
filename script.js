const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
 
addBtn.addEventListener("click", function() {
    const taskValue = taskInput.value;
    console.log("Task to add:", taskValue);
});