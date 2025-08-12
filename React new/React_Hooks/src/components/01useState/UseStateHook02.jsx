import React from 'react'
import { useState } from 'react'

const UseStateHook02 = () => {

    const[data,setData] = useState({
        name:"kushal",
        age:25,
        company:"infosys",
        role:"Developer"
    })
   

    /*
    // All at once
    function changeData(){
        setData({
            name:"Raki",
            age:25,
            company:"Accenture",
            role:"SAP_ABAP"

        })
    }

    */

    // Individual update
  function changeData(){
        setData((prev)=> 
                 ({
                    ...prev,
                    company:"Accenturee",
                    age:30
                })
            
             )
        
    }

  return (
    <div>
        <h3>My name is {data.name}</h3>
        age : {data.age} <br />
        company: {data.company} <br />
        role : {data.role}

       <br /><br />
    <button onClick={changeData}>change Data</button>
    </div>
  )
}

export default UseStateHook02

// instead of doing separate we can do all at once
// import React from 'react'
// import { useState } from 'react'

// const UseStateHook02 = () => {

//     const[name,setName] = useState("Kushal")
//     const[age,setAge] = useState(20)
//     const[branch,setBranch] = useState("computer_science")
//     const[college,setCollege]=useState("JSSATE")    
 

//   return (
//     <div>
//         <h3>My name is {name}</h3>
//         <p>my age is {age} and branch is {branch}</p>
//         <p>my clg is {college}</p>
//     </div>
//   )
// }

// export default UseStateHook02