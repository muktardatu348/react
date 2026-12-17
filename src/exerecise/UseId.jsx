import { useId } from "react"
function UseId() {
    const unId = useId();
    const emailId = useId();
  return (
    <div>
        <h1>{unId}</h1>
        <h1>{emailId}</h1>
      <label htmlFor={unId}>username</label>
      <input id={unId} type="text" />
       <label htmlFor={emailId}>email</label>
      <input id={emailId} type="email" />
    </div>
  )
}

export default UseId
