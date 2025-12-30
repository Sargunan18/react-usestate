import React from 'react'
import { useLocation } from 'react-router-dom'

export const ResisterResut = () => {
   let location=useLocation()
   let param=new URLSearchParams(location.search)
   let name=param.get('name')
  return (
    <div>
      <h1>hiii {name}</h1>
    </div>
  )
}
