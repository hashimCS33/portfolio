import type { CaseStudy } from "./types";

export const school: CaseStudy = {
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
};
