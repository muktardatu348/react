import { createPortal } from "react-dom";

function Modal() {
  return createPortal(
    <div>
      <h2>Student Details</h2>
      <p>Welcome to the student dashboard!</p>
    </div>,
    document.getElementById("modal-root")
  );
}

export default Modal;