import { useState } from "react";
import UseEffect from "./exerecise/UseEffect";
function App3() {
    const [show, setShow] = useState(true);

    return (
        <div>
            <button className="border border-black p-2 m-4" onClick={() => setShow(!show)}>
                Show / Hide Timer
            </button>

            {show && <UseEffect />}
        </div>
    );
}
export default App3