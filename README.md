# Secure User Authentication System

## Overview

This is a full-stack web application implementing a secure user authentication system with JWT tokens, bcrypt password hashing, and role-based access control (RBAC). The system features user registration, login, protected routes, and separate dashboards for regular users and administrators. Built with a modern tech stack including React, Express, PostgreSQL (via Neon), and shadcn/ui components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- React 18+ with TypeScript for type safety
- Vite as the build tool and development server
- Client-side routing using Wouter (lightweight alternative to React Router)

**UI Component System**
- shadcn/ui component library (Radix UI primitives with Tailwind CSS)
- Design system follows Modern SaaS principles (Linear/Notion-inspired)
- "New York" style variant with custom Tailwind configuration
- Dark mode support built into the component system

**State Management**
- TanStack Query (React Query) for server state and API data caching
- React Context API for authentication state
- Local storage for JWT token persistence

**Form Handling**
- React Hook Form for form state management
- Zod for runtime schema validation
- @hookform/resolvers for integrating Zod with React Hook Form

**Design Tokens**
- CSS variables for theming stored in index.css
- Tailwind extended configuration with custom colors, spacing, and border radius
- Typography: Inter/IBM Plex Sans with specific font weights for different UI elements

### Backend Architecture

**Server Framework**
- Express.js with TypeScript
- Separate entry points for development (index-dev.ts) and production (index-prod.ts)
- Development mode integrates Vite middleware for hot module replacement

**API Structure**
- RESTful API endpoints under `/api` prefix
- Authentication endpoints: `/api/auth/register`, `/api/auth/login`
- Protected admin endpoint: `/api/admin/users`
- Middleware-based authentication using JWT verification
- Role-based access control middleware (`requireRole`)

**Authentication & Security**
- JWT tokens for stateless authentication (secret stored in `JWT_SECRET` environment variable)
- bcrypt with 10 salt rounds for password hashing
- Express-validator for input validation on server side
- CORS and security headers handled by Express middleware
- Tokens stored in Authorization header as Bearer tokens

**Request/Response Flow**
1. Client sends credentials to `/api/auth/login` or `/api/auth/register`
2. Server validates input using express-validator and Zod schemas
3. Password hashed with bcrypt before storage (registration) or compared (login)
4. JWT token generated with user data (excluding password)
5. Token returned to client and stored in localStorage
6. Subsequent requests include token in Authorization header
7. `authenticateToken` middleware verifies token and attaches user to request
8. `requireRole` middleware checks user permissions for protected routes

### Data Storage

**Database**
- PostgreSQL via Neon serverless database (@neondatabase/serverless)
- Connection pooling with WebSocket support for serverless environments
- Database URL stored in `DATABASE_URL` environment variable

**ORM & Schema Management**
- Drizzle ORM for type-safe database queries
- Schema definition in `shared/schema.ts` (shared between client and server)
- Database migrations stored in `/migrations` directory
- Schema push command: `npm run db:push`

**Data Model**
- Single `users` table with columns:
  - `id`: UUID primary key (auto-generated)
  - `name`: Text field for user's display name
  - `email`: Unique text field for authentication
  - `password`: Text field storing bcrypt hash
  - `role`: Enum field ('user' | 'admin') with default 'user'

**Data Access Layer**
- Storage interface (`IStorage`) abstracts database operations
- `DatabaseStorage` class implements interface using Drizzle ORM
- Methods: `getUser`, `getUserByEmail`, `createUser`, `getAllUsers`
- Singleton pattern via exported `storage` instance

### Authentication Flow

**Registration**
- Client submits name, email, password
- Server validates input (never accepts role from client)
- Server forces role to "user" for public registration
- Password hashed and user created in database
- JWT token generated and returned with user data (password excluded)
- Client stores token and user data in localStorage

**Login**
- Client submits email and password
- Server retrieves user by email
- Password compared using bcrypt
- JWT token generated on successful authentication
- Token and user data returned to client

**Protected Routes**
- `ProtectedRoute` component checks authentication state
- Redirects to `/login` if user not authenticated
- Supports `requiredRole` prop for admin-only pages
- Shows loading spinner during authentication check

**Admin Seeding**
- `seed-admin.ts` script creates default admin user
- Email: admin@example.com, Password: admin123
- Only creates if admin doesn't already exist

### External Dependencies

**Third-Party UI Libraries**
- @radix-ui/* - Headless UI primitives for accessibility
- lucide-react - Icon library
- class-variance-authority - Utility for managing component variants
- tailwind-merge & clsx - Classname management utilities

**Authentication & Security**
- jsonwebtoken - JWT token generation and verification
- bcrypt - Password hashing
- express-validator - Server-side input validation

**Database**
- @neondatabase/serverless - Serverless PostgreSQL client
- drizzle-orm - Type-safe ORM
- drizzle-kit - CLI for schema migrations
- ws - WebSocket library for Neon connection

**Development Tools**
- tsx - TypeScript execution for development
- esbuild - Production build tool

**Form & Validation**
- react-hook-form - Form state management
- zod - Schema validation
- drizzle-zod - Integration between Drizzle and Zod

**State Management**
- @tanstack/react-query - Server state and caching

**Routing**
- wouter - Lightweight client-side routing