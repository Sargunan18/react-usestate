import React, { useMemo, useState } from 'react'

export const UseMemo = () => {
    let [count,setcount]=useState(0)
    let[bg,setbg]=useState(false)
    let theme= {
        backgroundColor:bg?'pink':'yellow',//ithu vnthu ternary operator
        color:bg?'green':'blue'
    }
    function slowFunction(num){
        for(let i=0;i<=1000000000;i++){

        }
        return num*2;
     }
     let result=useMemo(()=>{
        return slowFunction(count)
     })
  return (
    <div>
        <input type="text" onChange={(e)=>setcount(e.target.value)} />
        <button onClick={()=>setbg(!bg)}>setcolor</button>
        <h1 style={theme}>{result}</h1>
    </div>
  )
}
