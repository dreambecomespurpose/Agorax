import React from 'react'
import './App.css'
import { Signup } from './Pages/Signup/Signup'
import { Login } from './Pages/Login/Login'
import { Route, Routes } from 'react-router-dom'
import HomePage from './Pages/Home/Home'
import DebateTypePage from './Components/DebateType/DebateType'
import DebateMode from './Components/DebateMode/DebateMode'
import DebateTopic from './Components/DebateTopic/DebateTopic'
import RankBoard from './Pages/RankBoard/RankBoard'
import DebateForm from './Pages/CreateDebate/CreateDebate'
import Profile from './Pages/Profile/Profile'

function App() {
  

  return (
    <>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/type" element={<DebateTypePage />} />
      <Route path="/mode" element={<DebateMode />} />
      <Route path="/arena" element={<DebateTopic />} />
      <Route path="/rankboard" element={<RankBoard />} />
      <Route path="/create-debate" element={<DebateForm />} />
      <Route path='/profile' element={<Profile />} />
    </Routes>
    </>
  )
}

export default App
