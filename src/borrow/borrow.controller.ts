import {
  Controller,
  Get,
  Post,
  Body,
  ValidationPipe,
  UsePipes,
  Logger,
  Res,
  Query,
} from '@nestjs/common';
import { BorrowService } from './borrow.service';
import { CreateBorrowDto } from './dto/create-borrow.dto';
import { ReturnBookDto } from './dto/return-book.dto';
import type { Response } from 'express';

@Controller()
@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
export class BorrowController {
  private readonly logger = new Logger(BorrowController.name);

  constructor(private readonly borrowService: BorrowService) {}

  @Post('borrow')
  async borrowBook(@Body() createBorrowDto: CreateBorrowDto) {
    this.logger.log(
      `Processing borrow request - User ID: ${createBorrowDto.userId}, Book ID: ${createBorrowDto.bookId}`,
    );
    return this.borrowService.borrowBook(createBorrowDto);
  }

  @Post('return')
  async returnBook(@Body() returnBookDto: ReturnBookDto) {
    this.logger.log(
      `Processing return request - Borrow ID: ${returnBookDto.borrowId}`,
    );
    return this.borrowService.returnBook(returnBookDto);
  }

  @Get('borrowed')
  async getBorrowedBooks(@Query('format') format?: string, @Res() res?: Response) {
    this.logger.log('Fetching currently borrowed books');
    const borrowedBooks = await this.borrowService.getBorrowedBooks();
    
    // If format=web is requested, return HTML page
    if (format === 'web' && res) {
      const html = `
      <!DOCTYPE html>
      <html lang="uz">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>📋 Ijaraga olingan kitoblar</title>
          <style>
              * {
                  margin: 0;
                  padding: 0;
                  box-sizing: border-box;
              }
              
              body {
                  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                  background: linear-gradient(135deg, #ff7b7b 0%, #667eea 100%);
                  min-height: 100vh;
                  color: #333;
                  padding: 20px;
              }
              
              .container {
                  max-width: 1200px;
                  margin: 0 auto;
              }
              
              .header {
                  text-align: center;
                  background: rgba(255, 255, 255, 0.95);
                  padding: 40px 20px;
                  border-radius: 20px;
                  margin-bottom: 30px;
                  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
              }
              
              .header h1 {
                  font-size: 3em;
                  margin-bottom: 10px;
                  background: linear-gradient(45deg, #ff7b7b, #667eea);
                  -webkit-background-clip: text;
                  -webkit-text-fill-color: transparent;
                  background-clip: text;
              }
              
              .stats {
                  display: grid;
                  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                  gap: 20px;
                  margin-bottom: 30px;
              }
              
              .stat-card {
                  background: rgba(255, 255, 255, 0.9);
                  padding: 20px;
                  border-radius: 15px;
                  text-align: center;
                  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
              }
              
              .stat-card h3 {
                  font-size: 2em;
                  color: #ff7b7b;
                  margin-bottom: 5px;
              }
              
              .borrows-grid {
                  display: grid;
                  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
                  gap: 20px;
                  margin-bottom: 30px;
              }
              
              .borrow-card {
                  background: rgba(255, 255, 255, 0.95);
                  padding: 25px;
                  border-radius: 15px;
                  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                  transition: transform 0.3s ease;
                  border-left: 5px solid #ff7b7b;
              }
              
              .borrow-card:hover {
                  transform: translateY(-5px);
              }
              
              .book-title {
                  font-size: 1.3em;
                  font-weight: bold;
                  color: #333;
                  margin-bottom: 10px;
                  display: flex;
                  align-items: center;
                  gap: 10px;
              }
              
              .book-author {
                  color: #667eea;
                  font-weight: bold;
                  margin-bottom: 10px;
              }
              
              .user-info {
                  background: #f8f9fa;
                  padding: 15px;
                  border-radius: 10px;
                  margin: 15px 0;
                  border-left: 4px solid #28a745;
              }
              
              .user-name {
                  font-weight: bold;
                  color: #333;
                  margin-bottom: 5px;
              }
              
              .user-email {
                  color: #666;
                  font-size: 0.9em;
              }
              
              .borrow-info {
                  display: grid;
                  grid-template-columns: 1fr 1fr;
                  gap: 10px;
                  margin-top: 15px;
                  font-size: 0.9em;
              }
              
              .info-item {
                  background: #e9ecef;
                  padding: 8px 12px;
                  border-radius: 8px;
              }
              
              .info-label {
                  font-weight: bold;
                  color: #495057;
              }
              
              .info-value {
                  color: #6c757d;
              }
              
              .borrow-id {
                  position: absolute;
                  top: 15px;
                  right: 15px;
                  background: #ff7b7b;
                  color: white;
                  padding: 5px 10px;
                  border-radius: 15px;
                  font-size: 0.8em;
                  font-weight: bold;
              }
              
              .borrow-card {
                  position: relative;
              }
              
              .back-btn {
                  position: fixed;
                  top: 20px;
                  left: 20px;
                  background: rgba(255, 255, 255, 0.9);
                  color: #ff7b7b;
                  padding: 10px 20px;
                  text-decoration: none;
                  border-radius: 25px;
                  font-weight: bold;
                  transition: all 0.3s ease;
                  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
              }
              
              .back-btn:hover {
                  background: #ff7b7b;
                  color: white;
                  transform: translateY(-2px);
              }
              
              .no-borrows {
                  text-align: center;
                  background: rgba(255, 255, 255, 0.9);
                  padding: 50px;
                  border-radius: 20px;
                  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
              }
              
              .no-borrows h2 {
                  color: #ff7b7b;
                  margin-bottom: 20px;
              }
              
              .api-link {
                  display: inline-block;
                  background: linear-gradient(135deg, #ff7b7b, #667eea);
                  color: white;
                  padding: 15px 30px;
                  text-decoration: none;
                  border-radius: 25px;
                  margin: 10px;
                  transition: all 0.3s ease;
                  font-weight: bold;
              }
              
              .api-link:hover {
                  transform: translateY(-3px);
                  box-shadow: 0 10px 20px rgba(0,0,0,0.2);
              }
              
              .days-borrowed {
                  background: linear-gradient(135deg, #ffeaa7, #fab1a0);
                  color: #2d3436;
                  padding: 5px 10px;
                  border-radius: 15px;
                  font-size: 0.8em;
                  font-weight: bold;
                  display: inline-block;
                  margin-top: 10px;
              }
          </style>
      </head>
      <body>
          <a href="/" class="back-btn">🏠 Bosh sahifa</a>
          
          <div class="container">
              <div class="header">
                  <h1>📋 Hozirda ijaraga olingan kitoblar</h1>
                  <p>Qaytarilmagan kitoblar ro'yxati</p>
              </div>
              
              <div class="stats">
                  <div class="stat-card">
                      <h3>${borrowedBooks.length}</h3>
                      <p>Ijaraga olingan</p>
                  </div>
                  <div class="stat-card">
                      <h3>${new Set(borrowedBooks.map(b => b.userId)).size}</h3>
                      <p>Foydalanuvchilar</p>
                  </div>
                  <div class="stat-card">
                      <h3>${new Set(borrowedBooks.map(b => b.book.author)).size}</h3>
                      <p>Mualliflar</p>
                  </div>
                  <div class="stat-card">
                      <h3>📚</h3>
                      <p>Kutubxona faoliyati</p>
                  </div>
              </div>
              
              ${borrowedBooks.length > 0 ? `
                  <div class="borrows-grid">
                      ${borrowedBooks.map(borrow => {
                        const borrowDate = new Date(borrow.borrowDate);
                        const daysBorrowed = Math.floor((Date.now() - borrowDate.getTime()) / (1000 * 60 * 60 * 24));
                        
                        return `
                          <div class="borrow-card">
                              <div class="borrow-id">ID: ${borrow.id}</div>
                              <div class="book-title">
                                  📖 ${borrow.book.title}
                              </div>
                              <div class="book-author">
                                  ✍️ ${borrow.book.author} (${borrow.book.publishedYear})
                              </div>
                              <div class="book-author">
                                  🏷️ ${borrow.book.genre}
                              </div>
                              
                              <div class="user-info">
                                  <div class="user-name">👤 ${borrow.user.name}</div>
                                  <div class="user-email">📧 ${borrow.user.email}</div>
                              </div>
                              
                              <div class="borrow-info">
                                  <div class="info-item">
                                      <div class="info-label">📅 Ijara sanasi</div>
                                      <div class="info-value">${borrowDate.toLocaleDateString('uz-UZ')}</div>
                                  </div>
                                  <div class="info-item">
                                      <div class="info-label">⏰ Vaqt</div>
                                      <div class="info-value">${borrowDate.toLocaleTimeString('uz-UZ')}</div>
                                  </div>
                              </div>
                              
                              <div class="days-borrowed">
                                  ⏳ ${daysBorrowed} kun oldin olingan
                              </div>
                          </div>
                        `;
                      }).join('')}
                  </div>
              ` : `
                  <div class="no-borrows">
                      <h2>📭 Hozircha ijaraga olingan kitoblar yo'q</h2>
                      <p>Barcha kitoblar kutubxonada mavjud</p>
                      <a href="/docs" class="api-link">📖 API Documentation</a>
                  </div>
              `}
              
              <div style="text-align: center; margin-top: 30px;">
                  <a href="/borrowed" class="api-link">📊 JSON Format</a>
                  <a href="/borrows" class="api-link">📋 Barcha ijara yozuvlari</a>
                  <a href="/docs" class="api-link">📖 API Docs</a>
                  <a href="/books?format=web" class="api-link">📚 Kitoblar</a>
                  <a href="/users?format=web" class="api-link">👥 Foydalanuvchilar</a>
              </div>
          </div>
      </body>
      </html>
      `;
      
      res.setHeader('Content-Type', 'text/html');
      res.send(html);
      return;
    }
    
    // Default JSON response
    return borrowedBooks;
  }

  @Get('borrows')
  async getAllBorrows() {
    this.logger.log('Fetching all borrow records');
    return this.borrowService.getAllBorrows();
  }
}
