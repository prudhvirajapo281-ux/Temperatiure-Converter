import React, { useState } from 'react'
import './App.css'
function App()
{
  const[celsius,setCelsius]=useState('')
  const[fahrenheit,setFahrenheit]=useState('')

  const handleCelsiusChange=(e)=>{

    const value=e.target.value
    setCelsius(value)
    if(value==='')
    {
      setFahrenheit('')

    }
    else{
      setFahrenheit(((value*9)/5)+32)
    }
  }

  const handleFahrenheitChange=(e)=>
  {
    const value=e.target.value
    setFahrenheit(value)
    if(value==='')
      {
        setCelsius('')
      }
      else{
        setCelsius(((value-32)*5)/9)
      }
    
  }
  function validateInput(value)
  {
    
  }
  return(
    <>
     <center id="container">
      <h1 id="heading">Temperature converter</h1>
      <h2 id="c-heading"> Enter The Temperature In Celsius </h2>
      <input type="number" 
      id="cs" 
      value={celsius}
      onChange={handleCelsiusChange}
      />
       <h2 id="f-heading"> Enter The Temperature In Fahrenheit  </h2>
      <input type="number"
       id="fh" 
       value={fahrenheit}
       onChange={handleFahrenheitChange}
      />
      </center> 
    </>
  )
}

export default App