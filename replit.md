# RehabVerse - Digital Therapy Management Platform

## Overview

RehabVerse is a comprehensive web application connecting therapists and patients for personalized rehabilitation programs. The platform enables therapists to create custom therapy routines and schedule sessions, while patients can view their assigned therapy schedules and track their progress through gamified rehabilitation exercises.

## Features

### Therapist Features
- **Patient Roster**: View all patients with assigned therapy counts and last session dates
- **Therapy Routine Builder**: Create custom therapy routines from exercise library
- **Session Scheduling**: Schedule and track therapy sessions for patients
- **Progress Monitoring**: View patient progress metrics and completion rates

### Patient Features
- **Weekly Calendar**: View assigned therapy sessions in a weekly grid format
- **Session Details**: See therapy session information with status tracking
- **Progress Dashboard**: Track personal progress with visual charts
- **Session Completion**: Complete sessions and record progress

### Shared Features
- **Role Switcher**: Toggle between therapist and patient views without authentication
- **Responsive Design**: Mobile-first design that works on all devices
- **Dark Mode**: Full dark mode support with healthcare-optimized colors

## Technology Stack

### Frontend
- React with TypeScript
- Tailwind CSS with custom healthcare design tokens
- Shadcn UI (New York variant) with Radix UI primitives
- Wouter for routing
- TanStack Query for state management
- React Hook Form with Zod validation
- Recharts for progress visualization
- Lucide React for icons

### Backend
- Express.js with TypeScript
- In-memory data storage
- RESTful API design

### Design System
- Material Design 3 principles adapted for healthcare
- Inter font for UI elements
- Plus Jakarta Sans for headings
- Professional teal/blue tones for therapist interface
- Warm purple/blue tones for patient interface
- WCAG 2.1 AA accessibility compliance

## User Preferences

Preferred communication style: Simple, everyday language.

## Architecture

### Role System
The application uses a role-based interface without authentication:
- Users can switch between "therapist" and "patient" roles using the role switcher
- Role preference is persisted in localStorage
- Different UI layouts and features are shown based on the selected role

### Data Models
- **Patients**: User profiles with assigned therapy counts
- **Therapy Routines**: Treatment plans with exercise types and schedules
- **Therapy Sessions**: Individual scheduled sessions with status tracking
- **Exercises**: Library of rehabilitation exercises
- **Progress Records**: Patient progress metrics over time

### API Endpoints
- `/api/patients` - Patient management
- `/api/routines` - Therapy routine CRUD
- `/api/sessions` - Session scheduling and tracking
- `/api/exercises` - Exercise library
- `/api/progress` - Progress tracking data

## Running the Project

The application runs on port 5000 with both frontend and backend served together.

```bash
npm run dev  # Development mode
npm run build  # Production build
npm start  # Production server
```
