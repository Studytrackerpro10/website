import Link from 'next/link'
import { useState, useEffect } from 'react'
import { auth } from '../lib/firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'

export default function Nav() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => setUser(u))
    return unsub
  }, [])

  return (
    <div className="header container">
      <div>
        <Link href="/"><a style={{fontWeight:700}}>Study Platform</a></Link>
        <div className="small">Class 11 | Class 12 | Dropper</div>
      </div>

      <div className="nav">
        <Link href="/"><a>Home</a></Link>
        {user ? (
          <>
            <Link href="/dashboard"><a>Dashboard</a></Link>
            <a style={{cursor:'pointer'}} onClick={() => signOut(auth)}>Logout</a>
          </>
        ) : (
          <>
            <Link href="/login"><a>Login</a></Link>
            <Link href="/signup"><a className="button">Sign up</a></Link>
          </>
        )}
      </div>
    </div>
  )
}
