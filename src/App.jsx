import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Forum from './pages/Forum'
import Profile from './pages/Profile'
import PostForm from './pages/PostForm'
import PostDetails from './pages/PostDetails'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Success from './pages/Success'
import './App.css'
import UpdateName from './pages/UpdateName'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/forum' element={<Forum/>}></Route>
        <Route path='/profile' element={<Profile/>}></Route>
        <Route path='/post/:id?' element={<PostForm/>}></Route>
        <Route path='/post-details/:id?' element={<PostDetails/>}></Route>
        <Route path='/signup' element={<Signup/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/success' element={<Success/>}></Route>
        <Route path='/update-info' element={<UpdateName/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
