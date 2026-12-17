// import { useEffect, useState } from "react";

// import { useEffect } from "react";

// function ProjFetchingData() {
//     const [users, setUsers] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");

//     useEffect(() => {
//         fetch("https://jsonplaceholder.typicode.com/userss")
//             .then(response => {
//                 if (!response.ok) {
//                     throw new Error("Can't find users");
//                 }

//                 return response.json();
//             })
//             .then(data => {
//                 setUsers(data);
//                 setLoading(false);
//             })
//             .catch(err => {
//                 setError(err.message);
//                 setLoading(false);
//             });
//     }, []);

//     if (loading) {
//         return <h2>Loading...</h2>;
//     }

//     if (error) {
//         return <h2>{error}</h2>;
//     }

//     return (
//         <div>
//             <h1>Users Information</h1>
//             {loading && <h1>loading...</h1>}
//             {error && <h1>{error.message}</h1>}
//             {
//             users.map(user => (

//                 <div key={user.id}>
//                     <h3>Name: {user.name}</h3>
//                     <h3>Email: {user.email}</h3>
//                 </div>
//             ))}
//         </div>
//     );
// }

// export default ProjFetchingData;

// function ProjFetchingData() {

//     const [users, setUsers] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");

//     useEffect(()=>{

//         async function getUser(){
//            try{

//             const response = await fetch("https://jsonplaceholder.typicode.com/users")
//             if (!response.ok) {
//         throw new Error("Couldn't fetch data");
//     }
//             const data = await response.json()
//             setUsers(data)

//            }catch(error){
//                 setError(error.message)
//            }finally{
//             setLoading(false)
//            }
//         }

//         getUser();
//     },[])
//   return (
//     <div>
//       <h1>user information</h1>
//       {loading && <h3>Loading...</h3> }
//       {error && <h3>{error}</h3> }
//       {
//         users.map((user)=>{
//             return <div key={user.id}>
//                 <h4>name: {user.name}</h4>
//                 <h5>email: {user.email}</h5>
//             </div>
//         })
//       }
//     </div>
//   )
// }

// export default ProjFetchingData

import { useEffect, useState } from "react";

function ProjFetchingData() {
  // Store students
  const [user, setUser] = useState([]);

  // Form states
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");

  // Other states
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

//   async function deleteStudent(id) {
//   try {
//     const response = await fetch(
//       `http://localhost:3400/deleteStudent/${id}`,
//       {
//         method: "DELETE"
//       }
//     );

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.error);
//     }

//     console.log(data.message);

//     await getUser();

//   } catch (err) {
//     console.log(err.message);
//   }
// }

// async function updateStudent(id) {
//   try {
//     const response = await fetch(
//       `http://localhost:3400/updateStudent/${id}`,
//       {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           name: "Abebe",
//           department: "Software Engineering",
//           email: "abebe@example.com"
//         })
//       }
//     );

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.error);
//     }

//     console.log(data.message);

//     await getUser();

//   } catch (err) {
//     console.log(err.message);
//   }
// }


  // GET: Fetch students
  async function getUser() {
    try {
      const response = await fetch("http://localhost:3400/getUser");

      if (!response.ok) {
        throw new Error("Failed to fetch students");
      }

      const data = await response.json();

      setUser(data);
    } catch (err) {
      setError(err.message);
    }
  }



  // Load students when component mounts
  useEffect(() => {
    async function fetchStudents() {
      try {
        const response = await fetch("http://localhost:3400/getUser");

        if (!response.ok) {
          throw new Error("Failed to fetch students");
        }

        const responseText = await response.text();

        console.log("Status:", response.status);
        console.log("Response:", responseText);

        const data = JSON.parse(responseText);

        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchStudents();
  }, []);

  // POST: Add new student
  async function handleSubmit(e) {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      const response = await fetch("http://localhost:3400/addStudent", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name,
          department,
          email,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to add student");
      }

      setMessage(data.message);

      // Clear form
      setName("");
      setDepartment("");
      setEmail("");

      // Refresh student records
      await getUser();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1>Student Management</h1>

      <h2>Add New Student</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
        />

        <br />
        <br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br />
        <br />

        <button type="submit">Add Student</button>
      </form>

      {message && <p>{message}</p>}

      {error && <p>{error}</p>}

      <hr />

      <h2>Student Records</h2>

      {loading && <p>Loading students...</p>}

      {!loading && user.length === 0 && <p>No students found.</p>}

      {!loading && user.length > 0 && (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>
            {user.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.department}</td>
                <td>{item.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ProjFetchingData;
