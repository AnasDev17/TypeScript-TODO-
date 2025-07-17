let  getTodo = document.querySelector("#todoInput") as HTMLInputElement;
let  addButton = document.querySelector("#addBtn") as HTMLButtonElement;
let  showTodo = document.querySelector("#todoList") as HTMLUListElement;
let  clearAll = document.querySelector("#clearCompleted") as HTMLUListElement;
let  showTaskCount:any = document.querySelector("#taskCount") as HTMLUListElement;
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
clearAll.onclick = ()=>{
  showTodo.innerHTML = "";
  taskCount = 0
  showTaskCount.innerHTML = `Total Tasks: ${taskCount}`;

}
function test(button: HTMLElement) {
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

      const li = button.parentElement as HTMLLIElement;
      li.remove();
      taskCount--;
      showTaskCount.innerHTML = `Total Tasks: ${taskCount}`;
    }
  });
}
