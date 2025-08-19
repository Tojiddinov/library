#!/bin/bash

echo "🐳 Building Library Management System Docker image..."

# Build Docker image
docker build -t library-management:latest .

echo "✅ Docker image built successfully!"
echo ""
echo "🚀 To run the application:"
echo "   docker run -p 3000:3000 library-management:latest"
echo ""
echo "🔧 Or use docker-compose:"
echo "   docker-compose up -d"
echo ""
echo "🌐 Application will be available at: http://localhost:3000"
