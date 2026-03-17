let initialTodos=[
{task:"Dọn dẹp nhà cửa",done:false},
{task:"Mua bánh chưng",done:false},
{task:"Trang trí nhà cửa",done:false},
{task:"Mua quần áo mới",done:false},
{task:"Chuẩn bị lì xì",done:false}
];

let todos;

if(localStorage.getItem("myTodos")){
todos=JSON.parse(localStorage.getItem("myTodos"));
}else{
todos=initialTodos;
localStorage.setItem("myTodos",JSON.stringify(todos));
}

let list=document.getElementById("todoList");
let input=document.getElementById("taskInput");
let addBtn=document.getElementById("addBtn");

function render(){

list.innerHTML="";

todos.forEach((todo,index)=>{

let li=document.createElement("li");

let span=document.createElement("span");
span.textContent=todo.task;
span.classList.add("task");

if(todo.done){
span.classList.add("done");
}

span.addEventListener("click",function(){

todos[index].done=!todos[index].done;

localStorage.setItem("myTodos",JSON.stringify(todos));

render();

});

let delBtn=document.createElement("button");
delBtn.textContent="Xóa";
delBtn.classList.add("delete");

delBtn.addEventListener("click",function(){

let confirmDelete=confirm("Bạn có chắc muốn xóa công việc này không?");

if(confirmDelete){

todos.splice(index,1);

localStorage.setItem("myTodos",JSON.stringify(todos));

render();

}

});

li.appendChild(span);
li.appendChild(delBtn);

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