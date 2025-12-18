import React from 'react'
import { Link } from 'react-router-dom'
import placeholder from '../assets/placeholder-book.jpg'
import '../styles/BookCard.css'
import OptimizedImage from '../components/OptimizedImage'

function Stars({ value }) {
  const v = Math.max(0, Math.min(5, Math.round((value || 0) * 2) / 2))
  const stars = []
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(v)) stars.push('full')
    else if (i - 0.5 === v) stars.push('half')
    else stars.push('empty')
  }
  return (
    <div className="star-row d-flex gap-1" aria-label={`Rating: ${v} out of 5`}>
      {stars.map((s, idx) => (
        <span key={idx} className={`star star-${s} small`}>★</span>
      ))}
      <span className="ms-1 text-muted extra-small">{v}</span>
    </div>
  )
}

export default function BookCard({ book }) {
  const imgSrc = book.imageUrl?.trim() ? book.imageUrl : placeholder

  return (
    <article className="card h-100 border-0 modern-card shadow-sm overflow-hidden transition-all">
      <div className="position-relative card-media-container">
        <div className="ratio ratio-4x3 card-media">
          <OptimizedImage src={imgSrc} alt={book.title} className="rounded-top object-fit-cover" />
        </div>
        {/* Overlay category badge on the image */}
        <div className="position-absolute top-0 end-0 m-2">
           <span className="badge bg-blur text-dark border-0 shadow-sm px-2 py-1 small">
             {book.category}
           </span>
        </div>
      </div>

      <div className="card-body d-flex flex-column p-3">
        <div className="mb-3">
          <h6 className="card-title fw-bold text-truncate mb-1" title={book.title}>
            {book.title}
          </h6>
          <p className="text-secondary small mb-2">by {book.author}</p>
          <Stars value={book.rating} />
        </div>

        {/* Short description snippet for better UX */}
        <p className="card-text text-muted small mb-3 line-clamp-2">
          {book.description || "Discover more about this title..."}
        </p>

        <div className="mt-auto pt-2 border-top">
          <Link 
            to={`/book/${book.id}`} 
            className="btn btn-primary btn-sm w-100 rounded-pill fw-semibold shadow-sm"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  )
}