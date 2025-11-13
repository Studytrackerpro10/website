import React from 'react'
export default function BatchCard({batch, onOpen}){
  return (
    <div className="card">
      <h3>{batch.name}</h3>
      <div className="small">Duration: {batch.duration} • Price: ₹{batch.price}</div>
      <p className="small">{batch.description}</p>
      <div style={{marginTop:12}}>
        <button className="button" onClick={()=>onOpen(batch.id)}>View batch</button>
      </div>
    </div>
  )
}
