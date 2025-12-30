import React, { useEffect, useState } from 'react'

export const List = ({getitem}) => {
    let [item,setitem]=useState([])
    useEffect(()=>{
        console.log("trigger");
        
        setitem(getitem())
    }, [getitem])
  return (
    <div>
          {item.map((value,index)=>{
            return <h1 key={index}>{value}</h1>
          })}
    </div>
  )
}