import React, { useCallback, useState } from 'react'
import { List } from './UseNext'

export const UseCallback = () => {
    let [count,setcount]=useState(0)
    let [bg,setbg]=useState(false)

    let theme={
        backgroundColor:bg?'red':'blue',
        color:bg?'yellow':'green'
    }
    let getitem=useCallback(()=>{
        return[count+1,count+2,count+3]
    },[count])
  return (
    <div style={theme}>
        <input type="text" onChange={(e)=>setcount(parseInt(e.target.value))} />
        <button onClick={()=>setbg(!bg)}>changecolor</button>
        <List getitem={getitem}></List>
    </div>
  )
}