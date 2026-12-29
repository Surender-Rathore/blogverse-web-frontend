import { Navigate, Route, Routes } from 'react-router'
import './App.css'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Register from './pages/Register'
import CheckEmail from './pages/CheckEmail'

function App() {

  return (
    <>
    <Routes>
      <Route path='*' element={
        <Navigate to="/login" replace/>
        }/>
      <Route path='/' element={<Navigate to="login" replace/>}/>
      <Route path='/login' element={<Login />}/>
      <Route path='/dashboard' element={<Dashboard />}/>
      <Route path='/register' element={<Register />}/>
      <Route path='/check-email' element={<CheckEmail />}/>
    </Routes>
    </>
  )
}

export default App
