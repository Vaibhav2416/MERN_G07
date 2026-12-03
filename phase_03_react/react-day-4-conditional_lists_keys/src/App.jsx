import React from 'react'
import Dashboard from './Pages/Dashboard'
import LoginPage from './Pages/LoginPage'
import Students from './Pages/Students'
import TodoApplication from './Pages/TodoApplication'
// show h1 tag and inside it show text like user is eligible to vote or not
const App = () => {
  // const age=17
  // if(age>=18){
  //   return <h1>User is elgible to vote</h1>
  // }else{
  //   return <h1>User is not eligible to vote</h1>
  // }
  const isLoggedIn=true

  return (
    <div>
      {/* {
        isLoggedIn ? <Dashboard /> : <LoginPage />  
      } */}
      {/* <Students /> */}
      
      <TodoApplication />
    </div>
  )
  
}

export default App