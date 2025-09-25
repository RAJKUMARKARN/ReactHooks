import React, { useState } from 'react'
import './App.css'


const App = () => {

// const [color, setColor] = useState('Red');
// const [Brand, setBrand] = useState('BMW');
// const [Model, setModel] = useState('M5');
// const [year, setyear] =   useState(2025);
// const [color, SetColor]= useState('Black');
const [car, setCar] = useState({
 Brand :"BMW",
 Model :"M5 Competition",
 year: 2025,
 color:"Black"

})
const [count , setCount]= useState(0);


const ChangeColor =()=>{
  setCar({...car,color:"Blue"});
}

const increment =()=>{
   setCount(count +1);
}
const decrement =()=>{
  setCount(count -1);
}
const Reset=()=>{
  setCount(0)
}




  return (
    <div>
      <h1>My {car.Brand}</h1>
      <h2>It us a {car.color} {car.Model} from {car.year}</h2>
      <button onClick={ChangeColor}>Blue</button>
      <h1>Count: {count}</h1>
      <button onClick={increment}>Increase</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={Reset}>Reset</button>
    </div>
  )
}

export default App
