const express = require('express')
const {
  addBookHandler,
  getAllBooksHandler,
  getBookByIdHandler,
  updateBookByIdHandler,
  deleteBookByIdHandler
} = require('./handlers')

const router = express.Router()

// POST /books - Add a new book
router.post('/books', addBookHandler)

// GET /books - Get all books
router.get('/books', getAllBooksHandler)

// GET /books/{bookId} - Get book by ID
router.get('/books/:bookId', getBookByIdHandler)

// PUT /books/{bookId} - Update book by ID
router.put('/books/:bookId', updateBookByIdHandler)

// DELETE /books/{bookId} - Delete book by ID
router.delete('/books/:bookId', deleteBookByIdHandler)

module.exports = router
