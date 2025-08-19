# Node.js 18 Alpine image
FROM node:18-alpine

# Working directory yaratish
WORKDIR /app

# Package.json va package-lock.json copy qilish
COPY package*.json ./

# Dependencies o'rnatish
RUN npm ci --only=production

# Prisma CLI o'rnatish
RUN npm install -g prisma

# Application code copy qilish
COPY . .

# Prisma generate
RUN npx prisma generate

# Build qilish
RUN npm run build

# Database yaratish uchun script
RUN npx prisma migrate deploy || true

# Port ochish
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/health || exit 1

# Application ishga tushirish
CMD ["npm", "run", "start:prod"]
