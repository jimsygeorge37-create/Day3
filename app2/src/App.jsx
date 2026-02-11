import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Ca from './components/Ca'
import DataTable from './components/DataTable'
import { Routes,Route } from 'react-router-dom'
import StateBasics from './components/StateBasics'
import Counter from './components/Counter'
import Examples from './components/Examples'
import ApiData from './components/ApiData'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      {/* <Ca/> */}
      {/* <DataTable/> */}
      {/* <StateBasics/> */}
      {/* <Counter/> */}
      <Routes>
       <Route path="/" element={<Ca/>}/>
       <Route path="/t" element={<DataTable/>}/>
       <Route path="/s" element={<StateBasics/>}/>
       <Route path="/c" element={<Counter/>}/>
       <Route path="/e" element={<Examples/>}/>
       <Route path="/a" element={<ApiData/>}/>
      </Routes>
      


      

    </>
  )
}

export default App
