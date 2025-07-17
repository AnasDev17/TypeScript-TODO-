"use strict";
let getTodo = document.querySelector("#todoInput");
let addButton = document.querySelector("#addBtn");
let showTodo = document.querySelector("#todoList");
let clearAll = document.querySelector("#clearCompleted");
let showTaskCount = document.querySelector("#taskCount");
let taskCount = 0;
addButton.onclick = () => {
    const todo = getTodo.value.trim();
    if (todo === "") {
        Swal.fire({
            title: "Opps!",
            text: "Please Enter Your Task!",
            icon: "error"
        });
        return;
    }
    showTodo.innerHTML += `<li class="todo-text">${todo}<i class="fa-solid fa-trash" onclick = "test(this)"></i></li>`;
    taskCount++;
    getTodo.value = "";
    showTaskCount.innerHTML = `Total Tasks: ${taskCount}`;
};
clearAll.onclick = () => {
    showTodo.innerHTML = "";
    taskCount = 0;
    showTaskCount.innerHTML = `Total Tasks: ${taskCount}`;
};
function test(button) {
    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire("Deleted!", "Your task has been deleted.", "success");
            const li = button.parentElement;
            li.remove();
            taskCount--;
            showTaskCount.innerHTML = `Total Tasks: ${taskCount}`;
        }
    });
}
