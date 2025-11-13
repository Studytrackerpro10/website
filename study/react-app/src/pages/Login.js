import React, {useState} from 'react'
import { auth } from '../firebase'
import { signInWithEmailAndPassword } from 'firebase/auth'

export default function Login({onNavigate}){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    try{
      await signInWithEmailAndPassword(auth, email, password)
      onNavigate('dashboard')
    }catch(err){ setErr(err.message) }
  }

  return (
    <div style={{maxWidth:420}}>
      <h1>Login</h1>
      <form onSubmit={submit}>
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
    </div>
  )
}
