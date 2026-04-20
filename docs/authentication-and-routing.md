# Authentication and Routing Guide

## Overview

All authentication in this application is handled exclusively by **Clerk**. No alternative authentication methods should be implemented.

## Authentication Principles

1. **Clerk Only** - Use Clerk SDKs and components for all authentication
2. **Secure by Default** - Always verify user authentication status before rendering protected content
3. **User Experience** - Authentication flows should be seamless and modal-based where appropriate

## Core Rules

### Rule 1: Authentication Source
- All authentication is managed by Clerk
- Do NOT implement custom JWT, session-based, or alternative auth systems
- Use `useAuth()` hook to access authentication status
- Use `useUser()` hook to access current user information

### Rule 2: Protected Routes

**Dashboard Route (`/dashboard`)**
- Must require user to be logged in
- Redirect unauthenticated users to homepage
- Implementation: Use `auth()` middleware in `middleware.ts` or `useAuth()` hook in the component

**Example (Server Component Route)**:
```typescript
import { auth, currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const { userId } = auth();
  
  if (!userId) {
    redirect('/');
  }
  
  const user = await currentUser();
  
  return (
    // Protected dashboard content
  );
}
```

**Example (Client Component)**:
```typescript
'use client';
import { useAuth } from '@clerk/nextjs';
import { redirect } from 'next/navigation';

export default function ProtectedComponent() {
  const { isLoaded, userId } = useAuth();
  
  if (!isLoaded) return null;
  if (!userId) {
    redirect('/');
  }
  
  return (
    // Protected content
  );
}
```

### Rule 3: Homepage Redirection for Logged-In Users

When a logged-in user accesses the homepage (`/`), they should be automatically redirected to `/dashboard`.

**Example (Server Component)**:
```typescript
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function HomePage() {
  const { userId } = auth();
  
  if (userId) {
    redirect('/dashboard');
  }
  
  return (
    // Public homepage for unauthenticated users
  );
}
```

### Rule 4: Sign In and Sign Up as Modals

Authentication modals should be used for sign in and sign up flows. These can be triggered via:

- `<SignInButton />` - Launches sign in modal
- `<SignUpButton />` - Launches sign up modal
- Both support `mode="modal"` prop (default is modal)

**Example**:
```typescript
import { SignInButton, SignUpButton } from '@clerk/nextjs';

export default function PublicPage() {
  return (
    <div>
      <SignInButton mode="modal" />
      <SignUpButton mode="modal" />
    </div>
  );
}
```

## Implementation Checklist

When adding authentication to a new page:

- [ ] Determine if page should be protected or public
- [ ] If protected: use `auth()` in server components or `useAuth()` in client components
- [ ] If protected: redirect unauthenticated users to homepage
- [ ] If homepage: redirect authenticated users to `/dashboard`
- [ ] If using sign in/up: use modal components (default behavior)
- [ ] Verify Clerk provider is configured in `app/layout.tsx`
- [ ] Test both authenticated and unauthenticated flows

## Useful Clerk Hooks

- `useAuth()` - Get authentication status and user ID (client-side)
- `useUser()` - Get current user object (client-side)
- `useSession()` - Get current session (client-side)
- `auth()` - Get authentication status (server-side)
- `currentUser()` - Get current user (server-side)

## Resources

- [Clerk Documentation](https://clerk.com/docs)
- [Next.js + Clerk Integration](https://clerk.com/docs/quickstarts/nextjs)
- [Clerk React Components](https://clerk.com/docs/components/overview)
