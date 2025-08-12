import React from 'react'
import { Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
    <div>
      <h4>Dashboard page</h4>
      <Outlet/>


      <p>Note 1 : inside nested nav for path we dont give "/" we just use "child-route"</p>
      <p>Note 2: "outlet" an outlet should be used in parent route elemet to render their child route</p>

    </div>
  )
}

export default Dashboard