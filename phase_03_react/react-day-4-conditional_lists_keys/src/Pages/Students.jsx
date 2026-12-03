import React from 'react'

const Students = () => {
  const names=["Aman","Kartik","Priya","Neha","Vansh","Prateek"]
  //map => 
//    let arr1=[2,3,4,5]
//    let arr2=arr1.map((el)=>el*2) // [4,6,8,10]  
  return (
    <div>
        {
            names.map((el)=>{
               return <div>
                <h1>Name: {el}</h1>
               </div> 
            })
        }
    </div>
  )
}

export default Students