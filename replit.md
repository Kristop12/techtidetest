# TechTide Innovations Website

## Overview

TechTide Innovations is a modern web application for an IT solutions company specializing in digital transformation services. The application features a professional website built with React, TypeScript, and a Node.js backend, showcasing the company's services including custom software development, cloud migration, automation, IT consulting, data analytics, and cybersecurity solutions. The site includes multiple pages (Home, About, Services, Contact) with a responsive design optimized for business lead generation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with pages for Home, About, Services, and Contact
- **UI Components**: Shadcn/UI component library with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design tokens for TechTide branding (blue/green color scheme)
- **Theme System**: Dark/light mode support with theme provider and toggle component
- **State Management**: TanStack Query for server state management
- **Form Handling**: React Hook Form with Zod validation schemas

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API structure with route registration pattern
- **Development**: Hot module replacement via Vite integration for seamless development experience
- **Storage Interface**: Abstracted storage layer with in-memory implementation and PostgreSQL schema definitions

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **Connection**: Neon Database serverless PostgreSQL for cloud deployment
- **Type Safety**: Zod schemas for runtime validation integrated with Drizzle

### Authentication and Authorization
- **Session Management**: Express session middleware with PostgreSQL session store (connect-pg-simple)
- **User Schema**: Basic user entity with username/password fields and UUID primary keys
- **Validation**: Drizzle-Zod integration for consistent validation between database and API layers

### External Dependencies
- **Database**: Neon Database (serverless PostgreSQL)
- **CDN Assets**: Google Fonts for typography (Inter font family)
- **Image Hosting**: Unsplash for stock photography and business imagery
- **Development Tools**: Replit integration for cloud development environment
- **UI Icons**: Lucide React for consistent iconography
- **Fonts**: Google Fonts CDN for web typography