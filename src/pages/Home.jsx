import React from 'react'
import { Link } from 'react-router-dom'
import BookCard from '../components/BookCard'
import { useSelector } from 'react-redux'
import '../styles/Home.css'

export default function Home() {
  const books = useSelector(s => s.books.list)
  // Get first 8 books for the "Popular" section
  const popular = books.slice(0, 8)
  // Ensure unique categories are handled cleanly
  const categories = Array.from(new Set(books.map(b => b.category))).filter(Boolean)

  // Dynamic welcome message based on time of day
  const hour = new Date().getHours();
  const welcomeText = hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";

  return (
    <div className="container my-5 animate-fade-in">
      <section className="home-hero p-4 p-md-5 rounded-5 mb-5 d-flex flex-column flex-lg-row align-items-center bg-dark text-white shadow-lg overflow-hidden position-relative">
        <div className="hero-left pe-lg-5 position-relative z-1">
          <span className="badge bg-primary mb-3 px-3 py-2 rounded-pill">{welcomeText}, Bibliophile!</span>
          <h1 className="hero-title display-4 fw-bold mb-3">Millions of stories. <br/> One digital library.</h1>
          <p className="hero-sub fs-5 mb-4 opacity-75">Explore curated collections, manage your personal library, and discover your next favorite read in seconds.</p>
          <div className="d-flex gap-3 flex-wrap">
            <Link to="/books" className="btn btn-primary btn-lg px-4 rounded-pill">Explore Browse</Link>
            <Link to="/add" className="btn btn-outline-light btn-lg px-4 rounded-pill">Add New Book</Link>
          </div>
        </div>

        <aside className="hero-right mt-5 mt-lg-0 ms-lg-auto text-center position-relative z-1">
          <div className="hero-top-box p-4 rounded-4 shadow bg-white text-dark">
            <div className="hero-list-title fw-bold text-uppercase small text-primary mb-3">Trending Genres</div>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              {['Fiction', 'Non-Fiction', 'Sci-Fi'].map(cat => (
                <li key={cat}>
                  <Link to={`/books/${cat}`} className="btn btn-light w-100 text-start border-0">
                    📚 {cat}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3">
              <Link to="/books" className="btn btn-sm btn-link text-decoration-none p-0">View all categories →</Link>
            </div>
          </div>
        </aside>
      </section>

      <section className="mb-5">
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <h3 className="fw-bold mb-0">Browse by Genre</h3>
            <p className="text-muted mb-0">Click a category to filter the collection</p>
          </div>
          <Link to="/books" className="btn btn-sm btn-outline-primary rounded-pill px-3">View All</Link>
        </div>

        <div className="d-flex flex-wrap gap-2">
          {categories.length === 0 ? (
            <div className="alert alert-light border w-100 py-2">No categories found in the database.</div>
          ) : categories.map(c => (
            <Link key={c} to={`/books/${c}`} className="category-chip px-4 py-2 bg-white border rounded-pill text-dark text-decoration-none shadow-sm-hover">
              {c}
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-5">
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <h3 className="fw-bold mb-0">Popular Picks</h3>
            <p className="text-muted mb-0">The most sought-after titles in our library</p>
          </div>
          <Link to="/books" className="btn btn-sm btn-link text-decoration-none">Explore All Books</Link>
        </div>

        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
          {popular.length === 0 ? (
            <div className="col-12">
              <div className="alert alert-info border-0 shadow-sm rounded-4 p-4 text-center">
                <p className="mb-3 fs-5">Your library is currently empty.</p>
                <Link to="/add" className="btn btn-primary">Start by adding a book</Link>
              </div>
            </div>
          ) : popular.map(b => (
            <div className="col" key={b.id}><BookCard book={b} /></div>
          ))}
        </div>
      </section>
    </div>
  )
}