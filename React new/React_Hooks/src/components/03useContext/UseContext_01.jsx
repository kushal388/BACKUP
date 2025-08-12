import React,{createContext} from 'react'
import A from "./A"
import B from "./B"
import C from "./C"

export let  NameContext = React.createContext()
export let  EmailContext = React.createContext()

const UseContext_01 = (props) => {

  let username = "Kushal"
  let useremail ="kushal@gmail.com"

  

  return (
          <div>
              <h5>UseContext 01 demo .. by Usecontext  provider and consumer</h5>
          <br />
      
              {/*  // propdrilling
              <A username ={username}/>
              <B username ={username}/> 
              <C username ={username}/> */}

                {/*  only one context*/}
                {/* <NameContext.Provider value={username}>
                          <C/>
                </NameContext.Provider> */}

                {/* both user and EmailContext */}

                <EmailContext.Provider value={useremail}>
                  <NameContext.Provider value={username}>
                      <C/>
                  </NameContext.Provider>
                </EmailContext.Provider>
      

              
          </div>
  )
}

export default UseContext_01





/*  // ** PROP DRILLING ************

import React from 'react'
import A from "./A"
import B from "./B"
import C from "./C"



const UseContext_01 = (props) => {

  let username = "kushal"

  return (
          <div>
              UseContext 01 demo ..
          <br />
          <br />

              <A username ={username}/>
              <B username ={username}/>
              <C username ={username}/>

              
          </div>
  )
}

export default UseContext_01


*/