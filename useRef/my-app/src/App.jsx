import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect, useRef } from 'react'

function App() {
  // const [Value, setValue] = useState(0);
  // const count = useRef(0);
  //  useEffect(()=>{
  //   count.current = count.current+1;
  //  })
  const inputElement = useRef()
  const btnClicked=()=>{
    console.log(inputElement.current.value);
    inputElement.current.style.background="blue";
  }
  return (
    <>
     {/* <button onClick={()=>{setValue(Value-1)}}>-1</button>
     <h1>{Value}</h1>
     <button onClick={()=>{setValue(Value+1)}}>+1</button>
     <h1>Render Count:{count.current} </h1> */}
     <input type="text" ref={inputElement} />
     <button onClick={btnClicked}>Click Here</button>
    </>
  )
}

export default App
