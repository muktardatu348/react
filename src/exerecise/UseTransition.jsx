// //It means React can prioritize urgent updates over transition updates.
// import { useState, useTransition } from "react";

// function UseTransition() {
//   const [search, setSearch] = useState("");
//   const [results, setResults] = useState([]);
//   const [isPending, startTransition] = useTransition();

//   function handleSearch(e) {
//     const value = e.target.value;

//     setSearch(value);

//     startTransition(() => {
//       setResults(
//         ["Apple", "Banana", "Orange", "Mango"].filter((item) =>
//           item.toLowerCase().includes(value.toLowerCase())
//         )
//       );
//     });
//   }

//   return (
//     <div>
//       <input
//         value={search}
//         onChange={handleSearch}
//         placeholder="Search fruits..."
//       />

//       {isPending && <p>Updating results...</p>}

//       {results.map((item) => (
//         <p key={item}>{item}</p>
//       ))}
//     </div>
//   );
// }

// export default UseTransition;


// import { useState, useTransition } from "react"

// function UseTransition() {
//     const [search, setSearch] = useState("");
//     const [result, setResult] = useState("");

//     const [isPending, startTransition] = useTransition()
// const value = e.target.value

//   startTransition(() => {
//   setResult(value);
// });
//   return (
    
//     <div>
//         {isPending && <h1>Is pending...</h1>}
//         <h1>{result}</h1>
//       <input type="text"
//       value={search}
//      onChange={(e) => setSearch(value)}
//     </div>
//   )
// }

// export default UseTransition



import { useState, useTransition } from "react";

function UseTransition() {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState("");

  const [isPending, startTransition] = useTransition();

  function handleSearch(e) {
    const value = e.target.value;

    // Urgent update
    setSearch(value);

    // Non-urgent update
    startTransition(() => {
      setResult(value);
    });
  }

  return (
    <div>
      <h1>UseTransition Practice</h1>

      <input
        type="text"
        value={search}
        onChange={handleSearch}
        placeholder="Type something..."
      />

      {isPending && <p>Updating...</p>}

      <h2>Result: {result}</h2>
    </div>
  );
}

export default UseTransition;
