import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addBook } from '../store/booksSlice'
import { useNavigate } from 'react-router-dom'
import '../styles/AddBook.css'
import Notification from '../components/Notification'

export default function AddBook() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const initialFormState = {
    title: '',
    author: '',
    category: '',
    rating: '',
    description: '',
    imageUrl: ''
  }

  const [form, setForm] = useState(initialFormState)
  const [errors, setErrors] = useState({})
  const [notify, setNotify] = useState(false)

  function validate(values) {
    const e = {}
    // Added check for empty strings after trimming
    if (!values.title.trim()) e.title = 'Title is required'
    if (!values.author.trim()) e.author = 'Author is required'
    if (!values.category.trim()) e.category = 'Category is required'
    
    const ratingNum = Number(values.rating)
    if (values.rating === '' || isNaN(ratingNum) || ratingNum < 0 || ratingNum > 5) {
      e.rating = 'Rating must be between 0 and 5'
    }
    
    if (!values.description.trim()) e.description = 'Description is required'
    return e
  }

  function submit(ev) {
    ev.preventDefault()
    const v = validate(form)
    setErrors(v)

    if (Object.keys(v).length === 0) {
      // Dispatched with trimmed values for data integrity
      dispatch(
        addBook({
          ...form,
          title: form.title.trim(),
          author: form.author.trim(),
          category: form.category.trim(),
          rating: Number(form.rating),
        })
      )

      setNotify(true)
      
      // Clear form on success
      setForm(initialFormState)

      setTimeout(() => {
        navigate('/books')
      }, 2000)
    }
  }

  return (
    <div className="container my-5 animate-slide-up">
      {notify && (
        <Notification
          message="📚 Book added to library successfully!"
          onClose={() => setNotify(false)}
        />
      )}

      <div className="card border-0 shadow-lg rounded-4">
        <div className="card-body p-4 p-md-5">
          <div className="d-flex align-items-center gap-3 mb-4">
            <div className="bg-primary text-white rounded-circle p-2 px-3 fs-4">＋</div>
            <h2 className="mb-0 fw-bold">Add to Collection</h2>
          </div>

          <form onSubmit={submit} noValidate>
            <div className="row g-4">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Book Title</label>
                <input
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className={`form-control form-control-lg ${errors.title ? 'is-invalid' : ''}`}
                  placeholder="e.g. The Great Gatsby"
                />
                <div className="invalid-feedback">{errors.title}</div>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Author Name</label>
                <input
                  value={form.author}
                  onChange={(e) => setForm({ ...form, author: e.target.value })}
                  className={`form-control form-control-lg ${errors.author ? 'is-invalid' : ''}`}
                  placeholder="e.g. F. Scott Fitzgerald"
                />
                <div className="invalid-feedback">{errors.author}</div>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Category</label>
                <select 
                  className={`form-select form-select-lg ${errors.category ? 'is-invalid' : ''}`}
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  <option value="">Select a category</option>
                  <option value="Fiction">Fiction</option>
                  <option value="Non-Fiction">Non-Fiction</option>
                  <option value="Sci-Fi">Sci-Fi</option>
                  <option value="Mystery">Mystery</option>
                  <option value="Biography">Biography</option>
                </select>
                <div className="invalid-feedback">{errors.category}</div>
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold">Rating (0–5)</label>
                <input
                  type="number"
                  step="0.1"
                  value={form.rating}
                  onChange={(e) => setForm({ ...form, rating: e.target.value })}
                  className={`form-control form-control-lg ${errors.rating ? 'is-invalid' : ''}`}
                />
                <div className="invalid-feedback">{errors.rating}</div>
              </div>

              <div className="col-md-3">
                <label className="form-label fw-semibold">Cover URL</label>
                <input
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                  className="form-control form-control-lg"
                  placeholder="https://..."
                />
              </div>

              <div className="col-12">
                <label className="form-label fw-semibold">Short Description</label>
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                  placeholder="Write a brief summary of the book..."
                ></textarea>
                <div className="invalid-feedback">{errors.description}</div>
              </div>
            </div>

            <div className="mt-5 d-flex gap-3">
              <button className="btn btn-primary btn-lg px-5 shadow-sm">Save Book</button>
              <button
                type="button"
                className="btn btn-link btn-lg text-decoration-none text-muted"
                onClick={() => navigate('/books')}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}