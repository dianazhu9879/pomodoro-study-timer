console.log("Hello, World!");

let button = document.getElementById("start-button");
// Clicking start logs to the console
button.addEventListener("click", (event) => {
    console.log("Clicked element", event.target);
    console.log("button: "+ button.textContent);
    button.textContent = "Stop";
});


