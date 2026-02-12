# E-Commerce API

Industrial-grade NestJS application with authentication, user management, and products categorized by Men, Women, and Children.

## Features

- **Authentication**: JWT-based authentication with login
- **User Management**: CRUD operations with role-based access control (Admin, Manager, User)
- **Products**: Organized by categories (Men, Women, Children) with full CRUD
- **Industrial Standards**: Global exception handling, validation, DTOs, Guards, Interceptors

## Project Structure

```
src/
├── auth/              # Authentication module
│   ├── dto/
│   ├── strategies/
│   ├── auth.controller.ts
│   ├── auth.module.ts
│   └── auth.service.ts
├── users/             # Users module
│   ├── dto/
│   ├── entities/
│   ├── users.controller.ts
│   ├── users.module.ts
│   └── users.service.ts
├── products/          # Products module
│   ├── dto/
│   ├── entities/
│   ├── products.controller.ts
│   ├── products.module.ts
│   └── products.service.ts
├── database/          # In-memory database service
│   ├── database.module.ts
│   └── in-memory-database.service.ts
├── common/            # Shared resources
│   ├── decorators/
│   ├── enums/
│   ├── filters/
│   ├── guards/
│   └── interceptors/
├── app.module.ts
└── main.ts
```

## Installation

```bash
npm install
```

## Running the App

```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

## API Endpoints

### Authentication

| Method | Endpoint             | Description | Auth Required |
| ------ | -------------------- | ----------- | ------------- |
| POST   | `/api/v1/auth/login` | Login user  | No            |

### Users

| Method | Endpoint            | Description    | Auth Required | Roles          |
| ------ | ------------------- | -------------- | ------------- | -------------- |
| POST   | `/api/v1/users`     | Create user    | No            | -              |
| GET    | `/api/v1/users`     | Get all users  | Yes           | Admin, Manager |
| GET    | `/api/v1/users/:id` | Get user by ID | Yes           | -              |
| PATCH  | `/api/v1/users/:id` | Update user    | Yes           | -              |
| DELETE | `/api/v1/users/:id` | Delete user    | Yes           | Admin          |

### Products

| Method | Endpoint                    | Description             | Auth Required | Roles          |
| ------ | --------------------------- | ----------------------- | ------------- | -------------- |
| POST   | `/api/v1/products`          | Create product          | Yes           | Admin, Manager |
| GET    | `/api/v1/products`          | Get all products        | No            | -              |
| GET    | `/api/v1/products/men`      | Get men's products      | No            | -              |
| GET    | `/api/v1/products/women`    | Get women's products    | No            | -              |
| GET    | `/api/v1/products/children` | Get children's products | No            | -              |
| GET    | `/api/v1/products/:id`      | Get product by ID       | No            | -              |
| PATCH  | `/api/v1/products/:id`      | Update product          | Yes           | Admin, Manager |
| DELETE | `/api/v1/products/:id`      | Delete product          | Yes           | Admin          |

### Product Query Parameters

- `category`: Filter by category (men, women, children)
- `subCategory`: Filter by sub-category
- `search`: Search in name and description

## Request/Response Examples

### Login

**Request:**

```json
POST /api/v1/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "data": {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe",
      "role": "user"
    }
  },
  "statusCode": 200,
  "message": "Success",
  "timestamp": "2026-02-12T10:30:00.000Z"
}
```

### Create User

**Request:**

```json
POST /api/v1/users
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "role": "user"
}
```

### Create Product

**Request:**

```json
POST /api/v1/products
Authorization: Bearer <token>
{
  "name": "Summer T-Shirt",
  "description": "Comfortable cotton t-shirt",
  "price": 29.99,
  "category": "men",
  "subCategory": "t-shirts",
  "size": ["S", "M", "L", "XL"],
  "color": ["black", "white", "blue"],
  "stock": 100,
  "imageUrl": "https://example.com/image.jpg"
}
```

## Default Roles

- **Admin**: Full access to all endpoints
- **Manager**: Can create/update products, view users
- **User**: Basic user access

## Environment Variables

```
JWT_SECRET=your-super-secret-jwt-key-change-in-production
PORT=3000
NODE_ENV=development
```

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Code Quality

```bash
# Linting
npm run lint

# Formatting
npm run format
```

## Security Features

- Password hashing with bcrypt (10 rounds)
- JWT token-based authentication
- Role-based access control (RBAC)
- Global validation pipes
- Exception handling with standardized responses
- Request/response transformation interceptors
