import React, {useState} from 'react'
import { auth, db } from '../firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'

export default function Signup({onNavigate}){
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    try{
      const res = await createUserWithEmailAndPassword(auth, email, password)
      await setDoc(doc(db, 'users', res.user.uid), { name, email, purchasedBatches: [] })
      onNavigate('dashboard')
    }catch(err){ setErr(err.message) }
  }

  return (
    <div style={{maxWidth:420}}>
      <h1>Sign up</h1>
      <form onSubmit={submit}>
        <div className="form-row">
          <label>Name</label>
          <input className="input" value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Email</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Password</label>
          <input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <div>
          <button className="button" type="submit">Create account</button>
        </div>
        {err && <div style={{color:'red', marginTop:8}}>{err}</div>}
      </form>
    </div>
  )
}
