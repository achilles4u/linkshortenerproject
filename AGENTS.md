# Agent Instructions

This file serves as the root instructions guide for LLM agents working on this Link Shortener project. Agents must adhere to the coding standards, conventions, and best practices outlined in the `/docs` directory.

## Quick Reference

- **Framework**: Next.js 16.2.4 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4
- **Database**: PostgreSQL (Neon serverless) with Drizzle ORM
- **Authentication**: Clerk
- **Linting**: ESLint 9

## ⚠️ CRITICAL: Read Documentation BEFORE Coding

**THIS IS NOT OPTIONAL.** Before generating ANY code, you MUST:
1. Identify which task type you are working on
2. Read the ENTIRE relevant instruction file from `/docs`
3. Review the specific patterns and conventions documented there
4. Only then proceed with code generation

Failure to follow this requirement will result in code that does not comply with project standards and may need to be rewritten. *No exceptions.*

---

## Core Principles

1. **Type Safety First** - Leverage TypeScript's strict mode for maximum safety
2. **Component-Driven** - Build modular, reusable React components
3. **Database Integrity** - Use Drizzle schema for schema management and type safety
4. **Security by Default** - Implement authentication, authorization, and input validation
5. **Performance Matters** - Optimize for Core Web Vitals and bundle size
6. **Clear Documentation** - Write self-documenting code with meaningful names

## Documentation Structure

**REQUIRED:** Read the following guides in order based on your task type.
Always consult the relevant `.md` file from the `/docs` directory BEFORE writing any code:

- **[Authentication and Routing](/docs/authentication-and-routing.md)** - Clerk-based auth, protected routes (/dashboard), and user flow redirects
- **[shadcn/ui Components](/docs/shadcn-ui-components.md)** - Use shadcn/ui for all UI elements, no custom components



## Project Structure

```
app/                    # Next.js App Router
├── layout.tsx         # Root layout with Clerk provider
├── page.tsx           # Home page
├── globals.css        # Global styles
└── (routes)/          # Route groups [future]

db/
├── schema.ts          # Drizzle ORM schema definitions
└── index.ts           # Database client and utilities

docs/                  # Agent instruction guides
public/                # Static assets
```

## Development Workflow

### Before Writing Code
1. Read the relevant guide from `/docs` for your task type
2. Check existing patterns in the codebase
3. Verify you understand the project's TypeScript configuration
4. Plan component architecture for new features

### Code Review Checklist
- [ ] TypeScript types are explicit (no `any`)
- [ ] Components follow naming and structure conventions
- [ ] Database queries use Drizzle ORM properly
- [ ] Security considerations are addressed (auth, validation)
- [ ] Error handling is implemented
- [ ] Code is well-formatted and linted
- [ ] Performance implications are considered
- [ ] Changes don't break existing functionality

## Important Notes

- **Breaking Changes in Next.js 16**: Refer to `node_modules/next/dist/docs/` for updated APIs
- **Clerk Integration**: Always check for proper provider setup in layout
- **Neon Serverless**: Cold starts and connection pooling must be considered
- **Tailwind v4**: Use new PostCSS-based configuration

## Running Commands

```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint checking
```

## Ask Questions Before Making Assumptions

If you encounter situations not covered in these guides:
1. Check similar patterns in existing code
2. Prefer explicit type definitions over generics
3. When in doubt, prioritize type safety and security
4. Communicate constraints and limitations clearly

---

**Last Updated**: April 16, 2026
**Project**: Link Shortener Service
