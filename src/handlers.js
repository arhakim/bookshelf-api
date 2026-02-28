const { nanoid } = require('nanoid')
const books = require('./books')

// Validation function
const validateBook = (data, operation = 'menambahkan') => {
  const { name, readPage, pageCount } = data

  if (!name) {
    return {
      status: 400,
      message: `Gagal ${operation} buku. Mohon isi nama buku`
    }
  }

  if (readPage > pageCount) {
    return {
      status: 400,
      message: `Gagal ${operation} buku. readPage tidak boleh lebih besar dari pageCount`
    }
  }

  return null
}

// Filter function
const filterBooks = (books, queryParams) => {
  let filteredBooks = [...books]
  const { name, reading, finished } = queryParams

  if (name) {
    filteredBooks = filteredBooks.filter((book) =>
      book.name.toLowerCase().includes(name.toLowerCase())
    )
  }

  if (reading !== undefined) {
    const readingValue = parseInt(reading)
    if (readingValue === 0 || readingValue === 1) {
      const readingBoolean = readingValue === 1
      filteredBooks = filteredBooks.filter((book) => book.reading === readingBoolean)
    }
  }

  if (finished !== undefined) {
    const finishedValue = parseInt(finished)
    if (finishedValue === 0 || finishedValue === 1) {
      const finishedBoolean = finishedValue === 1
      filteredBooks = filteredBooks.filter((book) => book.finished === finishedBoolean)
    }
  }

  return filteredBooks
}

// routes handlers
const addBookHandler = (req, res) => {
  const {
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading
  } = req.body

  // Validation
  const validationError = validateBook(req.body, 'menambahkan')
  if (validationError) {
    return res.status(validationError.status).json({
      status: 'fail',
      message: validationError.message
    })
  }

  const id = nanoid(16)
  const finished = pageCount === readPage
  const insertedAt = new Date().toISOString()
  const updatedAt = insertedAt

  const newBook = {
    id,
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    finished,
    reading,
    insertedAt,
    updatedAt
  }

  books.push(newBook)

  return res.status(201).json({
    status: 'success',
    message: 'Buku berhasil ditambahkan',
    data: {
      bookId: id
    }
  })
}

const getAllBooksHandler = (req, res) => {
  const filteredBooks = filterBooks(books, req.query)

  const simplifiedBooks = filteredBooks.map((book) => ({
    id: book.id,
    name: book.name,
    publisher: book.publisher
  }))

  return res.status(200).json({
    status: 'success',
    data: {
      books: simplifiedBooks
    }
  })
}

const getBookByIdHandler = (req, res) => {
  const { bookId } = req.params

  const book = books.find((b) => b.id === bookId)

  if (!book) {
    return res.status(404).json({
      status: 'fail',
      message: 'Buku tidak ditemukan'
    })
  }

  return res.status(200).json({
    status: 'success',
    data: {
      book
    }
  })
}

// Update book by ID handler
const updateBookByIdHandler = (req, res) => {
  const { bookId } = req.params
  const {
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading
  } = req.body

  // Validation
  const validationError = validateBook(req.body, 'memperbarui')
  if (validationError) {
    return res.status(validationError.status).json({
      status: 'fail',
      message: validationError.message
    })
  }

  const index = books.findIndex((b) => b.id === bookId)

  if (index === -1) {
    return res.status(404).json({
      status: 'fail',
      message: 'Gagal memperbarui buku. Id tidak ditemukan'
    })
  }

  const finished = pageCount === readPage
  const updatedAt = new Date().toISOString()

  books[index] = {
    ...books[index],
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    finished,
    reading,
    updatedAt
  }

  return res.status(200).json({
    status: 'success',
    message: 'Buku berhasil diperbarui'
  })
}

const deleteBookByIdHandler = (req, res) => {
  const { bookId } = req.params

  const index = books.findIndex((b) => b.id === bookId)

  if (index === -1) {
    return res.status(404).json({
      status: 'fail',
      message: 'Buku gagal dihapus. Id tidak ditemukan'
    })
  }

  books.splice(index, 1)

  return res.status(200).json({
    status: 'success',
    message: 'Buku berhasil dihapus'
  })
}

module.exports = {
  addBookHandler,
  getAllBooksHandler,
  getBookByIdHandler,
  updateBookByIdHandler,
  deleteBookByIdHandler
}
