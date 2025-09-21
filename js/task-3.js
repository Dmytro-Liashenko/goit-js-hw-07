const nameInput = document.querySelector("#name-input");
const nameOuput = document.querySelector("#name-output");
nameInput.addEventListener("input", () =>{
    const userInput = nameInput.value.trim();
    if(userInput === ""){
        nameOuput.textContent = "Anonymous";
    } else {
        nameOuput.textContent = userInput; 
    }
});



