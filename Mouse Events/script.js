function action() {
    alert("Congratulations🎉✨")
    
}

let button = document.getElementByid("changeBtn");

button.addEventListner("click", function() {
    document.body.style.backgroundColor = "red";
});