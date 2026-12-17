import ActiveStudents from "./ActiveStudents";
import TotalStudents from "./TotalStudents";

function StudentStats() {
  return (
    <div>
      <h2>Student Statistics</h2>
     <TotalStudents />
     <ActiveStudents />
    </div>
  );
}

export default StudentStats;