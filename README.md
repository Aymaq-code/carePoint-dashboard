# CarePoint Clinic Dashboard

CarePoint is a responsive clinic and appointment management dashboard built with Next.js, React, and Supabase. It provides a polished administrative interface for reviewing clinic activity, monitoring appointments, managing patient records in the appointments table, and updating account profile information.

## Live Demo

**Live demo:** [CarePoint Dashboard](https://aymaq-code.github.io/carePoint-dashboard/)

## Screenshots

| Dashboard | Appointments |
| --- | --- |
| _Add dashboard screenshot here_ | _Add appointments screenshot here_ |

| Settings | Authentication |
| --- | --- |
| _Add settings screenshot here_ | _Add authentication screenshot here_ |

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

## Pages

| Route | Description |
| --- | --- |
| `/` | Clinic dashboard |
| `/appointments` | Appointment management and clinic insights |
| `/settings` | Account profile and settings |
| `/auth/login` | Login |
| `/auth/sign-up` | Account registration |
| `/auth/forgot-password` | Password reset request |
| `/auth/update-password` | Password update |
| `/auth/sign-up-success` | Registration confirmation |
| `/protected` | Supabase protected-page example |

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

### Installation

```bash
git clone <your-repository-url>
cd care-point
npm install
```

### Environment Variables

Create `.env.local` from the example file:

```bash
cp .env.example .env.local
```

Configure these values:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

In Supabase, enable the authentication providers used by the app and add the appropriate redirect URLs, including:

```text
http://localhost:3000/auth/callback/
http://localhost:3000/auth/confirm/
http://localhost:3000/protected/
https://aymaq-code.github.io/carePoint-dashboard/auth/callback/
https://aymaq-code.github.io/carePoint-dashboard/auth/confirm/
https://aymaq-code.github.io/carePoint-dashboard/protected/
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run lint     # Run ESLint
```

`npm run build` writes the static website to `out/` for GitHub Pages deployment.

## Project Structure

```text
app/
  appointments/       Appointment management page
  auth/               Authentication pages and callbacks
  protected/          Supabase protected route example
  settings/           Account settings page
components/
  appointments/       Appointment table, toolbar, and pagination
  home/               Dashboard widgets and clinic insights
  layouts/            Application frame, header, and sidebar
  settings/           Profile settings form
  ui/                 Shared interface components
lib/
  demoData.ts         Demo patient and dashboard data
  hooks/              Account profile and sign-out hooks
  supabase/           Browser, server, and proxy Supabase clients
public/
  images/             Application images
  svg/                Custom SVG components
```

## Data and Integration Status

The dashboard and appointment demo content currently use local data in `lib/demoData.ts`. Appointment filtering, viewing, editing, and deleting are implemented in the client; they are reset when the page reloads and are not yet persisted to a database.

Supabase provides authentication and account metadata/profile updates. Database-backed patient, doctor, appointment, notification, and reporting modules can be added as the next integration step.

## GitHub Pages Deployment

The GitHub Actions workflow builds and deploys a static export from the `main` branch. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. To enable Supabase sign-in on the demo, add the repository Actions variables `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, then add the live demo URLs above to the Supabase authentication redirect allow list.

GitHub Pages serves static files only. The demo uses client-side auth flows; server-only Next.js features and server-side session refresh are not available on this host. Use a Next.js server host such as Vercel if you need the full server-rendered authentication behavior.

## Sidebar Navigation

The current navigation includes dashboard, appointments, patients, doctors, services, reports, and settings. The dashboard and appointments implementations are available in this repository; additional business modules can be connected to the existing Patients, Doctors, Services, and Reports routes.

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Run `npm run lint` and `npm run build`.
5. Open a pull request.

## License

_Add a license for this project._