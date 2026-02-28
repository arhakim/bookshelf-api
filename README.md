# Bookshelf API

RESTful API untuk mengelola koleksi buku menggunakan Node.js dan Express.js.

## Fitur

- CRUD buku (`POST`, `GET`, `PUT`, `DELETE`)
- Validasi input saat tambah & update buku
- Filter data buku melalui query parameter
- In-memory storage (array di `src/books.js`)
- Linting dengan ESLint + StandardJS

## Menjalankan Proyek

### Instalasi

```bash
npm install
```

### Jalankan server

```bash
npm run start
```

Server berjalan di: `http://localhost:9000`

### Mode development

```bash
npm run start-dev
```

### Lint

```bash
npm run lint
npm run lint:fix
```

## API Endpoints

### 1. Tambah Buku
- **Method**: POST
- **URL**: `/books`
- **Body**:
```json
{
  "name": "string (required)",
  "year": "number",
  "author": "string",
  "summary": "string",
  "publisher": "string",
  "pageCount": "number",
  "readPage": "number",
  "reading": "boolean"
}
```

### 2. Tampilkan Semua Buku
- **Method**: GET
- **URL**: `/books`

### 3. Tampilkan Detail Buku
- **Method**: GET
- **URL**: `/books/{bookId}`

### 4. Update Buku
- **Method**: PUT
- **URL**: `/books/{bookId}`
- **Body**: (sama dengan endpoint tambah buku)

### 5. Hapus Buku
- **Method**: DELETE
- **URL**: `/books/{bookId}`

## Struktur Proyek

```
bookshelf-api/
├── src/
│   ├── server.js      # Entry point aplikasi
│   ├── routes.js      # Definisi routes
│   ├── handlers.js    # Handler untuk setiap endpoint
│   └── books.js       # In-memory storage untuk buku
├── postman/
|		├── Bookshelf API Test.postman_collection.json
|		└── Bookshelf API Test.postman_environment.json
├── .eslintrc.json
├── package.json
└── README.md
```

## Dependencies

- **express**: Web framework untuk Node.js
- **nanoid@3**: Generator ID unik untuk buku
- **nodemon**: Development tool untuk auto-reload (dev dependency)
- **eslint** + **standardjs**: Development tool untuk style guide kode JavaScript  konsisten berdasarkan `standardjs` (dev dependency)
