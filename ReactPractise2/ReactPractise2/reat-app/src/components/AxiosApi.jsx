import React, { useEffect, useState } from 'react'
import Axios from "axios"

const AxiosApi = () => {
  const [input,setInput]=useState(0)
  const [data, setData] = useState(null)

useEffect(()=>{
  const fetchData=async ()=>{
    try{
    const response=await Axios.get(`https://jsonplaceholder.typicode.com/posts/${input}`)
    setData(response.data);
  } catch(err){
    console.error("Error Message:",err);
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
      <h1 className='text-2xl font-bold'>WHAT IS AXIOS API?</h1>
      <div className='text-xl'>
        <ul className='list-disc list-inside text-xl font-medium text-blue-700'>
          <li>Axios is a third party library for making HTTP requests.</li>
          <li>Axios require installation (npm install axios). </li>
          <li>Axios handle errors better then fetch API.</li>
          <li>Axios automatically converts response to JSON.</li>
          <li>Use axios when we need automatic JSON conversion, error handling. </li>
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

export default AxiosApi
