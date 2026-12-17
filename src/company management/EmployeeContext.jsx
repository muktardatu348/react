import { createContext, useState, useEffect } from "react";
const EmployeeContext = createContext();

export function EmployeeProvider({ children }) {
const [employees, setEmployees] = useState([]);

useEffect(() => {
    fetch("http://localhost:2000/employees")
        .then((res) => res.json())
        .then((data) => setEmployees(data))
        .catch((err) => console.log(err));
}, []);

  return (
    <EmployeeContext.Provider value={{ employees, setEmployees }}>
      {children}
    </EmployeeContext.Provider>
  );
}

export default EmployeeContext;