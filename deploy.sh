#!/bin/bash

# AuthFlow Deployment Script
echo "🚀 AuthFlow Deployment Script"
echo "=============================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    print_error "Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

print_success "Node.js version check passed: $(node -v)"

# Install dependencies
print_status "Installing frontend dependencies..."
npm install
if [ $? -eq 0 ]; then
    print_success "Frontend dependencies installed"
else
    print_error "Failed to install frontend dependencies"
    exit 1
fi

print_status "Installing backend dependencies..."
cd backend
npm install
if [ $? -eq 0 ]; then
    print_success "Backend dependencies installed"
else
    print_error "Failed to install backend dependencies"
    exit 1
fi
cd ..

# Build frontend
print_status "Building frontend for production..."
npm run build
if [ $? -eq 0 ]; then
    print_success "Frontend build completed"
else
    print_error "Frontend build failed"
    exit 1
fi

# Check if environment files exist
if [ ! -f ".env" ]; then
    print_warning ".env file not found. Please create one based on .env.example"
fi

if [ ! -f "backend/.env" ] && [ ! -f "backend/config.env" ]; then
    print_warning "Backend environment file not found. Please create backend/.env or backend/config.env"
fi

print_success "Deployment preparation completed!"
echo ""
echo "📋 Next Steps:"
echo "1. Set up your environment variables"
echo "2. Choose a deployment platform:"
echo "   - Vercel (recommended for frontend)"
echo "   - Railway (recommended for backend)"
echo "   - Netlify (alternative for frontend)"
echo "   - Render (alternative for backend)"
echo ""
echo "📚 Check the deployment guides:"
echo "   - DEPLOYMENT_GUIDE.md"
echo "   - deploy-vercel.md"
echo "   - deploy-railway.md"
echo ""
echo "🎉 Your AuthFlow app is ready for deployment!"
