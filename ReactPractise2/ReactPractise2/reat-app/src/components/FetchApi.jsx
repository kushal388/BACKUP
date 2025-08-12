import React, { useEffect, useState } from 'react'

const FetchApi = () => {
  const [input,setInput]=useState(1)
  const [data,setData]=useState(null)

  useEffect(()=>{
    const fetchData=async ()=>{
      try{
        const response=await fetch(`https://jsonplaceholder.typicode.com/posts/${input}`)
        const result= await response.json()
        setData(result)

      }catch(err){
        console.error("Error:",err)
      }
    }
    if (input) fetchData();
  },[input])

  const handleChange=(e)=>{
    setInput(e.target.value)
  }
  return (
    <>
    <div className='p-4'>
      <h1 className='text-2xl font-bold'>WHAT IS FETCH API?</h1>
      <div className='text-xl'>
        <ul className='list-disc list-inside text-xl font-medium text-blue-700'>
          <li>Fetch API  is a  built-in javascript function that allows usto make HTTP requests.</li>
          <li>No installation is needed. </li>
          <li>Fetch API does not automatically handles errors.</li>
          <li>Fetch API doesnot  automatically converts response to JSON.</li>
          <li>Use Fetch API when we want a simple,lightweight solution and dont need advance feature. </li>
        </ul>
      </div>
    </div>
      
       {/* PART-1  */}

    <div className="p-4">
  <h2 className="text-xl font-semibold mb-2">Fetching data using Axios:</h2>
  <div className="border p-3 rounded bg-gray-100">
    {data ? (
      <p className="text-green-700 font-medium text-xl">Title: {data.title}</p>
    ) : (
      <p className="text-gray-500 italic">Loading...</p>
    )}
  </div>
</div>

<div className='p-4 '>
  <input type="number" value={input} onChange={handleChange} className='border-1 p-2 w-100'/>
</div>
    </>
  )
}

export default FetchApi
