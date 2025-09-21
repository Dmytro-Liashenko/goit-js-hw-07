const form = document.querySelector(".login-form");
form.addEventListener("submit", handlerSubmit)

function handlerSubmit(event){
event.preventDefault()
const elementsEmail = event.target.elements.email.value;
const elementsPass = event.target.elements.password.value
if(elementsEmail.trim() === "" || elementsPass.trim() ===""){
    alert("All form fields must be filled in");
    return;
}
const data = {
    email: elementsEmail.trim(),
    password: elementsPass.trim()
}
console.log(data);

event.target.reset()
}