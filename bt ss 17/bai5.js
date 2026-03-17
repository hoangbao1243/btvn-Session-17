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

let actions=document.createElement("div");
actions.classList.add("actions");

let editBtn=document.createElement("button");
editBtn.textContent="✏️";

editBtn.addEventListener("click",function(){

let editInput=document.createElement("input");
editInput.type="text";
editInput.value=todo.task;

li.replaceChild(editInput,span);

editInput.focus();
editInput.select();

editInput.addEventListener("keydown",function(e){

if(e.key==="Enter"){

let newValue=editInput.value.trim();

if(newValue===""){
alert("Tên công việc không được rỗng");
return;
}

todos[index].task=newValue;

localStorage.setItem("myTodos",JSON.stringify(todos));

render();

}

if(e.key==="Escape"){
render();
}

});

});

let delBtn=document.createElement("button");
delBtn.textContent="🗑️";

delBtn.addEventListener("click",function(){

let confirmDelete=confirm("Bạn có chắc muốn xóa công việc này không?");

if(confirmDelete){

todos.splice(index,1);

localStorage.setItem("myTodos",JSON.stringify(todos));

render();

}

});

actions.appendChild(editBtn);
actions.appendChild(delBtn);

li.appendChild(span);
li.appendChild(actions);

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