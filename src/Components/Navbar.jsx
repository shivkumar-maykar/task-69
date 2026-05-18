import React from 'react'

const Navbar = () => {
  return (
    <div id="navbar">
        <div id="left-nav">
            <h2>Horizon Courts</h2>
        </div>
        <div id="middle-nav">
            <button id='middle-nav-btn'>About Us</button>
            <h3>Services</h3>
            <h3>Coaches</h3>
            <h3>Events</h3>
            <h3>Contacts</h3>
        </div>
        <div id="right-nav">
            <button id='right-nav-btn'>Book now <i className="ri-arrow-right-up-long-line"></i> </button>
        </div>
    </div>
  )
}

export default Navbar
