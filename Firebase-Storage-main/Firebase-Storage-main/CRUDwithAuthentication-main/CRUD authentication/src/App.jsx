import React from 'react'
import CRUDAPP from './Component/CRUDAPP'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Signin from './Authentication/Signin'
import Signup from './Authentication/Signup'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/dashboard" element={<CRUDAPP/>} />
        <Route path="/signin" element={<Signin/>} />
        <Route path="/" element={<Signup/>} />
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default App
