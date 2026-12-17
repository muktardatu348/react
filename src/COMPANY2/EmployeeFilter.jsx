import { useSearchParams, useOutletContext } from "react-router-dom";
function EmployeeFilter() {
    const [params, setParams] = useSearchParams();
    const department = params.get("department");
    const {filtered} = useOutletContext();
  return (
    <div>
      <h2>Employee Filter</h2>

      <p>Selected Department: {department}</p>
      <h2>{filtered}</h2>

      <button className="card p-2 " onClick={() => setParams({ department: "IT" })}>
        IT
      </button>

      <button className="card p-2 " onClick={() => setParams({ department: "HR" })}>
        HR
      </button>

      <button className="card p-2 " onClick={() => setParams({ department: "Finance" })}>
        Finance
      </button>
    </div>
    
  )
}

export default EmployeeFilter
