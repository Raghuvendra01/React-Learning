import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  let [counter, SetValue]= useState(1)

  const addValue=()=>{
    SetValue(counter+1);
  }

  const removeValue = ()=>{
    SetValue(counter-1);
  }
  
  

  return (
    <>
      <h1>React learning</h1>
      <h2>Counter Value: {counter}</h2>
      <h2>Counter Vlaue 2nd: {counter} </h2>
      <h2>Counter Vaalue 3rd: {counter}</h2>

      <button onClick={addValue}>Add Value</button>
      <br />
      <button 
      onClick={removeValue}>Remove value</button>
    </>
  )
}

export default App
