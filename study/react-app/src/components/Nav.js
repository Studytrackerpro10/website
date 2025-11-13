import React from 'react'
import { auth } from '../firebase'
import { signOut, onAuthStateChanged } from 'firebase/auth'

export default function Nav({onNavigate}){
  const [user, setUser] = React.useState(null)
  React.useEffect(()=> onAuthStateChanged(auth, u=> setUser(u)), [])

  return (
    <div className="header container">
      <div>
        <a style={{fontWeight:700, cursor:'pointer'}} onClick={()=>onNavigate('home')}>Study Platform</a>
        <div className="small">Class 11 | Class 12 | Dropper</div>
      </div>

      <div className="nav">
        <a style={{cursor:'pointer'}} onClick={()=>onNavigate('home')}>Home</a>
        {user ? (
          <>
            <a style={{cursor:'pointer'}} onClick={()=>onNavigate('dashboard')}>Dashboard</a>
            <a style={{cursor:'pointer'}} onClick={()=>{signOut(auth); onNavigate('home')}}>Logout</a>
          </>
        ) : (
          <>
            <a style={{cursor:'pointer'}} onClick={()=>onNavigate('login')}>Login</a>
            <a className="button" style={{cursor:'pointer'}} onClick={()=>onNavigate('signup')}>Sign up</a>
          </>
        )}
      </div>
    </div>
  )
}
