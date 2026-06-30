import { Link, Route, Routes } from 'react-router-dom'
import './App.css'

function Home() {
  return (
    <div className="p-4 p-md-5 rounded-4 bg-light shadow-sm">
      <h1 className="display-5 fw-bold">OctoFit Tracker</h1>
      <p className="lead text-muted">
        A modern multi-tier fitness experience for logging workouts, building teams,
        and tracking progress.
      </p>
      <Link className="btn btn-primary btn-lg" to="/dashboard">
        Open dashboard
      </Link>
    </div>
  )
}

function Dashboard() {
  return (
    <div className="row g-4">
      <div className="col-md-6">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <h2 className="h5">Today's activity</h2>
            <p className="text-muted">Log your latest workout and keep your streak alive.</p>
          </div>
        </div>
      </div>
      <div className="col-md-6">
        <div className="card shadow-sm h-100">
          <div className="card-body">
            <h2 className="h5">Leaderboard</h2>
            <p className="text-muted">Compare your performance with your team and friends.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="container py-5">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark rounded-4 px-3 mb-4">
        <Link className="navbar-brand" to="/">
          OctoFit
        </Link>
        <div className="ms-auto">
          <Link className="nav-link d-inline text-light" to="/dashboard">
            Dashboard
          </Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </div>
  )
}

export default App
