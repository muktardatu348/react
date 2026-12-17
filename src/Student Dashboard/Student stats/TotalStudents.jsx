import { useContext } from "react";
import StudentContext from "../context/StudentContext";

function TotalStudents() {
  const total = useContext(StudentContext);

  return <h2>Total Students: {total}</h2>;
}

export default TotalStudents;