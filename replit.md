# Royal Handi Restaurant Management System

## Overview

Royal Handi is a comprehensive restaurant management frontend application built with modern React technologies. The system provides role-based dashboards for restaurant owners, staff, and customers to manage all aspects of restaurant operations including orders, tables, inventory, staff management, and reporting. The application features a clean, production-ready interface with mock data for demonstration purposes, allowing restaurant owners to experience all functionality before real deployment.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with Vite for fast development and building
- **TypeScript**: Full TypeScript support for type safety and better development experience
- **UI Library**: ShadCN UI components built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Context for role management and TanStack Query for server state

### Component Structure
- **Layout**: Main layout with collapsible sidebar navigation supporting mobile responsiveness
- **Pages**: Dedicated pages for Dashboard, Orders, Tables, Inventory, Staff, Reports, and Customers
- **Modals**: Reusable modal components for creating orders, booking tables, adding inventory, and staff management
- **Charts**: Custom chart components using Chart.js for revenue and analytics visualization
- **UI Components**: Comprehensive ShadCN UI component library including forms, tables, dialogs, and data displays

### Role-Based Access Control
- **Owner Role**: Full access to all features including staff management, inventory, reports, and analytics
- **Staff Role**: Limited access to orders, tables, and basic operations
- **Customer Role**: Access to menu viewing and order placement
- **Dynamic Role Switching**: Built-in role switching for demonstration purposes

### Data Management
- **Mock Data**: Comprehensive mock data system simulating real restaurant operations
- **API Structure**: RESTful API endpoints ready for backend integration
- **Query Management**: TanStack Query for efficient data fetching, caching, and synchronization
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

### Database Integration Ready
- **Drizzle ORM**: Configured with PostgreSQL schema definitions for seamless backend integration
- **Schema Design**: Complete database schema for users, menu items, orders, tables, inventory, staff, and reservations
- **Migration Support**: Drizzle Kit configured for database migrations and schema management

## External Dependencies

### Core Framework Dependencies
- **React & Vite**: Modern React development with fast build tooling
- **TypeScript**: Type safety and enhanced developer experience
- **Wouter**: Lightweight routing solution

### UI and Styling
- **ShadCN UI**: Complete component library with Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Lucide React**: Modern icon library for consistent iconography
- **Class Variance Authority**: Type-safe CSS class composition

### Data and Forms
- **TanStack Query**: Server state management and data fetching
- **React Hook Form**: Performant form handling with validation
- **Zod**: Type-safe schema validation for forms and data
- **Date-fns**: Date manipulation and formatting

### Database (Ready for Integration)
- **Drizzle ORM**: Type-safe SQL toolkit for PostgreSQL
- **@neondatabase/serverless**: Serverless PostgreSQL driver
- **Drizzle Zod**: Integration between Drizzle and Zod for validation

### Development Tools
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration
- **Replit Integration**: Development environment optimization for Replit

### Chart and Analytics
- **Chart.js**: Powerful charting library for revenue and analytics visualization
- **Custom Chart Components**: Wrapper components for consistent chart styling and behavior