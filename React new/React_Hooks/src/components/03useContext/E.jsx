import React, { useContext } from 'react'
import { NameContext ,EmailContext } from './UseContext_01'



const E = () => {

  let name = useContext(NameContext)
  let email = useContext(EmailContext)


  return (
    <div><h4>i am student E and my username is {name} and email is {email}</h4></div>
  )
}

export default E


//note :  Hooks like useContext can only be called inside the body of a functional component 





// note : when we have multiple contect it is little hard to pass the context in consumet
// to overcome this we use react hook useContext

/*//  by usercontext and user consumer both  for username and email
import { NameContext,EmailContext } from "./UseContext_01";
import React from 'react'

const E = () => {
  return (
    <div>
     <EmailContext.Consumer>
       {email =>
                  <NameContext.Consumer>
                    {name => <h4>i am student E and my username is {name} and email is {email}</h4>}
                  </NameContext.Consumer>
       }
     </EmailContext.Consumer>
      
    </div>
  )
}

export default E
*/


/*// by usercontext and user consumer only for username 
import React from 'react'
import F from './F'
import { NameContext } from './UseContext_01'

const E = () => {
   return (
      <div>
          <NameContext.Consumer>
               {value => <h4> I am student  E and my useraname is {value} </h4> } 
           </NameContext.Consumer>
      </div>
    )
}

export default E;
*/

// BY prop drilling
/*
import React from 'react'
import F from './F'

const E = (props) => {
  return (
    <div>
        I am student  E and username is {props.username}
        <F username={props.username} />
    </div>
  )
}

export default E
*/
