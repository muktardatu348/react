import { memo } from "react";

function UseCalbackWithmemo({greet}) {
    console.log("Child rendered.");
  return (
    <div>
      <button onClick={greet}>
        Greet
      </button>
    </div>
  )
}

export default UseCalbackWithmemo