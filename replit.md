# BES Portfolio Website

## Overview

This is a futuristic portfolio website for BES (Badan Eksekutif Siswa) - a student executive organization. The application showcases the organization's team members, gallery of activities, organizational structure, and work programs through an interactive, cyberpunk-inspired interface with heavy emphasis on motion and modern design aesthetics.

The project is a full-stack TypeScript application built with React on the frontend and Express on the backend, using Vite for bundling and development. It features a component-based architecture with shadcn/ui components and supports both in-memory storage (development) and PostgreSQL database (production).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using functional components and hooks throughout.

**Routing**: wouter for client-side routing (lightweight alternative to React Router).

**State Management**: 
- TanStack Query (React Query) for server state management and data fetching
- Local component state using React hooks (useState, useEffect, useRef)
- No global state management library needed due to simple data flow

**UI Framework**: shadcn/ui component library built on Radix UI primitives, providing accessible, composable components with Tailwind CSS styling.

**Styling Approach**:
- Tailwind CSS with custom design system based on cyberpunk/futuristic aesthetic
- Custom fonts: Orbitron (headings) and Rajdhani (body) from Google Fonts
- Design guidelines emphasize glassmorphism, gradient overlays, parallax effects, and interactive animations
- Responsive design with mobile-first approach

**Component Structure**:
- Page components in `/client/src/pages/` (Home, NotFound)
- Feature components in `/client/src/components/` (Hero, About, Gallery, Organization, Programs, Footer, Navigation)
- Reusable UI components in `/client/src/components/ui/` (shadcn components)
- Canvas-based particle animations for visual effects

**Build System**: Vite with custom configuration for:
- Path aliases (@, @shared, @assets)
- Development server with HMR
- Production bundling with code splitting
- Replit-specific plugins for development environment

### Backend Architecture

**Framework**: Express.js with TypeScript running on Node.js.

**API Design**: RESTful API with routes for:
- `/api/team` - Team member CRUD operations
- `/api/gallery` - Gallery item management
- `/api/programs` - Work program management

**Storage Strategy**: Dual storage implementation:
- **Development**: In-memory storage using JavaScript Maps with pre-populated sample data
- **Production**: PostgreSQL database via Drizzle ORM and Neon serverless driver

**Storage Interface**: `IStorage` interface defines contract for all storage operations, allowing easy swapping between implementations without changing application logic.

**Request Handling**:
- JSON body parsing with raw body preservation for webhook support
- Request logging with timing information
- Error handling with appropriate HTTP status codes

**Development vs Production**:
- Development mode (`index-dev.ts`): Vite middleware integration for HMR and SSR
- Production mode (`index-prod.ts`): Serves static built files from `/dist/public`

### Data Schema

**Database Tables** (defined in `/shared/schema.ts`):

1. **team_members**: Organization member profiles
   - Fields: id (UUID), name, position, division, photo (URL), order (integer for sorting)
   - Validation via Zod schemas

2. **gallery_items**: Photo gallery entries
   - Fields: id (UUID), title, description, image (URL), category, order

3. **work_programs**: Organization's work programs/initiatives
   - Fields: id (UUID), title, description, status, date, order

**ORM**: Drizzle ORM chosen for:
- Type-safe database queries
- Schema-first approach with TypeScript inference
- PostgreSQL support with Neon serverless driver
- Migration generation capabilities

**Schema Validation**: drizzle-zod for automatic Zod schema generation from Drizzle tables, ensuring type safety across stack.

### External Dependencies

**Database**: 
- PostgreSQL (via Neon serverless for production)
- Drizzle ORM for database access
- Connection pooling via `@neondatabase/serverless`

**UI Component Libraries**:
- Radix UI primitives (25+ component packages for accessible UI primitives)
- shadcn/ui component patterns built on Radix
- Tailwind CSS for styling
- class-variance-authority for component variants

**Development Tools**:
- Vite for development server and build tooling
- TypeScript for type safety
- ESBuild for backend bundling
- Replit-specific plugins (@replit/vite-plugin-runtime-error-modal, @replit/vite-plugin-cartographer, @replit/vite-plugin-dev-banner)

**Data Fetching**:
- TanStack Query for client-side data fetching and caching
- Custom queryClient configuration with error handling

**Form Handling**:
- React Hook Form with Zod resolvers for validation
- Integration with shadcn form components

**Image Assets**: 
- Static images stored in `/attached_assets/generated_images/`
- Imported via Vite's asset handling system

**Fonts**: Google Fonts (Orbitron, Rajdhani) loaded via CDN in HTML head.

**Animation Libraries**: 
- Embla Carousel for image carousels
- Vaul for drawer components
- Custom canvas animations for particle effects

**Utility Libraries**:
- date-fns for date manipulation
- clsx and tailwind-merge for conditional class names
- lucide-react for icon components
- nanoid for unique ID generation