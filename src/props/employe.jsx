import React from 'react'

export const Employe = ({userName,userAge,}) => { //props={userName:"sarunan"}
  return (
    <div>
        <h1>employe detail</h1>
        <h1>my name is {userName}</h1>
        <h1>my age is {userAge}</h1>
        <h1>stop</h1>

    </div>
  )
}




export const Leo = ({Clgs}) => {
  return (
    <div>
        <h1>clgs are </h1>
        <h1>{Clgs.map((value)=>{
            return <p>{value}</p>
            
      })}</h1>
    </div>
  )
}



export const Goat = ({name,age,location}) => {
    
  return (
    <div>
        <h1>{name}</h1>
        
    </div>
  )
}

