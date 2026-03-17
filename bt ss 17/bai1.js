let todos = [
{task:"Học JavaScript"},
{task:"Làm bài tập DOM"},
{task:"Đi tập gym"},
{task:"Đọc sách"}
];
let list = document.getElementById("todoList");
function renderTodos(data){
list.innerHTML = "";
data.forEach((todo)=>{
let li = document.createElement("li");
li.textContent = todo.task;
li.addEventListener("click",function(){
li.classList.toggle("done");
});
list.appendChild(li);
});
}

renderTodos(todos);

if(!localStorage.getItem("myTodos")){
localStorage.setItem("myTodos",JSON.stringify(todos));
}