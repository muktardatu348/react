import {
  useNavigate,
  useParams,
  useSearchParams
} from "react-router-dom";
function StudentNavigation() {
  const navigate = useNavigate();
  const { Id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category");
  return (
    <div>
      <h1>Your Id : {Id}</h1>
      <button onClick={() => navigate("/students/3")}>Student 3</button>
      <button onClick={() => navigate("/students/4")}>Student 4</button>
      <button onClick={() => navigate("/students/5")}>Student 5</button>
      <hr />
      <h1>Category:{category}</h1>
      <button onClick={() => setSearchParams({category:"Cse"})}>Cse</button>
      <button onClick={() => setSearchParams({category:"SE"})}>Se</button>
      <button onClick={() => setSearchParams({category:"Power"})}>power</button>
    </div>
  );
}

export default StudentNavigation;
