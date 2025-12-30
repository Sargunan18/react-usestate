import React from 'react'
import { useSelector } from 'react-redux'

export const CustomerView = () => {
  let send=useSelector((state)=>state.customer)
  return (
    <div>
      {send.map((value,index)=>{
        return <p>{value}</p>
      })}
        
    </div>
  )
}
