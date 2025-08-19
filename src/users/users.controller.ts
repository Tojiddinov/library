import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  ValidationPipe,
  UsePipes,
  Logger,
  Res,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import type { Response } from 'express';

@Controller('users')
@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
export class UsersController {
  private readonly logger = new Logger(UsersController.name);

  constructor(private readonly usersService: UsersService) {}

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    this.logger.log(`Creating new user: ${createUserDto.email}`);
    return this.usersService.create(createUserDto);
  }

  @Get()
  async findAll(@Query('format') format?: string, @Res() res?: Response) {
    this.logger.log('Fetching all users');
    const users = await this.usersService.findAll();
    
    // If format=web is requested, return HTML page
    if (format === 'web' && res) {
      const html = `
      <!DOCTYPE html>
      <html lang="uz">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>👥 Foydalanuvchilar</title>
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
              
              .users-grid {
                  display: grid;
                  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
                  gap: 20px;
                  margin-bottom: 30px;
              }
              
              .user-card {
                  background: rgba(255, 255, 255, 0.95);
                  padding: 25px;
                  border-radius: 15px;
                  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                  transition: transform 0.3s ease;
                  border-left: 5px solid #667eea;
              }
              
              .user-card:hover {
                  transform: translateY(-5px);
              }
              
              .user-name {
                  font-size: 1.4em;
                  font-weight: bold;
                  color: #333;
                  margin-bottom: 10px;
                  display: flex;
                  align-items: center;
                  gap: 10px;
              }
              
              .user-email {
                  color: #667eea;
                  font-weight: bold;
                  margin-bottom: 15px;
                  display: flex;
                  align-items: center;
                  gap: 10px;
              }
              
              .user-id {
                  background: #f8f9fa;
                  padding: 5px 10px;
                  border-radius: 20px;
                  font-size: 0.9em;
                  color: #666;
                  display: inline-block;
                  margin-bottom: 10px;
              }
              
              .user-actions {
                  display: flex;
                  gap: 10px;
                  margin-top: 15px;
              }
              
              .action-btn {
                  flex: 1;
                  background: linear-gradient(135deg, #667eea, #764ba2);
                  color: white;
                  padding: 8px 16px;
                  text-decoration: none;
                  border-radius: 20px;
                  font-size: 0.9em;
                  font-weight: bold;
                  text-align: center;
                  transition: all 0.3s ease;
              }
              
              .action-btn:hover {
                  transform: translateY(-2px);
                  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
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
              
              .no-users {
                  text-align: center;
                  background: rgba(255, 255, 255, 0.9);
                  padding: 50px;
                  border-radius: 20px;
                  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
              }
              
              .no-users h2 {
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
                  <h1>👥 Ro'yxatdan o'tgan foydalanuvchilar</h1>
                  <p>Kutubxona a'zolari ro'yxati</p>
              </div>
              
              <div class="stats">
                  <div class="stat-card">
                      <h3>${users.length}</h3>
                      <p>Jami foydalanuvchilar</p>
                  </div>
                  <div class="stat-card">
                      <h3>${new Set(users.map(user => user.email.split('@')[1])).size}</h3>
                      <p>Email domainlari</p>
                  </div>
                  <div class="stat-card">
                      <h3>${users.length > 0 ? users[users.length - 1].id : 0}</h3>
                      <p>Oxirgi ID</p>
                  </div>
                  <div class="stat-card">
                      <h3>📧</h3>
                      <p>Email orqali bog'lanish</p>
                  </div>
              </div>
              
              ${users.length > 0 ? `
                  <div class="users-grid">
                      ${users.map(user => `
                          <div class="user-card">
                              <div class="user-id">ID: ${user.id}</div>
                              <div class="user-name">
                                  👤 ${user.name}
                              </div>
                              <div class="user-email">
                                  📧 ${user.email}
                              </div>
                              <div class="user-actions">
                                  <a href="/users/${user.id}/history" class="action-btn">📚 Ijara tarixi</a>
                              </div>
                          </div>
                      `).join('')}
                  </div>
              ` : `
                  <div class="no-users">
                      <h2>👥 Hozircha foydalanuvchilar yo'q</h2>
                      <p>API orqali yangi foydalanuvchilar qo'shing</p>
                      <a href="/docs" class="api-link">📖 API Documentation</a>
                  </div>
              `}
              
              <div style="text-align: center; margin-top: 30px;">
                  <a href="/users" class="api-link">📊 JSON Format</a>
                  <a href="/docs" class="api-link">📖 API Docs</a>
                  <a href="/books?format=web" class="api-link">📚 Kitoblar</a>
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
    return users;
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    this.logger.log(`Fetching user with ID: ${id}`);
    return this.usersService.findOne(id);
  }

  @Get(':id/history')
  async getUserHistory(@Param('id', ParseIntPipe) id: number) {
    this.logger.log(`Fetching borrow history for user ID: ${id}`);
    return this.usersService.getUserHistory(id);
  }
}
