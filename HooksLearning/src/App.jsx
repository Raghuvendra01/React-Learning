import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


/*
1. What are Hooks in React?
Hooks are special functions provided by React
that allow functional components to use React features like state,
lifecycle management, context, and more.
 
Hooks ki help se hum React components ke andar special functionalities use kar sakte hain.

For example:
- useState()– Component ke andar data store aur update karna.
- useEffect() – API calls aur external side effects handle karna.
- useContext() – Components ke beech data share karna.
- useRef() – DOM elements ko access karna aur mutable values store karna.
- useMemo() – Expensive calculations ko optimize karna.
- useCallback() – Functions ko unnecessary recreate hone se bachana in certain situations.*/
function App() {
  // use state 2 element ka array return krta hn 
  // conuter ek value store krta hn, SetValue ek function hold krta hn jo react framework ne return ki hn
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
