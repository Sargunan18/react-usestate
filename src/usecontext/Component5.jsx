import React, { useContext } from 'react'
import { appcontext } from './Component1'

export const Component5 = () => {
     let {arr,person}=useContext(appcontext)
  return (
   
    <div>
        <h1>this for component 5</h1>
        <h1>{arr.map((value,index)=>{
            return <h1>{value}</h1>
        })}</h1>
        <h1>{person.name}</h1>
        
    </div>
  )
}

