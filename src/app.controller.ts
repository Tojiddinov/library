import { Controller, Get, Res } from '@nestjs/common';
import { AppService } from './app.service';
import type { Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHomePage(@Res() res: Response) {
    const systemInfo = this.appService.getSystemInfo();
    
    const html = `
    <!DOCTYPE html>
    <html lang="uz">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${systemInfo.name}</title>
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
            }
            
            .container {
                max-width: 1200px;
                margin: 0 auto;
                padding: 20px;
            }
            
            .header {
                text-align: center;
                background: rgba(255, 255, 255, 0.95);
                padding: 40px 20px;
                border-radius: 20px;
                margin-bottom: 30px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                backdrop-filter: blur(10px);
            }
            
            .header h1 {
                font-size: 3em;
                margin-bottom: 10px;
                background: linear-gradient(45deg, #667eea, #764ba2);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            }
            
            .header p {
                font-size: 1.2em;
                color: #666;
                margin-bottom: 20px;
            }
            
            .status {
                display: inline-block;
                background: #4CAF50;
                color: white;
                padding: 10px 20px;
                border-radius: 25px;
                font-weight: bold;
                animation: pulse 2s infinite;
            }
            
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.05); }
                100% { transform: scale(1); }
            }
            
            .stats {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 20px;
                margin-bottom: 30px;
            }
            
            .stat-card {
                background: rgba(255, 255, 255, 0.9);
                padding: 25px;
                border-radius: 15px;
                text-align: center;
                box-shadow: 0 5px 15px rgba(0,0,0,0.1);
                transition: transform 0.3s ease;
            }
            
            .stat-card:hover {
                transform: translateY(-5px);
            }
            
            .stat-card h3 {
                font-size: 2em;
                margin-bottom: 10px;
                color: #667eea;
            }
            
            .features {
                background: rgba(255, 255, 255, 0.95);
                padding: 30px;
                border-radius: 20px;
                margin-bottom: 30px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            }
            
            .features h2 {
                text-align: center;
                margin-bottom: 30px;
                font-size: 2.5em;
                color: #333;
            }
            
            .feature-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: 20px;
            }
            
            .feature-item {
                background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
                color: white;
                padding: 20px;
                border-radius: 15px;
                text-align: center;
                font-weight: bold;
                transition: transform 0.3s ease;
            }
            
            .feature-item:hover {
                transform: scale(1.05);
            }
            
            .endpoints {
                background: rgba(255, 255, 255, 0.95);
                padding: 30px;
                border-radius: 20px;
                margin-bottom: 30px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            }
            
            .endpoints h2 {
                text-align: center;
                margin-bottom: 30px;
                font-size: 2.5em;
                color: #333;
            }
            
            .endpoint-section {
                margin-bottom: 30px;
            }
            
            .endpoint-section h3 {
                font-size: 1.8em;
                margin-bottom: 15px;
                padding: 10px;
                background: linear-gradient(135deg, #667eea, #764ba2);
                color: white;
                border-radius: 10px;
                text-align: center;
            }
            
            .endpoint-list {
                display: grid;
                gap: 10px;
            }
            
            .endpoint-item {
                background: #f8f9fa;
                padding: 15px;
                border-radius: 10px;
                border-left: 5px solid #667eea;
                transition: all 0.3s ease;
            }
            
            .endpoint-item:hover {
                background: #e9ecef;
                transform: translateX(10px);
            }
            
            .method {
                font-weight: bold;
                color: #667eea;
            }
            
            .quick-links {
                text-align: center;
                margin-top: 30px;
            }
            
            .btn {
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
            
            .btn:hover {
                transform: translateY(-3px);
                box-shadow: 0 10px 20px rgba(0,0,0,0.2);
            }
            
            .footer {
                text-align: center;
                color: white;
                margin-top: 30px;
                padding: 20px;
            }
            
            .tech-stack {
                display: flex;
                justify-content: center;
                flex-wrap: wrap;
                gap: 10px;
                margin: 20px 0;
            }
            
            .tech-item {
                background: rgba(255, 255, 255, 0.2);
                color: white;
                padding: 8px 16px;
                border-radius: 20px;
                font-size: 0.9em;
                font-weight: bold;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>${systemInfo.name}</h1>
                <p>${systemInfo.description}</p>
                <div class="status">${systemInfo.status}</div>
                <div class="tech-stack">
                    ${systemInfo.technologies.map(tech => `<span class="tech-item">${tech}</span>`).join('')}
                </div>
            </div>
            
            <div class="stats">
                <div class="stat-card">
                    <h3>⏱️</h3>
                    <p><strong>Uptime:</strong><br>${Math.floor(systemInfo.uptime)} soniya</p>
                </div>
                <div class="stat-card">
                    <h3>🚀</h3>
                    <p><strong>Version:</strong><br>${systemInfo.version}</p>
                </div>
                <div class="stat-card">
                    <h3>💾</h3>
                    <p><strong>Database:</strong><br>${systemInfo.database.type}</p>
                </div>
                <div class="stat-card">
                    <h3>🌍</h3>
                    <p><strong>Environment:</strong><br>${systemInfo.environment}</p>
                </div>
            </div>
            
            <div class="features">
                <h2>🎯 Xususiyatlar</h2>
                <div class="feature-grid">
                    ${systemInfo.features.map(feature => `<div class="feature-item">${feature}</div>`).join('')}
                </div>
            </div>
            
            <div class="endpoints">
                <h2>🔗 API Endpoints</h2>
                
                <div class="endpoint-section">
                    <h3>📚 Kitoblar API</h3>
                    <div class="endpoint-list">
                        ${Object.entries(systemInfo.endpoints.books).map(([endpoint, description]) => 
                            `<div class="endpoint-item">
                                <span class="method">${endpoint}</span> - ${description}
                            </div>`
                        ).join('')}
                    </div>
                </div>
                
                <div class="endpoint-section">
                    <h3>👥 Foydalanuvchilar API</h3>
                    <div class="endpoint-list">
                        ${Object.entries(systemInfo.endpoints.users).map(([endpoint, description]) => 
                            `<div class="endpoint-item">
                                <span class="method">${endpoint}</span> - ${description}
                            </div>`
                        ).join('')}
                    </div>
                </div>
                
                <div class="endpoint-section">
                    <h3>🔄 Ijara API</h3>
                    <div class="endpoint-list">
                        ${Object.entries(systemInfo.endpoints.borrow).map(([endpoint, description]) => 
                            `<div class="endpoint-item">
                                <span class="method">${endpoint}</span> - ${description}
                            </div>`
                        ).join('')}
                    </div>
                </div>
            </div>
            
            <div class="quick-links">
                <a href="/docs" class="btn">📖 API Documentation</a>
                <a href="/health" class="btn">💚 Health Check</a>
                <a href="/books?format=web" class="btn">📚 Kitoblar</a>
                <a href="/users?format=web" class="btn">👥 Foydalanuvchilar</a>
                <a href="/borrowed?format=web" class="btn">📋 Ijaraga olinganlar</a>
            </div>
            
            <div class="footer">
                <p>🕐 Yaratilgan: ${new Date(systemInfo.timestamp).toLocaleString('uz-UZ')}</p>
                <p>💻 ${systemInfo.author} tomonidan yaratilgan</p>
            </div>
        </div>
    </body>
    </html>
    `;
    
    res.setHeader('Content-Type', 'text/html');
    res.send(html);
  }


  @Get('api')
  getSystemInfo() {
    return this.appService.getSystemInfo();
  }

  @Get('docs')
  getApiDocumentation(@Res() res: Response) {
    const docs = this.appService.getApiDocumentation();
    
    const html = `
    <!DOCTYPE html>
    <html lang="uz">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>📖 API Documentation</title>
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
                line-height: 1.6;
            }
            
            .container {
                max-width: 1200px;
                margin: 0 auto;
                padding: 20px;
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
            
            .nav {
                text-align: center;
                margin-bottom: 30px;
            }
            
            .nav a {
                display: inline-block;
                background: rgba(255, 255, 255, 0.9);
                color: #667eea;
                padding: 10px 20px;
                text-decoration: none;
                border-radius: 25px;
                margin: 5px;
                transition: all 0.3s ease;
                font-weight: bold;
            }
            
            .nav a:hover {
                background: #667eea;
                color: white;
                transform: translateY(-2px);
            }
            
            .section {
                background: rgba(255, 255, 255, 0.95);
                padding: 30px;
                border-radius: 20px;
                margin-bottom: 30px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            }
            
            .section h2 {
                color: #667eea;
                margin-bottom: 20px;
                font-size: 2em;
                border-bottom: 3px solid #667eea;
                padding-bottom: 10px;
            }
            
            .example-card {
                background: #f8f9fa;
                border: 1px solid #e9ecef;
                border-radius: 10px;
                padding: 20px;
                margin-bottom: 20px;
                border-left: 5px solid #667eea;
            }
            
            .example-card h3 {
                color: #667eea;
                margin-bottom: 15px;
                font-size: 1.3em;
            }
            
            .method {
                display: inline-block;
                background: #667eea;
                color: white;
                padding: 5px 15px;
                border-radius: 20px;
                font-size: 0.9em;
                font-weight: bold;
                margin-bottom: 10px;
            }
            
            .method.post { background: #28a745; }
            .method.get { background: #007bff; }
            .method.patch { background: #ffc107; color: #333; }
            .method.delete { background: #dc3545; }
            
            .url {
                background: #e9ecef;
                padding: 10px;
                border-radius: 5px;
                font-family: 'Courier New', monospace;
                margin: 10px 0;
                border-left: 4px solid #667eea;
            }
            
            .json {
                background: #2d3748;
                color: #e2e8f0;
                padding: 15px;
                border-radius: 10px;
                font-family: 'Courier New', monospace;
                margin: 10px 0;
                overflow-x: auto;
                white-space: pre-wrap;
            }
            
            .test-commands {
                background: #1a202c;
                color: #e2e8f0;
                padding: 20px;
                border-radius: 10px;
                margin: 20px 0;
            }
            
            .test-commands h3 {
                color: #4fd1c7;
                margin-bottom: 15px;
            }
            
            .command {
                background: #2d3748;
                padding: 10px;
                border-radius: 5px;
                margin: 10px 0;
                font-family: 'Courier New', monospace;
                border-left: 4px solid #4fd1c7;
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
        </style>
    </head>
    <body>
        <a href="/" class="back-btn">🏠 Bosh sahifa</a>
        
        <div class="container">
            <div class="header">
                <h1>${docs.title}</h1>
                <p><strong>Base URL:</strong> ${docs.baseUrl}</p>
                <p><strong>Version:</strong> ${docs.version}</p>
            </div>
            
            <div class="nav">
                <a href="#examples">📝 Misollar</a>
                <a href="#test-commands">🧪 Test Buyruqlari</a>
                <a href="/books">📚 Kitoblar</a>
                <a href="/users">👥 Foydalanuvchilar</a>
                <a href="/borrowed">📋 Ijaraga olinganlar</a>
            </div>
            
            <div class="section" id="examples">
                <h2>📝 API Misollari</h2>
                
                <div class="example-card">
                    <h3>👤 Foydalanuvchi yaratish</h3>
                    <span class="method post">POST</span>
                    <div class="url">${docs.baseUrl}${docs.examples.createUser.url}</div>
                    <p><strong>Request Body:</strong></p>
                    <div class="json">${JSON.stringify(docs.examples.createUser.body, null, 2)}</div>
                </div>
                
                <div class="example-card">
                    <h3>📖 Kitob yaratish</h3>
                    <span class="method post">POST</span>
                    <div class="url">${docs.baseUrl}${docs.examples.createBook.url}</div>
                    <p><strong>Request Body:</strong></p>
                    <div class="json">${JSON.stringify(docs.examples.createBook.body, null, 2)}</div>
                </div>
                
                <div class="example-card">
                    <h3>📚 Kitobni ijaraga berish</h3>
                    <span class="method post">POST</span>
                    <div class="url">${docs.baseUrl}${docs.examples.borrowBook.url}</div>
                    <p><strong>Request Body:</strong></p>
                    <div class="json">${JSON.stringify(docs.examples.borrowBook.body, null, 2)}</div>
                </div>
                
                <div class="example-card">
                    <h3>🔄 Kitobni qaytarish</h3>
                    <span class="method post">POST</span>
                    <div class="url">${docs.baseUrl}${docs.examples.returnBook.url}</div>
                    <p><strong>Request Body:</strong></p>
                    <div class="json">${JSON.stringify(docs.examples.returnBook.body, null, 2)}</div>
                </div>
            </div>
            
            <div class="section test-commands" id="test-commands">
                <h3>🧪 Tezkor Test Buyruqlari</h3>
                ${docs.testCommands.map(command => `<div class="command">${command}</div>`).join('')}
            </div>
        </div>
    </body>
    </html>
    `;
    
    res.setHeader('Content-Type', 'text/html');
    res.send(html);
  }

  @Get('health')
  getHealthCheck(@Res() res: Response) {
    const healthData = {
      status: 'OK ✅',
      message: 'Library Management System is running successfully!',
      timestamp: new Date().toISOString(),
      uptime: `${Math.floor(process.uptime())} seconds`,
      memory: {
        used: `${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)} MB`,
        total: `${Math.round(process.memoryUsage().heapTotal / 1024 / 1024)} MB`
      },
      version: '1.0.0'
    };

    const html = `
    <!DOCTYPE html>
    <html lang="uz">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>💚 System Health Check</title>
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
                min-height: 100vh;
                color: #333;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .health-container {
                background: rgba(255, 255, 255, 0.95);
                padding: 50px;
                border-radius: 30px;
                box-shadow: 0 20px 40px rgba(0,0,0,0.2);
                text-align: center;
                max-width: 600px;
                width: 90%;
                backdrop-filter: blur(10px);
            }
            
            .status-icon {
                font-size: 5em;
                margin-bottom: 20px;
                animation: heartbeat 2s infinite;
            }
            
            @keyframes heartbeat {
                0% { transform: scale(1); }
                14% { transform: scale(1.1); }
                28% { transform: scale(1); }
                42% { transform: scale(1.1); }
                70% { transform: scale(1); }
            }
            
            .status {
                font-size: 2.5em;
                color: #4CAF50;
                font-weight: bold;
                margin-bottom: 10px;
            }
            
            .message {
                font-size: 1.3em;
                color: #666;
                margin-bottom: 30px;
            }
            
            .stats-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 20px;
                margin: 30px 0;
            }
            
            .stat-item {
                background: linear-gradient(135deg, #e8f5e8, #f0f9f0);
                padding: 20px;
                border-radius: 15px;
                border: 2px solid #4CAF50;
            }
            
            .stat-label {
                font-size: 0.9em;
                color: #666;
                text-transform: uppercase;
                font-weight: bold;
                margin-bottom: 5px;
            }
            
            .stat-value {
                font-size: 1.5em;
                color: #4CAF50;
                font-weight: bold;
            }
            
            .actions {
                margin-top: 30px;
            }
            
            .btn {
                display: inline-block;
                background: linear-gradient(135deg, #4CAF50, #45a049);
                color: white;
                padding: 15px 30px;
                text-decoration: none;
                border-radius: 25px;
                margin: 10px;
                transition: all 0.3s ease;
                font-weight: bold;
            }
            
            .btn:hover {
                transform: translateY(-3px);
                box-shadow: 0 10px 20px rgba(0,0,0,0.2);
            }
            
            .btn.secondary {
                background: linear-gradient(135deg, #667eea, #764ba2);
            }
            
            .timestamp {
                margin-top: 20px;
                font-size: 0.9em;
                color: #888;
            }
            
            .back-btn {
                position: fixed;
                top: 20px;
                left: 20px;
                background: rgba(255, 255, 255, 0.9);
                color: #4CAF50;
                padding: 10px 20px;
                text-decoration: none;
                border-radius: 25px;
                font-weight: bold;
                transition: all 0.3s ease;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            }
            
            .back-btn:hover {
                background: #4CAF50;
                color: white;
                transform: translateY(-2px);
            }
        </style>
    </head>
    <body>
        <a href="/" class="back-btn">🏠 Bosh sahifa</a>
        
        <div class="health-container">
            <div class="status-icon">💚</div>
            <div class="status">${healthData.status}</div>
            <div class="message">${healthData.message}</div>
            
            <div class="stats-grid">
                <div class="stat-item">
                    <div class="stat-label">⏱️ Uptime</div>
                    <div class="stat-value">${healthData.uptime}</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">🚀 Version</div>
                    <div class="stat-value">${healthData.version}</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">💾 Memory Used</div>
                    <div class="stat-value">${healthData.memory.used}</div>
                </div>
                <div class="stat-item">
                    <div class="stat-label">📊 Memory Total</div>
                    <div class="stat-value">${healthData.memory.total}</div>
                </div>
            </div>
            
            <div class="actions">
                <a href="/docs" class="btn secondary">📖 API Docs</a>
                <a href="/books?format=web" class="btn">📚 Kitoblar</a>
                <a href="/users?format=web" class="btn">👥 Foydalanuvchilar</a>
                <a href="/borrowed?format=web" class="btn">📋 Ijaraga olinganlar</a>
            </div>
            
            <div class="timestamp">
                🕐 Tekshirilgan vaqt: ${new Date(healthData.timestamp).toLocaleString('uz-UZ')}
            </div>
        </div>
    </body>
    </html>
    `;
    
    res.setHeader('Content-Type', 'text/html');
    res.send(html);
  }
}
