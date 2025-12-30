import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

export const Loginpage = () => {
  let navigate=useNavigate()
  let{register,handleSubmit}=useForm()

  function submit(data) {
    console.log(data);

    let param=new URLSearchParams({firstname:data.firstname,lastname:data.lastname,email:data.email,password:data.password,con:data.conformpassword})
    navigate(`/logresult?${param.toString()}`)
    
    
  }

  return (
    <div>
     
       <form onSubmit={handleSubmit(submit)} >
        <label>firstname</label>
        <input type="text" {...register('firstname')}></input><br />
        <label>lastname</label>
        <input type="text" {...register('lastname')}></input><br />
        <label>email</label>
        <input type="text" {...register('email')}></input><br />
        <label>password</label>
        <input type="text" {...register('password')}></input><br />
        <label>conform password</label>
        <input type="text" {...register('conformpassword')}></input><br />
        <button type="submit">Log In</button>
      </form>
     

    </div>
  )
}

