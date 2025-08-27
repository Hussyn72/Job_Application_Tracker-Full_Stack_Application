# Job Application Tracker

A comprehensive job application tracking system with authentication, built with React, TypeScript, and Firebase.

## Features

### Authentication
- **Email/Password Authentication**: Secure login and registration
- **Google OAuth Integration**: One-click sign-in with Google
- **Protected Routes**: Secure access to application data
- **User Profile Management**: Display user information and logout functionality

### Job Application Management
- **Dashboard**: Visual analytics with charts and statistics
- **CRUD Operations**: Create, read, update, and delete job applications
- **Status Tracking**: Applied, Interview, Offer, Rejected with color coding
- **Advanced Filtering**: Search and filter by multiple criteria
- **Export Functionality**: Generate PDF and Excel reports

### UI/UX Features
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Modern Interface**: Clean, professional design with smooth animations
- **Form Validation**: Comprehensive validation with error handling
- **Loading States**: User feedback during async operations

## Setup Instructions

### 1. Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable Email/Password and Google providers
   - For Google OAuth, add your domain to authorized domains
4. Enable Firestore Database (optional for future data sync)
5. Get your Firebase config from Project Settings > General > Your apps
6. Replace the config in `src/config/firebase.ts`:

```typescript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

### 2. Google OAuth Setup

1. In Firebase Console, go to Authentication > Sign-in method
2. Click on Google provider
3. Enable it and add your support email
4. Download the config and update your Firebase config

### 3. Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 4. Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **React Router DOM** for routing
- **React Hook Form** for form management
- **Tailwind CSS** for styling
- **Lucide React** for icons

### Authentication & Backend
- **Firebase Authentication** for user management
- **Firebase Firestore** (ready for data sync)
- **Google OAuth 2.0** for social login

### Data & Export
- **Local Storage** for offline data persistence
- **jsPDF** for PDF generation
- **xlsx** for Excel export
- **Recharts** for data visualization

### Development Tools
- **Vite** for fast development and building
- **TypeScript** for type safety
- **ESLint** for code quality

## Project Structure

```
src/
├── components/          # React components
│   ├── Login.tsx       # Login form with Google OAuth
│   ├── Signup.tsx      # Registration form
│   ├── ProtectedRoute.tsx # Route protection
│   ├── Navbar.tsx      # Navigation with user menu
│   ├── Dashboard.tsx   # Analytics dashboard
│   ├── ApplicationList.tsx # Job applications list
│   └── ApplicationForm.tsx # Add/edit application form
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication context
├── hooks/              # Custom React hooks
│   └── useApplications.ts # Application data management
├── utils/              # Utility functions
│   ├── storage.ts      # Local storage operations
│   └── export.ts       # PDF/Excel export functions
├── config/             # Configuration files
│   └── firebase.ts     # Firebase configuration
└── types/              # TypeScript type definitions
    └── index.ts        # Application types
```

## Usage

### Authentication Flow
1. Users land on login page if not authenticated
2. Can sign in with email/password or Google OAuth
3. New users can register via signup page
4. Authenticated users access the main application
5. Logout functionality available in navbar

### Application Management
1. **Dashboard**: View statistics and recent applications
2. **Applications**: Browse, search, and filter all applications
3. **Add New**: Create new job application entries
4. **Edit**: Modify existing applications
5. **Export**: Generate PDF or Excel reports

### Data Persistence
- Applications stored in browser's local storage
- User authentication handled by Firebase
- Ready for cloud sync with Firestore integration

## Future Enhancements

- **Cloud Data Sync**: Sync data across devices using Firestore
- **LinkedIn Integration**: Import job postings from LinkedIn
- **Email Notifications**: Reminders for follow-ups
- **Team Collaboration**: Share applications with team members
- **Advanced Analytics**: More detailed reporting and insights
- **Mobile App**: React Native version for mobile devices

## Security Features

- **Protected Routes**: Unauthorized access prevention
- **Form Validation**: Client-side and server-side validation
- **Secure Authentication**: Firebase security rules
- **Data Encryption**: Firebase handles data encryption
- **HTTPS Only**: Secure data transmission

This application provides a solid foundation for job application tracking with modern authentication and can be easily extended with additional features as needed.