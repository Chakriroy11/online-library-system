import React from 'react'
import { useSelector } from 'react-redux'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import BookCard from '../components/BookCard'
import '../styles/BrowseBooks.css'

export default function BrowseBooks() {
  const { category } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  const books = useSelector(s => s.books.list)

  // Logic to handle search input changes
  const handleSearch = (e) => {
    const value = e.target.value;
    if (value) {
      setSearchParams({ q: value });
    } else {
      setSearchParams({}); // Clear params if empty
    }
  };

  const filtered = books.filter(b => {
    // Case-insensitive category and search matching
    if (category && b.category.toLowerCase() !== category.toLowerCase()) return false
    if (q) {
      const term = q.toLowerCase().trim();
      return b.title.toLowerCase().includes(term) || b.author.toLowerCase().includes(term)
    }
    return true
  })

  return (
    <div className="container my-5 animate-fade-in">
      <div className="mb-4">
        <h2 className="text-capitalize mb-1">
          {category ? `${category} Collection` : 'All Books'}
        </h2>
        <p className="text-muted">Explore our curated selection of literature.</p>
      </div>

      <div className="d-flex gap-2 mb-4 flex-column flex-md-row align-items-center">
        <div className="search-wrapper flex-grow-1 w-100">
          <input 
            value={q} 
            onChange={handleSearch} 
            placeholder="🔍 Search by title or author..." 
            className="form-control search-input" 
          />
        </div>
        <div className="d-flex gap-2 w-100 w-md-auto justify-content-end">
          <Link to="/add" className="btn btn-primary px-4">Add New</Link>
          <Link to="/" className="btn btn-outline-dark">Home</Link>
        </div>
      </div>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {filtered.length === 0 ? (
          <div className="col-12 text-center py-5">
            <div className="alert alert-light border shadow-sm">
              <p className="mb-0 fs-5 text-muted">No books found matching your criteria.</p>
            </div>
          </div>
        ) : filtered.map(b => (
          <div className="col" key={b.id}>
            <BookCard book={b} />
          </div>
        ))}
      </div>
    </div>
  )
}