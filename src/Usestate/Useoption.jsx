import React, { useState } from 'react'

export const Useoption = () => {
    let [course,setcourse]=useState([])
    function handlsubmit(e) {
        let choose=[...e.target.selectedOptions].map((option)=>option.value)
        setcourse(choose)
        
    }

  return (
    <div>
        <label >select a course</label>
        <select name="course[]" onChange={(e)=>handlsubmit(e)} multiple  size={'6'}>
        <option value="{'html'}">html</option>
        <option value="{'css'}">css</option>
        <option value="{'js'}">js</option>
        <option value="{'react'}">react</option>
        <option value="{'python'}">python</option>
        <option value="{'django'}">django</option>
        </select>
        <h1>your selected course is {course.map((value,index)=>{
            return <h1>{value}</h1>
        })}</h1>
    </div>
  )


}
