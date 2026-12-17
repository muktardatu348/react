// import { useRef, useImperativeHandle } from "react";

// function Child({ ref }) {
//   const inputRef = useRef(null);

//   useImperativeHandle(ref, () => ({
//     focusInput() {
//       inputRef.current.focus();
//     },
//   }));

//   return <input ref={inputRef} placeholder="Enter your name" />;
// }

// export default Child;

import { useRef, useImperativeHandle } from "react";

function Child({ ref }) {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focusInput: () => {
      inputRef.current.focus();
    },
  }));

  return <input ref={inputRef} placeholder="Enter your name" />;
}

export default Child;