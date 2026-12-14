import{ useState } from 'react'
import './App.css'
function App() {
  const [count, setCount] = useState(0);

  function handleIncrement() {
    setCount(count + 1);
  }

  function handleDecrement() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function handleReset() {
    setCount(0);
  }

  return (
    <>
    <div className="min-h-screen w-full flex justify-center items-center">
  <div className="bg-[#E8D3AD] p-8 rounded-2xl text-center">
    <h1 className="text-blue-600">Counter App</h1>
    <h2>{count}</h2>

    <div className="flex justify-center gap-5">
      <button className="bg-green-500 px-8 py-3 rounded-lg" onClick={handleIncrement}>+</button>
      <button className="bg-red-500 px-8 py-3 rounded-lg" onClick={handleDecrement}>-</button>
    </div>

    <div className="mt-5 flex justify-center">
      <button className="bg-blue-500 px-8 py-3 rounded-lg" onClick={handleReset}>Reset</button>
    </div>
  </div>
</div>
   </>
  )
}
 
export default App
