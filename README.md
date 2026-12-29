# CarePoint Clinic Dashboard

CarePoint is a responsive clinic dashboard built with Next.js, React, and Supabase. It includes appointment management, clinic insights, and account settings. The Patients, Doctors, Services, and Reports sections are still in development. Some demo features use local data, so changes are not saved after reloading.

## Live Demo

**Live demo:** [CarePoint Dashboard](https://aymaq-code.github.io/carePoint-dashboard/)

## Screenshots

![Clinic dashboard](./public/screenshots/dashboard-clinic.png)
![Appointments dashboard](./public/screenshots/dashboard-app.png)
![iPad dashboard](./public/screenshots/ipad.png)

## Features

- **Clinic dashboard overview**
  - Personalized greeting based on the signed-in account
  - Appointment, patient, doctor, and rating summary cards
  - Trend indicators and decorative sparkline charts
  - Interactive monthly appointment calendar
  - Upcoming appointment list
  - Quick actions and clinic health promotion card
- **Appointments management**
  - Search appointments by patient name
  - Filter by status, doctor, and date
  - Paginated appointment table
  - View appointment details
  - Edit doctor, service, date, time, and status
  - Delete appointments with confirmation
- **Clinic insights**
  - Monthly appointment growth
  - On-time attendance
  - Total clinic visits
- **Authentication**
  - Email and password login
  - Google OAuth login
  - Account registration
  - Forgot-password flow
  - Password update flow
  - Authentication callback and error handling
- **Settings**
  - Profile display name and avatar URL updates
  - Notification and security information
  - Password management link
- **Application experience**
  - Responsive desktop and mobile layouts
  - Loading, empty, 404, and error states
  - Search, notification, profile, sidebar, and navigation UI
  - Animated interface elements

## Tech Stack

- Next.js App Router
- React 19
- TypeScript
- Supabase Authentication
- TanStack React Query
- SCSS/Sass
- Radix UI primitives
- Lucide React icons
- ESLint

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- A Supabase project

## Deploy to GitHub Pages

Install and authenticate the GitHub CLI (`gh auth login`), then run `npm run deploy` to trigger the Pages workflow. Pushes to `main` also deploy automatically.

## License

_0000._
