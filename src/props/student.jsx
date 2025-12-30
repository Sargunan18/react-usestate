import React from 'react'
import { Employe, Goat, Leo } from './employe'

export const Student = () => {
    let name="sarguan";
    let Age=21
  return (

    <div>
        <h1>react js</h1>
        <h1>my name is {name}</h1>
        <Employe userName={name} userAge={Age}/>
        

    </div>
  )
}



export const Clg = () => {
  let name=["jj","rajash","kkc"];
  let person={
    name:"sargunan",
    age:21,
    location:"Taramani"
  }
  
  return (
    <div> 
       <h1>{name}</h1>
      <h1>{name.map((value,index)=>{
        return <p key={index}>{value}</p>
      })}</h1>
      <Leo Clgs={name}/>
      <h1>{person.age}</h1>

      <h1>barani</h1>
      <Goat name={person.name} age={person.age} location={person.location}/>
    </div>

  )

}














