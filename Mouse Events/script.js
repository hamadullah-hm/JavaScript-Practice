function action() {
    alert("Congratulations🎉✨")
    
}

let button = document.getElementByid("changeBtn");

button.addEventlistner("click", function() {
    document.body.style.backgroundColor = "red";
});