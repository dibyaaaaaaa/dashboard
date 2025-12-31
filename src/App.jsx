import { useState } from 'react'
import './App.css'
import Main from './components/sidebar/Sidebar'
import Sidebar from './components/sidebar/Sidebar'
import Navbar from './components/topbar/Navbar'
import Sum from './components/Main/sum'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Sidebar/>
    <Navbar/>
    <Sum/>
    
    </>
  
  )
}

export default App
