import React, {useState} from 'react'
import Nav from './components/Nav'
import Home from './pages/Home'
import BatchPage from './pages/BatchPage'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Admin from './pages/Admin'

// Very small router replacement for the scaffold. Use react-router for production.
export default function App(){
  const [route, setRoute] = useState({name:'home', params:{}})

  const go = (name, params={}) => setRoute({name, params})

  return (
    <div>
      <Nav onNavigate={go} />
      <div className="container">
        {route.name === 'home' && <Home onNavigate={go} />}
        {route.name === 'batch' && <BatchPage id={route.params.id} onNavigate={go} />}
        {route.name === 'login' && <Login onNavigate={go} />}
        {route.name === 'signup' && <Signup onNavigate={go} />}
        {route.name === 'dashboard' && <Dashboard onNavigate={go} />}
        {route.name === 'admin' && <Admin onNavigate={go} />}
      </div>
    </div>
  )
}
