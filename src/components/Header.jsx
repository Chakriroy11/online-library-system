import React from 'react'
import { NavLink } from 'react-router-dom'
import '../styles/Header.css'

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top header-light">
      <div className="container">
        {/* Added a custom title attribute for SEO/UX */}
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/" title="Go to Home">
          <span className="brand-logo" role="img" aria-label="books">📚</span>
          <span className="fw-bold brand-name">Library Hub</span> 
        </NavLink>

        <button
          className="navbar-toggler border-0" // Cleaned up border
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
          aria-controls="nav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <NavLink
                end
                to="/"
                // Added 'nav-hover-effect' for your CSS to target later
                className={({ isActive }) => `nav-link px-3 header-link nav-hover-effect ${isActive ? 'active-link' : ''}`}
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/books"
                className={({ isActive }) => `nav-link px-3 header-link nav-hover-effect ${isActive ? 'active-link' : ''}`}
              >
                Browse Books
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/add"
                className={({ isActive }) => `ms-lg-3 px-4 py-2 d-inline-block add-btn ${isActive ? 'active-add' : ''}`}
              >
                + Add Book
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}