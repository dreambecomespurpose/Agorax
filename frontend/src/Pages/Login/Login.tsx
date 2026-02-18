import React from 'react'
import LoginPage from '../../Components/Login/Loginform'
import Navbar from '../../Components/Navbar/Navbar'



export const Login = () => {
  return (
    <div>
       <Navbar isLoggedIn={false} onLogout={() => {}} />
       <LoginPage/>
    </div>
  )
}