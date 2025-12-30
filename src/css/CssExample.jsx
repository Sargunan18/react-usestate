import React from 'react'
import './style.css'
import style from './style.module.css'

export const CssExample = () => {
    let theme={
        backgroundColor:"lightblue",
        color:"orange"
    }
  return (
    <div>
        <p style={{color:"yellow",background:"pink"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur necessitatibus delectus ab? Nobis, veritatis eaque cumque labore quaerat nesciunt perspiciatis, quasi dolores, quos animi ratione velit exercitationem quibusdam consequatur tenetur!</p>
        <p style={theme}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Culpa itaque quisquam repellat, fuga veritatis impedit omnis quas velit! Tenetur consequatur doloremque nam architecto tempore facere modi corporis, dolorum reiciendis tempora.</p>
        <p className='p'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Atque ea, molestiae ipsa, aliquid quibusdam quia dignissimos libero reprehenderit provident asperiores mollitia aspernatur odit excepturi non doloremque. In quod et dolor.</p>
         <p id='para'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae at dolor quis nam quasi consectetur veniam rerum minima molestias nobis repellat mollitia, delectus deserunt eos temporibus alias sint aliquam aspernatur!</p>
        <p className={style.p1}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veniam ipsum, a, quisquam esse atque vero sit inventore praesentium obcaecati quibusdam quidem, sint molestiae quos iusto earum error aperiam fugit. Debitis!</p>
    </div>
  )
}
