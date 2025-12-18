import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import '../styles/globals.css' // Assuming you have global styles for full-height

export default function NotFound() {
  const loc = useLocation()

  return (
    /* We use a specific class to style this as a full-screen error without the header context */
    <div className="not-found-wrapper d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="text-center p-5 shadow-lg rounded-4 bg-white border-top border-5 border-danger" style={{ maxWidth: '500px' }}>
        <h1 className="display-1 fw-bold text-danger">404</h1>
        <h2 className="mb-4 fw-semibold">Oops! Page Missing</h2>
        
        <p className="text-muted mb-4">
          It looks like the path you are looking for is invalid:
        </p>
        
        <div className="bg-dark text-warning p-3 rounded-3 mb-4 font-monospace shadow-sm">
          {window.location.origin}{loc.pathname}
        </div>

        <div className="d-grid">
          <Link to="/" className="btn btn-primary btn-lg rounded-pill shadow-sm">
            🏠 Return to Safety
          </Link>
        </div>
        
        <p className="mt-4 small text-secondary">
          Error Code: <span className="badge bg-secondary">ERR_INVALID_ROUTE</span>
        </p>
      </div>
    </div>
  )
}