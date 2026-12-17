// import { useState, useDeferredValue } from "react";

// function UseDeferredValue() {
//   const [search, setSearch] = useState("");
//   const deferredSearch = useDeferredValue(search);

//   return (
//     <div>
//       <h1>useDeferredValue Practice</h1>

//       <input
//         type="text"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         placeholder="Search..."
//       />

//       <p>Search: {search}</p>
//       <p>Deferred Search: {deferredSearch}</p>
//     </div>
//   );
// }

// export default UseDeferredValue;


import { useState, useDeferredValue, useMemo } from "react";

function UseDeferredValue() {
  const [search, setSearch] = useState("");

  // React can defer this value
  const deferredSearch = useDeferredValue(search);

  // Generate a large list
  const items = Array.from({ length: 10000 }, (_, index) => 
    `Product ${index + 1}`
  );

  // Filter using the deferred value
  const filteredItems = useMemo(() => {
    return items.filter((item) =>
      item.toLowerCase().includes(deferredSearch.toLowerCase())
    );
  }, [deferredSearch]);

  return (
    <div>
      <h1>useDeferredValue Practice</h1>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products..."
      />

      {search !== deferredSearch && <p>Updating results...</p>}

      <h3>Results: {filteredItems.length}</h3>

      {filteredItems.slice(0, 20).map((item) => (
        <p key={item}>{item}</p>
      ))}
    </div>
  );
}

export default UseDeferredValue;