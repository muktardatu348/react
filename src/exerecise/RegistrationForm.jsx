import { useState } from "react";

function RegistrationForm() {
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [dep, setDep] = useState("");
  const [students, setStudents] = useState([]);

  // Register a student
  function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() === "" || dep.trim() === "") {
      alert("Please fill in all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name,
      dep: dep
    };

    setStudents((previousStudents) => [
      ...previousStudents,
      newStudent
    ]);
    //making the fields empty after input
    setName("");
    setDep("");
     setId("");
  }

  // Delete a student
  function deleteStudent(id) {
    setStudents((previousStudents) =>
      previousStudents.filter((student) => student.id !== id)
    );
  }

  return (
    <div className="container mx-auto p-4">

      <h1 className="bg-green-800 text-white text-center font-bold py-3 rounded">
        Student Registration
      </h1>

      {/* Registration Form */}
      <form onSubmit={handleSubmit} className="my-4">

        <input
          type="text"
          placeholder="Enter your name"
          className="border p-2 ml-2 my-2  rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter your department"
          className="border p-2 mx-2 rounded"
          value={dep}
          onChange={(e) => setDep(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter your Id(Ugr/*****/**)"
          className="border p-2 ml-2 my-2  rounded"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />

        <button
          type="submit"
          className="bg-green-700 text-white px-4 py-2 my-4  rounded"
        >
          Register
        </button>

      </form>

      {/* Student List */}
      <h2 className="text-xl font-bold my-4">
        Registered Students: {students.length}
      </h2>

      {students.map((student) => (
        <div
          key={student.id}
          className="bg-orange-500 shadow text-white p-4 my-3 rounded"
        >
          <h3 className="font-bold text-lg">
            <h2>Name: </h2>{student.name}
          </h3>

          <p><h4>Department: </h4>{student.dep}</p>
          <p><h4>Id No:</h4> {student.id}</p>

          <button
            onClick={() => deleteStudent(student.id)}
            className="bg-red-400 text-white px-3 py-1 rounded mt-2"
          >
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default RegistrationForm;
