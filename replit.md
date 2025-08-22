# ESTA Application System

## Overview

This is a full-stack web application that replicates the U.S. Electronic System for Travel Authorization (ESTA) application process. The system allows users to apply for travel authorization under the Visa Waiver Program, providing a multi-step form interface for collecting passport information, personal details, travel information, and eligibility verification. The application follows government form patterns with a clean, accessible interface built using modern web technologies.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and component-based development
- **Routing**: Wouter for lightweight client-side routing with dynamic route parameters
- **State Management**: TanStack React Query for server state management and caching
- **UI Framework**: Shadcn/ui components built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **Form Handling**: React Hook Form with Zod validation for robust form management

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript for type safety across the full stack
- **API Design**: RESTful endpoints following government application patterns
- **Error Handling**: Centralized error middleware with structured error responses
- **Request Logging**: Custom middleware for API request/response logging

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle migrations for database versioning
- **Connection**: Neon Database serverless PostgreSQL for cloud deployment
- **Development Storage**: In-memory storage implementation for development/testing

### Database Schema Design
- **Applications Table**: Comprehensive schema storing all ESTA application data
- **Flexible JSON Fields**: Employment, address, and eligibility data stored as JSON for complex nested structures
- **Status Tracking**: Application status management (draft, submitted, approved, denied)
- **Audit Fields**: Created/updated timestamps for application lifecycle tracking

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store
- **Application Security**: UUID-based application IDs and generated application numbers
- **Data Privacy**: Structured data handling following government form patterns

### Development Tools
- **Build System**: Vite for fast development and optimized production builds
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Development Server**: Hot module replacement and error overlay for development experience
- **Path Aliases**: Configured import aliases for clean code organization

### Application Flow Design
- **Multi-Step Process**: Sequential form steps matching official ESTA application flow
- **Data Persistence**: Draft applications saved at each step for user convenience
- **Validation Strategy**: Progressive validation with Zod schemas for each application section
- **User Experience**: Government-style form interface with clear navigation and progress indicators