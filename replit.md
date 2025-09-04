# Overview

TradePro is a professional trading platform landing page application designed for binary options, forex, and blockchain investments. The project features a modern React frontend with TailwindCSS styling and a Node.js Express backend API. The application focuses on creating a comprehensive marketing website with newsletter subscription functionality and is built to demonstrate regulatory compliance and professional trading capabilities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built using React with TypeScript and follows a component-based architecture:

- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Styling**: TailwindCSS with shadcn/ui component library for consistent, professional UI components
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and API data fetching
- **Build Tool**: Vite for fast development and optimized production builds

The application uses a modular component structure with reusable UI components from shadcn/ui and custom business components for different landing page sections (Hero, Features, About, Testimonials, Newsletter, Footer).

## Backend Architecture

The backend follows a RESTful API design pattern:

- **Framework**: Express.js with TypeScript for the web server
- **Architecture Pattern**: Layered architecture with separation of concerns
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development
- **API Design**: RESTful endpoints with consistent JSON responses
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes

The storage layer uses an interface-based design allowing for easy swapping between different storage implementations (currently in-memory, prepared for database integration).

## Data Storage Solutions

**Current Implementation**: In-memory storage using JavaScript Maps for development and testing purposes.

**Prepared Architecture**: The system is designed to support PostgreSQL through Drizzle ORM:
- Database schema defined using Drizzle ORM with PostgreSQL dialect
- Migration system configured for schema versioning
- Neon Database serverless driver integration ready for production deployment

The data models include:
- Users table with authentication fields
- Newsletter subscriptions with email validation and timestamps

## Authentication and Authorization

Currently implementing basic user model structure with preparation for future authentication:
- User schema with username/password fields defined
- Storage layer prepared for user management operations
- Session management infrastructure placeholder using connect-pg-simple

## External Service Integrations

**Current Integrations**:
- Neon Database (configured but not actively used in development)
- Unsplash for placeholder images in the landing page

**Development Tools**:
- Replit integration for development environment
- Vite plugins for development experience enhancement

The application architecture prioritizes scalability and maintainability, with clear separation between frontend and backend concerns, prepared database integration, and a component-based UI structure that supports future feature expansion.