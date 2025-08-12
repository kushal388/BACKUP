import React, { useEffect, useState } from 'react'
import { data } from 'react-router-dom'
import { useLoaderData } from 'react-router-dom'

function Github() {

    // const [data, SetData] = useState([])

    // useEffect(() => {
    //     fetch('https://api.github.com/users/kushal388')
    //     .then(response =>response.json())
    //     .then(data => {
    //         console.log(data)
    //         SetData(data)

    //     })

    // }, [])


    const data = useLoaderData()


    
  return (
    <div className='text-centre m-4 bg-gray-600 text-white'>
      Github Followers : {data.followers}
      <img src={data.avatar_url} alt ="profile" width={300}/>
    </div>
  )
}

export default Github

export const  gitHubInfoLoader = async () =>{
     const response = await fetch('https://api.github.com/users/kushal388')
     return response.json()
}
