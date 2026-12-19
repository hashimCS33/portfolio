import { screenshots } from "../screenshots";
import type { FeaturedProject } from "../types";

const shot = screenshots("taskflow", "web");

const dashboard = shot(
  "03-dashboard-admin-overview",
  "TaskFlow administrator dashboard with task counts for total, in progress, completed and overdue work, filters, and the active task queue with priority, status, assignee and deadline columns.",
  "Administrator dashboard: workspace counts, filters and the active task queue.",
);

export const taskflow: FeaturedProject = {
  slug: "taskflow",
  name: "TaskFlow",
  category: "Task management system",
  platform: "web",
  accent: "#86b4f4",
  pitch: "A shared task queue for assigning work, tracking deadlines, and protecting concurrent edits.",
  summary: "A task manager for assigning work, setting priorities and tracking deadlines, with role-based access and protection against two people overwriting each other’s edits.",
  proof: "39 of 39 automated tests and 15 of 15 Playwright browser scenarios pass, as documented in the README.",
  stack: ["ASP.NET Core MVC", "CQRS", "SQL Server", "Playwright"],
  stackGroups: [
    { label: "Backend", items: ["C#", ".NET 10", "ASP.NET Core MVC", "ASP.NET Core Identity"] },
    { label: "Architecture", items: ["Clean Architecture", "Vertical slice CQRS"] },
    { label: "Data", items: ["EF Core 10", "SQL Server"] },
    { label: "Interface", items: ["Razor views", "Tailwind CSS v4"] },
    { label: "Testing", items: ["xUnit", "WebApplicationFactory", "Playwright"] },
  ],
  repository: "TaskMangementSystem",
  report: { path: "blob/main/docs/05-quality/final-qa-release-readiness-report.md", title: "Read QA report" },
  overview: {
    problem: "When a team tracks work in chat threads or shared spreadsheets, it’s hard to tell who owns a task, what’s overdue, and whether someone else just changed the same item.",
    purpose: "TaskFlow gives every task a code, an owner, a priority, a status and a deadline, and shows each person the tasks they are allowed to see.",
    audience: "Small teams with two roles: administrators, who manage users and every task, and standard users, who work on the tasks they created or were assigned.",
  },
  context: "Screenshots were captured from the application running locally. It is a personal project and isn't publicly hosted.",
  cover: dashboard,
  gallery: [
    {
      title: "Dashboards by role",
      shots: [
        shot(
          "18-dashboard-standard-user",
          "TaskFlow dashboard for a standard user, scoped to tasks they created or were assigned, with one overdue task highlighted.",
          "A standard user sees only the tasks they created or were assigned.",
        ),
      ],
    },
    {
      title: "Finding work",
      shots: [
        shot(
          "06-task-list-filter-status-and-priority",
          "Task queue filtered to To Do status and High priority, showing two matching tasks.",
          "Filtering the queue by status and priority.",
        ),
        shot(
          "07-task-list-search",
          "Task queue searched for the word performance, showing one matching task.",
          "Free-text search across titles, descriptions and task codes.",
        ),
      ],
    },
    {
      title: "Working on a task",
      shots: [
        shot(
          "09-task-create-form",
          "Create task form with title, description, priority, status, deadline and assignee fields.",
          "Creating a task with a priority, deadline and assignee.",
        ),
        shot(
          "10-task-details",
          "Task TSK-101 details page with quick status buttons for To Do, In Progress and Done, assignee and deadline details, and an administrator reassign control.",
          "Task details with quick status updates.",
        ),
        shot(
          "12-task-details-overdue",
          "Task TSK-114 marked critical and overdue on its details page.",
          "An overdue task is flagged automatically.",
        ),
        shot(
          "13-task-assignment-quick-reassign",
          "Task TSK-102 details page with a confirmation that the assignment was updated.",
          "Reassigning a task from its details page.",
        ),
      ],
    },
    {
      title: "Administration",
      shots: [
        shot(
          "15-admin-user-management",
          "User management page with counts of total, active and administrator accounts, and a table of users with role selectors and deactivate buttons.",
          "User management with roles, account status and last-administrator protection.",
        ),
      ],
    },
  ],
  features: [
    { title: "Scoped dashboard", body: "Total, to do, in progress, done and overdue counts, grouped in a single SQL query and limited to the tasks the signed-in user can access." },
    { title: "Search and filters", body: "Free-text search across title, description and task code, with filters for status, priority and assignee, and server-side paging." },
    { title: "Task lifecycle", body: "Sequence-backed task codes from TSK-101, priority and status workflows, and automatic overdue detection." },
    { title: "Quick updates", body: "Change a task’s status from its details page. Administrators can reassign a task in the same place." },
    { title: "User management", body: "Administrators change roles and deactivate accounts. The last active administrator can’t be removed." },
    { title: "Accessible interface", body: "Server-rendered Razor views styled with Tailwind CSS, keyboard-accessible navigation and no horizontal scrolling from 375 to 1440 pixels wide." },
  ],
  workflow: {
    title: "Inside a task status update",
    steps: [
      { label: "Validate", detail: "The handler checks for a signed-in user, validates the command and loads the task by its code. An unknown code returns a “not found” result." },
      { label: "Authorize", detail: "An administrator, the task creator or the current assignee can change the status. The handler rejects anyone else before changing the task." },
      { label: "Save", detail: "The handler sets the status and UTC update time, then passes the submitted concurrency stamp to the data store to detect stale edits." },
    ],
  },
  highlights: [
    { title: "A vertical slice for each action", body: "TaskFlow uses Clean Architecture with vertical slices. Each command or query has a dedicated handler and validator, wired through .NET dependency injection. The dashboard groups task counts in SQL and loads the queue one page at a time." },
    { title: "Two edits to the same task", body: "Each update includes a concurrency stamp. When two requests start from the same version, the first update changes the stamp. The second sees a conflict, protecting the first edit from a silent overwrite." },
    { title: "Role changes take effect immediately", body: "Controllers and application handlers both check roles and ownership. Changing a role or deactivating an account invalidates the existing session. A serializable transaction protects the last active administrator when admins edit accounts concurrently." },
  ],
  testing: {
    summary: "The README reports 39 passing tests: 18 unit tests and 21 integration tests against a real SQL Server database. The QA report documents 15 passing Playwright scenarios and a simultaneous edit that produced one successful write and one conflict.",
    results: [
      { value: "39/39", label: "Unit and SQL Server integration tests passing" },
      { value: "15/15", label: "Playwright browser scenarios passing" },
      { value: "1 + 1", label: "Simultaneous edit: one write, one conflict" },
      { value: "0.00%", label: "Errors in a 15-minute soak test of 127,577 requests" },
    ],
  },
};
