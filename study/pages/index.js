import Nav from '../components/Nav'
import BatchCard from '../components/BatchCard'
import fs from 'fs'
import path from 'path'

export default function Home({batches}){
  return (
    <div>
      <Nav />
      <main className="container">
        <h1>Available Batches</h1>
        <div className="grid" style={{marginTop:16}}>
          {batches.map(b=> <BatchCard key={b.id} batch={b} />)}
        </div>
      </main>
    </div>
  )
}

export async function getStaticProps(){
  // Read sample data from data/batches.json
  const dataPath = path.join(process.cwd(), 'data', 'batches.json')
  const raw = fs.readFileSync(dataPath, 'utf8')
  const batches = JSON.parse(raw)
  return { props: { batches } }
}
