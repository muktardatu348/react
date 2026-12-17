import StudentContext from "./context/StudentContext";
import Dashboard from "./Student Dashboard/Dashboard";

function SMsystem() {
  return (
    <StudentContext.Provider value={100}>
      <Dashboard />
    </StudentContext.Provider>
  );
}

export default SMsystem;