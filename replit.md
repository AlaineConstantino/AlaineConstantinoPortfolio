# Overview

This is a portfolio website built as a full-stack application showcasing Alaine Nicole D. Constantino's professional profile. The application combines a React frontend with an Express.js backend, using modern web technologies and a clean, professional design system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React 18** with TypeScript for the main application
- **Vite** as the build tool and development server
- **Wouter** for client-side routing (lightweight React router)
- **TanStack Query** for server state management and API communication
- **Tailwind CSS** with custom CSS variables for styling
- **Shadcn/ui** component library for consistent UI elements
- **Radix UI** primitives for accessible, unstyled components

### Backend Architecture
- **Express.js** server with TypeScript
- **ESM modules** (type: "module" in package.json)
- RESTful API structure with `/api` prefix
- Middleware for request logging and JSON parsing
- Error handling middleware with proper status codes

### Database & ORM
- **Drizzle ORM** configured for PostgreSQL
- **Neon Database** serverless PostgreSQL integration (@neondatabase/serverless)
- Database migrations managed through Drizzle Kit
- Schema definitions in shared directory for type safety

## Key Components

### Project Structure
```
├── client/          # Frontend React application
├── server/          # Backend Express.js application  
├── shared/          # Shared TypeScript types and schemas
├── migrations/      # Database migration files
└── dist/           # Build output directory
```

### Frontend Components
- **Navigation**: Responsive navigation with smooth scrolling
- **Hero Section**: Professional introduction with call-to-action
- **About Section**: Service offerings and value proposition
- **Experience Section**: Career timeline and achievements
- **Skills Section**: Technical and professional capabilities
- **Achievements Section**: Academic and professional accolades
- **Contact Section**: Multiple contact methods and forms
- **Theme System**: Light/dark mode toggle with system preference detection

### Backend Services
- **Storage Interface**: Abstract storage layer with in-memory implementation
- **Route Registration**: Modular route handling system
- **Vite Integration**: Development server integration for HMR

## Data Flow

### Client-Server Communication
1. Frontend makes API requests using TanStack Query
2. Requests are processed by Express middleware stack
3. Route handlers interact with storage interface
4. Responses are logged and returned as JSON

### State Management
- **Local State**: React hooks for component state
- **Server State**: TanStack Query for API data caching
- **Global State**: Theme context for dark/light mode
- **Form State**: React Hook Form with Zod validation

### Authentication Flow
- Basic user schema defined with username/password fields
- Storage interface supports user CRUD operations
- Session management prepared but not fully implemented

## External Dependencies

### UI & Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Headless, accessible React components
- **Lucide React**: Icon library
- **Class Variance Authority**: Component variant management
- **Clsx & Tailwind Merge**: Conditional class handling

### Development Tools
- **TypeScript**: Type safety across full stack
- **Vite**: Fast development server and build tool
- **ESBuild**: Production build bundling
- **TSX**: TypeScript execution for development
- **Drizzle Kit**: Database schema management

### Production Dependencies
- **Date-fns**: Date manipulation utilities
- **Nanoid**: Unique ID generation
- **Connect-pg-simple**: PostgreSQL session store
- **Embla Carousel**: Touch-friendly carousel component

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite builds React app to `dist/public`
2. **Backend Build**: ESBuild bundles server code to `dist/index.js`
3. **Database**: Drizzle migrations applied via `db:push` script

### Environment Configuration
- **Development**: Uses tsx for hot reloading, Vite dev server
- **Production**: Serves built static files, runs bundled server
- **Database**: Requires `DATABASE_URL` environment variable

### Hosting Considerations
- Static frontend can be served by Express or CDN
- Backend requires Node.js runtime environment
- PostgreSQL database (Neon serverless recommended)
- Environment variables for database connection

### Performance Optimizations
- Vite's built-in code splitting and tree shaking
- TanStack Query for efficient data fetching and caching
- Lazy loading and dynamic imports where applicable
- Optimized Tailwind CSS with purging unused styles