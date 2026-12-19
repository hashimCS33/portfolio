import { screenshots } from "../screenshots";
import type { FeaturedProject } from "../types";

const shot = screenshots("gym-management", "web");

const overview = shot(
  "02-admin-dashboard",
  "Gym staff overview with counts of active members, today’s check-ins, seats booked and memberships ending soon, plus today’s classes with their capacity.",
  "Staff overview: active members, check-ins, booked seats and today’s classes.",
);

export const gymManagement: FeaturedProject = {
  slug: "gym-management",
  name: "Gym Management",
  category: "Membership and class booking system",
  platform: "web",
  accent: "#d2f26a",
  pitch: "One place to manage memberships, book classes, check in, and record attendance.",
  summary: "Memberships, class schedules, bookings and check-ins for a gym, with separate areas for administrators, front desk staff, coaches and members.",
  proof: "579 of 579 tests pass, including 140 concurrency tests that passed on three consecutive runs.",
  stack: ["Next.js", "TypeScript", "PostgreSQL", "Redis"],
  stackGroups: [
    { label: "Application", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"] },
    { label: "Data", items: ["PostgreSQL", "Drizzle ORM", "Redis"] },
    { label: "Security", items: ["Zod validation", "Argon2 password hashing", "Role and ownership checks"] },
    { label: "Testing", items: ["Vitest", "Concurrency test suites"] },
  ],
  repository: "gym",
  report: { path: "blob/main/docs/handoff.md", title: "Read test log" },
  overview: {
    problem: "A gym has to keep memberships, class capacity and attendance consistent while several people act at once: two members booking the last spot, or staff pausing a membership while a booking is in progress.",
    purpose: "The system keeps one record of memberships, classes and bookings, and gives each role only the tools it needs.",
    audience: "Four roles: administrators, front desk staff, coaches and members. Each role lands on its own home screen after signing in.",
  },
  context: "Screenshots were captured from the application running locally. It is a personal project and isn't publicly hosted.",
  cover: overview,
  gallery: [
    {
      title: "Members and memberships",
      shots: [
        shot(
          "03-member-management",
          "Member directory table with names, email addresses, phone numbers and membership status badges, plus search and a status filter.",
          "Member directory with search by name, email or phone.",
        ),
        shot(
          "05-member-profile-membership-timeline",
          "Member profile for Alice Member with a membership timeline, actions to renew, pause or cancel, and lists of memberships, history and recent bookings.",
          "Member profile with a membership timeline and recent bookings.",
        ),
        shot(
          "07-sell-membership-panel",
          "Sell membership panel for a member without a membership, with monthly, quarterly and annual plans and a start date.",
          "Selling a membership plan.",
        ),
        shot(
          "11-membership-plans",
          "Membership plans page listing monthly, quarterly and annual plans with prices, and an archived seasonal plan.",
          "Plans the front desk can sell. Archiving a plan stops new sales only.",
        ),
      ],
    },
    {
      title: "Front desk and audit",
      shots: [
        shot(
          "10-front-desk-check-in-success",
          "Check-in screen with a search field and a confirmation that Alice Member was checked in, showing her monthly membership end date.",
          "Front desk check-in by name, email or phone.",
        ),
        shot(
          "17-audit-log",
          "Audit log listing recent attendance, membership and check-in events with timestamps, and filters by event type.",
          "Audit log of account, membership and attendance changes. Passwords are never recorded.",
        ),
      ],
    },
    {
      title: "Classes and coaching",
      shots: [
        shot(
          "13-class-schedule-management",
          "Classes page with a form for a new class, including coach, type, date, start time, length, capacity and a weekly repeat option, above the week’s schedule.",
          "Scheduling classes with a coach, room and capacity.",
        ),
        shot(
          "15-coach-my-classes",
          "Coach view of today’s classes listing booked members with Attended and No-show buttons.",
          "A coach’s classes for today.",
        ),
        shot(
          "16-coach-attendance-marked",
          "Coach view after marking three members attended and one as a no-show.",
          "Attendance recorded for each booked member.",
        ),
      ],
    },
    {
      title: "Member booking",
      shots: [
        shot(
          "20-member-class-schedule-next-day",
          "Member schedule for the week with day tabs, class type filters, classes with remaining seats and Book buttons, and the member’s active monthly membership.",
          "Members browse the week and see remaining seats.",
        ),
        shot(
          "22-class-booking-confirmed",
          "Class details for Barbell Basics with the date, time, coach, room and seats, and a confirmation that the booking succeeded.",
          "A confirmed class booking.",
        ),
      ],
    },
  ],
  features: [
    { title: "Staff overview", body: "Active members, today’s check-ins, booked seats and memberships ending soon, with today’s classes and their capacity." },
    { title: "Membership lifecycle", body: "Sell, renew, pause, resume and cancel memberships against configurable plans. Pausing releases future bookings, and a scheduled job handles expiry and automatic resume." },
    { title: "Front desk check-in", body: "Search by name, email or phone. Only an exact email or full phone number checks a member in straight away. Partial matches need a confirming click." },
    { title: "Class scheduling", body: "One-off or weekly classes with a coach, room and capacity. Cancelling a class releases every booking and tells members why." },
    { title: "Coach attendance", body: "Coaches see their classes for the day and mark each booked member as attended or a no-show." },
    { title: "Member booking", body: "Members browse the week by day and class type, see remaining seats, and book or cancel a spot." },
  ],
  workflow: {
    title: "Inside a class booking",
    steps: [
      { label: "Membership", detail: "The transaction checks the membership’s status and dates under a shared lock. A concurrent pause or cancellation must finish before the booking can use that membership." },
      { label: "Capacity", detail: "The service locks the class row, checks for an existing reservation and counts confirmed bookings. A full class returns a capacity error." },
      { label: "Reserve", detail: "The service inserts a booking inside a savepoint. If a duplicate reaches the unique constraint, it rolls back just that insert and records the duplicate result." },
    ],
  },
  highlights: [
    { title: "When a connection drops", body: "A timeout can leave a member unsure whether the reservation went through. The booking screen keeps the request key for a retry and refreshes the booking state from the server." },
    { title: "Keeping attendance history", body: "Once a coach marks attendance, the booking becomes part of the gym’s history. Class cancellation and member cancellation both reject changes that would erase that record. Pausing a membership also preserves marked bookings." },
    { title: "Permissions and sessions", body: "Next.js server code checks both role permissions and record ownership. PostgreSQL stores membership and booking data through Drizzle ORM. Redis tracks sessions so account deactivation and role changes can revoke access across devices." },
  ],
  testing: {
    summary: "The project’s December 12 handoff records 579 of 579 tests passing across 59 files with PostgreSQL and Redis. The 140 concurrency tests also passed on three consecutive runs.",
    results: [
      { value: "579/579", label: "Tests passing across 59 files" },
      { value: "140", label: "Concurrency tests, passing on three consecutive runs" },
    ],
  },
};
