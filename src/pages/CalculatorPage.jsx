import react, { useState } from 'react';


function CalculatorPage(){
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  const add = () => {
    setResult(Number(num1) + Number(num2));
  };

  const subtract = () => {
    setResult(Number(num1) - Number(num2));
  };

  const multiply = () => {
    setResult(Number(num1) * Number(num2));
  };

  const divide = () => {
    if (num2 == 0) {
      setResult("Cannot divide by zero");
    } else {
      setResult(Number(num1) / Number(num2));
    }
  };
    return(
          <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Calculator</h1>

      <input
        type="number"
        placeholder="Enter First Number"
        className="border p-2 w-full mb-3"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter Second Number"
        className="border p-2 w-full mb-4"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <div className="flex gap-2 mb-4">
        <button
          onClick={add}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          +
        </button>

        <button
          onClick={subtract}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          -
        </button>

        <button
          onClick={multiply}
          className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
          *
        </button>

        <button
          onClick={divide}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          /
        </button>
      </div>

      <h2 className="text-xl font-bold">Result : {result}</h2>
    </div>
    )
}

export default CalculatorPage;