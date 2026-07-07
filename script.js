// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name=document.getElementById("name").value.trim();
    let email=document.getElementById("email").value.trim();
    let message=document.getElementById("message").value.trim();
    let error=document.getElementById("error");

    error.innerHTML="";

    if(name=="" || email=="" || message==""){
        error.innerHTML="All fields are required!";
        return;
    }

    let pattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!pattern.test(email)){
        error.innerHTML="Enter a valid email!";
        return;
    }

    alert("Form Submitted Successfully!");

    document.getElementById("contactForm").reset();

});


// To-Do List
function addTask(){

    let task=document.getElementById("task").value.trim();

    if(task==""){
        alert("Please enter a task.");
        return;
    }

    let li=document.createElement("li");

    li.innerHTML=task+
    ' <button class="delete" onclick="removeTask(this)">Delete</button>';

    document.getElementById("list").appendChild(li);

    document.getElementById("task").value="";
}

function removeTask(button){
    button.parentElement.remove();
}