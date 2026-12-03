// App.jsx
// Run once in the terminal before starting the app:  npm i axios
import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  // STATE
  // todos   -> stores the data we get back from the API
  // loading -> true while the request is in progress
  // error   -> true if the request fails
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  // useEffect with an empty [] dependency array runs only once,
  // right after the component renders for the first time.
  // This is the standard place to call an API.
  useEffect(() => {
    try {
        setLoading(true)
        axios.get('https://jsonplaceholder.typicode.com/todos').then((res)=>{
        console.log(res.data)
        setTodos(res.data)
        setLoading(false)
     })   
    } catch (er) {
       console.log(er)
       setError(true) 
    }
  },[])

  // LOADING STATE: while the request is running, show only this message
  if (loading) {
    return <h1>Data is getting Fetched....</h1>
  }

  // ERROR STATE: if the request failed, show only this message
  if (error) {
    return <h1>Requested Api Failed to fetch</h1>
  }

  // SUCCESS STATE: show the data
  return (
    <div>
      <h1>Todo Page</h1>

      {/* CSS Grid with 4 equal-width columns */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
        }}
      >
        {/* map() creates one card per todo; key helps React track each item */}
        {todos &&
          todos.map((el) => {
            return (
              <div key={el.id} style={{ border: '1px solid black' }}>
                <p>{el.id}</p>
                <h4>{el.title}</h4>
              </div>
            )
          })}
      </div>
    </div>
  )
}

export default App