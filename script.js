function addTask(){

    let input=document.getElementById("taskInput");
    let task=input.value.trim();

    if(task===""){
        alert("Please enter a task.");
        return;
    }

    let li=document.createElement("li");

    let span=document.createElement("span");
    span.innerText=task;

    let buttons=document.createElement("div");
    buttons.className="buttons";

    let completeBtn=document.createElement("button");
    completeBtn.innerText="✔";
    completeBtn.className="complete";

    completeBtn.onclick=function(){
        span.classList.toggle("completed");
    };

    let deleteBtn=document.createElement("button");
    deleteBtn.innerText="🗑";
    deleteBtn.className="delete";

    deleteBtn.onclick=function(){
        li.remove();
    };

    buttons.appendChild(completeBtn);
    buttons.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(buttons);

    document.getElementById("taskList").appendChild(li);

    input.value="";
}