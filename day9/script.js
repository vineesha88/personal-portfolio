let container=document.getElementById("container");

let taskbtn=document.getElementById("taskbtn");
let text=document.getElementById("text");


let tasks=[];
taskbtn.addEventListener("click",function(){
tasks.push(text.value);
container.innerHTML="";

tasks.forEach(function (task) {//task=just function callin it as task 5
  container.innerHTML += task + "<br>";
});
text.value="";
});
