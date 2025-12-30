import React from 'react'
import './Nav.css'
import { Link } from 'react-router-dom'

export const NavExample = () => {
  return (
    <div className='full'>
        <div>
             <h1>barani jokerr</h1>
        </div>
        <div>
            <input type="text" />
            <button>search</button>
        </div>
        <div>
            <ul className='menu'>
                <li><Link className='link' to={'/'}>home</Link></li>
                <li><Link className='link' to={'/login'}>Login</Link></li>
                <li><Link className='link' to={'/register'}>Register</Link></li>
                <li><Link className='link' to={'/about'}>AboutUs</Link></li>
            </ul>
        </div>
    </div>
  )
}
