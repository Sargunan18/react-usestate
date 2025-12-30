import React from 'react'
import './style.css'

export const Amazone = () => {
     let database=[
            {img:'./amezon/iqoo.png',title:"iQOO Z10 Lite 5G (Titanium Blue, 8GB RAM, 256GB Storage) | 6000 mAh Battery | Dimensity 6300 5G Processor with 433K+* AnTuTu Score | IP64 Rated & Military Grade Shock-Resistance*",price:"$20000",delivary:"free Delivary"},
            {img:'./amezon/mi.png',title:"iQOO Z10 Lite 5G (Titanium Blue, 8GB RAM, 256GB Storage) | 6000 mAh Battery | Dimensity 6300 5G Processor with 433K+* AnTuTu Score | IP64 Rated & Military Grade Shock-Resistance*",price:"$20000",delivary:"free Delivary"},
            {img:'./amezon/oppo.png',title:"iQOO Z10 Lite 5G (Titanium Blue, 8GB RAM, 256GB Storage) | 6000 mAh Battery | Dimensity 6300 5G Processor with 433K+* AnTuTu Score | IP64 Rated & Military Grade Shock-Resistance*",price:"$20000",delivary:"free Delivary"},
            {img:'./amezon/poco.png',title:"iQOO Z10 Lite 5G (Titanium Blue, 8GB RAM, 256GB Storage) | 6000 mAh Battery | Dimensity 6300 5G Processor with 433K+* AnTuTu Score | IP64 Rated & Military Grade Shock-Resistance*",price:"$20000",delivary:"free Delivary"},
            {img:'./amezon/samsung.png',title:"iQOO Z10 Lite 5G (Titanium Blue, 8GB RAM, 256GB Storage) | 6000 mAh Battery | Dimensity 6300 5G Processor with 433K+* AnTuTu Score | IP64 Rated & Military Grade Shock-Resistance*",price:"$20000",delivary:"free Delivary"},
            
        ]
    function Template(props) {
       return <div className='amezonecontainer'>
            <img src={props.img} alt="react" />
            <h3>{props.title}</h3>
            <p>{props.content}</p>
            <h3>{props.price}</h3>
            <h5>{props.delivary}</h5>
            <button id='by'>Buy Now</button>

        </div>

        
    }
  return (
    <div className='container'>
       {database.map((value,index)=>{
        return <Template img={value.img} title={value.title} content={value.content} price={value.price} delivary={value.delivary} />
       })}
       
       
    </div>
  )
}
