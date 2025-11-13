import React from 'react'
import batches from '../data/batches.json'

export default function BatchPage({id, onNavigate}){
  const batch = batches.find(b=> b.id === id)
  if(!batch) return <div className="card">Batch not found.</div>

  return (
    <div>
      <h1>{batch.name}</h1>
      <p className="small">{batch.description}</p>

      <section style={{marginTop:16}}>
        <h3>Lectures</h3>
        <div className="grid">
          {batch.sections.lectures.map((l, idx) => (
            <div key={idx} className="card">
              <h4>{l.title}</h4>
              <a href={l.url} target="_blank" rel="noreferrer">Watch</a>
            </div>
          ))}
        </div>
      </section>

      <section style={{marginTop:16}}>
        <h3>Notes</h3>
        <div className="grid">
          {batch.sections.notes.map((n, idx) => (
            <div key={idx} className="card">
              <h4>{n.title}</h4>
              <a href={n.url} target="_blank" rel="noreferrer">Open PDF</a>
            </div>
          ))}
        </div>
      </section>

      <section style={{marginTop:16}}>
        <h3>Tests (DPP)</h3>
        <div className="grid">
          {batch.sections.tests.map((t, idx) => (
            <div key={idx} className="card">
              <h4>{t.title}</h4>
              <a href={t.link} target="_blank" rel="noreferrer">Attempt</a>
            </div>
          ))}
        </div>
      </section>

      <div style={{marginTop:18}}>
        <button className="button">Buy this batch (Payment flow)</button>
      </div>
    </div>
  )
}
