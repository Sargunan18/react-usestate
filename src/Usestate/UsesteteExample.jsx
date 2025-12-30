import React, { useState } from 'react'

export const UsesteteExample = () => {
    let [count,setcount]=useState(10)
    function addHandeler(params) {
        setcount(count+1)

        
    } 
    function subHandeler(params) {
        setcount(count-1)
        
    }

    function setHandeler(params) {
          setcount(10)        
    }

  return (
    <div>
        <h1>{count}</h1>
        <button onClick={()=>addHandeler()}>add</button>
        <button onClick={()=>subHandeler()}>sub</button>
        <button onClick={()=>setHandeler()}>reset</button>
    </div>
  )
}



