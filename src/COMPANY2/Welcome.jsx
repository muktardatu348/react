import { useNavigate } from "react-router-dom"
function Welcome() {
    const navigate = useNavigate()
  return (
    <div>
      <h1>Welcome to our company</h1>
      <p>Manage employees, departments, reports</p>
      <button onClick={()=>{navigate("/companyDashboard")}}>
        Login to Dashboard
      </button>
    </div>
  )
}

export default Welcome
