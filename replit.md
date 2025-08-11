# OSS! - Mobile Martial Arts Instructor Booking App

## Overview

OSS! is a mobile-first martial arts instructor booking application designed primarily for Brazilian Jiu-Jitsu but supporting all martial arts disciplines. Built as a progressive web app using React/TypeScript with a full backend, the application provides students with an optimized mobile experience to search for instructors, view profiles, book lessons, and browse events. It includes a gear marketplace for martial arts equipment. The platform features responsive mobile design, real-time booking management, multi-country support with 13 countries, dynamic currency formatting, and comprehensive mobile optimization for martial arts communities.

## User Preferences

Preferred communication style: Simple, everyday language.
Architecture preference: Mobile-first web application with full backend support.
Design priority: Optimized mobile user experience with touch-friendly interfaces.

## System Architecture

### Mobile-First Architecture
The application is built as a progressive web app with mobile-first design principles. Full-stack architecture with React frontend and Express/PostgreSQL backend provides robust functionality with optimized mobile user experience.

### Frontend Architecture (Mobile-Optimized)
React/TypeScript client with mobile-first components:
- `client/src/App.tsx` - Main application with mobile navigation
- `client/src/pages/` - Mobile-optimized page components
- `client/src/components/ui/` - Touch-friendly UI components
- Mobile-specific CSS with responsive breakpoints
- Touch gesture support and mobile interactions

### Backend Architecture
Express.js server with PostgreSQL database:
- `server/routes.ts` - RESTful API endpoints
- `server/db.ts` - Database connection and queries
- `shared/schema.ts` - Drizzle ORM schema definitions
- Real-time data synchronization for mobile users

### Data Management
PostgreSQL database with structured data:
- User profiles and authentication
- Instructor profiles with verification status
- Real-time booking management
- Event listings and gear marketplace
- Multi-country localization support

### Mobile UI/UX Framework
The application uses a mobile-first design system with:
- Tailwind CSS for responsive mobile styling
- shadcn/ui components optimized for touch interactions
- Brazilian Jiu-Jitsu color scheme (red: #dc2626, black: #1f2937, white: #ffffff)
- Mobile-optimized card layouts with touch-friendly buttons
- Swipe gestures and mobile navigation patterns
- Responsive breakpoints prioritizing mobile experience
- Progressive Web App features for mobile installation

### State Management
Modern React state management:
- React Query for server state and caching
- React hooks for local component state
- User authentication with secure sessions
- Real-time data updates for mobile users
- Optimistic UI updates for better mobile performance

### Mobile Navigation System
Touch-optimized navigation with:
- Bottom navigation bar for mobile
- Gesture-based navigation patterns
- Mobile-friendly search and filtering
- Touch-optimized form controls
- Mobile keyboard optimization

## External Dependencies

### Core Technologies
- **HTML5**: Semantic markup for accessibility and SEO
- **CSS3**: Modern styling with custom properties and flexbox/grid
- **JavaScript (ES6+)**: Vanilla JavaScript for all functionality

### CDN Dependencies
- **Tailwind CSS**: Utility-first CSS framework loaded via CDN
- **Web APIs**: localStorage for data persistence, History API for navigation

### Static Assets
- **Unsplash Images**: High-quality stock photography for instructor profiles, events, and gear
- **SVG Icons**: Inline SVG icons for user interface elements
- **Web Fonts**: System fonts for optimal performance

### Browser Features Used
- **localStorage**: Persistent storage for user bookings and preferences
- **History API**: Browser navigation without page refresh
- **Responsive Design**: CSS media queries for mobile optimization
- **Web Standards**: Semantic HTML, WCAG accessibility guidelines

### Development Environment
- **Static File Server**: Any HTTP server can serve the files
- **No Build Process**: Direct HTML/CSS/JS files, no compilation needed
- **Cross-Browser Compatibility**: Modern browser support (ES6+)