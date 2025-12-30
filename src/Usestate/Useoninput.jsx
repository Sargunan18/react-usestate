import React, { useState } from 'react'

export const Useoninput = () => {
    let [name,setname]=useState("")
  return (
    <div>
        <input type="text" onInput={(e)=>setname(e.target.value)} />
        <h1>{name}</h1>
    </div>
  )
}
