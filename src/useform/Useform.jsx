import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'

export const Useform = () => {
  let{register,handleSubmit,formState:{errors},watch}=useForm()
 let watchHandler=watch()
  useEffect(()=>{
    console.log(watchHandler);
  })

  function submit(data){
    console.log(data);
  }
  return (
    <div>
        <form onSubmit={handleSubmit(submit)}>
            <label>firstname: </label>
            <input type="text" {...register('fn',{required:"firstname required"})}/>
            {errors.fn && <span>{errors.fn.message}</span>}<br />
            <label>lastname: </label>
            <input type="text" {...register('ln',{required:"lastname required",maxLength:{
              value:10,
              message:"pls enter the number below number 10"
            }})} /> 
            {errors.ln && <span>{errors.In.message}</span>}<br />
            <label>email: </label>
            <input type="text" {...register('em',{required:"email required",pattern:{
              value:/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
              message:"pls enter a vaild email"
            }})} />
             {errors.em && <span>{errors.em.message}</span>}<br />
            <label>password: </label>
            <input type="text" {...register('pw',{required:"password required",pattern:{
              value:/^(?=.[A-Za-z])(?=.\d)[A-Za-z\d]{8,}$/,
              message:"minimum eight characters ,at least one letter aand one number"

            }})} />
             {errors.pw && <span>{errors.pw.message}</span>}<br />
            <button type='submit'>submit</button>
        
        </form>
    </div>
  )
}
