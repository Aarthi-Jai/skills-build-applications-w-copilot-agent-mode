import './App.css'
import octofitLogo from '../../../docs/octofitapp-small.png'

function App() {
  return (
    <main className="container py-5">
      <section className="row align-items-center g-4">
        <div className="col-lg-6">
          <img src={octofitLogo} alt="OctoFit Tracker logo" className="img-fluid rounded shadow-sm mb-4" />
          <h1 className="display-5 fw-bold">OctoFit Tracker</h1>
          <p className="lead text-muted">
            A modern multi-tier fitness platform for tracking activity, teams, and progress.
          </p>
          <div className="d-flex gap-3 mt-4">
            <a className="btn btn-primary" href="https://vite.dev/" target="_blank" rel="noreferrer">
              Explore Vite
            </a>
            <a className="btn btn-outline-secondary" href="https://react.dev/" target="_blank" rel="noreferrer">
              Learn React 19
            </a>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h2 className="h4">Application stack</h2>
              <ul className="list-group list-group-flush mt-3">
                <li className="list-group-item">Frontend: React 19 + Vite</li>
                <li className="list-group-item">Backend: Node.js + Express + TypeScript</li>
                <li className="list-group-item">Data: MongoDB with Mongoose</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
