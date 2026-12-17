import { useNavigate } from "react-router-dom";
function Home() {

const navigate = useNavigate();
  
    return (
    <div>
      <h1 className="px-4 py-2">This is homepage</h1>
      <button className="card p-2 mx-4 text-primary grid align-center" onClick={() => navigate("/students")}>Go To Students</button>
    </div>
  )
}

export default Home
