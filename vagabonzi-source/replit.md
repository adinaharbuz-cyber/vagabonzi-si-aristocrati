# Podcast Website Project Guide

## Overview
This is a full-stack web application for a Romanian podcast website called "VAGABONZI ȘI ARISTOCRAȚI". It features a modern React frontend with Express backend, showcasing royal blue and gold design aesthetics inspired by "The Alchemist" book cover. The site includes a dynamic coin video logo and Romanian folklore-inspired storytelling sections. Visitors can learn about the podcast, browse episodes, subscribe to a newsletter, and contact the podcast creators.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture
The application follows a client-server architecture:

1. **Frontend**: React with TypeScript, styled using Tailwind CSS and shadcn UI components
2. **Backend**: Express.js server in TypeScript
3. **Database**: PostgreSQL with Drizzle ORM for data management
4. **API**: RESTful API for handling form submissions and data retrieval

The application uses a monorepo structure with clear separation between client, server, and shared code, making it easier to maintain and scale. It leverages modern React patterns and hooks for state management and component organization.

## Key Components

### Frontend
- **React Components**: Organized into UI components (shadcn/ui), layout components, and section components
  - **Hero Section**: Features dynamic coin video logo with autoplay, loop, and muted attributes
  - **FolkloreStory Section**: Romanian folklore-inspired visual storytelling with gradient backgrounds and cultural content
- **Routing**: Uses Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation
- **API Integration**: Custom fetch wrapper with React Query for data fetching
- **Analytics**: Built-in tracking for user interactions
- **Design**: Royal blue (#2a4a9f) and gold (#E6B046) color scheme throughout

### Backend
- **Express Server**: Handles API requests and serves the frontend in production
- **API Routes**: RESTful endpoints for newsletter subscriptions and contact form submissions
- **Storage Interface**: Abstract storage interface for database operations
- **Database Schema**: Defined using Drizzle ORM with PostgreSQL

### Shared
- **Schema Definitions**: Shared schema between frontend and backend using Drizzle and Zod
- **Type Definitions**: TypeScript interfaces for data models

## Data Flow

1. **User Interactions**:
   - Users can browse podcast information
   - Subscribe to the newsletter via a form submission
   - Send contact messages via a contact form
   - View featured episodes

2. **API Communication**:
   - Frontend sends form data to the backend via fetch API
   - Backend validates the data using shared schemas
   - Backend stores valid data in the database
   - Backend returns success/error responses to the frontend

3. **Data Storage**:
   - User data is stored in PostgreSQL database
   - Schema includes tables for users, newsletter subscribers, and contact messages

## External Dependencies

### Frontend
- **UI Components**: shadcn/ui with Radix UI primitives
- **Styling**: Tailwind CSS
- **Form Management**: React Hook Form with Zod validation
- **Data Fetching**: React Query
- **Analytics**: Custom analytics tracking

### Backend
- **Server**: Express
- **Database ORM**: Drizzle ORM
- **Database Client**: PostgreSQL (via Neon Serverless)
- **Validation**: Zod

## Deployment Strategy

The application is configured for deployment on Replit:

1. **Development**: `npm run dev` starts both the backend server and frontend dev server
2. **Build**: `npm run build` compiles both frontend and backend code
3. **Production**: `npm run start` runs the production build

The deployment process:
1. Frontend is built with Vite and output to the `dist/public` directory
2. Backend is compiled with esbuild to the `dist` directory
3. In production, the Express server serves the static frontend files

## Getting Started

1. Ensure PostgreSQL module is enabled in your Replit
2. The database connection requires a `DATABASE_URL` environment variable
3. Start the development server with `npm run dev`
4. Run database migrations with `npm run db:push`

## Next Steps

1. Complete the implementation of the contact form backend
2. Add authentication for admin users
3. Implement episode management functionality
4. Add a real podcast feed integration
5. Complete the analytics integration