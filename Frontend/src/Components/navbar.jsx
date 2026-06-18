import React from 'react'

const navbar = () => {
  return (
     <nav className="navbar">
      <div className="logo">Logo</div>

      <ul className="links">
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      <button>Login</button>

      <div className="hamburger">☰</div>
    </nav>
  )
}

export default navbar
