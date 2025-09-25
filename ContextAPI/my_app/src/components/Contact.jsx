import React from 'react'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

function Contact() {
  const phone = useContext(AppContext);
  return (
    
    <div>
      <h3>Contact  {phone}</h3>
    </div>
  )
}

export default Contact
