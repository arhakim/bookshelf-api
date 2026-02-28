const express = require('express')
const routes = require('./routes')

const app = express()
const PORT = 9000

// Middleware to parse JSON
app.use(express.json())

// Use routes
app.use(routes)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
