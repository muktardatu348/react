import useCounter from "./useCounter"
function DecreasingHook() {
const {count, increase, decrease} = useCounter(0)
  return (
    <div>
        <h1>Count: {count}</h1>
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
    </div>
  )
}

export default DecreasingHook
