//if else statement
// function Cond() {
//     let logged = true;
//     if(logged){
//         return <h1>User logged in!</h1>
//     }else{
//         return <h1>User logged out</h1>
//     }

// import { useState } from "react"

// import { useState } from "react"

 
// }

// export default Cond



//ternary operator


// function Cond() {
//     let logged = true;
//   return (
//     <div>
//       {logged ? "User logged " : "user logged out"}
//     </div>
//   )
// }

// export default Cond



// function Cond() {
//     let logged = false;
//     let loggedOut = true;
//   return (
//     <div>
//       {logged && (<h1>User logged in</h1>)}
//       {loggedOut && (<h1>User logged out</h1>)}
//     </div>
//   )
// }

// export default Cond


//usestate
// function Cond() {
//     const [isLoggedIn, setIsLoggedIn] = useState(true);
//   return (
//     <div>
//         {isLoggedIn ? (<h1>Welcome back</h1>) : (<h1>you are logged out</h1>)}
//       <button onClick={()=>{{setIsLoggedIn(!isLoggedIn)}}}>
//         {isLoggedIn ? "hide" : "show"}
//       </button>
      
//     </div>
//   )
// }

// export default Cond



// using map method
// function Cond() {
//     const courses = ["Biology", "chemistry", "chemistry", "physics"];
//       const students = [
//     { id: 1, name: "Muktar", department: "Software Engineering" },
//     { id: 2, name: "Ahmed", department: "Computer Science" },
//     { id: 3, name: "Sara", department: "Information Technology" }
//   ];

//   return (
//     <div className="grid">
//         <h1 className="bg-black  text-white   px-2 text-center fw-bold">Available Courses</h1>
//       {
//         courses.map((course, index)=>(<h2 className="py-4 mx-2 fw-bold card px-100 text-center" key={index}>{course}</h2>))
//       } 
        
//         <h2  className="bg-black  text-white  px-2 text-center fw-bold">List of students</h2>

//        {students.map((student) => (
//         <div className="py-4 mx-2 fw-bold card px-100 text-center" key={student.id}>
//           <h2>{student.name}</h2>
//           <p>{student.department}</p>
//         </div>
//       ))}
//     </div>
//   )
// }

// export default Cond



// function Cond() {
//   const products = [
//     { id: 1, name: "Apple", price: 100 },
//     { id: 2, name: "Orange", price: 200 },
//     { id: 3, name: "Banana", price: 150 },
//     { id: 4, name: "Carrot", price: 90 }
//   ];

//   const totalPrice = products.reduce((total, product) => {
//     return total + product.price;
//   }, 0);

//   return (
//     <div>
//       <h1 className="bg-green-800 text-white px-2 py-3 text-center font-bold">
//         John Online Market
//       </h1>

//       {products.map((product) => (
//         <div
//           className="bg-orange-400 text-white mx-4 rounded px-2 py-3 text-center font-bold my-3"
//           key={product.id}
//         >
//           <h2>{product.name}</h2>
//           <p>{product.price}</p>
//         </div>
//       ))}

//       <h2>Total Products: {products.length}</h2>
//       <h2>Total Price: {totalPrice}</h2>
//     </div>
//   );
// }

// export default Cond;



//refistration form exercise


