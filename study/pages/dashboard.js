import Nav from '../components/Nav'
import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth, db } from '../lib/firebase'
import { doc, getDoc } from 'firebase/firestore'
import Link from 'next/link'

export default function Dashboard(){
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)

  useEffect(()=>{
    const unsub = onAuthStateChanged(auth, async (u)=>{
      setUser(u)
      if(u){
        const snap = await getDoc(doc(db, 'users', u.uid))
        if(snap.exists()) setProfile(snap.data())
      } else {
        setProfile(null)
      }
    })
    return unsub
  },[])

  if(!user) return (
    <div>
      <Nav />
      <main className="container"><p>Please login to view your dashboard.</p></main>
    </div>
  )

  return (
    <div>
      <Nav />
      <main className="container">
        <h1>Welcome, {profile?.name || user.email}</h1>

        <section style={{marginTop:16}}>
          <h3>Your enrolled batches</h3>
          <div className="grid">
            {profile?.purchasedBatches?.length ? (
              profile.purchasedBatches.map((b, i)=> (
                <div className="card" key={i}>
                  <h4>{b.name}</h4>
                  <Link href={`/batch/${b.id}`}><a>Open</a></Link>
                </div>
              ))
            ) : (
              <div className="card">You have not purchased any batches yet.</div>
            )}
          </div>
        </section>

      </main>
    </div>
  )
}
