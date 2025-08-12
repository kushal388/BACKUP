import { useState } from 'react'
import UseStateHook from './components/01useState/UseStateHook'
import UseStateHook01 from './components/01useState/UseStateHook01'
import UseStateHook02 from './components/01useState/UseStateHook02'
import UseEffectHook from "./components/02useEffect/UseEffectHook01"
import UseEffectHook01 from './components/02useEffect/UseEffectHook01'
import UseContext_01 from './components/03useContext/UseContext_01'
import UseReducerHook from './components/04UseReducer/UseReducerHook'
import UseRefHook_01 from './components/05UseRef/UseRefHook_01'
import UseRefhook_02 from './components/05UseRef/UseRefhook_02'
import UseMemoHook01 from './components/06UseMemo/UseMemoHook01'
import UseCallBackHook from './components/07useCallBack/UseCallBackHook'


function App() {
  
  

  return (
    <>
      <h2>All about hooks</h2>
      
      {/* <div>
            <h4>UseState</h4>
            <UseStateHook />
            <UseStateHook01 />
            <UseStateHook02 />
      </div> */}

          
      {/*       
      <div>
            <h4>UseEffect</h4>
            <UseEffectHook01 />
            
      </div>  */}


    {/*       
      <div>
            <h4>UseContext</h4>
            <UseContext_01  />
            <p>Check before UseContext_01 run before running <p>
            
      </div> */}


      {/* 
      <div>
            <h4>UseReducer</h4>
            <UseReducerHook />
            
      </div> */}

      {/* <div>
            <h4>UseRef</h4>
            <UseRefHook_01 />
            <UseRefhook_02 />
            
      </div> */}


      {/* <div>
            <h4>UseMemo Hook</h4>
            <UseMemoHook01 />
              
      </div> */}

      <div>
            <h4>UseCallBack Hook</h4>
            <UseCallBackHook />
              
      </div>


      

    </>
  )
}

export default App
