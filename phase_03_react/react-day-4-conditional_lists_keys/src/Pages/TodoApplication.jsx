import React, { useState } from 'react'

const TodoApplication = () => {
  const [title,setTitle]=useState("")
  const [todos,setTodos]=useState([])
  const handleClick=()=>{
    // {task:"learn react",status:false}
    const newTodo={id:Date.now(),task:title,status:false}
    // todos.push(newTodo) =>
    // you are push new data in old data, in this case
    // react can't identify whether component changed
    // or not
    const updatedTodos=[...todos,newTodo]
    setTodos(updatedTodos)
  }
  const handleDelete=(id)=>{
    // that array whose id will not match with parameter's id
    const updatedTodos=todos.filter((el)=>el.id!=id)
    setTodos(updatedTodos)
  }
  return (
    <div>
        <h1>Todo Application</h1>
        <div>
            <input type="text" placeholder='Enter Task' 
            value={title} 
            onChange={(e)=>setTitle(e.target.value)}
            />
            <button
            onClick={handleClick}
            >Submit</button>
        </div>
        <div>
            {
                todos.map((el)=>{
                    return <div key={el.id}>
                        <h4>{el.id}</h4>
                        <h2 >{el.task}</h2>
                        <button 
                        onClick={()=>handleDelete(el.id)}
                        >Delete</button>
                    </div>
                })
            }
        </div>
    </div>
  )
}

export default TodoApplication