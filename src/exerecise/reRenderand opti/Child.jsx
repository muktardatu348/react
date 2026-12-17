// import react from "react"

// function Child() {
//     const name = react.memo(
//         {
//         name: "Muktar"
//     }
//     )
//     console.log("rendering...")
//   return (
//     <div>
//       <h1>{name.name}</h1>
//     </div>
//   )
// }

// export default Child


// function Child({ username }) {
//   console.log("Child rendering...");

//   return (
//     <div>
//       <h1>{username}</h1>
//     </div>
//   );
// }

// export default Child;



// import { memo } from "react";

// const Child = memo(function Child({ username }) {
//   console.log("Child rendering...");

//   return (
//     <div>
//       <h1>{username}</h1>
//     </div>
//   );
// });

// export default Child;


// import { memo } from "react";

// const Child = memo(function Child({ user }) {
//   console.log("Child rendering...");
//   return (<div>
//     <h1>{user.name}</h1>;
//     <button onClick={onclick}>click me</button>
//   </div>)
// });

// export default Child;



import { memo } from "react";

const Child = memo(function Child({ onclick }) {
  console.log("Child rendering...");
  return (<div>
    <button onClick={onclick}>click me</button>
  </div>)
});

export default Child;