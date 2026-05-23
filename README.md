# Subscription Tracker API

A backend REST API for tracking subscriptions.

## Features

- User Signup & Login
- JWT Authentication
- Protected Routes
- CRUD Operations for Subscriptions
- MongoDB Atlas Integration
- Ownership Authorization

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## API Routes

### Auth Routes

POST /api/v1/auth/sign-up

POST /api/v1/auth/sign-in

GET /api/v1/auth/profile

### Subscription Routes

POST /api/v1/subscriptions

GET /api/v1/subscriptions

GET /api/v1/subscriptions/:id

PUT /api/v1/subscriptions/:id

DELETE /api/v1/subscriptions/:id

## Run Locally

npm install

npm run dev
