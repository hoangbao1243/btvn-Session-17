let initialTodos = [
{task:"Dọn dẹp nhà cửa",done:false},
{task:"Mua bánh chưng",done:false},
{task:"Trang trí nhà cửa",done:false},
{task:"Mua quần áo mới",done:false},
{task:"Chuẩn bị lì xì",done:false}
];

let todos;

if(localStorage.getItem("myTodos")){
todos = JSON.parse(localStorage.getItem("myTodos"));
}else{
todos = initialTodos;
localStorage.setItem("myTodos",JSON.stringify(todos));
}

let list = document.getElementById("todoList");
let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");

function render(){
list.innerHTML="";

todos.forEach((todo,index)=>{
let li=document.createElement("li");

li.textContent=todo.task;

if(todo.done){
li.classList.add("done");
}

li.addEventListener("click",function(){

todos[index].done=!todos[index].done;

localStorage.setItem("myTodos",JSON.stringify(todos));

render();

});

list.appendChild(li);
});
}

function addTask(){

let value=input.value.trim();

if(value===""){
return;
}

todos.push({
task:value,
done:false
});

localStorage.setItem("myTodos",JSON.stringify(todos));

input.value="";

render();

}

addBtn.addEventListener("click",addTask);

input.addEventListener("keypress",function(e){
if(e.key==="Enter"){
addTask();
}
});

render();