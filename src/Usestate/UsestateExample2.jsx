import React, { useState } from 'react'

export const UsesteteExample2 = () => {
    let [count,setcount]=useState(5)


  return (
    <div>
        <h1>{count}</h1>
        <button onClick={()=>setcount(count+1)}>add</button>
        <button onClick={()=>setcount(count-1)}>sub</button>
        <button onClick={()=>setcount(10)}>reset</button>
    </div>
  )
}