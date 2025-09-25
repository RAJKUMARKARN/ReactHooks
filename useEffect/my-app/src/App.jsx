import { useState , useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
   const [count , setCount] = useState(0);

   //useEffect for setTimeout
   useEffect(()=>{
      setTimeout(()=>{
         setCount((count)=> count +1);
      },2000)
   },[])
    // useEffect(callbackfuntion, dependecies)
    // also works on useEffect(cb )
    // also works on useEffect(cb,[] )


  return (
    <>
     <h1>I've rendered {count} times</h1>
    </>
  )
}

export default App
