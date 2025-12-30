import React, { useEffect, useState } from 'react'

export const Useeffect = () => {
    let[count,setcount]=useState(0)
    let[number,setnumber]=useState(5)
    let[value,setvalue]=useState(2)

    useEffect(()=>{
        console.log("trigger");

        return(()=>{
            console.log("memory clear");
            
        })
                
    },[count,value])
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={()=>setcount(count+1)}>add</button>
        <h1>{number}</h1>
         <button onClick={()=>setnumber(number-1)}>sub</button>
        <h1>{value}</h1>
         <button onClick={()=>setvalue(value*2)}>mul</button>
        
    </div>
  )
}
