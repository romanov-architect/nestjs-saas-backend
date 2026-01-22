# API Examples

This document provides example API requests for testing the NestJS SaaS Backend.

## Prerequisites

1. Start the application: `npm run start:dev`
2. Ensure PostgreSQL is running and migrations are applied

## Authentication

### Register

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "name": "John Doe"
  }'
```

**Response:**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "clx...",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "clx...",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

## Users

### Get Current User Profile

```bash
curl -X GET http://localhost:3000/api/users/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

**Response:**
```json
{
  "id": "clx...",
  "email": "user@example.com",
  "name": "John Doe",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z",
  "subscription": null
}
```

## Billing

### Subscribe to a Plan

```bash
curl -X POST http://localhost:3000/api/billing/subscribe \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "plan": "pro"
  }'
```

**Available plans:** `free`, `pro`, `enterprise`

**Response:**
```json
{
  "message": "Subscription created successfully",
  "subscription": {
    "id": "clx...",
    "userId": "clx...",
    "plan": "pro",
    "status": "active",
    "startDate": "2024-01-01T00:00:00.000Z",
    "endDate": "2024-01-31T00:00:00.000Z"
  }
}
```

### Get Current Subscription

```bash
curl -X GET http://localhost:3000/api/billing/subscription \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## AI

### Generate AI Content

```bash
curl -X POST http://localhost:3000/api/ai/generate \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Write a blog post about TypeScript",
    "type": "text"
  }'
```

**Available types:** `text`, `image`, `code`

**Response:**
```json
{
  "success": true,
  "result": "Generated response for: \"Write a blog post about TypeScript\"...",
  "usage": {
    "endpoint": "/ai/generate",
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
}
```

## Notes

- Replace `YOUR_ACCESS_TOKEN` with the token received from the login endpoint
- All endpoints except `/auth/register` and `/auth/login` require authentication
- The `/ai/generate` endpoint requires an active subscription
- Create a user account using `/auth/register` before logging in

