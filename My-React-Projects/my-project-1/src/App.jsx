import { useState } from 'react'
import './App.css';
import Compo2 from './Compo2';
import Compo3 from './Compo3';
import Compo4 from './Compo4';
import Compo5 from './Compo5';


function App() {
  let name = "React";

  let age = 22;

  let isActive = true

  const Click = () => {
    console.log("Hey, Hi everyone!")

    console.log(isActive)
  }

  return (
    <>
      <div className="container">
        <h1 className="main-title">
          Hello, Welcome to {name} World!
        </h1>

        <h2 className="status">I am Tejaswini and I am {age} years old</h2>

        <h1 className="status">
          {age >= 18 ? "You are Adult" : "You are Child"}
        </h1>

        <button className="one" onClick={Click}>Click On Me</button>

        <div className="cards">
          <Compo2 />
          <Compo3 />
          <Compo4 />
          <Compo5 />
          
        </div>
      </div>
    </>

  )
}

export default App
