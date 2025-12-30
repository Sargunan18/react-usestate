import React, { useState } from 'react'
import { CustomerView } from './CustomerView'
import { useDispatch } from 'react-redux'
import { addCustomer } from './CustomerSlice'

export const CustomerAdd = () => {
    let[name,setname]=useState("")
    let dispatch=useDispatch()
    function Change(params) {
        dispatch(addCustomer(name))

        
    }
  return (
    <div>
        <input type="text" onChange={(e)=>setname(e.target.value)} />
        <button onClick={()=>Change()}>add</button>
        
    </div>
  )
}
