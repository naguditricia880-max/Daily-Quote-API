#!/bin/bash

# Daily Quote API Startup Script for Linux/Mac

echo ""
echo "╔════════════════════════════════════╗"
echo "║  Daily Quote API - Startup Script  ║"
echo "╚════════════════════════════════════╝"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    exit 1
fi

# Navigate to script directory
cd "$(dirname "$0")"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Start the server
echo "✅ Starting Daily Quote API..."
echo ""
npm start
