import React from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import placeholder from '../assets/placeholder-book.jpg'
import '../styles/BookDetails.css'
import OptimizedImage from '../components/OptimizedImage'

function Stars({ value }) {
  const v = Math.max(0, Math.min(5, Number(value) || 0))
  const full = Math.floor(v)
  const half = v - full >= 0.5
  const stars = []
  for (let i = 1; i <= 5; i++) {
    if (i <= full) stars.push('full')
    else if (i === full + 1 && half) stars.push('half')
    else stars.push('empty')
  }
  return (
    <div className="bd-stars d-flex align-items-center" aria-label={`Rating ${v} out of 5`}>
      {stars.map((s, i) => (
        <span key={i} className={`bd-star bd-star-${s} fs-5`}>★</span>
      ))}
      <span className="bd-rating ms-2 fw-bold text-dark">{v.toFixed(1)}</span>
    </div>
  )
}

export default function BookDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const book = useSelector(s => s.books.list.find(b => b.id === id))

  if (!book) return (
    <div className="container my-5 text-center">
      <div className="notfound-card p-5 rounded-4 shadow-lg bg-white">
        <div className="display-1 text-muted mb-3">🔍</div>
        <h3 className="mb-3 fw-bold">Book Not Found</h3>
        <p className="text-muted mb-4">We couldn't find the specific title you're looking for.</p>
        <Link to="/books" className="btn btn-primary px-4 py-2 rounded-pill">Back to Browse</Link>
      </div>
    </div>
  )

  const img = book.imageUrl?.trim() ? book.imageUrl : placeholder

  return (
    <div className="container my-5">
      {/* Requirement: Back to Browse Link with improved UI */}
      <nav className="mb-4">
        <button 
          onClick={() => navigate(-1)} 
          className="btn btn-link text-decoration-none text-muted p-0 d-flex align-items-center gap-2 mb-2"
        >
          <span>←</span> Back to previous page
        </button>
        <Link to="/books" className="text-primary fw-bold text-decoration-none small text-uppercase ls-1">
          Browse All Books
        </Link>
      </nav>

      <div className="bd-wrapper row g-5">
        <div className="col-lg-4">
          <div className="bd-cover-card shadow-lg border-0 rounded-4 overflow-hidden">
            <OptimizedImage src={img} alt={book.title} className="w-100 object-fit-cover h-100" />
            <div className="bd-cover-footer d-flex justify-content-between align-items-center p-4 bg-light border-top">
              <div>
                <div className="fw-bold text-success fs-5">Available</div>
                <div className="small text-muted">Digital & Hardcover</div>
              </div>
              <button className="btn btn-outline-primary btn-sm">Add to Wishlist</button>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="bd-meta p-4 p-md-5 rounded-4 bg-white shadow-sm border">
            <div className="mb-2">
               <span className="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill mb-3">
                {book.category || 'General'}
              </span>
            </div>
            
            <h1 className="bd-title display-5 fw-bold mb-2">{book.title}</h1>
            <p className="bd-author fs-4 text-secondary mb-4">by <span className="text-dark">{book.author}</span></p>

            <div className="d-flex flex-wrap gap-3 align-items-center mb-4">
              <Stars value={book.rating} />
              <div className="vr d-none d-sm-block"></div>
              <span className="text-muted small">Pages: <b className="text-dark">{book.pages ?? '250+'}</b></span>
              <span className="text-muted small">Language: <b className="text-dark">{book.language ?? 'English'}</b></span>
            </div>

            <hr className="my-4 opacity-10" />

            <div className="bd-description">
              <h5 className="fw-bold mb-3 text-uppercase small ls-2 text-primary">Synopsis</h5>
              <p className="fs-5 text-muted lh-base" style={{ whiteSpace: 'pre-line' }}>
                {book.description || "No description available for this title."}
              </p>
            </div>

            <div className="mt-5 pt-3">
               <Link to="/books" className="btn btn-dark btn-lg px-5 rounded-pill shadow">
                  Back to Library
               </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}