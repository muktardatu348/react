import useCounter from "./useCounter"

function Increasehook() {
    const { count, increase, decrease } = useCounter();
  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
    </div>
  )
}

export default Increasehook
