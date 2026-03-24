#!/bin/bash

# API Connection Test Script
# This script tests if the backend API is accessible and returning data

echo "======================================"
echo "🔍 API Connection Test"
echo "======================================"
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Read BASE_URL from .env file
if [ -f .env ]; then
    BASE_URL=$(grep PUBLIC_BASE_URL .env | cut -d '=' -f2)
    echo "✅ Found .env file"
    echo "📝 BASE_URL: $BASE_URL"
else
    echo -e "${RED}❌ .env file not found!${NC}"
    exit 1
fi

echo ""
echo "======================================"
echo "Testing API Endpoints..."
echo "======================================"
echo ""

# Test 1: Banners endpoint
echo "1️⃣ Testing Banners Endpoint..."
echo "   URL: ${BASE_URL}/api/banners/list/"
RESPONSE=$(curl -s -w "\n%{http_code}" "${BASE_URL}/api/banners/list/" 2>&1)
HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | head -n-1)

if [ "$HTTP_CODE" = "200" ]; then
    echo -e "   ${GREEN}✅ Status: 200 OK${NC}"
    
    # Check if data array is empty
    DATA_COUNT=$(echo "$BODY" | jq '.data | length' 2>/dev/null)
    if [ "$DATA_COUNT" = "0" ]; then
        echo -e "   ${YELLOW}⚠️  Warning: Data array is empty (no banners in database)${NC}"
    elif [ "$DATA_COUNT" -gt "0" ]; then
        echo -e "   ${GREEN}✅ Data: $DATA_COUNT banner(s) found${NC}"
    fi
    
    echo "   Response: $BODY" | head -c 200
    echo ""
elif [ -z "$HTTP_CODE" ]; then
    echo -e "   ${RED}❌ Connection Failed! Is the backend server running?${NC}"
    echo -e "   ${YELLOW}💡 Hint: Start your Django server with 'python manage.py runserver 127.0.0.1:8000'${NC}"
else
    echo -e "   ${RED}❌ Status: $HTTP_CODE${NC}"
fi
echo ""

# Test 2: Categories endpoint
echo "2️⃣ Testing Categories Endpoint..."
echo "   URL: ${BASE_URL}/api/get-categories"
RESPONSE=$(curl -s -w "\n%{http_code}" "${BASE_URL}/api/get-categories" 2>&1)
HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | head -n-1)

if [ "$HTTP_CODE" = "200" ]; then
    echo -e "   ${GREEN}✅ Status: 200 OK${NC}"
    echo "   Response: $BODY" | head -c 200
    echo ""
elif [ -z "$HTTP_CODE" ]; then
    echo -e "   ${RED}❌ Connection Failed! Is the backend server running?${NC}"
else
    echo -e "   ${RED}❌ Status: $HTTP_CODE${NC}"
fi
echo ""

# Test 3: Check if port 8000 is listening
echo "3️⃣ Checking if port 8000 is listening..."
if command -v lsof &> /dev/null; then
    PORT_CHECK=$(lsof -i :8000 2>/dev/null)
    if [ -z "$PORT_CHECK" ]; then
        echo -e "   ${RED}❌ No process listening on port 8000${NC}"
        echo -e "   ${YELLOW}💡 Start the Django backend server${NC}"
    else
        echo -e "   ${GREEN}✅ Port 8000 is in use${NC}"
        echo "$PORT_CHECK"
    fi
else
    echo "   ⚠️  lsof command not available, skipping port check"
fi
echo ""

echo "======================================"
echo "📋 Summary"
echo "======================================"
echo ""
echo "Next steps:"
echo ""
echo "1. If connection failed:"
echo "   - Start Django backend: python manage.py runserver 127.0.0.1:8000"
echo ""
echo "2. If API returns empty data:"
echo "   - Add test data to your Django database"
echo "   - Use Django admin or create fixtures"
echo ""
echo "3. Check application logs:"
echo "   - Terminal: Server-side logs from +page.server.ts"
echo "   - Browser Console (F12): Client-side logs"
echo ""
echo "4. For detailed debugging:"
echo "   - See DATA_LOADING_DEBUG.md"
echo ""
