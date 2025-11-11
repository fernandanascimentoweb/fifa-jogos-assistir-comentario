import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Home from './pages/Home/Home'
import Watch from './pages/Watch/Watch'



const App = () => {
  return (

    <BrowserRouter>
        <Navbar />

        <Routes>
            <Route path='/' element={<Home />}  />
            <Route path='/assistir/:id' element={<Watch />}  />
        </Routes>

        <Footer />
    </BrowserRouter>


  )
}

export default App