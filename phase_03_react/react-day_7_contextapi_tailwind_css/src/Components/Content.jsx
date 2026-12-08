import React, { useContext } from 'react'
import { ThemeContext } from './ThemeContext'

const Content = () => {
  const {theme} = useContext(ThemeContext)
  return (
    <div className={`min-h-screen border-2 py-2
     ${theme=="light"?"bg-teal-50":"bg-black text-white"}
    `}>
        <p className='text-2xl'>Current Theme : {theme}</p>
        <p className='opacity-70 mt-4'>This component got theme without props</p>
    </div>
  )
}

export default Content