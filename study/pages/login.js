import Nav from '../components/Nav'
import { useState } from 'react'
import { auth } from '../lib/firebase'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useRouter } from 'next/router'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const router = useRouter()

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    try{
      await signInWithEmailAndPassword(auth, email, password)
      router.push('/dashboard')
    }catch(err){
      setErr(err.message)
    }
  }

  return (
    <div>
      <Nav />
      <main className="container">
        <h1>Login</h1>
        <form onSubmit={submit} style={{maxWidth:420}}>
          <div className="form-row">
            <label>Email</label>
            <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
          </div>
          <div className="form-row">
            <label>Password</label>
            <input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)} />
          </div>
          <div>
            <button className="button" type="submit">Login</button>
          </div>
          {err && <div style={{color:'red', marginTop:8}}>{err}</div>}
        </form>
      </main>
    </div>
  )
}
