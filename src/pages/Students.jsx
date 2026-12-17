import { useNavigate, useSearchParams } from "react-router-dom";
function Students() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const department = searchParams.get("department");
  return (
    <div>
      <h1>Our students</h1>
      <p>Welcome students page</p>
      <hr />
      <button
        className="card p-2 mx-4 text-primary"
        onClick={() => navigate("/students/1")}
      >
        Student 1
      </button>
      <button
        className="card p-2 mx-4 text-primary"
        onClick={() => navigate("/students/2")}
      >
        Student 2
      </button>
      <button
        className="card p-2 mx-4 text-primary pb-4"
        onClick={() => navigate("/students/3")}
      >
        Student 3
      </button>

      <hr />

      <div>

        <h1>Students</h1>
        <p>Department: {department}</p>

      </div>
      
      <div className="bg-gray-100 m-4 p-2 flex flex-wrap">
        <button
          className="card p-2 mx-4 text-primary pb-4"
          onClick={() => {
            setSearchParams({ department: "Software" });
          }}
        >
          Software Department
        </button>
        <button
          className="card p-2 mx-4 text-primary pb-4"
          onClick={() => {
            setSearchParams({ department: "Computer Science" });
          }}
        >
          CSE
        </button>
        <button
          className="card p-2 mx-4 text-primary pb-4"
          onClick={() => {
            setSearchParams({});
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Students;
