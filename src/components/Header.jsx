import React from 'react'
import logo from "../assets/v_logo.png";

const Header = ({setOpenForm}) => {
  return (
    <div className='header'>
      <div className="left">
        <img src={logo} alt="Logo" />
        <h1>Valluvan book store</h1>
      </div>
      <button className='add-btn' onClick={()=>setOpenForm(true)}>Add Book</button>
    </div>
  )
}

export default Header
