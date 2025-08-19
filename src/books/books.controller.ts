import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  ValidationPipe,
  UsePipes,
  Logger,
  Res,
  Query,
} from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import type { Response } from 'express';

@Controller('books')
@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
export class BooksController {
  private readonly logger = new Logger(BooksController.name);

  constructor(private readonly booksService: BooksService) {}

  @Post()
  async create(@Body() createBookDto: CreateBookDto) {
    this.logger.log(`Creating new book: ${createBookDto.title}`);
    return this.booksService.create(createBookDto);
  }

  @Get()
  async findAll(@Query('format') format?: string, @Res() res?: Response) {
    this.logger.log('Fetching all books');
    const books = await this.booksService.findAll();
    
    // If format=web is requested, return HTML page
    if (format === 'web' && res) {
      const html = `
      <!DOCTYPE html>
      <html lang="uz">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>📚 Kitoblar</title>
          <style>
              * {
                  margin: 0;
                  padding: 0;
                  box-sizing: border-box;
              }
              
              body {
                  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
                  background: linear-gradient(45deg, #667eea, #764ba2);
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
                  color: #667eea;
                  margin-bottom: 5px;
              }
              
              .books-grid {
                  display: grid;
                  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                  gap: 20px;
                  margin-bottom: 30px;
              }
              
              .book-card {
                  background: rgba(255, 255, 255, 0.95);
                  padding: 25px;
                  border-radius: 15px;
                  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                  transition: transform 0.3s ease;
              }
              
              .book-card:hover {
                  transform: translateY(-5px);
              }
              
              .book-title {
                  font-size: 1.3em;
                  font-weight: bold;
                  color: #333;
                  margin-bottom: 10px;
              }
              
              .book-author {
                  color: #667eea;
                  font-weight: bold;
                  margin-bottom: 10px;
              }
              
              .book-details {
                  font-size: 0.9em;
                  color: #666;
                  margin-bottom: 15px;
              }
              
              .book-status {
                  display: inline-block;
                  padding: 5px 15px;
                  border-radius: 20px;
                  font-size: 0.9em;
                  font-weight: bold;
              }
              
              .available {
                  background: #d4edda;
                  color: #155724;
              }
              
              .unavailable {
                  background: #f8d7da;
                  color: #721c24;
              }
              
              .back-btn {
                  position: fixed;
                  top: 20px;
                  left: 20px;
                  background: rgba(255, 255, 255, 0.9);
                  color: #667eea;
                  padding: 10px 20px;
                  text-decoration: none;
                  border-radius: 25px;
                  font-weight: bold;
                  transition: all 0.3s ease;
                  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
              }
              
              .back-btn:hover {
                  background: #667eea;
                  color: white;
                  transform: translateY(-2px);
              }
              
              .no-books {
                  text-align: center;
                  background: rgba(255, 255, 255, 0.9);
                  padding: 50px;
                  border-radius: 20px;
                  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
              }
              
              .no-books h2 {
                  color: #667eea;
                  margin-bottom: 20px;
              }
              
              .api-link {
                  display: inline-block;
                  background: linear-gradient(135deg, #667eea, #764ba2);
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
          </style>
      </head>
      <body>
          <a href="/" class="back-btn">🏠 Bosh sahifa</a>
          
          <div class="container">
              <div class="header">
                  <h1>📚 Kutubxona Kitoblari</h1>
                  <p>Barcha mavjud kitoblar ro'yxati</p>
              </div>
              
              <div class="stats">
                  <div class="stat-card">
                      <h3>${books.length}</h3>
                      <p>Jami kitoblar</p>
                  </div>
                  <div class="stat-card">
                      <h3>${books.filter(book => book.isAvailable).length}</h3>
                      <p>Mavjud kitoblar</p>
                  </div>
                  <div class="stat-card">
                      <h3>${books.filter(book => !book.isAvailable).length}</h3>
                      <p>Ijaraga olingan</p>
                  </div>
                  <div class="stat-card">
                      <h3>${new Set(books.map(book => book.author)).size}</h3>
                      <p>Mualliflar soni</p>
                  </div>
              </div>
              
              ${books.length > 0 ? `
                  <div class="books-grid">
                      ${books.map(book => `
                          <div class="book-card">
                              <div class="book-title">${book.title}</div>
                              <div class="book-author">📝 ${book.author}</div>
                              <div class="book-details">
                                  📅 ${book.publishedYear} • 🏷️ ${book.genre}
                              </div>
                              <div class="book-status ${book.isAvailable ? 'available' : 'unavailable'}">
                                  ${book.isAvailable ? '✅ Mavjud' : '❌ Ijaraga olingan'}
                              </div>
                          </div>
                      `).join('')}
                  </div>
              ` : `
                  <div class="no-books">
                      <h2>📭 Hozircha kitoblar yo'q</h2>
                      <p>API orqali yangi kitoblar qo'shing</p>
                      <a href="/docs" class="api-link">📖 API Documentation</a>
                  </div>
              `}
              
              <div style="text-align: center; margin-top: 30px;">
                  <a href="/books" class="api-link">📊 JSON Format</a>
                  <a href="/docs" class="api-link">📖 API Docs</a>
                  <a href="/users?format=web" class="api-link">👥 Foydalanuvchilar</a>
                  <a href="/borrowed?format=web" class="api-link">📋 Ijaraga olinganlar</a>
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
    return books;
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    this.logger.log(`Fetching book with ID: ${id}`);
    return this.booksService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBookDto: UpdateBookDto,
  ) {
    this.logger.log(`Updating book with ID: ${id}`);
    return this.booksService.update(id, updateBookDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    this.logger.log(`Deleting book with ID: ${id}`);
    return this.booksService.remove(id);
  }
}
