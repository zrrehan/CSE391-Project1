const darkDiv = document.querySelector("#dark-div");
const darkToggle = document.querySelector("#toggle")
darkToggle.addEventListener("click", () => {
    if(darkDiv.innerHTML == "") {
        darkDiv.innerHTML = `<link rel="stylesheet" href="dark.css">`;
    } else {
        darkDiv.innerHTML = ""
    }
})




document.getElementById("year").textContent =new Date().getFullYear();
const lastModified = new Date(document.lastModified);
document.getElementById("last-modified").textContent = "Last Modified: " + lastModified.toLocaleString();
document.getElementById("current-url").textContent = window.location.href;
