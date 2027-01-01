# Prompts.md – TaskMatrix Architecture and Development Decisions

This file documents the AI-assisted prompts and technical decisions used during the planning and development of the TaskMatrix capstone project.

AI-generated suggestions were reviewed and adapted according to the actual project requirements and implementation progress.

## 1. Product Scope

**Prompt:** I am planning a project-management application for small teams. Propose a realistic frontend MVP with prioritized P0, P1, and P2 features. Keep the first release achievable for a beginner frontend trainee.

**Decision:** Prioritize authentication, a responsive dashboard, project management, task management and basic workflows. Advanced features such as AI assistance and drag-and-drop are planned for later development.

## 2. Frontend Architecture

**Prompt:** Suggest a maintainable Next.js App Router project structure for a project-management dashboard with authentication, projects, tasks and team pages.

**Decision:** Use Next.js App Router with feature-based routes, reusable providers, separate Redux store files and utility modules.

## 3. Technology Stack

**Prompt:** Recommend a beginner-friendly frontend technology stack for building a responsive Agile Project Management Platform.

**Decision:** Use:
- Next.js 16
- React
- JavaScript
- Tailwind CSS
- Redux Toolkit
- Supabase Authentication
- Git and GitHub
- Vercel for deployment

## 4. Authentication with Supabase

**Prompt:** Explain how to implement user registration, login and logout in a Next.js App Router application using Supabase Authentication.

**Decision:**
- Use Supabase Auth for account registration and login.
- Store the user's full name in Supabase user metadata.
- Use email verification.
- Use server-side authentication to verify the current user.
- Protect the dashboard from unauthenticated access.
- Implement logout through a server route.

**Implementation Status:** Completed for Sprint 14 MVP.

## 5. Supabase Client Architecture

**Prompt:** Explain how to configure browser and server Supabase clients in a Next.js application using `@supabase/ssr`.

**Decision:**
- Create a browser client using `createBrowserClient`.
- Create a server client using `createServerClient`.
- Use Next.js cookies for server-side authentication.
- Keep environment variables in `.env.local`.
- Never expose secret credentials in the GitHub repository.

**Implementation Status:** Completed.

## 6. Redux Toolkit State Management

**Prompt:** Design a Redux Toolkit store for TaskMatrix to manage authenticated user information and support future project and task modules.

**Decision:**
- Configure the Redux store using `configureStore`.
- Create a `userSlice` using `createSlice`.
- Add `setUser` and `clearUser` reducers.
- Wrap the application using React Redux Provider.
- Synchronize authenticated user information with Redux.

Current user state contains:
- Name
- Email
- UID
- Login status

Future planned slices include project, task, team, activity and UI state.

**Implementation Status:** User state synchronization tested successfully.

## 7. Dashboard Development

**Prompt:** Design a clean and responsive dashboard for an Agile Project Management Platform with a welcome message, project statistics and account details.

**Decision:**
- Use Tailwind CSS for styling.
- Display the authenticated user's name.
- Show project and task summary cards.
- Display account information.
- Provide a logout action.
- Protect the dashboard using Supabase server authentication.

**Implementation Status:** Completed for the current MVP.

## 8. Next.js Runtime Rendering

**Prompt:** Explain how to handle request-time authentication and dynamic data in a Next.js App Router application using Cache Components.

**Decision:**
- Use `connection()` to ensure request-time execution where required.
- Wrap the dynamic dashboard content in a React Suspense boundary.
- Display a loading fallback while the dashboard content is being resolved.

**Implementation Status:** Dashboard prerendering issue resolved.

## 9. Responsive Design

**Prompt:** Define responsive behaviour for a project-management dashboard on desktop, tablet and mobile screens.

**Decision:**
- Use responsive Tailwind CSS utility classes.
- Use flexible layouts and grid structures.
- Keep dashboard content readable across screen sizes.
- Plan adaptive navigation for future application modules.

## 10. Accessibility and Quality Checks

**Prompt:** List practical accessibility and quality checks for a beginner-friendly Next.js project.

**Decision:**
- Use semantic HTML.
- Provide readable text contrast.
- Use clear button labels.
- Check responsive layouts.
- Verify authentication and logout behaviour.
- Test protected routes.
- Run the production build before deployment.

## 11. Development Roadmap

**Prompt:** Break the TaskMatrix capstone into weekly development sprints.

**Decision:**

| Sprint | Development Focus |
|---|---|
| Sprint 13 | Product blueprint, wireframes and architecture |
| Sprint 14 | Walking Skeleton, authentication, dashboard and Redux integration |
| Sprint 15 | Project and task CRUD |
| Sprint 16 | UX improvements and additional features |
| Sprint 17 | Testing, CI/CD and deployment |

## 12. Development Note

AI-assisted prompts were used as development guidance. Technical decisions were adapted to the project requirements and beginner-friendly implementation approach.

Only features that have actually been implemented and tested are described as completed. Planned features remain part of the future development roadmap.

---
