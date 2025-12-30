import React, { useState } from 'react'

export const Blub = () => {
    let[bg,setbg]=useState(true)
    let theme={
         
          backgroundImage: bg ? "url('./amezon/white.png')" : "url('./amezon/light.png')",
          
          backgroundsize: "cover",
          height:"800px",
          backgroundRepeat:"no-repeat",
          backgroundposition:"center",
          
        }
  
  return (
    <div  >
        
          <center >
            <div style={theme}>
                
            </div>
            <button onClick={()=>setbg(!bg)}>click</button>
          </center>
        
        
    </div>
  )
}
