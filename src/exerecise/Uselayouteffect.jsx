import { useLayoutEffect, useRef, useState } from "react";

function UseLayoutEffect() {
  const boxRef = useRef(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const boxWidth = boxRef.current.getBoundingClientRect().width;

    setWidth(boxWidth);
  }, []);

  return (
    <div>
      <h1>useLayoutEffect Practice</h1>

      <div
        ref={boxRef}
        style={{
          width: "300px",
          height: "100px",
          backgroundColor: "lightblue",
        }}
      >
        My Box
      </div>

      <p>Box width: {width}px</p>
    </div>
  );
}

export default UseLayoutEffect;