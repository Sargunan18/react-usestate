import React, { useActionState, useEffect, useRef } from 'react'

export const Exampleuseref = () => {
    let a=useRef(null)
    let b=useRef(null)
    useEffect(()=>{
        console.log(a.current);
      })
   useEffect(()=>{
    console.log("trigger");
    
   },[b.current])

    function chaangehandeler(params) {
      let colors=["red","blue","green","yellow","pink","orange"]
      let index=Math.floor(Math.random()*colors.length)
      a.current.style.color=colors[index];
      b.current=colors[index]
      console.log(b.current);
      
      

      
      
    }
  return (
    <div>
        <h1>hii guyss</h1>
        <p ref={a}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit dignissimos praesentium corrupti, iure minima explicabo. Possimus, itaque ipsam. Hic qui error iusto aut vero quas facere? Excepturi illo itaque eos?</p>
         <button onClick={()=>chaangehandeler()}>change color</button>  
    </div>
  )
}
