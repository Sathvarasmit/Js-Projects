const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");


addBtn.addEventListener("click", function name(params) {
    if (taskInput.value === "") {
      alert("Write something");
    } else {
      let h4 = document.createElement("h4");
      h4.textContent = taskInput.value;
      taskList.appendChild(h4);
      let span = document.createElement("span")
        span.textContent = "\u00d7"
        h4.appendChild(span)
    }
    taskInput.value = ""
    savedata()
}) 

taskList.addEventListener("click", function (e) {
    if (e.target.tagName === "H4") {
        e.target.classList.add("checked")
    }
    if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove()
    }
    savedata()
})


function savedata() {
  localStorage.setItem("data", taskList.innerHTML);
}
function getdata() {
  taskList.innerHTML = localStorage.getItem("data");
}
getdata();


