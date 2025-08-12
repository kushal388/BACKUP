import React from 'react'
import E from './E'

const C = () => {
  return (
    <div>
         I am student  C
         <E  />
        
    </div>
  )
}

export default C




/*// context consumer and provider on c

import React from 'react'
import { NameContext } from './UseContext_01'

const C = () => {
  return (
    <div>
        <NameContext.Consumer>
             {value => <h4> I am student  C and my useraname is {value} </h4> } 
         </NameContext.Consumer>
    </div>
  )
}

export default C
*/





 // Prop drilling
 /*
import React from 'react'
import E from './E'

const C = (props) => {
  return (
    <div>
         I am student  C
         <E username ={props.username} />
        
    </div>
  )
}

export default C
*/