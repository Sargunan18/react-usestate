import React, { useReducer, useState } from 'react'

export const Usereducer = () => {
    //let[count,setcount]=useState(0)
    let[state,disbatch]=useReducer(reducer, {count:0})
    function reducer(state,action) {
        switch (action.type) {
            case "increment":
                return({count:state.count+1})
                case "decrement":
                    return {count:state.count-1}
                    case "reset":
                        return {count:0} 
                
                
        }
        
    }
  return (
    <div>
        <h1>Usesteate</h1>
        <h1>{state.count}</h1>
        <button onClick={()=>disbatch({type:"increment"})}>add</button>
        <button onClick={()=>disbatch({type:"decrement"})}>sub</button>
        <button onClick={()=>disbatch({type:"rest"})}>reset</button>
    </div>
  )
}
