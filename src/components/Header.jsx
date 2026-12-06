import React from 'react'

const Header = ({setOpenForm}) => {
  return (
    <div className='header'>
      <div className="left">
        <img src='src/assets/v_logo.png' />
        <h1>Valluvan book store</h1>
      </div>
      <button className='add-btn' onClick={()=>setOpenForm(true)}>Add Book</button>
    </div>
  )
}

export default Header
