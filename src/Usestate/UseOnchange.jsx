import React, { useState } from 'react'

export const UseOnchange = () => {
    let [name,setname]=useState("")
    //function changeHandler(e) {
        //setname(e.target.value)

        
    //}
  return (
    <div>
        <input type="text" onChange={(e)=>setname((e.target.value))}/>
        <h2>{name}</h2>
    </div>
  )
}




