# TaskMatrix – Agile Project Management Platform

### Organize Projects. Manage Tasks. Achieve Goals.

## 1. Project Overview

TaskMatrix is a modern Agile Project Management Platform designed to help software development teams organize projects, manage tasks, assign responsibilities, and track progress.

The project is being developed as part of the Prodesk Engineering Residency Capstone.

The initial MVP focuses on user authentication, a protected dashboard, and global user state management. Additional project and task management features are planned for upcoming sprints.

## 2. Project Information

| Detail | Description |
|---|---|
| Project Name | TaskMatrix |
| Project Type | Agile Project Management Platform |
| Designated Track | Frontend Specialist |
| Development Type | Individual Project |
| Target Users | Project Managers, Developers and Teams |
| Current Phase | Sprint 14 – MVP Development |

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Styling |
| JavaScript | Application logic |
| React.js | Component-based UI |
| Next.js 16 | Frontend framework |
| Tailwind CSS | Responsive styling |
| Redux Toolkit | Global state management |
| React Redux | Connecting React with Redux |
| Supabase | User authentication |
| @supabase/ssr | Server-side authentication |
| Git & GitHub | Version control |
| Vercel | Planned deployment |

## 4. Implemented Features – Sprint 14

### Authentication
- User registration using Supabase Auth.
- Email verification support.
- User login using email and password.
- Logout functionality.
- Protected dashboard for authenticated users.
- Unauthenticated users are redirected to the login page.

### Dashboard
- Personalized welcome message.
- User account details.
- Dashboard summary cards for projects and tasks.
- Responsive layout using Tailwind CSS.

### Redux State Management
- Redux Toolkit store configuration.
- User authentication state management.
- User information synchronization.
- Stores user name, email and UID.

## 5. Planned Features

The following features are part of the broader TaskMatrix roadmap and are not yet implemented.

### Project Management
- Create, view, update and delete projects.
- Track project status.

### Task Management
- Create and update tasks.
- Assign tasks to team members.
- Set task priorities and deadlines.

### Kanban Board
- To Do, In Progress and Done columns.
- Drag-and-drop task movement.

### Additional Features
- Dashboard analytics.
- Team management.
- Search and filters.
- Activity feed.
- Notifications.

## 6. User Roles

| Role | Responsibilities |
|---|---|
| Admin | Manage users, projects and permissions |
| Project Manager | Create projects and assign tasks |
| Team Member | View assigned tasks and update status |

## 7. UI/UX Design

TaskMatrix follows a modern SaaS dashboard design approach with a clean layout, consistent typography, intuitive navigation and responsive components.

### Planned Screens
1. Login Page
2. Registration Page
3. Main Dashboard
4. Kanban Board
5. Task Details Page

**Figma Design:** [TaskMatrix UI/UX Design](https://www.figma.com/design/QzxMrfIzjfleo0sj6ejeDF/TaskMatrix-%E2%80%93-UI-UX-Design)

## 8. Redux State Management Architecture

Redux Toolkit manages the global application state.

Current Redux store:

| Slice | Responsibility |
|---|---|
| userSlice | User information and login status |

Future planned slices:

- projectSlice
- taskSlice
- teamSlice
- activitySlice
- uiSlice

Supabase handles authentication, while Redux stores the user information required by the frontend.

### Redux State Architecture

![TaskMatrix Redux State Tree](architecture/state-tree.svg)

## 9. Application Structure

```text
prodesk-capstone-TaskMatrix/
│
├── README.md
├── Prompts.md
├── .gitignore
│
├── architecture/
│   └── state-tree.svg
│
├── designs/
│   └── UI wireframes
│
└── taskmatrix-app/
    ├── .env.example
    ├── package.json
    ├── next.config.mjs
    │
    └── src/
        ├── app/
        │   ├── auth/
        │   │   └── signout/
        │   │       └── route.js
        │   ├── dashboard/
        │   │   └── page.js
        │   ├── login/
        │   │   └── page.js
        │   ├── register/
        │   │   └── page.js
        │   ├── layout.js
        │   ├── page.js
        │   └── globals.css
        │
        ├── providers/
        │   ├── StoreProvider.js
        │   └── UserSync.js
        │
        ├── store/
        │   ├── store.js
        │   └── userSlice.js
        │
        └── utils/
            ├── supabase.js
            └── supabase-server.js
```

## 10. Installation and Setup

### Prerequisites
- Node.js
- npm
- Git
- Supabase account

### Step 1: Clone the repository

```bash
git clone https://github.com/Nisha-Sharma676/prodesk-capstone-TaskMatrix.git
```

### Step 2: Navigate to the application

```bash
cd prodesk-capstone-TaskMatrix/taskmatrix-app
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Configure environment variables

Create a `.env.local` file inside `taskmatrix-app` and add:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Use your own Supabase project credentials. Never commit `.env.local` to GitHub.

### Step 5: Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Production Build

```bash
npm run build
```

## 11. Development Roadmap

| Sprint | Planned Work |
|---|---|
| Sprint 13 | PRD, wireframes and architecture planning |
| Sprint 14 | MVP, authentication and dashboard foundation |
| Sprint 15 | Project and task CRUD operations |
| Sprint 16 | UX improvements and additional features |
| Sprint 17 | Testing, CI/CD and deployment |

## 12. Future Enhancements

- Advanced project analytics.
- Automated task reminders.
- AI-assisted task suggestions.
- Enhanced team collaboration.
- Dark and light themes.

These features are outside the current MVP implementation.

## 13. Project Objective

The objective of TaskMatrix is to build a scalable and user-friendly project management platform while demonstrating modern frontend engineering practices, authentication, component-based architecture, global state management and professional UI/UX design.

---

**Developed as part of the Prodesk Engineering Residency – Capstone Project.**