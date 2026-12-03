import React, { useEffect, useState } from 'react'

const FetchProducts = () => {
  // We need to fetch one api here // We want api should be fetched after loading
  // of static content like navbar and footer so we will be using useEffect to fecth api
//   console.log("Hello World")
  const [products,setProducts]=useState([])
  const [count,setCount]=useState(0)
  useEffect(()=>{
    fetch('https://dummyjson.com/products').then((res)=>{
        return res.json()
    }).then((items)=>{
        console.log(items.products)
        setProducts(items.products)
    })
  },[count])
  return (
    <div>
        <h1>Counter:{count}</h1>
        <button onClick={()=>setCount(count+1)}>Increment</button>
        <h1>Products Page</h1>
        {
           products && products.map((el)=>{
            return <div key={el.id}>
                <img src={el.images[0]} alt="" height="100px" width="100px" />
                <h3>{el.title}</h3>
                <p>{el.price}</p>
            </div>
           }) 
        }
    </div>
  )
}

export default FetchProducts