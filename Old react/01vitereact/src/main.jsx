import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from "./App.jsx";


function MyApp(){
  return(
    <h4> Custom React app</h4>
  )
}


const reactElement = {
  type : 'a',
  props : {
      href : 'https://google.com',
      target : '_blank'
  },
  Children : 'click me to visit Google'
}
// it wont work bcz it is not in the form what react is expecting


const anotherElement = (
  <a href='https://google.com' target='_blank'>Visit Google</a>
)
 // it will work shows visit google

const anotherUser = "kushal chaturvedi"

/*
const reactElement = React.createElement(
  'a',
  {href :'https://google.com', target : '_blank'},
  'click me to visit   ',
  anotherUser

)
 // it will work shows click me to visit
*/
createRoot(document.getElementById('root')).render(
  reactElement
)
