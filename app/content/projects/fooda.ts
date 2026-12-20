import { screenshots } from "../screenshots";
import type { FeaturedProject } from "../types";

const shot = screenshots("fooda", "mobile");

const home = shot(
  "04-home-adam",
  "Fooda home screen greeting Adam, with a search field, category chips and a grid of products with ratings and favorite buttons.",
  "Home: products from the API with search, category chips and ratings.",
);
const details = shot(
  "07-product-details",
  "Product details screen for a burger with a spice level slider, toppings and side options, and the price.",
  "Product details with spice level, toppings and sides.",
);
const customized = shot(
  "07b-product-customized",
  "Product details screen with the spice level slider set high, bacon and extra cheese toppings selected, fries chosen as a side, and an Add to Cart button.",
  "The same product with a spice level, two toppings and a side selected.",
);
const cart = shot(
  "08-cart",
  "Cart with a Pepsi and a Classic Burger, each showing its spice level, quantity controls and a delete button, above a Checkout button with the total.",
  "Cart items, each with its options, stored on the server.",
);

export const fooda: FeaturedProject = {
  slug: "fooda",
  name: "Fooda",
  category: "Food ordering mobile app",
  platform: "mobile",
  accent: "#ffc25e",
  pitch: "A mobile menu, custom orders, and a server-side cart, built with Flutter and a .NET API.",
  summary: "A Flutter food ordering app backed by an ASP.NET Core API that replaced its original Laravel backend while keeping the same HTTP contract, so the app works without client changes.",
  proof: "Admin endpoints refuse to demote the last admin and never return password hashes or card numbers.",
  stack: ["Flutter", "ASP.NET Core", "PostgreSQL", "JWT"],
  stackGroups: [
    { label: "Mobile", items: ["Flutter", "Dart", "flutter_bloc (Cubit)", "Dio"] },
    { label: "Backend", items: ["C#", "ASP.NET Core 10 Web API", "MediatR", "FluentValidation"] },
    { label: "Data", items: ["EF Core", "PostgreSQL 17"] },
    { label: "Security", items: ["JWT bearer tokens", "Customer and Admin roles"] },
    { label: "Tooling", items: ["Docker Compose", "Swagger UI", "xUnit"] },
  ],
  repository: "flutter_application_Fooda",
  report: { path: "blob/main/backend/README.md", title: "Read backend README" },
  overview: {
    problem: "The app’s original backend was a Laravel API. Moving to .NET risked breaking every screen in the mobile client, because each one depends on that API’s exact routes, JSON shapes and status codes.",
    purpose: "Customers browse a menu, customize items and build a cart from their phone. The new ASP.NET Core API serves the same contract, so the Flutter app keeps working without client-side changes.",
    audience: "Customers ordering from a restaurant menu on Android, and administrators who manage user roles through the API.",
  },
  context: "Screenshots were captured on an Android emulator (Pixel 6), with the API and PostgreSQL running locally in Docker. It is a personal project and isn't publicly hosted.",
  cover: home,
  phones: [home, details, cart],
  gallery: [
    {
      title: "Getting started",
      shots: [
        shot("01-splash", "Fooda splash screen with the Fooda logo and a burger illustration on a dark green background.", "Splash screen."),
        shot("02-login", "Login screen with email and password fields and Log in, Sign up and Guest buttons.", "Log in, sign up or continue as a guest."),
      ],
    },
    {
      title: "Browsing and customizing",
      shots: [
        shot(
          "05-categories-classic-adam",
          "Home screen with the Classic category chip selected, showing a Cheese Burger and a Classic Burger.",
          "Filtering the menu with a category chip.",
        ),
        details,
        customized,
      ],
    },
    {
      title: "Cart and checkout",
      shots: [
        cart,
        shot(
          "09-checkout",
          "Checkout screen with the order summary, cash on delivery selected as the payment method, and a Pay Now button.",
          "Checkout interface. In this build, Pay Now shows a confirmation without submitting the order.",
        ),
      ],
    },
    {
      title: "Orders and profile",
      shots: [
        shot(
          "10-orders",
          "Order history listing two pending orders with their items, quantities, totals and Order Again buttons.",
          "Order history loaded from the API.",
        ),
        shot(
          "11-profile-adam",
          "Profile screen with photo controls, name, email and delivery address fields, a payment card section and a Save changes button.",
          "Profile with name, email, address and photo.",
        ),
      ],
    },
  ],
  features: [
    { title: "Accounts", body: "Sign up, log in or continue as a guest. The API issues JWT bearer tokens, and the app sends them with each request." },
    { title: "Menu browsing", body: "Products, ratings and images load from the API. Customers can search by name and narrow the list with category chips." },
    { title: "Item customization", body: "Pick a spice level, toppings and side options before adding an item to the cart." },
    { title: "Server-side cart", body: "Cart items and their options are stored through the API, so the cart is tied to the customer’s account." },
    { title: "Order history", body: "Past orders with their items, quantities and totals, loaded from the API." },
    { title: "Role-based administration", body: "Admin-only API endpoints list users and change roles. The mobile app has no admin screens." },
  ],
  scope: {
    implemented: [
      "Registration, login and guest access",
      "Product catalog, toppings and side options from the API",
      "Adding customized items to a server-side cart",
      "Order history from the API",
      "Admin endpoints for users and roles",
    ],
    interfaceOnly: [
      "Pay Now on the checkout screen shows a confirmation but doesn’t submit an order. The orders shown in the history were placed directly through the API.",
      "No payment gateway is integrated. Cash on delivery is the only option, and the card fields are for display.",
      "The cart’s quantity buttons change the number on screen without saving it or updating the total.",
    ],
  },
  workflow: {
    title: "From the menu to the API",
    steps: [
      { label: "Flutter", detail: "Each screen has a Cubit for state. The menu loads products, images and ratings from the backend." },
      { label: "Dio", detail: "Repositories share a Dio service. The Flutter client keeps its existing routes and expects the same JSON shapes, including the cart’s distinct response envelope." },
      { label: ".NET API", detail: "The new backend preserves that contract. MediatR handles commands and queries, FluentValidation checks inputs, and EF Core connects to PostgreSQL." },
    ],
  },
  highlights: [
    { title: "Same contract, new stack", body: "The ASP.NET Core API re-implements the original Laravel backend route for route, with matching request and response JSON, status codes and messages. Only the stack changed, from PHP, Laravel and MySQL to C#, ASP.NET Core and PostgreSQL." },
    { title: "The details a client depends on", body: "Responses keep the original envelope, and the two cart endpoints keep their different one because the Flutter model reads it. Money and ratings are fixed-point strings, JSON uses snake_case, and validation errors return HTTP 422 in Laravel’s format." },
    { title: "Clean Architecture with CQRS", body: "The backend is split into Domain, Application, Infrastructure and Api projects. Commands and queries go through MediatR with FluentValidation validators, and the Domain project has no outward dependencies." },
    { title: "Roles without leaking data", body: "Admin endpoints return 401 without a token and 403 for customers, refuse to demote the last admin, and never return password hashes or card numbers. Order items restrict product deletion, so order history keeps its products." },
    { title: "One Cubit per screen", body: "The Flutter app groups each feature into views, widgets, state and data. Each screen has its own Cubit, and repositories call the API through a shared Dio service." },
  ],
  testing: {
    summary: "The repository includes xUnit test projects for the domain and application layers. It doesn’t publish test results, so no pass counts are listed here.",
  },
};
