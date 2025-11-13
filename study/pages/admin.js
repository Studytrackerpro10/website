import Nav from '../components/Nav'
import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth, db } from '../lib/firebase'
import { collection, addDoc, getDocs } from 'firebase/firestore'

const ADMIN_EMAIL = 'archanakumariak117@gmail.com'

export default function Admin(){
  const [user, setUser] = useState(null)
  const [batches, setBatches] = useState([])
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState(0)
  const [desc, setDesc] = useState('')
  const [message, setMessage] = useState('')

  useEffect(()=>{
    const unsub = onAuthStateChanged(auth, async (u)=>{
      setUser(u)
      if(u && u.email === ADMIN_EMAIL){
        // load batches from Firestore (if any)
        const snap = await getDocs(collection(db,'batches'))
        setBatches(snap.docs.map(d=> ({id:d.id,...d.data()})))
      }
    })
    return unsub
  },[])

  const createBatch = async (e) =>{
    e.preventDefault()
    setMessage('')
    try{
      await addDoc(collection(db,'batches'), {
        name: title,
        price: Number(price),
        description: desc,
        sections: {lectures:[], notes:[], tests:[]}
      })
      setMessage('Batch created. Refresh to see updates.')
    }catch(err){ setMessage(err.message) }
  }

  if(!user) return (
    <div>
      <Nav />
      <main className="container"><p>Please login as admin to access admin panel.</p></main>
    </div>
  )

  if(user.email !== ADMIN_EMAIL) return (
    <div>
      <Nav />
      <main className="container"><p>Access denied. Not admin.</p></main>
    </div>
  )

  return (
    <div>
      <Nav />
      <main className="container">
        <h1>Admin panel</h1>
        <div className="admin-badge">Signed in as admin</div>

        <section style={{marginTop:16}}>
          <h3>Create batch</h3>
          <form onSubmit={createBatch} style={{maxWidth:600}}>
            <div className="form-row">
              <label>Title</label>
              <input className="input" value={title} onChange={e=>setTitle(e.target.value)} />
            </div>
            <div className="form-row">
              <label>Price (INR)</label>
              <input className="input" type="number" value={price} onChange={e=>setPrice(e.target.value)} />
            </div>
            <div className="form-row">
              <label>Description</label>
              <textarea className="input" value={desc} onChange={e=>setDesc(e.target.value)} />
            </div>
            <div>
              <button className="button" type="submit">Create</button>
            </div>
            {message && <div style={{marginTop:8}}>{message}</div>}
          </form>
        </section>

        <section style={{marginTop:16}}>
          <h3>Existing batches (Firestore)</h3>
          <div className="grid">
            {batches.map(b=> (
              <div className="card" key={b.id}>
                <h4>{b.name}</h4>
                <div className="small">Price: ₹{b.price}</div>
                <div className="small">ID: {b.id}</div>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  )
}
