import React, {useEffect, useState} from 'react'
import { auth, db } from '../firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'

export default function Dashboard(){
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)

  useEffect(()=>{
    const unsub = onAuthStateChanged(auth, async (u)=>{
      setUser(u)
      if(u){
        const snap = await getDoc(doc(db, 'users', u.uid))
        if(snap.exists()) setProfile(snap.data())
      } else setProfile(null)
    })
    return unsub
  },[])

  if(!user) return <div className="card">Please login to view your dashboard.</div>

  return (
    <div>
      <h1>Welcome, {profile?.name || user.email}</h1>
      <section style={{marginTop:16}}>
        <h3>Your enrolled batches</h3>
        <div className="grid">
          {profile?.purchasedBatches?.length ? (
            profile.purchasedBatches.map((b, i)=> (
              <div className="card" key={i}>
                <h4>{b.name}</h4>
              </div>
            ))
          ) : (
            <div className="card">You have not purchased any batches yet.</div>
          )}
        </div>
      </section>
    </div>
  )
}
