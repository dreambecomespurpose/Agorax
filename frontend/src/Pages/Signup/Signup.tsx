import React from 'react'
import SignupPage from '../../Components/Signup/Signupform'
import Navbar from '../../Components/Navbar/Navbar'


export const Signup = () => {
  return (
    <div>
        <Navbar isLoggedIn={false} onLogout={() => {}} />
        <SignupPage/>
        
    </div>
  )
}
