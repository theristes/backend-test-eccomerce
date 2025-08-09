#!/bin/bash

BASE_URL="http://localhost:4000/api/v1/products"

pretty_print() {
  if echo "$1" | jq . >/dev/null 2>&1; then
    echo "$1" | jq .
  else
    echo "$1"
  fi
}

echo "4. POST new product"
# Capture response body and status code separately
POST_RESPONSE=$(curl -s -X POST "$BASE_URL" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Product",
    "price": 19.99,
    "cuttedPrice": 24.99,
    "category": "Apparel",
    "description": "A nice test product",
    "brand": {
      "name": "Test Brand",
      "logo": {
        "public_id": "dummy_public_id",
        "url": "https://via.placeholder.com/150"
      }
    },
    "user": "000000000000000000000000"
  }')

pretty_print "$POST_RESPONSE"
echo

# Extract product ID from POST response
PRODUCT_ID=$(echo "$POST_RESPONSE" | jq -r '.product._id // empty')

echo "1. GET all products"
ALL_PRODUCTS=$(curl -s "$BASE_URL")
pretty_print "$ALL_PRODUCTS"
echo

echo "2. GET product by ID"
if [ -n "$PRODUCT_ID" ]; then
  PRODUCT_BY_ID=$(curl -s "$BASE_URL/$PRODUCT_ID")
  pretty_print "$PRODUCT_BY_ID"
else
  echo "No product ID found to test GET by ID"
fi
echo

echo "3. GET products by category (Apparel)"
CATEGORY_PRODUCTS=$(curl -s "$BASE_URL?category=Apparel")
pretty_print "$CATEGORY_PRODUCTS"
echo
