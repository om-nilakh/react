import { useState } from 'react';
import './App.css'

function App() {

let [counter , setcounter] = useState(0);

const incrCounter =  () => {
  if(counter < 20)
  {setcounter(counter+1)}
}
const decrCounter = () => {
  if (counter > 0) {
    setcounter(counter-1)
  }
}
  return (
    <>
    <h1>yo broskie</h1>
    <h2>counter Value : {counter}</h2>

    <button
    onClick={incrCounter}
    >increase Value : {counter}</button>
    <br /><br />
    <button
    onClick={decrCounter}
    >decrease Value</button>

    </>
  )
}

export default App
