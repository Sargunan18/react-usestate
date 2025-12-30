import React from 'react'
import { useLocation } from 'react-router-dom'

export const LoginResult = () => {
  let location=useLocation()
  let param=new URLSearchParams(location.search)
  let firstname=param.get('firstname')
  return (
    <div>
      <h1>Welcome to {firstname}</h1>
      <h3>user firstame is {firstname} :</h3>
      <h3>user lastname :{param.get('lastname')} </h3>
      <h3>user email {param.get('email')} </h3>
      <h3>password:{param.get('password')} </h3>
      <h3>conform password: {param.get('con')} </h3>
    </div>
  )
}
