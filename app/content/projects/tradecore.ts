import { screenshots } from "../screenshots";
import type { FeaturedProject } from "../types";

const shot = screenshots("tradecore", "web");

const dashboard = shot(
  "03-dashboard-overview",
  "TradeCore dashboard in Arabic showing totals for sales, receivables, payables and stock alerts, a weekly sales chart, stock distribution by warehouse and a transaction log.",
  "Dashboard: sales, receivables, payables and stock alerts, with weekly sales and a filterable transaction log.",
);
const salesInvoice = shot(
  "05-sales-new-invoice-builder",
  "New sales invoice form with customer and warehouse selection, a product line and an invoice summary panel showing the total and the customer's credit limit.",
  "Sales invoice builder with barcode search and the customer's credit limit beside the total.",
);

export const tradecore: FeaturedProject = {
  slug: "tradecore",
  name: "TradeCore",
  category: "Trade and inventory management",
  platform: "web",
  accent: "#6befc7",
  pitch: "Wholesale inventory, invoicing, and financial reporting across multiple warehouses.",
  summary: "A multi-tenant system for purchases, sales, stock transfers and account balances across warehouses, designed around what happens when two people sell the last unit at the same time.",
  proof: "Integration tests race concurrent sales against limited stock: stock never goes negative, and a retried invoice is created only once.",
  stack: ["ASP.NET Core", "EF Core", "SQL Server", "React"],
  stackGroups: [
    { label: "Backend", items: ["C#", ".NET 10", "ASP.NET Core", "ASP.NET Core Identity"] },
    { label: "Data", items: ["EF Core", "SQL Server"] },
    { label: "Frontend", items: ["React 19", "TypeScript", "Vite", "Tailwind CSS"] },
    { label: "Testing", items: ["xUnit", "ASP.NET Core integration tests"] },
  ],
  repository: "TradeCore",
  report: { path: "tree/main/backend/tests", title: "Browse test suites" },
  overview: {
    problem: "A trading business that keeps sales, purchases and stock in separate records soon finds they disagree. Stock counts drift, customer balances fall behind, and two clerks can sell the same last unit.",
    purpose: "TradeCore records invoices, stock movements and customer and supplier ledgers together, so a sale or purchase updates stock and balances in one transaction.",
    audience: "Traders who run several warehouses: owners, sales clerks and storekeepers, each with their own permissions. The interface is in Arabic with a right-to-left layout and shows amounts in Iraqi dinars and US dollars.",
  },
  context: "Screenshots were captured from the application running locally. It is a personal project and isn't publicly hosted.",
  cover: dashboard,
  gallery: [
    {
      title: "Sales and purchasing",
      shots: [
        salesInvoice,
        shot(
          "07-sales-invoice-print-a4",
          "Print preview of a wholesale sales invoice on an A4 page, listing items, quantities, prices and the invoice total.",
          "A4 print layout for a saved sales invoice.",
        ),
        shot(
          "11-purchases-new-invoice-builder",
          "New purchase invoice form with supplier and receiving warehouse, a product line with quantity and unit cost, and the invoice total.",
          "Purchase invoice that receives stock into a chosen warehouse.",
        ),
      ],
    },
    {
      title: "Inventory and warehouses",
      shots: [
        shot(
          "14-inventory-products-stock-by-warehouse",
          "Product catalog table with product codes, barcodes, names, packaging and stock quantities for each warehouse.",
          "Product catalog with barcodes, packaging and stock in each warehouse.",
        ),
        shot(
          "15-warehouse-stock-transfer",
          "Stock transfer dialog for moving a quantity of one product from one warehouse to another.",
          "Moving stock between two warehouses.",
        ),
        shot(
          "16-stocktaking-count-sheet",
          "Stocktaking count sheet comparing system quantities with counted quantities for each product, highlighting a difference.",
          "Stocktaking count sheet. Differences are reviewed before they are posted.",
        ),
      ],
    },
    {
      title: "Reports, access and themes",
      shots: [
        shot(
          "17-financial-reports-overview",
          "Financial reports page with stock valuation by warehouse, receivables aging buckets, supplier payables and estimated profit, each with a CSV export button.",
          "Reports: stock valuation, receivables aging, supplier payables and estimated profit, with CSV export.",
        ),
        shot(
          "19-roles-permissions-owner",
          "Account settings dialog listing the owner role's permissions, such as sales, purchases, stock transfers and reports.",
          "Owner role and its permissions.",
        ),
        shot(
          "20-dashboard-dark-mode",
          "The TradeCore dashboard in dark mode.",
          "The dashboard in dark mode.",
        ),
      ],
    },
  ],
  features: [
    { title: "Dashboard", body: "Total sales, receivables, payables and low-stock alerts, with weekly sales, stock distribution by warehouse and a transaction log filtered by type." },
    { title: "Sales invoices", body: "Find products by name or barcode, check the customer's balance against their credit limit, and print a saved invoice on A4." },
    { title: "Purchasing", body: "Purchase invoices receive stock into a chosen warehouse and update the supplier's balance." },
    { title: "Stock by warehouse", body: "A product catalog with barcodes and packaging units, showing the quantity held in each warehouse." },
    { title: "Transfers and stocktaking", body: "Move stock between warehouses, and compare counted quantities with the system before posting the differences." },
    { title: "Reports and permissions", body: "Stock valuation, receivables aging and supplier payables with CSV export. Owners and sales clerks see only what their role allows." },
  ],
  workflow: {
    title: "Inside a warehouse transfer",
    steps: [
      { label: "Validate", detail: "The handler checks that the product is in the catalog and both warehouses are active. An archived product stops the transfer here." },
      { label: "Lock", detail: "The handler locks both stock balances in ascending warehouse ID order. A reverse transfer takes the same locks in the same order, preventing a circular wait." },
      { label: "Transfer", detail: "With enough stock available, the handler subtracts from one balance and adds to the other. Both movement records share a transfer ID and timestamp." },
    ],
  },
  highlights: [
    { title: "One sale, one transaction", body: "The sales handler locks the relevant stock rows in a consistent order, checks available quantities and applies the customer’s credit limit. The invoice, stock movements and customer ledger entry commit together in SQL Server. A failed step rolls the transaction back." },
    { title: "Handling a lost response", body: "Each invoice request carries an idempotency key. If the client retries after a timeout, the handler can return the saved response. Reusing the same key with different invoice details returns an HTTP 409 conflict." },
    { title: "Access across warehouses", body: "The API scopes requests to the active tenant. ASP.NET Core Identity handles sign-in, and role checks restrict sensitive actions such as approving stock counts and overriding credit limits. Requests that change data also require CSRF protection." },
  ],
  testing: {
    summary: "The integration suite races two sales against limited stock, submits the same invoice twice and transfers goods in opposite directions. The assertions check that stock stays non-negative, a retry creates only one invoice and transfers preserve the total quantity.",
  },
};
