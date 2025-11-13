import Link from 'next/link'
export default function BatchCard({batch}){
  return (
    <div className="card">
      <h3>{batch.name}</h3>
      <div className="small">Duration: {batch.duration} • Price: ₹{batch.price}</div>
      <p className="small">{batch.description}</p>
      <div style={{marginTop:12}}>
        <Link href={`/batch/${batch.id}`}><a className="button">View batch</a></Link>
      </div>
    </div>
  )
}
