import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  
  let myObj = {
    username : "Kushal"
  }

  let newArr = [1,2,3,4]

  return (
    <>
    <h1 className='bg-green-400 text-black p-4 rounded-xl mb-4'>Tailwind test</h1>
   
     <Card company="infosys" someObj = {myObj} someArr = {newArr}/>

     <Card company="infosys" btnTxt = "apply here"/>
    <Card company="wipro" btnTxt = "apply here" />
    <Card company="TCS"  />
      </>
  )
}

export default App


 /*
 Note : 

 we can pass only in form of objects  while passing remeber how createelement works in react 
 <Card company="infosys" someObj = {myObj} someArr = {newArr}/>

 */
