import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Error from './pages/Error'
import Rootlayout from './layouts/Rootlayout'

function App() {
  

  return (
    <>
      <Routes>
      <Route path="/" element={<Rootlayout />}>
        <Route index element={<Home />} />          
        <Route path="about" element={<About />} /> 
        <Route path="*" element={<Error />} /> 
      </Route>
    </Routes>
    </>
  
  )
}

export default App
