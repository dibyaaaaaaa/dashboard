import { useState } from 'react'
import './App.css'
import Sidebar from './components/sidebar/Sidebar'
import Navbar from './components/topbar/Navbar'
import Add from './components/Main/Add'


function App() {

  return (
    <>
    <Sidebar/>
    <Navbar/>
    <Add/>
    
    </>
  
  )
}

export default App
