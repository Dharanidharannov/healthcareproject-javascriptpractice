import react, { useState } from 'react';


function AgecalculatorPage(){
      const [birthYear, setBirthYear] = useState("");
  const [age, setAge] = useState("");

  const calculateAge = () => {
    const currentYear = new Date().getFullYear();

    if (birthYear === "") {
      setAge("Please enter your birth year");
      return;
    }

    if (birthYear > currentYear) {
      setAge("Invalid birth year");
      return;
    }

    setAge(currentYear - birthYear);
  }

    return(
         <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Age Calculator</h1>

      <input
        type="number"
        placeholder="Enter Birth Year"
        className="border p-2 w-full mb-4"
        value={birthYear}
        onChange={(e) => setBirthYear(e.target.value)}
      />

      <button
        onClick={calculateAge}
        className="bg-blue-500 text-white px-4 py-2 rounded w-full"
      >
        Calculate Age
      </button>

      <h2 className="mt-4 text-xl">
        Your Age : {age}
      </h2>
    </div>
    )
}

export default AgecalculatorPage;