import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

export const Rejisterpage = () => {
  let{register,handleSubmit}=useForm()
  let navigate=useNavigate()

  function submit(data) {
    console.log(data);

  let parms=new URLSearchParams({name:data.name,phone:data.photo,gender:data.gender,birthday:data.birthday})
  navigate(`/regresult?${parms.toString()}`)

   
    
    
  }
  
  return (
    <div>
        <form onSubmit={handleSubmit(submit)}>
          <label>name</label>
          <input type="text" {...register('name')} /><br />
           <label>phone</label>
          <input type="text" {...register('phone')} /><br />
           <label>gender</label>
          <input type="text" {...register('gender')} /><br />
           <label>birthday</label>
          <input type="text" {...register('birthday')} /><br />
          <button type="submit">register</button>
        </form>
    </div>
  )
}
