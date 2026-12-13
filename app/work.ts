export const github = "https://github.com/hashimCS33";
export const email = "hashiemjaleel44@gmail.com";

export type Project = {
  id: "trade" | "tasks" | "gym" | "school";
  name: string;
  category: string;
  repository: string;
  stack: string[];
  intro: string;
  sections: { title: string; body: string }[];
  workflow?: {
    title: string;
    steps: { label: string; detail: string }[];
  };
  report?: { path: string; title: string };
};

export const projects: Project[] = [
  {
    id: "trade",
    name: "TradeCore",
    category: "Trade and inventory management",
    repository: "TradeCore",
    stack: ["ASP.NET Core", "EF Core", "SQL Server", "C#", "Identity"],
    intro: "A multi-tenant system for tracking purchases, sales, stock transfers and account balances across warehouses. The critical question is what happens when two people sell the last unit at the same time.",
    workflow: {
      title: "Inside a warehouse transfer",
      steps: [
        { label: "Validate", detail: "The handler checks that the product is in the catalog and both warehouses are active. An archived product stops the transfer here." },
        { label: "Lock", detail: "The handler locks both stock balances in ascending warehouse ID order. A reverse transfer takes the same locks in the same order, preventing a circular wait." },
        { label: "Transfer", detail: "With enough stock available, the handler subtracts from one balance and adds to the other. Both movement records share a transfer ID and timestamp." },
      ],
    },
    sections: [
      {
        title: "One sale, one transaction",
        body: "The sales handler locks the relevant stock rows in a consistent order, checks available quantities and applies the customer’s credit limit. The invoice, stock movements and customer ledger entry commit together in SQL Server. A failed step rolls the transaction back.",
      },
      {
        title: "Handling a lost response",
        body: "Each invoice request carries an idempotency key. If the client retries after a timeout, the handler can return the saved response. Reusing the same key with different invoice details returns an HTTP 409 conflict.",
      },
      {
        title: "Access across warehouses",
        body: "The API scopes requests to the active tenant. ASP.NET Core Identity handles sign-in, and role checks restrict sensitive actions such as approving stock counts and overriding credit limits. Requests that change data also require CSRF protection.",
      },
      {
        title: "What the tests check",
        body: "The integration suite races two sales against limited stock, submits the same invoice twice and transfers goods in opposite directions. The assertions check that stock stays non-negative, a retry creates only one invoice and transfers preserve the total quantity.",
      },
    ],
    report: { path: "tree/main/backend/tests", title: "Browse test suites" },
  },
  {
    id: "tasks",
    name: "TaskFlow",
    category: "Task management system",
    repository: "TaskMangementSystem",
    stack: ["ASP.NET Core MVC", "CQRS", "SQL Server", "Identity", "Playwright"],
    intro: "A task manager for assigning work, setting priorities and tracking deadlines. The dashboard shows each person the tasks they can access, with filters for status, priority and assignee.",
    workflow: {
      title: "Inside a task status update",
      steps: [
        { label: "Validate", detail: "The handler checks for a signed-in user, validates the command and loads the task by its code. An unknown code returns a “not found” result." },
        { label: "Authorize", detail: "An administrator, the task creator or the current assignee can change the status. The handler rejects anyone else before changing the task." },
        { label: "Save", detail: "The handler sets the status and UTC update time, then passes the submitted concurrency stamp to the data store to detect stale edits." },
      ],
    },
    sections: [
      {
        title: "A vertical slice for each action",
        body: "TaskFlow uses Clean Architecture with vertical slices. Each command or query has a dedicated handler and validator, wired through .NET dependency injection. The dashboard groups task counts in SQL and loads the queue one page at a time.",
      },
      {
        title: "Two edits to the same task",
        body: "Each update includes a concurrency stamp. When two requests start from the same version, the first update changes the stamp. The second sees a conflict, protecting the first edit from a silent overwrite.",
      },
      {
        title: "Role changes take effect immediately",
        body: "Controllers and application handlers both check roles and ownership. Changing a role or deactivating an account invalidates the existing session. A serializable transaction protects the last active administrator when admins edit accounts concurrently.",
      },
      {
        title: "Documented test results",
        body: "The README reports 39 passing tests, including 18 unit tests and 21 SQL Server integration tests. The QA report documents 15 passing Playwright scenarios and a simultaneous edit that produced one successful write and one conflict.",
      },
    ],
    report: { path: "blob/main/docs/05-quality/final-qa-release-readiness-report.md", title: "Read QA report" },
  },
  {
    id: "gym",
    name: "Gym Management",
    category: "Membership and class booking system",
    repository: "gym",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Redis", "Vitest"],
    intro: "A gym management system for memberships, class schedules, bookings and check-ins. Members reserve a spot, coaches record attendance and staff manage changes to membership status.",
    workflow: {
      title: "Inside a class booking",
      steps: [
        { label: "Membership", detail: "The transaction checks the membership’s status and dates under a shared lock. A concurrent pause or cancellation must finish before the booking can use that membership." },
        { label: "Capacity", detail: "The service locks the class row, checks for an existing reservation and counts confirmed bookings. A full class returns a capacity error." },
        { label: "Reserve", detail: "The service inserts a booking inside a savepoint. If a duplicate reaches the unique constraint, it rolls back just that insert and records the duplicate result." },
      ],
    },
    sections: [
      {
        title: "When a connection drops",
        body: "A timeout can leave a member unsure whether the reservation went through. The booking screen keeps the request key for a retry and refreshes the booking state from the server.",
      },
      {
        title: "Keeping attendance history",
        body: "Once a coach marks attendance, the booking becomes part of the gym’s history. Class cancellation and member cancellation both reject changes that would erase that record. Pausing a membership also preserves marked bookings.",
      },
      {
        title: "Permissions and sessions",
        body: "Next.js server code checks both role permissions and record ownership. PostgreSQL stores membership and booking data through Drizzle ORM. Redis tracks sessions so account deactivation and role changes can revoke access across devices.",
      },
      {
        title: "Documented test results",
        body: "The project’s December 12 handoff records 579 of 579 tests passing across 59 files with PostgreSQL and Redis. The 140 concurrency tests also passed on three consecutive runs.",
      },
    ],
    report: { path: "blob/main/docs/handoff.md", title: "Read test log" },
  },
  {
    id: "school",
    name: "School Management System",
    category: "Student records API",
    repository: "ShoolMangementCleanArchitecture",
    stack: ["C#", "ASP.NET Core", "EF Core", "MediatR", "FluentValidation", "AutoMapper"],
    intro: "A REST API for adding students, listing records and looking up an individual student. The project explores how Clean Architecture keeps request handling separate from persistence.",
    sections: [
      {
        title: "From endpoint to query",
        body: "The students controller sends list and lookup queries through MediatR. Query handlers use the student service and map results into response models. An EF Core repository handles database access.",
      },
      {
        title: "Checking student details",
        body: "The add-student command follows a separate write path. A validation behavior runs FluentValidation rules for the student’s name, address, phone and department. An asynchronous rule checks for an existing name before the request reaches the handler.",
      },
    ],
  },
];
