var input = document.querySelector("#task");
var btn = document.querySelector("#btn");
var list = document.querySelector("#list");

btn.addEventListener("click",function () {
    if(input.value===""){alert("Please enter a task.");
        return;
    }

    var li=document.createElement("li");
    li.innerText=input.value;
    list.appendChild(li);
    input.value="";

    // Mark task completed
    li.addEventListener("click", function(){
        li.classList.toggle("done")
    });

    // delete task
    li.addEventListener("dblclick", function(){
        li.remove();
    });
    
});