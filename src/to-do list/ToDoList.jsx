import React, { useState } from 'react'

export const ToDoList = () => {
    let[name,setname]=useState()
    let [display,setdisplay]=useState([])
    function add(params) {
        setdisplay([...display,name])
        
    }
    function deletehandle(i) {
      setdisplay(display.filter((_,index)=>{
        return index!==i
    }))
      
    }
  
return (
    <div>
        <center>
            <input type="text" placeholder='Enter a value' onChange={(e)=>setname(e.target.value)} />
            <button onClick={()=>add()}>add</button>
            
                <h1>{display.map((value,index)=>(
                   <p key={index}>{value} <button onClick={()=>deletehandle(index)}>delete</button></p>
                ))}</h1>
                
            
            
        </center>

    </div>
  )
}
