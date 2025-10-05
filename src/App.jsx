import './App.css'
import Post from './Post'
import {  HashRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'

function App() {

  return (
    <HashRouter>
      <p>Social Media App</p>
      <hr />

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/item/:id" element={<Post/>}/>
      </Routes>
    </HashRouter>
  )
}

export default App
