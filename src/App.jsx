import Header from './Components/Header/Header'
import './App.scss'
import { Route, Routes } from 'react-router-dom'
import About from "./Components/Home/About"
import Cours from './Components/Cours/Cours'
import Home from './Components/Home/Home'
import Teach from './Components/Teach/Teach'
import Contact from './Components/Contact/Contact'

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/courses' element={<Cours />} />
        <Route path='/teachers' element={<Teach />} />
        <Route path='/contact' element={<Contact />} />
        <Route path="*" element={<h1 style={{ color: "black", margin: "260px auto 0", fontSize: "60px", textShadow: " 4px 4px 4px #FF6600", fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif", fontWeight: "500", letterSpacing: "2px", textAlign: "center" }}>.404.  Page Not Found! </h1>} />
      </Routes>
    </>
  )
}

export default App
