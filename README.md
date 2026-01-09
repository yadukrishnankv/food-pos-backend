Food Ordering POS Backend

This project is a backend system for a Food Ordering POS (Point of Sale) application. It manages items and their variants at a branch level, supports flexible variant properties, and maintains a detailed audit log for all changes.
The goal of this project is to demonstrate clean data modeling, CRUD operations, and a proper audit logging system.

Features

Create and update Items
Create and update Variants
Support dynamic variant properties (key–value pairs)
Soft delete variants
Audit logging for all create, update, and delete operations
Activity feed with reverse chronological order
Filter logs by Item or Variant
View full history of a Variant

Tech Stack

Node.js
Express.js
TypeScript
mongoDB


Data Models

Item
name
brand
category
productCode (unique)
branchId
variants (array of Variant references)

Variant

itemId (reference to Item)
variantName
sellingPrice
costPrice
quantity
properties (key–value pairs)
isDeleted (soft delete flag)

AuditLog

entityType (ITEM or VARIANT)
entityId
user
field
oldValue
newValue
action (CREATE, UPDATE, DELETE)
timestamp

Setup Instructions
1. Clone the repository
   git clone https://github.com/your-username/food-pos-backend.git
   cd food-pos-backend
2. Install dependencies
   npm install
3. Create a .env file
   MONGO_URI=mongodb://127.0.0.1:27017/food-pos
   PORT=5000
4. Run the server
   npm run dev
   
Food Ordering POS - API Documentation
Overview
This API manages the backend data for the Point of Sale system. All responses are in JSON format. The base URL for the API during development is:
http://localhost:5000/api

 Products (Menu Items)
These endpoints allow you to manage the food and drink items available on the menu.

Get All Products
Retrieves the full list of menu items. Use this to populate the menu screen on the frontend.
Endpoint: /products
Method: GET
Success Response (200 OK):



[
  {
    "_id": "659d4f1a2b3c4d5e6f7g8h9i",
    "name": "Chicken Burger",
    "category": "Main Course",
    "price": 12.99,
    "isAvailable": true,
    "createdAt": "2024-01-09T10:00:00.000Z"
  },
  {
    "_id": "659d4f1a2b3c4d5e6f7g8h9j",
    "name": "Coca Cola",
    "category": "Drinks",
    "price": 2.50,
    "isAvailable": true,
    "createdAt": "2024-01-09T10:05:00.000Z"
  }
]

Add New Product
Adds a new item to the system. This is intended for the admin or manager dashboard.
Endpoint: /products
Method: POST
Headers: Content-Type: application/json
Request Body: You must provide a name, price, and category. The isAvailable field defaults to true if you leave it out.



{
  "name": "Spicy Fries",
  "category": "Sides",
  "price": 4.99,
  "description": "Large portion of fries with chili powder"
}
Success Response (201 Created): Returns the created object with its new MongoDB _id.

Update Item
Update one or more fields of an existing item.

Endpoint:
PUT /items/:id

Example URL:
http://localhost:5000/api/items/65a1b2c3d4e5f6

Headers:
Content-Type: application/json
user-id: admin

Request Body (send only fields you want to update):

{
  "name": "Cheese Burger",
  "category": "Fast Food"
}

Success Response (200 OK):

{
  "_id": "65a1b2c3d4e5f6",
  "name": "Cheese Burger",
  "brand": "KFC",
  "category": "Fast Food",
  "productCode": "12345",
  "branchId": "B1",
  "variants": [],
  "createdAt": "2024-01-09T10:00:00.000Z",
  "updatedAt": "2024-01-10T11:30:00.000Z"
}


Error Responses:

404 Not Found

{
  "message": "Item not found"
}


500 Internal Server Error

{
  "error": "Something went wrong"
}

Variant APIs
Update Variant

Update any fields of a variant such as price, quantity, or properties.

Endpoint:

PUT /variants/:id


Example URL:

http://localhost:5000/api/variants/65f9a2c3b4e1


Headers:

Content-Type: application/json
user-id: admin


Request Body:

{
  "sellingPrice": 180,
  "quantity": 5,
  "properties": {
    "size": "Large",
    "spiceLevel": "High"
  }
}


Success Response (200 OK):

{
  "_id": "65f9a2c3b4e1",
  "itemId": "65a1b2c3d4e5f6",
  "variantName": "Large",
  "sellingPrice": 180,
  "costPrice": 120,
  "quantity": 5,
  "properties": {
    "size": "Large",
    "spiceLevel": "High"
  },
  "isDeleted": false,
  "createdAt": "2024-01-09T10:20:00.000Z",
  "updatedAt": "2024-01-10T12:00:00.000Z"
}

Soft Delete Variant

This does NOT remove the variant from the database.
It sets isDeleted = true so history is preserved.

Endpoint:

DELETE /variants/:id


Example URL:

http://localhost:5000/api/variants/65f9a2c3b4e1


Headers:

user-id: admin


Success Response (200 OK):

{
  "message": "Soft deleted"
}


Error Response (404 Not Found):

{
  "message": "Variant not found"
}

Audit Log APIs
Get All Audit Logs

Endpoint:

GET /variants/logs


Example URL:

http://localhost:5000/api/variants/logs

Filter Logs by Item

Endpoint:

GET /variants/logs?itemId=ITEM_ID


Example:

http://localhost:5000/api/variants/logs?itemId=65a1b2c3d4e5f6

Filter Logs by Variant

Endpoint:

GET /variants/logs?variantId=VARIANT_ID


Example:

http://localhost:5000/api/variants/logs?variantId=65f9a2c3b4e1
Error Codes
If something goes wrong, the API will return a standard error object.

400 Bad Request: Missing required fields (e.g., sending a product without a price).

404 Not Found: Trying to delete or update an item that doesn't exist.

500 Server Error: Something went wrong on the backend (database connection failed, etc.).

Example Error Response:



{
  "error": "Price is required"
}


Audit Logging Design

Every create, update, and delete action generates an audit entry.
Each audit log stores:
Who made the change
Which entity was changed
Which field was modified
Old value
New value
Timestamp
Logs are returned in reverse chronological order.

Why This Design

Modular structure for maintainability
Centralized audit logging using a service layer
Soft delete to preserve historical data
Flexible variant properties using key–value pairs
Clear separation of concerns (models, controllers, routes, services)

Future Improvements

Authentication and role-based access



