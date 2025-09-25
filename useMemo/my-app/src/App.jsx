import { useState } from 'react'
import './App.css'

function App() {
  const [number , setNumber] = useState(0);
  const [counter, setCounter] = useState(0);

  function cubeNum(num){
    console.log('Calculation Done')
    return Math.pow(num,3);

  }
  const result = cubeNum(number);
  return (
    <>
      <input type="Number" value={number} onChange={(e)=>{
        setNumber(e.target.value)
      }}/>
      <h1>Cube of the Number : {result}</h1>
      <button onClick={()=>{setCounter(counter+1)}}>Counter ++</button>
      <h1> Counter : {counter}</h1>
    </>
  )
}

export default App
