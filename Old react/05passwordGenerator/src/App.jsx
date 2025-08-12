import { useState, useCallback , useEffect ,useRef} from 'react'


function App() {
 const[ length, setLength] = useState(8)
 const[numberAllowed, setNumberAllowed] = useState(false)
 const[charAllowed, setCharAllowed] = useState(false)
 const[password, setPassword] = useState("")
 
 /* useRef -> { whenever we wanted  reference of something will use this
 to use the reference  we can pass the reference in any argumetn ,input ,fun}
 like this      ref={passworRef}


*/

 const passworRef = useRef(null) // initially to null

/*

useCallback -> memorize the function, the memories or thread which can be reusable the will kept

*/

 const passwordGenerator = useCallback( ()=>{
  let pass =""
  let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

  if(numberAllowed) str += "0123456789"
  if(charAllowed) str += "!@#$%^&*-_+=[]{}~`"


  for (let i = 1; i <=length; i++) {
    let char = Math.floor(Math.random() * str.length + 1)
    pass += str.charAt(char)
  }

  setPassword(pass)


} , [length, numberAllowed, charAllowed,setPassword])

const copyPasswordToClipboard = useCallback(()=> { 


  passworRef.current?.select()
  passworRef.current?.setSelectionRange(0,99) // to select  the range of 99
  window.navigator.clipboard.writeText(password)

},[password])

/*
useEffect 
-> to rendering the code
here we need to call  passwordGenerator function to get the password generator

 [in react when some component render that we cannot controle , it will setvalue,setstate 
to use we can use useEffect or some button ]

useEffect no need to store in anyother variable like others

syntax => useEffect(fn(), dependecies)

[dependences ] = [length,numberAllowed,charAllowed,passwordGenerator]
when any of this function chnages useffect will render again
for exapmle  if we change length it will automatically re render again

*/

useEffect(() => {passwordGenerator()}, [length,numberAllowed,charAllowed,passwordGenerator])

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4  py-3 my-8 bg-gray-800 text-orange-500" >
      <h1 className='text-white text-center my-3 '>Password generator</h1>
      <div className="flex shadow rounded-lg overflow-hidden mb-4">
       
         <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-4  bg-amber-100"
            placeholder="Password"
            readOnly
           ref={passworRef}
        />

        <button onClick={copyPasswordToClipboard} className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 cursor-pointer relative">
           copy
        </button>
       
        
     </div>

     <div className='flex text-sm gap-x-2'>
     <div className='flex items-center gap-x-1'>
          <input
                type='range'
                min={6}
                max={100}
                value={length}
                className='cursor-pointer'
                onChange={(e) => {setLength(e.target.value)}}
             />
             <label>Length: {length}</label>
      </div>
      <div className='flex items-center gap-x-1'>
          <input
                type='checkbox'
                defaultChecked={numberAllowed}
                id="numberInput"
                onChange={() =>{
                  setNumberAllowed((prev) => !prev);

                }}
                
             />
             <label htmlFor='numberInput'>Numbers</label>
      </div>
      <div className='flex items-center gap-x-1'>
          <input
                type='checkbox'
                defaultChecked={charAllowed}
                id="charInput"
                onChange={() =>{
                  setCharAllowed((prev) => !prev);

                }}
                
             />
             <label htmlFor='charInput'>Characters</label>
      </div>

     </div>


   </div>    

</>
  )
}

export default App

