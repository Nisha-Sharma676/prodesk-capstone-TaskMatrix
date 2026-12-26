# Prompts.md — TaskMatrix Architecture Decisions

This file records the AI-assisted questions used to shape the capstone blueprint. The responses are planning guidance and should be reviewed before implementation.

## 1. Product scope
**Prompt:** I am planning a project-management application for small teams. Propose a realistic frontend MVP with prioritized P0, P1, and P2 features. Keep the first release achievable for a beginner frontend trainee.

**Decision:** Prioritize the responsive app shell, dashboard, projects, task list, task details, and basic filters. Defer drag-and-drop and AI features until the core workflow is stable.

## 2. Frontend architecture
**Prompt:** Suggest a maintainable Next.js component structure for a project-management dashboard with projects, tasks, a Kanban board, and team pages.

**Decision:** Use shared layout components, feature-focused components, and separate data/service modules. Keep components small and reusable.

## 3. Redux Toolkit state tree
**Prompt:** Design a Redux Toolkit state tree for TaskMatrix. Separate authentication, projects, tasks, team members, activity, and UI state. Explain what belongs in each slice.

**Decision:** Use `authSlice`, `projectSlice`, `taskSlice`, `teamSlice`, `activitySlice`, and `uiSlice`. Avoid duplicating the same entity data in multiple slices.

## 4. API planning
**Prompt:** Propose REST-style mock API endpoints for project and task CRUD, team members, and activity history.

**Decision:** Use resource-oriented endpoints such as `/api/projects`, `/api/tasks`, `/api/team`, and `/api/activity`. Use PATCH for partial task updates.

## 5. Responsive design
**Prompt:** Define responsive behaviour for a project-management dashboard and Kanban board on desktop, tablet, and mobile.

**Decision:** Use a persistent desktop sidebar, compact tablet navigation, and collapsible mobile navigation. Stack dashboard cards on mobile and allow horizontal Kanban scrolling.

## 6. Accessibility and QA
**Prompt:** List practical accessibility and QA checks for a beginner-friendly project-management frontend.

**Decision:** Check keyboard navigation, visible focus, readable contrast, semantic headings, form labels, responsive layouts, and loading/empty/error states.

## 7. Roadmap
**Prompt:** Break the TaskMatrix frontend capstone into four weekly sprints, from MVP foundation through CRUD, UX polish, and deployment.

**Decision:** Sprint 14: MVP foundation; Sprint 15: CRUD; Sprint 16: AI experiment and UX polish; Sprint 17: tests, CI/CD, and deployment.

## Note
AI-generated suggestions are planning assistance. The project owner is responsible for validating technical choices, implementing the features, and documenting actual completion status.
