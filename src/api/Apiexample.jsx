import React, { useEffect, useState } from 'react'

export const Apiexample = () => {
    let [details,setdetails]=useState([])
    let [name,setname]=useState("")
    let [email,setemail]=useState("")
    let [website,setwebsite]=useState("")
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users')
        .then((response)=>response.json())
        .then((deta)=>setdetails(deta))
    },[])
    function addhandler(params) {
        let username=name.trim();
        let useremail=email.trim();
        let userwebsite=website.trim();

        fetch('https://jsonplaceholder.typicode.com/users',{
            method:'POST',
            headers:{
                'content-type':'application/json;charset=UTF-8'
            },
            body:JSON.stringify({name:username,email:useremail,website:userwebsite})
     })

     .then((response)=>response.json())
     .then((deta)=>setdetails(([...details,deta])))

        
    }
    function ChangeHandler(id,key,value) {
        setdetails((users)=>{
            return users.map((user)=>{
                return user.id===id ? {...user,[key]:value}:user

            })
        })
        
    }
    function UpdateHandler(id) {
        let user=details.find((userfind)=>userfind.id===id)
         fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{
            method:'PUT',
            headers:{
                'content-type':'application/json;charset=UTF-8'
            },
            body:JSON.stringify(user)
     })
     .then((response)=>response.json)
     .then(()=>alert("data updated"))

        
    }
    function DeleteHandler(id) {
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{
        method:'DELETE'
        })
        .then(()=>setdetails((users)=>{
            return users.filter((user)=>{
                return user.id!==id


            })
        }))
        .then(()=>alert("deta Deleted"))
        

        
    }

  return (
    <div>
        <table border={'2px'}>
            <thead>
                <tr>
                    <th>Id</th>
                 <th>Name</th>
                 <th>email</th>
                 <th>website</th>
                 <th>action</th>
                </tr>
            </thead>
            <tbody>
                {details.map((value)=>{
                    return<tr>
                    <td>{value.id}</td>
                    <td><input type="text" value={value.name} onChange={(e)=>ChangeHandler(value.id,'name',e.target.value)} /></td>
                    <td> <input type="text" value={value.email} onChange={(e)=>ChangeHandler(value.id,'email',e.target.value)} /> </td>
                    <td> <input type="text" value={value.website} onChange={(e)=>ChangeHandler(value.id,'website',e.target.value)} /> </td>
                    <td>
                        <button onClick={()=>UpdateHandler(value.id)}>update</button>
                        <button onClick={()=>DeleteHandler(value.id)}>delete</button>
                    </td>
                </tr>
                })}


            </tbody>
            <tfoot>
                <tr>
                    <td></td>
                     <td><input type="text" placeholder='enter a name' onChange={(e)=>setname(e.target.value)} /></td>
                      <td><input type="text" placeholder='enter a email' onChange={(e)=>setemail(e.target.value)}/></td>
                       <td><input type="text" placeholder='enter a website'onChange={(e)=>setwebsite(e.target.value)} /></td>
                       <button onClick={()=>addhandler()}>add user</button>
                </tr>
            </tfoot>
        </table>
    </div>
  )
}




