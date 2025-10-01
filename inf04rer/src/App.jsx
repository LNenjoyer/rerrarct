import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import * as React from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';


function App() {
  const [value1, setValue1] = useState(255)
  const [value2, setValue2] = useState(255)
  const [value3, setValue3] = useState(255)
function Color(){
  document.getElementById("boxviev").style.backgroundColor= "rgb("+value1+','+value2+','+value3+')';
}
function Pob(){
  document.getElementById("heh").style.backgroundColor= "rgb("+value1+','+value2+','+value3+')';
  document.getElementById("heh").textContent= "rgb("+value1+','+value2+','+value3+')';


}
   
  return (
    <>
    <div id='boxviev' style={{backgroundColor: 'white'}}>
      
    </div>
    <div className='manain'>
      <div className='row'>
      <a>R</a>
      <input type='range' onClick={(e)=>{setValue1(e.target.value); Color()}} onChange={(e)=>{setValue1(e.target.value); Color()}}
      max={255}
      value={value1}
      />
      <a>{value1}</a>
      </div>

      <div className='row'>
      <a>G</a>
      <input type='range' onClick={(e)=>{setValue2(e.target.value); Color()}} onChange={(e)=>{setValue2(e.target.value); Color()}}
      max={255}
      value={value2}
      />
      <a>{value2}</a>
      </div>

<div className='row'>
      <a>B</a>
      <input type='range' onClick={(e)=>{setValue3(e.target.value); Color()}} onChange={(e)=>{setValue3(e.target.value); Color()}}
      max={255}
      value={value3}
      />
      <a>{value3}</a>
      </div>
    <div >
      <button onClick={(e)=>Pob()}>Pobierz</button>
      <h1 id='heh'> </h1>
      
    </div>

    </div>
    




    </>
  )
}

export default App
