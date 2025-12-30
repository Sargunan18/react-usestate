import React, { useReducer, useState } from 'react'
import { Usereducer } from './Usereducer'

export const Usereducer2 = () => {
    /*let[firstname,setfirstname]=useState("")
    let[lastname,setlastname]=useState("")
    let[email,setemail]=useState("")
    let[password,setpassword]=useState("")*/
    let initailState={
        firstname:"",
        lastname:"",
        email:"",
        password:""

    }
    
    let [state,dispatch]=useReducer(reducer, initailState)
    function reducer(state,action){
        switch (action.type) {
            case "firstname":
                return {...state,firstname:action.payload}
                case "lastname":
                    return {...state,lastname:action.payload}
                    case "email":
                        return {...state,email:action.payload}
                        case "password":
                            return {...state,password:action.payload}
        
    }
    }
        

  return (
    <div>
        <label>firstname</label>
        <input type="text" onChange={(e)=>dispatch({type:"firstname",payload:e.target.value})} /><br></br>
          <label>lastname</label>
        <input type="text" onChange={(e)=>dispatch({type:"lastname",payload:e.target.value})} /><br></br>
          <label>email</label>
        <input type="email" onChange={(e)=>dispatch({type:"email",payload:e.target.value})} /><br></br>
          <label>password</label>
        <input type="password" onChange={(e)=>dispatch({type:"password",payload:e.target.value})} /><br></br>

        <div>
            <h1>firstname is : {state.firstname}</h1>
            <h1>lastname is :{state.lastname}</h1>
            <h1>email is :{state.email}</h1>
            <h1>password is :{state.password}</h1>
        </div>
    </div>
  )
}