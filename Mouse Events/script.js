function action() {
    alert("Congratulations🎉✨")
    
}

let button = document.getElementbyid("changeBtn");

button.addEventlistner("click", function() {
    document.body.style.backgroundColor = "red";
});