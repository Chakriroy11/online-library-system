import { createSlice, nanoid } from '@reduxjs/toolkit'
import initialBooks from '../data/books'

// load from localStorage if available
const persisted = (() => {
  try {
    const raw = localStorage.getItem('books')
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) return parsed
    return null
  } catch (err) {
    console.warn('Failed to parse books from localStorage:', err)
    return null
  }
})()

const initialState = { 
  list: persisted || initialBooks,
  lastUpdated: Date.now() // Track when the store was last modified
}

const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    addBook: {
      reducer(state, action) {
        // action.payload now contains the id and timestamp from prepare
        state.list.unshift(action.payload)
        state.lastUpdated = Date.now()
        
        try {
          localStorage.setItem('books', JSON.stringify(state.list))
        } catch (err) {
          console.warn('Failed to save books to localStorage:', err)
        }
      },
      prepare(book) {
        // Adding a timestamp ensures we can track when books were added
        return { 
          payload: { 
            id: nanoid(), 
            createdAt: new Date().toISOString(),
            ...book 
          } 
        }
      }
    },
    removeBook(state, action) {
      state.list = state.list.filter(b => b.id !== action.payload)
      state.lastUpdated = Date.now()
      try {
        localStorage.setItem('books', JSON.stringify(state.list))
      } catch (err) {
        console.warn('Failed to save books to localStorage:', err)
      }
    }
  }
})

export const { addBook, removeBook } = booksSlice.actions
export default booksSlice.reducer