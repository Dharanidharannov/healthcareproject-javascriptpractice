import React from "react";

function ObjectdestructuringPage() {
  // Creating an object
  const employee = {
    name: "Dharanidharan P",
    age: 24,
    role: "React JS Developer",
    company: "Stackly",
    address: {
      city: "Erode",
      state: "Tamil Nadu",
    },
  };

  // 1. Basic Object Destructuring
  const { name, age } = employee;

  // 2. Rename Variables During Destructuring
  const { role: jobRole } = employee;

  // 3. Default Value
  const { salary = 29650 } = employee;

  // 4. Nested Object Destructuring
  const {
    address: { city, state },
  } = employee;

  // 5. Rest Operator
  const { company, ...rest} = employee;
 
  

  // 6. Destructuring in Function Parameter
  function employeeDetails({ name, company }) {
    return `${name} works at ${company}.`;
  }

  // 7. Spread Operator used to create a new object with updated properties
  const updatedEmployee = {
    ...employee,
    age: 25,
    company: "Google",
    salary:39000
  };

  // destructuring the updated employee object
  const { age: updatedAge, company: updatedCompany , salary: updatedSalary } = updatedEmployee;

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 border rounded shadow">
      <h1 className="text-3xl font-bold mb-5">
        Object Destructuring
      </h1>

      <h2 className="text-xl font-semibold mb-3">
        Employee Details
      </h2>

      <p>
        <strong>Name:</strong> {name}
      </p>

      <p>
        <strong>Age:</strong> {age}
      </p>

      <p>
        <strong>Role:</strong> {jobRole}
      </p>

      <p>
        <strong>Company:</strong> {company}
      </p>

      <p>
        <strong>Salary:</strong> {salary}
      </p>

      <p>
        <strong>City:</strong> {city}
      </p>

      <p>
        <strong>State:</strong> {state}
      </p>

      <p>
        <strong>Function Output:</strong>{" "}
        {employeeDetails(employee)}
      </p>
      
        <h2 className="text-xl font-semibold mb-1 mt-4">
        Updated Employee Details
      </h2>

      <p>
        <strong>Updated Age:</strong> {updatedAge}
      </p>

      <p>
        <strong>Updated Company:</strong> {updatedCompany}
      </p>

      <p>
        <strong>Updated Salary:</strong> {updatedSalary}
      </p>
    </div>
  );
}

export default ObjectdestructuringPage;