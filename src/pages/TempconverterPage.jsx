import React, { useState } from "react";

function TempconverterPage() {
   const [temperature, setTemperature] = useState("");
  const [result, setResult] = useState("");

  const celsiusToFahrenheit = () => {
    const answer = (Number(temperature) * 9) / 5 + 32;
    setResult(answer + " °F");
  };  

  const fahrenheitToCelsius = () => {
    const answer = ((Number(temperature) - 32) * 5) / 9;
    setResult(answer + " °C");
  };


  return (
      <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">

      <h1 className="text-2xl font-bold mb-4">
        Temperature Converter
      </h1>

      <input
        type="number"
        placeholder="Enter Temperature"
        className="border p-2 w-full mb-4"
        value={temperature}
        onChange={(e) => setTemperature(e.target.value)}
      />

      <div className="flex gap-3">

        <button
          onClick={celsiusToFahrenheit}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Celsius → Fahrenheit
        </button>

        <button
          onClick={fahrenheitToCelsius}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Fahrenheit → Celsius
        </button>

      </div>

      <h2 className="mt-5 text-xl font-semibold">
        Result : {result}
      </h2>

    </div>
  );
}

export default TempconverterPage;