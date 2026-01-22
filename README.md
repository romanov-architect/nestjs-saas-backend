# NestJS SaaS Backend API

> A modular NestJS backend designed for SaaS applications, featuring PostgreSQL, clean architecture, and scalable service structure.

## 🎯 Project Overview

This is a production-ready SaaS backend API built with **NestJS** and **PostgreSQL**, demonstrating enterprise-level architecture patterns and best practices. The project showcases a scalable, maintainable codebase that can serve as the foundation for modern SaaS applications.

## 🧱 Tech Stack

- **NestJS** - Progressive Node.js framework for building efficient and scalable server-side applications
- **PostgreSQL** - Robust relational database for data persistence
- **Prisma** - Next-generation ORM with type safety and excellent developer experience
- **JWT** - Secure token-based authentication
- **Docker** - Containerization for consistent development and deployment
- **TypeScript** - Type-safe development with modern JavaScript features

## 🏗️ Architecture

The project follows **modular architecture** principles, with each feature encapsulated in its own module:

- **AuthModule** - Handles user authentication and JWT token management
- **UsersModule** - User profile and management endpoints
- **BillingModule** - Subscription and billing management
- **AiModule** - AI-powered features with usage tracking

### Key Architecture Features

- **Separation of Concerns** - Each module is self-contained with its own controllers, services, and DTOs
- **Dependency Injection** - Leverages NestJS's built-in DI container for loose coupling
- **Global Validation** - Request validation using class-validator and class-transformer
- **Type Safety** - Full TypeScript coverage with Prisma-generated types
- **Scalable Structure** - Easy to add new modules and features without affecting existing code

## 📁 Project Structure

```
nestjs-saas-backend/
├── src/
│   ├── auth/           # Authentication module
│   ├── users/          # User management module
│   ├── billing/        # Billing and subscriptions module
│   ├── ai/             # AI features module
│   ├── prisma/         # Prisma service and module
│   ├── app.module.ts   # Root application module
│   └── main.ts         # Application entry point
├── prisma/
│   └── schema.prisma   # Database schema
├── docker-compose.yml  # Docker services configuration
├── Dockerfile          # Application container definition
└── package.json        # Dependencies and scripts
```

## 🔌 API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login and JWT token generation

### Users

- `GET /api/users/me` - Get current user profile (requires authentication)

### Billing

- `POST /api/billing/subscribe` - Create or update subscription (requires authentication)
- `GET /api/billing/subscription` - Get current subscription (requires authentication)

### AI

- `POST /api/ai/generate` - Generate AI content (requires authentication and active subscription)

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ 
- Docker and Docker Compose
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nestjs-saas-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start PostgreSQL with Docker**
   ```bash
   docker-compose up -d postgres
   ```

5. **Run database migrations**
   ```bash
   npx prisma migrate dev
   ```

6. **Generate Prisma Client**
   ```bash
   npx prisma generate
   ```

7. **Start the development server**
   ```bash
   npm run start:dev
   ```

The API will be available at `http://localhost:3000/api`

### Using Docker Compose (Full Stack)

```bash
docker-compose up
```

This will start both PostgreSQL and the NestJS application.

## 📝 Database Schema

The project uses Prisma with PostgreSQL. Key models include:

- **User** - User accounts with email/password authentication
- **Subscription** - User subscription plans (free, pro, enterprise)
- **ApiUsage** - API usage tracking for rate limiting and analytics

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication:

1. Login via `POST /api/auth/login` with email and password
2. Receive an `access_token` in the response
3. Include the token in subsequent requests: `Authorization: Bearer <token>`

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📦 Building for Production

```bash
# Build the application
npm run build

# Start production server
npm run start:prod
```

## 🎓 What This Project Demonstrates

### Enterprise-Level Skills

- **Modular Architecture** - Clean separation of concerns with NestJS modules
- **Type Safety** - Full TypeScript implementation with Prisma-generated types
- **Security Best Practices** - JWT authentication, password hashing with bcrypt
- **Database Design** - Well-structured schema with relationships and constraints
- **API Design** - RESTful endpoints with proper HTTP status codes
- **Validation** - Request validation using DTOs and class-validator
- **Containerization** - Docker setup for consistent environments
- **Scalability** - Architecture that supports growth and new features

### Technical Highlights

- **Clean Code** - Follows SOLID principles and NestJS best practices
- **Error Handling** - Proper exception handling and HTTP status codes
- **Dependency Injection** - Leverages NestJS's powerful DI system
- **Configuration Management** - Environment-based configuration with @nestjs/config
- **Database Migrations** - Version-controlled schema changes with Prisma
- **Usage Tracking** - Built-in API usage monitoring for analytics

## 🔮 Future Enhancements

- Integration with actual AI services (OpenAI, Anthropic)
- Payment processing (Stripe, PayPal)
- Email notifications
- Rate limiting middleware
- API documentation with Swagger
- Unit and E2E tests
- CI/CD pipeline
- Monitoring and logging (Winston, Sentry)

## 📄 License

MIT

## 👤 Author

Built as a portfolio project to demonstrate senior backend development skills.

---

**Note**: This is a portfolio project showcasing enterprise-level NestJS development. For production use, additional security measures, testing, and monitoring should be implemented.

