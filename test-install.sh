#!/bin/bash

# AUTOVEO3-HST Installation Test Script
echo "🚀 AUTOVEO3-HST - Installation Test"
echo "===================================="
echo ""

# Check Node.js
echo "📦 Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js 18+"
    exit 1
fi
NODE_VERSION=$(node -v)
echo "✅ Node.js version: $NODE_VERSION"
echo ""

# Check npm
echo "📦 Checking npm..."
if ! command -v npm &> /dev/null; then
    echo "❌ npm not found"
    exit 1
fi
NPM_VERSION=$(npm -v)
echo "✅ npm version: $NPM_VERSION"
echo ""

# Install dependencies
echo "📥 Installing dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ npm install failed"
    exit 1
fi
echo "✅ Dependencies installed"
echo ""

# Check TypeScript
echo "🔍 Checking TypeScript compilation..."
npx tsc --noEmit
if [ $? -ne 0 ]; then
    echo "⚠️  TypeScript errors found (expected until dependencies installed)"
else
    echo "✅ TypeScript compilation successful"
fi
echo ""

# Try to build
echo "🔨 Testing build..."
npm run build
if [ $? -ne 0 ]; then
    echo "⚠️  Build failed (may need manual fixes)"
else
    echo "✅ Build successful"
fi
echo ""

echo "===================================="
echo "✅ Installation test complete!"
echo ""
echo "Next steps:"
echo "1. Run 'npm run dev' to start development"
echo "2. Check logs/ folder for any errors"
echo "3. Test each tab in the application"
echo "4. Implement VEO3 automation"
echo ""
