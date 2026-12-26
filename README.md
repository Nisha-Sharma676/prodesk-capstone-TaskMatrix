# TaskMatrix – Agile Project Management Platform

### Organize Projects. Manage Tasks. Achieve Goals.

## 1. Project Overview

TaskMatrix is a modern and responsive Agile Project Management Platform designed to help software development teams organize projects, manage tasks, assign responsibilities, and track project progress efficiently.

The platform provides a centralized workspace where project managers and team members can collaborate, monitor deadlines, and manage their daily workflow through an interactive Kanban board.

The main objective is to simplify project management and improve team productivity through a clean, intuitive, and user-friendly interface.

## 2. Project Information

| Detail | Description |
|---|---|
| Project Name | TaskMatrix |
| Project Type | Agile Project Management Platform |
| Designated Track | Frontend Specialist |
| Development Type | Individual Project |
| Development Duration | 5 Weeks |
| Target Users | Project Managers, Developers and Teams |
| Current Phase | Planning and Architecture |

## 3. Technology Stack

The following technologies are planned for the development of TaskMatrix.

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Styling and layouts |
| JavaScript | Application logic |
| React.js | Component-based UI |
| Next.js | Frontend framework |
| Tailwind CSS | Responsive styling |
| Shadcn UI | Reusable UI components |
| Redux Toolkit | Global state management |
| dnd-kit | Drag-and-drop functionality |
| Supabase | Authentication and data persistence |
| Recharts | Dashboard analytics |
| Git & GitHub | Version control |
| Vercel | Application deployment |

## 4. Core Features

### P0 – Essential Features (MVP)

1. **User Authentication**
   - User login and registration.
   - Logout functionality.
   - Protected application pages.

2. **Project Management**
   - Create new projects.
   - View project details.
   - Edit and delete projects.
   - Track project status.

3. **Task Management**
   - Create, update and delete tasks.
   - Assign tasks to team members.
   - Set task priorities.
   - Add deadlines and descriptions.

4. **Kanban Board**
   - To Do, In Progress and Done columns.
   - Drag-and-drop task movement.
   - Visual task progress tracking.

### P1 – Important Features

5. **Dashboard Analytics**
   - Total projects and tasks.
   - Completed and pending tasks.
   - Project progress overview.
   - Upcoming deadlines.

6. **Team Management**
   - Display team members.
   - Assign members to projects.
   - Role-based interface permissions.

7. **Activity Feed**
   - Display recent activities.
   - Track task updates.
   - Show project-related changes.

8. **Search and Filters**
   - Search tasks by title.
   - Filter tasks by status and priority.
   - Sort tasks by deadlines.

### P2 – Advanced Features

9. **Notifications**
   - Upcoming deadline reminders.
   - Task assignment notifications.

10. **User Interface Enhancements**
    - Dark and light themes.
    - Responsive mobile interface.
    - Loading and error states.

## 5. User Roles

| Role | Responsibilities |
|---|---|
| Admin | Manage users, projects and permissions |
| Project Manager | Create projects, assign tasks and monitor progress |
| Team Member | View assigned tasks and update task status |

## 6. Application Modules

The application will contain the following modules:

- Authentication Module
- Dashboard Module
- Project Management Module
- Task Management Module
- Kanban Board Module
- Team Management Module
- Activity Feed Module
- User Profile and Settings Module

## 7. UI/UX Design

TaskMatrix will follow a modern SaaS dashboard design with a clean layout, consistent typography, intuitive navigation and reusable components.

### Planned Screens

1. Login and Registration Page
2. Main Dashboard
3. Kanban Board
4. Task Details Page

### Responsive Design

The application will support:

- Desktop screens with a complete dashboard layout.
- Tablet screens with adaptive navigation.
- Mobile screens with collapsible navigation and vertically organized task cards.

**Figma Design Link:** [TaskMatrix UI/UX Design](https://www.figma.com/design/QzxMrfIzjfleo0sj6ejeDF/TaskMatrix-%E2%80%93-UI-UX-Design)

## 8. Frontend State Management Architecture

Redux Toolkit will be used to manage the global application state.

The planned Redux store structure includes:

| Redux Slice | Responsibility |
|---|---|
| authSlice | User authentication and profile |
| projectSlice | Project information and operations |
| taskSlice | Task details, priority and status |
| teamSlice | Team members and roles |
| activitySlice | Recent activities |
| uiSlice | Theme, sidebar and UI preferences |

Supabase will be used for authentication and persistent data storage.

## Redux State Architecture

![TaskMatrix Redux State Tree](architecture/state-tree.svg)

## 9. Planned API Endpoints

The following REST-style endpoints represent the planned frontend API interface.

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/login | User login |
| POST | /api/auth/register | User registration |
| GET | /api/projects | Fetch all projects |
| POST | /api/projects | Create a project |
| PUT | /api/projects/:id | Update a project |
| DELETE | /api/projects/:id | Delete a project |
| GET | /api/tasks | Fetch all tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /api/team | Fetch team members |
| GET | /api/activities | Fetch recent activities |

These are planned interfaces and will be implemented during the development phase.

## 10. Development Roadmap

| Sprint | Planned Work |
|---|---|
| Sprint 13 | PRD, wireframes and architecture planning |
| Sprint 14 | MVP development and basic UI |
| Sprint 15 | CRUD operations and feature completion |
| Sprint 16 | Advanced integration and UX improvements |
| Sprint 17 | Testing, CI/CD and deployment |

## 11. Future Enhancements

The following features may be considered after completing the core application:

- Advanced project analytics.
- Automated task reminders.
- AI-assisted task suggestions.
- Enhanced team collaboration.

These features are not part of the initial MVP scope.

## 12. Project Scope

The initial version of TaskMatrix will focus on project management, task management, team assignments, Kanban workflows and dashboard analytics.

The development will follow a phased approach to maintain a realistic scope and avoid unnecessary complexity.

## 13. Repository Structure

```text
prodesk-capstone-TaskMatrix/
│
├── README.md
├── Prompts.md
├── public/
│   └── architecture/
│       └── state-tree.png
│
└── Application source code
    (To be added in Sprint 14)
```

## 14. Project Objective

The objective of TaskMatrix is to develop a scalable, responsive and user-friendly project management platform that demonstrates modern frontend engineering practices, component-based architecture, global state management and professional UI/UX design.

---

**Developed as part of the Prodesk Engineering Residency – Capstone Project.**
