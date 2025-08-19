# Library Management System API Test Guide

## Base URL
```
http://localhost:3000
```

## API Endpoints

### 1. Books API

#### Create a Book
```bash
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "publishedYear": 1925,
    "genre": "Classic Literature"
  }'
```

#### Get All Books
```bash
curl http://localhost:3000/books
```

#### Get Book by ID
```bash
curl http://localhost:3000/books/1
```

#### Update Book
```bash
curl -X PATCH http://localhost:3000/books/1 \
  -H "Content-Type: application/json" \
  -d '{
    "isAvailable": false
  }'
```

#### Delete Book
```bash
curl -X DELETE http://localhost:3000/books/1
```

### 2. Users API

#### Create a User
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john.doe@example.com"
  }'
```

#### Get All Users
```bash
curl http://localhost:3000/users
```

#### Get User by ID
```bash
curl http://localhost:3000/users/1
```

#### Get User Borrow History
```bash
curl http://localhost:3000/users/1/history
```

### 3. Borrow API

#### Borrow a Book
```bash
curl -X POST http://localhost:3000/borrow \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 1,
    "bookId": 1
  }'
```

#### Return a Book
```bash
curl -X POST http://localhost:3000/return \
  -H "Content-Type: application/json" \
  -d '{
    "borrowId": 1
  }'
```

#### Get Currently Borrowed Books
```bash
curl http://localhost:3000/borrowed
```

#### Get All Borrow Records
```bash
curl http://localhost:3000/borrows
```

## Sample Test Scenario

1. Create a user:
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Johnson",
    "email": "alice@example.com"
  }'
```

2. Create a book:
```bash
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "To Kill a Mockingbird",
    "author": "Harper Lee",
    "publishedYear": 1960,
    "genre": "Fiction"
  }'
```

3. Borrow the book:
```bash
curl -X POST http://localhost:3000/borrow \
  -H "Content-Type: application/json" \
  -d '{
    "userId": 1,
    "bookId": 1
  }'
```

4. Check borrowed books:
```bash
curl http://localhost:3000/borrowed
```

5. Return the book:
```bash
curl -X POST http://localhost:3000/return \
  -H "Content-Type: application/json" \
  -d '{
    "borrowId": 1
  }'
```

6. Check user history:
```bash
curl http://localhost:3000/users/1/history
```
