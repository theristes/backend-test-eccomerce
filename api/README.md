# Ecommerce API Documentation

## Setup and Running

1. **Set the MongoDB URI**:
   - Fill the `.env` file with your MongoDB endpoint:
     ```env
     MONGOURI=your_mongodb_connection_string
     ```

2. **Run the Server**:
   - Using Node:
     ```bash
     node ./api/server.js
     ```
   - Or using Bun:
     ```bash
     bun ./api/server.js
     ```

3. **Access the API**:
   Base URL: `http://localhost:4000/api/v1/products`

## API Endpoints

### 1. Get All Products
**Endpoint**: `GET /api/v1/products`

**Response**:
```json
{
  "success": true,
  "count": 2,
  "products": [
    {
      "brand": {
        "logo": {
          "public_id": "dummy_public_id",
          "url": "https://via.placeholder.com/150"
        },
        "name": "Test Brand"
      },
      "highlights": [],
      "stock": 1,
      "warranty": 1,
      "ratings": 0,
      "numOfReviews": 0,
      "_id": "6897b5682a5844d1ccd83d89",
      "name": "Test Product",
      "price": 19.99,
      "category": "Apparel",
      "description": "A nice test product",
      "cuttedPrice": 24.99,
      "images": [],
      "user": "000000000000000000000000",
      "specifications": [],
      "reviews": [],
      "createdAt": "2025-08-09T20:54:00.723Z",
      "__v": 0
    }
  ]
}
```

### 2. Get Product by ID
**Endpoint**: `GET /api/v1/products/:id`

**Response**:
```json
{
  "success": true,
  "product": {
    "brand": {
      "logo": {
        "public_id": "dummy_public_id",
        "url": "https://via.placeholder.com/150"
      },
      "name": "Test Brand"
    },
    "highlights": [],
    "stock": 1,
    "warranty": 1,
    "ratings": 0,
    "numOfReviews": 0,
    "_id": "6897be518aa7a804142896fb",
    "name": "Test Product",
    "price": 19.99,
    "category": "Apparel",
    "description": "A nice test product",
    "cuttedPrice": 24.99,
    "images": [],
    "user": "000000000000000000000000",
    "specifications": [],
    "reviews": [],
    "createdAt": "2025-08-09T21:32:01.671Z",
    "__v": 0
  }
}
```

### 3. Get Products by Category
**Endpoint**: `GET /api/v1/products?category=Apparel`

**Response**:
```json
{
  "success": true,
  "count": 2,
  "products": [
    {
      "brand": {
        "logo": {
          "public_id": "dummy_public_id",
          "url": "https://via.placeholder.com/150"
        },
        "name": "Test Brand"
      },
      "highlights": [],
      "stock": 1,
      "warranty": 1,
      "ratings": 0,
      "numOfReviews": 0,
      "_id": "6897b5682a5844d1ccd83d89",
      "name": "Test Product",
      "price": 19.99,
      "category": "Apparel",
      "description": "A nice test product",
      "cuttedPrice": 24.99,
      "images": [],
      "user": "000000000000000000000000",
      "specifications": [],
      "reviews": [],
      "createdAt": "2025-08-09T20:54:00.723Z",
      "__v": 0
    }
  ]
}
```

### 4. Create a Product
**Endpoint**: `POST /api/v1/products`

**Request Body**:
```json
{
  "name": "Test Product",
  "price": 19.99,
  "category": "Apparel",
  "description": "A nice test product",
  "cuttedPrice": 24.99,
  "brand": {
    "name": "Test Brand",
    "logo": {
      "public_id": "dummy_public_id",
      "url": "https://via.placeholder.com/150"
    }
  }
}
```

**Response**:
```json
{
  "success": true,
  "product": {
    "brand": {
      "logo": {
        "public_id": "dummy_public_id",
        "url": "https://via.placeholder.com/150"
      },
      "name": "Test Brand"
    },
    "highlights": [],
    "stock": 1,
    "warranty": 1,
    "ratings": 0,
    "numOfReviews": 0,
    "_id": "6897be518aa7a804142896fb",
    "name": "Test Product",
    "price": 19.99,
    "category": "Apparel",
    "description": "A nice test product",
    "cuttedPrice": 24.99,
    "images": [],
    "user": "000000000000000000000000",
    "specifications": [],
    "reviews": [],
    "createdAt": "2025-08-09T21:32:01.671Z",
    "__v": 0
  }
}
```

## Testing

Run the test script:
```bash
./test-curl.sh
```


## Files Changed
- `api/routes/productRoute.js`
- `api/controllers/productApiController.js`