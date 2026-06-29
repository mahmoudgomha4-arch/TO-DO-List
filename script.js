// ======================
// Main Variables
// ======================
let cont=document.querySelector(".container");
let add = document.querySelector(".btnSearch");
let input = document.querySelector(".inputSearch");

let taskList =document.createElement("div");
taskList.className ="tasksList";
cont.appendChild(taskList);

// ==========================
// Local Storage 
// ==========================

let LocalArray =[];
if(localStorage.getItem("task")){

    LocalArray =localStorage.getItem("task").split(",");

    LocalArray.forEach(function(item){
        createTask(item)
    })
}


//=========================
//Creat Task Function 
//=========================

function createTask(value){
    let task = document.createElement("div");
    let inputTask = document.createElement("input");
    let deleteBtn = document.createElement("button");

    task.className = "tasks";
    task.style.display = "flex";

    inputTask.className = "inputTask";
    deleteBtn.className = "btnDelete";

    inputTask.setAttribute("readonly", "readonly");
    
    inputTask.value =value;

    deleteBtn.innerHTML="Delete";

    task.appendChild(inputTask);
    task.appendChild(deleteBtn);

    taskList.prepend(task);

    deleteBtn.onclick = function(){

        LocalArray=LocalArray.filter(function(e){
            return e !== inputTask.value
        });

        localStorage.setItem("task",LocalArray.join(","))

        task.remove()
    }
}

// ============================
// Add Task
// ============================

add.onclick = function(){
    if(input.value===""){
        input.focus();
        return;
    }
    LocalArray.push(input.value)

    localStorage.setItem("task",LocalArray.join(","))

    createTask(input.value);

    input.value="";

    input.focus();
}