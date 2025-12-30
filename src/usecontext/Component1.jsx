import React, { createContext } from 'react'
import { Component2 } from './Component2'
import { Component4 } from './Component4'
import { Component5 } from './Component5'
export let appcontext=createContext()
export const Component1 = () => {
    let arr=["html","css","leo"];
    let person={
        name:"sargunan",
        class:"BCA",
        age:21
    }
  return (
    <appcontext.Provider value={{arr,person}}>
         <div>
        <h1>this is for component1</h1>
        
        <Component2 />
        
    </div>

    </appcontext.Provider>
   
  )
}



