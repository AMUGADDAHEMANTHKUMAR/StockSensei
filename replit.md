# FreelanceFlow - Invoice Generator

## Overview

FreelanceFlow is a full-stack freelance invoice generator application built with modern web technologies. The application enables freelancers and small businesses to create, manage, and track professional invoices with ease. It features a React-based frontend with ShadCN UI components for a polished user experience, and a Node.js/Express backend with PostgreSQL database for robust data management.

The system provides comprehensive invoice management capabilities including client management, dynamic invoice creation with line items, PDF generation, status tracking, and dashboard analytics. The application is designed with a responsive, mobile-first approach and includes secure authentication using session-based management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and better development experience
- **UI Components**: ShadCN UI library built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with CSS variables for consistent theming and dark mode support
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Authentication**: Session-based authentication using express-session with PostgreSQL session store
- **Password Security**: bcryptjs for password hashing
- **API Design**: RESTful endpoints with consistent error handling and logging middleware

### Database Design
The application uses a relational database structure with four main entities:
- **Users**: Stores user account information including authentication credentials
- **Clients**: Client information linked to users for invoice creation
- **Invoices**: Core invoice data with calculated totals, status tracking, and client relationships
- **Line Items**: Individual invoice line items with quantity, rate, and amount calculations

The schema uses UUID primary keys for security and includes proper foreign key relationships with cascade deletes for data integrity.

### Authentication & Security
- Session-based authentication with secure HTTP-only cookies
- Password hashing using bcrypt with salt rounds
- PostgreSQL session store for scalable session management
- CORS and security middleware for API protection
- Input validation using Zod schemas on both client and server

### File Structure
The application follows a monorepo structure with clear separation of concerns:
- `/client`: React frontend application with components, pages, and utilities
- `/server`: Express backend with routes, database operations, and middleware
- `/shared`: Common schemas and types shared between client and server
- `/migrations`: Database migration files managed by Drizzle

### PDF Generation
Client-side PDF generation using jsPDF library for creating professional invoice documents with custom formatting and branding.

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL database connection for serverless environments
- **drizzle-orm**: Type-safe ORM for database operations with PostgreSQL dialect
- **drizzle-kit**: Database migration and schema management tool
- **express**: Web application framework for Node.js
- **express-session**: Session middleware for Express
- **connect-pg-simple**: PostgreSQL session store for express-session

### Frontend UI Dependencies
- **@radix-ui/***: Collection of low-level UI primitives for building accessible components
- **@tailwindcss**: Utility-first CSS framework for styling
- **@tanstack/react-query**: Server state management and data fetching
- **react-hook-form**: Performant forms library with validation
- **@hookform/resolvers**: Validation resolvers for react-hook-form
- **wouter**: Lightweight routing library for React

### Development and Build Tools
- **vite**: Fast build tool and development server
- **@vitejs/plugin-react**: Vite plugin for React support
- **typescript**: Static type checking
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Replit-specific development tools

### Utility Libraries
- **bcryptjs**: Password hashing and authentication
- **zod**: Schema validation library
- **date-fns**: Date manipulation and formatting
- **clsx** and **tailwind-merge**: Utility classes management
- **nanoid**: Unique ID generation
- **jspdf**: Client-side PDF generation

### Component Libraries
- **class-variance-authority**: CSS-in-JS utility for component variants
- **cmdk**: Command menu component for search and navigation
- **lucide-react**: Icon library with React components

The application is configured for deployment on Replit with proper environment variable management and development tooling integration.