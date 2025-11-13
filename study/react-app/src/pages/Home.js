import React from 'react'
import batches from '../data/batches.json'
import BatchCard from '../components/BatchCard'

export default function Home({onNavigate}){
  return (
    <div>
      <h1>Available Batches</h1>
      <div className="grid" style={{marginTop:16}}>
        {batches.map(b=> <BatchCard key={b.id} batch={b} onOpen={(id)=>onNavigate('batch',{id})} />)}
      </div>
    </div>
  )
}
