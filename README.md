# 📚 Library Management System

NestJS va Prisma ORM yordamida yaratilgan kutubxona boshqaruv tizimi.

## 🚀 Xususiyatlar

- **Kitoblar boshqaruvi**: Kitob qo'shish, ko'rish, tahrirlash va o'chirish
- **Foydalanuvchilar boshqaruvi**: Foydalanuvchi ro'yxatdan o'tkazish va boshqarish
- **Kitob ijarasi tizimi**: Kitoblarni ijaraga berish va qaytarish
- **Avtomatik status yangilash**: Kitob mavjudligi avtomatik yangilanadi
- **To'liq logging**: Barcha amallar log qilinadi
- **Ma'lumotlar validatsiyasi**: Class-validator yordamida

## 🛠️ Texnologiyalar

- **NestJS** - Node.js framework
- **Prisma ORM** - Ma'lumotlar bazasi ORM
- **SQLite** - Ma'lumotlar bazasi
- **TypeScript** - Dasturlash tili
- **Class-validator** - Ma'lumotlar validatsiyasi

## 📊 Ma'lumotlar bazasi modellari

### Book (Kitob)
- `id` - Noyob identifikator
- `title` - Kitob nomi
- `author` - Muallif
- `publishedYear` - Nashr yili
- `genre` - Janr
- `isAvailable` - Mavjudlik holati

### User (Foydalanuvchi)
- `id` - Noyob identifikator
- `name` - Ism
- `email` - Email (noyob)

### Borrow (Ijara)
- `id` - Noyob identifikator
- `userId` - Foydalanuvchi ID
- `bookId` - Kitob ID
- `borrowDate` - Ijara sanasi
- `returnDate` - Qaytarish sanasi (ixtiyoriy)

## 🔧 O'rnatish

### 🐳 Docker bilan (tavsiya etiladi)

1. **Repository klonlash:**
```bash
git clone https://github.com/Tojiddinov/library.git
cd library
```

2. **Docker compose bilan ishga tushirish:**
```bash
docker-compose up -d
```

3. **Yoki Docker build script:**
```bash
./docker-build.sh
docker run -p 3000:3000 library-management:latest
```

### 💻 Local development

1. **Repository klonlash:**
```bash
git clone https://github.com/Tojiddinov/library.git
cd library
```

2. **Dependencylar o'rnatish:**
```bash
npm install
```

3. **Ma'lumotlar bazasi yaratish:**
```bash
npx prisma migrate dev --name init
```

4. **Serverni ishga tushirish:**
```bash
# Development rejimi
npm run start:dev

# Production rejimi
npm run start:prod
```

Server http://localhost:3000 da ishga tushadi.

## 📋 API Endpoints

### 📚 Kitoblar

| Method | Endpoint | Tavsif |
|--------|----------|---------|
| POST | `/books` | Yangi kitob qo'shish |
| GET | `/books` | Barcha kitoblarni ko'rish |
| GET | `/books/:id` | ID bo'yicha kitobni ko'rish |
| PATCH | `/books/:id` | Kitob ma'lumotlarini tahrirlash |
| DELETE | `/books/:id` | Kitobni o'chirish |

### 👤 Foydalanuvchilar

| Method | Endpoint | Tavsif |
|--------|----------|---------|
| POST | `/users` | Yangi foydalanuvchi qo'shish |
| GET | `/users` | Foydalanuvchilar ro'yxati |
| GET | `/users/:id` | ID bo'yicha foydalanuvchini ko'rish |
| GET | `/users/:id/history` | Foydalanuvchi ijaralari tarixini ko'rish |

### 🔄 Kitob ijarasi

| Method | Endpoint | Tavsif |
|--------|----------|---------|
| POST | `/borrow` | Kitobni ijaraga berish |
| POST | `/return` | Kitobni qaytarish |
| GET | `/borrowed` | Hozirda ijaraga olingan kitoblar |
| GET | `/borrows` | Barcha ijara yozuvlari |

## 📝 API Test qilish

`test-api.md` faylida to'liq test qo'llanmasi mavjud.

### Tezkor test:

1. **Foydalanuvchi yaratish:**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com"}'
```

2. **Kitob yaratish:**
```bash
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{"title": "1984", "author": "George Orwell", "publishedYear": 1949, "genre": "Dystopian Fiction"}'
```

3. **Kitobni ijaraga berish:**
```bash
curl -X POST http://localhost:3000/borrow \
  -H "Content-Type: application/json" \
  -d '{"userId": 1, "bookId": 1}'
```

## 🏗️ Loyiha tuzilishi

```
src/
├── books/              # Kitoblar moduli
│   ├── dto/            # Data Transfer Objects
│   ├── books.controller.ts
│   ├── books.service.ts
│   └── books.module.ts
├── users/              # Foydalanuvchilar moduli
│   ├── dto/
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── borrow/             # Ijara moduli
│   ├── dto/
│   ├── borrow.controller.ts
│   ├── borrow.service.ts
│   └── borrow.module.ts
├── prisma/             # Prisma konfiguratsiyasi
│   ├── prisma.service.ts
│   └── prisma.module.ts
├── app.module.ts       # Asosiy modul
└── main.ts            # Kirish nuqtasi
```

## 🔍 Xususiyatlar

- ✅ **Avtomatik validatsiya**: Barcha kiritilgan ma'lumotlar tekshiriladi
- ✅ **Error handling**: To'g'ri xato xabarlari
- ✅ **Transaction support**: Ma'lumotlar bazasi tranzaksiyalari
- ✅ **Logging**: Barcha muhim amallar log qilinadi
- ✅ **CORS support**: Frontend integratsiyasi uchun
- ✅ **Auto-increment IDs**: Avtomatik ID yaratish
- ✅ **Unique constraints**: Email noyobligi

## 🧪 Test qilish

```bash
# Unit testlar
npm run test

# E2E testlar
npm run test:e2e

# Test coverage
npm run test:cov
```

## 🐳 Docker

### Docker Commands

```bash
# Docker image yaratish
docker build -t library-management .

# Container ishga tushirish
docker run -p 3000:3000 library-management

# Docker Compose bilan
docker-compose up -d

# Container to'xtatish
docker-compose down

# Logs ko'rish
docker-compose logs -f
```

### Docker Environment

Dockerfile quyidagi xususiyatlarga ega:
- ✅ **Multi-stage build** - optimized image size
- ✅ **Health check** - container health monitoring
- ✅ **Non-root user** - security best practices
- ✅ **Prisma integration** - database setup
- ✅ **Production ready** - optimized for deployment

## 📈 Kelajakdagi rivojlanish

- [ ] Authentication va Authorization
- [ ] Kitob qidiruv funksiyasi
- [ ] Pagination qo'shish
- [ ] File upload (kitob rasmlari)
- [ ] Email bildirishnomalar
- [ ] Admin dashboard
- [ ] API documentation (Swagger)
- [x] Docker containerization
- [x] GitHub repository setup

## 🤝 Hissa qo'shish

1. Fork qiling
2. Feature branch yarating (`git checkout -b feature/AmazingFeature`)
3. O'zgarishlarni commit qiling (`git commit -m 'Add some AmazingFeature'`)
4. Branch ga push qiling (`git push origin feature/AmazingFeature`)
5. Pull Request yarating

## 📄 Litsenziya

MIT License - batafsil ma'lumot uchun [LICENSE](LICENSE) faylini ko'ring.

## 👨‍💻 Muallif

Library Management System - NestJS & Prisma yordamida yaratilgan.