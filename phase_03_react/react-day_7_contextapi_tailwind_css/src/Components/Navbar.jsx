import React, { useContext } from 'react'
import { ThemeContext } from './ThemeContext'

const Navbar = () => {
  const {theme,toggleTheme} = useContext(ThemeContext)
  console.log(theme)
  return (
    <div className={`border-2 px-4 py-5 flex justify-between
        ${theme=="light"?"bg-teal-50":"bg-black text-white"}
    `}>
        <h2 className='text-3xl italic'>My Application</h2>
        <button onClick={toggleTheme} className='p-4 border-2 rounded-2xl cursor-pointer text-2xl'>Switch to Theme</button>
    </div>
  )
}

export default Navbar