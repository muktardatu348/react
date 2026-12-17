import { useNavigate } from "react-router-dom"
function Welcome() {
    const navigate = useNavigate()
  return (
    <div>
      <h1 className="mx-4 text-center bg-gray 200 p-4 fw-bolder italics shadow">Welcome to our company page</h1>
      <hr />
      <button className="card grid align-center p-2 mx-4 bg-dark text-white shadow" onClick={()=>{navigate("/companyDashboard")}}>Open company page</button>
    </div>
  )
}

export default Welcome
