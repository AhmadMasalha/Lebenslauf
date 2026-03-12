import React from 'react'
import { navLinks } from '../constants'

const NavBar = () => {
  return (
    <header>
      
      <nav>
        <ul>
          {navLinks.map(({ label }) => (
            <li key={label}>
              <a href={label}>{label}</a>
            </li>
          ))}
        </ul>

        <div></div>
      </nav>

    </header>
  )
}

export default NavBar