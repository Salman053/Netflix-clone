import React, { createContext, useState } from 'react'
import HomePage from './Views/HomePage'
import Footer from './Component/Footer'
import LoginScreen from './Views/LoginScreen'
import Player from './Views/Player'
import { Route, Routes } from 'react-router-dom'
import Loading from './Component/Loading'
import { UserContext } from './Store'
import Header from './Component/Header'

function App() {
  const [loading, setLoading] = useState(false);
  return (
    <UserContext.Provider value={{ setLoading }}>

      {loading ? <Loading /> :
            <>

          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/login' element={<LoginScreen />} />
            <Route path='/player/:id' element={<Player />} />
          </Routes>
          <Footer />

        </>
      }


    </UserContext.Provider>


  )
}

export default App