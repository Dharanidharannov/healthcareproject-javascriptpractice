import React from "react";

function HoistingpracticePage() {
   // Function Declaration
  greeting();

  function greeting() {
    console.log("Hello from Function Declaration");
  }

  // var Hoisting
  // console.log(myVar);  undefined  declaration is hoisted but not the assignment
  var myVar = "React";
  console.log(myVar);

  // let Hoisting
  // console.log(myLet); Reference error declaration is hoisted  cant access let before initialization
  let myLet = "JavaScript";
  console.log(myLet);

  // const Hoisting
  // console.log(myConst); Reference error declaration is hoisted  cant access const before initialization
  const myConst = "Tailwind";
  console.log(myConst);

  // Function Expression
  // sayHi();  reference error
  const sayHi = function () {
    console.log("Hello from Function Expression");
  };
 sayHi();
  

  // Arrow Function
    // welcome(); reference error
  const welcome = () => {
    console.log("Hello from Arrow Function");
  };
  welcome();


  // Scope Example
  var globalVar = "Global Variable";

  function checkScope() {
    let functionVar = "Function Variable";

    if (true) {
      let blockVar = "Block Variable";

      console.log(globalVar);
      console.log(functionVar);
      console.log(blockVar);
    }
    console.log(globalVar);
    console.log(functionVar);
    // console.log(blockVar); // ReferenceError: blockVar is not defined should be inside the if block
  }

  console.log(globalVar);
 // console.log(functionVar); // ReferenceError: functionVar is not defined should be inside the function
 // console.log(blockVar); // ReferenceError: blockVar is not defined should be inside the if block

  checkScope();
  return (
   <div className="max-w-2xl mx-auto mt-10 p-6 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Hoisting Practice</h1>

      <p>Open the browser console  to see the output.</p>
    </div>
  );
}

export default HoistingpracticePage;