import React, { useState } from 'react'

export const Useratio = () => {
   let [gender,setgender]=useState("")
  return (
    <div>
        <input type="radio" name='gender' value={'male'} onChange={(e)=>setgender(e.target.value)}/><label>male</label>
        <input type="radio" name='gender'value={'female'} onChange={(e)=>setgender(e.target.value)}/><label>female</label>
        <input type="radio" name='gender' value={'others'}  onChange={(e)=>setgender(e.target.value)}/><label>others</label>
        <h1>your selector gender is :{gender}</h1>
    </div>
  )
}
