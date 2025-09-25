import { useState } from 'react'

import Footer from './components/Footer'
import './App.css'

import Profile from './components/profile'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Profile/>
    
    <Footer/>  
   
    </>
  )
}

export default App
