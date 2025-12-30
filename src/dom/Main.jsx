import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Amazone } from '../templte/Amazone'
import { Loginpage } from './Loginpage'
import { LoginResult } from './LoginResult'
import { Rejisterpage } from './Rejisterpage'
import { ResisterResut } from './ResisterResut'
import { AboutUs } from './AboutUs'
import { NavExample } from '../css/NavExample'

export const Main = () => {
  return (
    <div>
        <BrowserRouter>
        <NavExample></NavExample>

        <Routes>
            <Route path='/' Component={Amazone}></Route>
             <Route path='/login' Component={Loginpage}></Route>
             <Route path='/logresult' Component={LoginResult}></Route>
            <Route path='/register' Component={Rejisterpage}></Route>
            <Route path='/regresult' Component={ResisterResut}></Route>
            <Route path='/about' Component={AboutUs}></Route>
        </Routes>
        </BrowserRouter>
    </div>
  )
}
