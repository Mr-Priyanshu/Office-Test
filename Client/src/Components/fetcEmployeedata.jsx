    {/* Build a react component that fetches employee data from the above API and display it in a table */}


import { useState, useEffect } from 'react';
//use arrow function
export const FetchEmployeedata = () => {
//use useState to store employee data
  const [employees, setEmployees] = useState([]);
 //display a loading indicator while fetching data
 const [loading, setLoading] = useState(true);
//also display error message if api fails 
 const [error, setError] = useState(null);
//use useEffect to fetch employee data
  useEffect(() => {
    const getEmployees = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/employees');
        const data = await response.json();
        setEmployees(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching employees:', error);
        setLoading(false);
        setError(error);
      }
    };
    getEmployees();
  }, []);

  return (
    <>
      <div>
        <h1>Employee Data</h1>
        {loading ? (
          <p>Loading...</p>
        ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(employee => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>{employee.name}</td>
                <td>{employee.department}</td>
                <td>{employee.salary}</td>
                <td>
                <button>Update</button>
                <button>Delete</button>
              </td>
            </tr>
          ))}
          </tbody>
        </table>
        )}
        {error && <p>Error: {error.message}</p>}
      </div>
    </>
  )
}   


