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















// // Get elements
// const display = document.getElementById("display");
// const buttons = document.querySelectorAll("button");

// let currentInput = "";

// buttons.forEach(function(button) {
//   button.addEventListener("click", () => {
//     const value = button.textContent;

//     if (value === "=") {
//       try {
//         currentInput = eval(currentInput);  
//         display.value = currentInput;
//       } catch (error) {
//         display.value = "Error";
//         currentInput = "";
//       }
//     } else if (value === "C") {
//       currentInput = "";
//       display.value = "";
//     } else {
//       currentInput += value;
//       display.value = currentInput;
//     }
//   });
// });
