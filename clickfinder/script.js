let div = document.querySelector(".container")

div.addEventListener("click", function(e) {
    const circle = document.createElement("div")
    circle.classList.add("circle");
    div.appendChild(circle)

    
    circle.style.left = `${e.clientX - 25}px`;
    circle.style.top = `${e.clientY - 25}px`;
    setTimeout(function() {
        circle.remove()
    }, 1000);
})


// clientX or Y is a one type of property which returns a exact place where you click
