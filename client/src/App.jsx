import React from 'react'
import {Route, Routes, useLocation} from 'react-router-dom'
import Header from './Components/Header'
import Home from './Pages/Home'
import Listing from './Pages/Listing'
import Blog from './Pages/Blog'
import Contact from './Pages/Contact'
import MyBookings from './Pages/MyBookings'
import CarDetails from './Pages/CarDetails'
import Footer from './Components/Footer'

const App = () => {
  return (

    <main>
      <Header />

      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/listing' element={<Listing /> }/>
        <Route path='/blog' element={<Blog/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/my-bookings' element={<MyBookings/>} />
        <Route path='/listing/:id' element={<CarDetails/>} />
      </Routes>
      
      <Footer />
    </main>
  )
}

export default App