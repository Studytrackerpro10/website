import Nav from '../components/Nav'
import { useState } from 'react'
import { auth, db } from '../lib/firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { useRouter } from 'next/router'

export default function Signup(){
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const router = useRouter()

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    try{
      const res = await createUserWithEmailAndPassword(auth, email, password)
      // create minimal profile in firestore
      await setDoc(doc(db, 'users', res.user.uid), {
        name,
        email,
        purchasedBatches: []
      })
      router.push('/dashboard')
    }catch(err){
      setErr(err.message)
    }
  }

  return (
    <div>
      <Nav />
      <main className="container">
        <h1>Sign up</h1>
        <form onSubmit={submit} style={{maxWidth:420}}>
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
      </main>
    </div>
  )
}
