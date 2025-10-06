import { useState } from 'react'
import './App.css'
import Login from './Auth/Login'
import Home from './components/Home/Home'
import { Route, Routes } from 'react-router-dom'


function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
    </Routes>
    </>
  )
}

export default App
