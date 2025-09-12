const btn = document.querySelectorAll("button")
const display = document.querySelector("input")
let str = ""
btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.textContent
    if(value === "="){
      try{
        str = eval(str)
      }catch{
        str = "Error"
      }
      
    }else if(value === "C"){
      str = ""
    }
    else{
      str = str + value
    }
    display.value = str
  })
})






