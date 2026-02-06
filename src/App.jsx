import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LogInPage from './pages/LogInPage'
import Dashboard from './components/Dashboard'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LogInPage/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
      </Routes>
    </BrowserRouter>
  )
}
