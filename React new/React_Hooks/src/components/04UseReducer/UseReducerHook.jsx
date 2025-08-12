import React, { useReducer } from 'react'

const UseReducerHook = () => {

    let initialState ={count :0}

    // reducer function
    const reducer =(state , action) =>{

        switch(action.type){

            case "increase" : { return {count :state.count + 1} }
            case "decrease" : { return {count :state.count - 1 }}
            case "input"    : { return {count : action.payload}}
            default : { return state}
        }

        
    }

    // useReduce hook
    const[state, dispatch  ] =useReducer(reducer, initialState)



  return (
    <div>
        <h3>count :{state.count}</h3>
        <br />
        
        <button onClick={() => dispatch( { type : "increase"})}>Increase</button>
        <button onClick={() => dispatch( {type :"decrease"})}>Decrease</button>
        <br />
        <input type="Number" value={state.count} 
            onChange={ (e) => dispatch ({ 
                                    type:"input",
                                    payload:Number(e.target.value)
                                    })
                }
        />


        <br /><br />
   

        <div>&lt;!-- note : here dispatch is same as setState in useState's setCount(count+1) --&gt;</div>

    </div>
  )
}

export default UseReducerHook