let input = document.querySelector("#input")
let listcontainer = document.querySelector(".listcontainer")

function addTask() {
    if (input.value === '') {
        alert("Write something")
    } else {
        let li = document.createElement("li")
        li.textContent = input.value
        listcontainer.prepend(li)  // Changed from appendChild to prepend
        let span = document.createElement("span")
        span.textContent = "\u00d7"
        li.appendChild(span)
    }
    input.value = ''
    savedata()
}
listcontainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") { //if you click on list you check and uncheck
        e.target.classList.toggle("checked");
        savedata()
    } 
    if(e.target.tagName === "SPAN") { //if you click on span you can delete task
        e.target.parentElement.remove();
        savedata()
    }
})
function savedata() {
    localStorage.setItem("data",  listcontainer.innerHTML)
}
function getdata() {
   listcontainer.innerHTML = localStorage.getItem("data")
}
getdata()