const categories = document.querySelector("#categories");
const elem = document.querySelectorAll(".item").length;
console.log(`Number of categories: ${elem}`);
const elemItem = document.querySelectorAll(".item")
const findText = elemItem.forEach(item => {
    const title = item.querySelector("h2").textContent;
    const count = item.querySelectorAll("li").length;
    console.log(`Category: ${title}`)
    console.log(`Elements: ${count}`);
    

});




