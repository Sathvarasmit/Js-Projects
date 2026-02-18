let buttons = document.querySelectorAll(".innerDiv")
let input = document.querySelector(".calculatorScreen")
let string = ""


buttons.forEach(btn => {
    btn.addEventListener("click", function (e) {
        
        if (e.target.textContent == "=") {
              string = eval(string)
              input.value = string
        }
        else if(e.target.textContent == "DEL"){
            string = string.substring(0,string.length-1)
            input.value = string
        }
        else if(e.target.textContent == "AC"){
            string = ""
            input.value = string;
        }
        else{
           string+=e.target.textContent
           input.value = string
        }
    })
}

)


