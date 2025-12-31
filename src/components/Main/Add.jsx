import React from 'react'
import R1 from './R1'
import R3_Analytics from './R3_Analytics'
import DashboardLayout from './DashboardLayout'
import R4 from './R4'


const Add = () => {
  return (
    <div>
       <DashboardLayout>
      <R1/>
      <R3_Analytics/>
      <R4/>

    </DashboardLayout>
    </div>
  )
}

export default Add
