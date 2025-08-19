import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getSystemInfo() {
    return {
      name: '📚 Library Management System',
      version: '1.0.0',
      description: 'NestJS va Prisma ORM yordamida yaratilgan kutubxona boshqaruv tizimi',
      author: 'Library Management Team',
      technologies: [
        'NestJS',
        'Prisma ORM',
        'SQLite',
        'TypeScript',
        'Class-validator'
      ],
      features: [
        '📖 Kitoblar boshqaruvi (CRUD)',
        '👥 Foydalanuvchilar boshqaruvi',
        '🔄 Kitob ijarasi va qaytarish tizimi',
        '📊 Ijara tarixi ko\'rish',
        '🔍 Avtomatik validatsiya',
        '📝 To\'liq logging',
        '⚡ Real-time status yangilash'
      ],
      endpoints: {
        books: {
          'POST /books': 'Yangi kitob qo\'shish',
          'GET /books': 'Barcha kitoblarni ko\'rish',
          'GET /books/:id': 'ID bo\'yicha kitobni ko\'rish',
          'PATCH /books/:id': 'Kitob ma\'lumotlarini tahrirlash',
          'DELETE /books/:id': 'Kitobni o\'chirish'
        },
        users: {
          'POST /users': 'Yangi foydalanuvchi qo\'shish',
          'GET /users': 'Foydalanuvchilar ro\'yxati',
          'GET /users/:id': 'ID bo\'yicha foydalanuvchini ko\'rish',
          'GET /users/:id/history': 'Foydalanuvchi ijara tarixi'
        },
        borrow: {
          'POST /borrow': 'Kitobni ijaraga berish',
          'POST /return': 'Kitobni qaytarish',
          'GET /borrowed': 'Hozirda ijaraga olingan kitoblar',
          'GET /borrows': 'Barcha ijara yozuvlari'
        }
      },
      database: {
        type: 'SQLite',
        models: ['Book', 'User', 'Borrow'],
        features: ['Auto-increment IDs', 'Foreign Keys', 'Unique Constraints', 'Transactions']
      },
      status: 'Active ✅',
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      timestamp: new Date().toISOString()
    };
  }

  getApiDocumentation() {
    return {
      title: '📚 Library Management System API Documentation',
      baseUrl: 'http://localhost:3000',
      version: '1.0.0',
      examples: {
        createUser: {
          method: 'POST',
          url: '/users',
          body: {
            name: 'John Doe',
            email: 'john.doe@example.com'
          }
        },
        createBook: {
          method: 'POST',
          url: '/books',
          body: {
            title: 'The Great Gatsby',
            author: 'F. Scott Fitzgerald',
            publishedYear: 1925,
            genre: 'Classic Literature'
          }
        },
        borrowBook: {
          method: 'POST',
          url: '/borrow',
          body: {
            userId: 1,
            bookId: 1
          }
        },
        returnBook: {
          method: 'POST',
          url: '/return',
          body: {
            borrowId: 1
          }
        }
      },
      testCommands: [
        'curl -X GET http://localhost:3000/books',
        'curl -X GET http://localhost:3000/users',
        'curl -X GET http://localhost:3000/borrowed',
        'curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d \'{"name":"Test User","email":"test@example.com"}\''
      ]
    };
  }
}
