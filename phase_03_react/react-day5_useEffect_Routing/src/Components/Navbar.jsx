import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div style={{display:"flex",
        justifyContent:"space-between"
    }}>
        <h3>Navbar</h3>
        <div style={{
            display:"flex",
            gap:"20px"
        }}>
            <Link to="/"><h3>Home</h3></Link>
            <Link to="/about"><h3>About</h3></Link>
            <Link to="/products"><h3>Products</h3></Link>
        </div>
    </div>
  )
}

export default Navbar