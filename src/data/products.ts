export interface SoftwareProduct {
  id: string;
  slug: string;
  name: string;
  category: string;
  status: "Available" | "Demo Available" | "Prototype" | "In Development";
  description: string;
  overview: string;
  workflowSummary?: string;
  highlights: string[];
  modules: string[];
  platforms: string[];
}

export const softwareProducts: SoftwareProduct[] = [
  {
    id: "fleetpro",
    slug: "fleetpro",
    name: "FleetPro — Transport Management Software",
    category: "Transport & Logistics",
    status: "Available",
    description:
      "Cloud-based fleet dispatch, LR/Bilty generation, GST billing, and trip settlement software for transporters and logistics companies.",
    overview:
      "FleetPro digitizes daily transport operations—replacing manual registers with fast trip dispatch, automated LR/Bilty generation, party-wise ledgers, and GST-compliant invoicing.",
    highlights: ["Trip & Fleet Dispatch", "LR / Bilty & GST Billing", "Party Ledger Tracking"],
    modules: [
      "Vehicle Management",
      "Driver Management",
      "Trip Management",
      "Fleet Dispatch",
      "Fuel & Expenses",
      "Maintenance Logs",
      "Billing & Invoices",
      "Client Management",
      "Branch Reports",
    ],
    platforms: ["Flutter (Android & iOS)", "Node.js + Express", "MySQL", "Web Admin"],
  },
  {
    id: "school-crm",
    slug: "school-crm",
    name: "School CRM & ERP",
    category: "Education",
    status: "Available",
    description:
      "Complete admissions pipeline, student records, fee reminders, attendance, and parent communication portal for schools and institutes.",
    overview:
      "Built for schools, colleges, and coaching institutes to manage admission enquiries, student attendance, fee collection, timetables, and parent-teacher communication from one unified dashboard.",
    highlights: ["Admission Enquiry CRM", "Fee & Receipt Tracking", "Parent-Teacher Portal"],
    modules: [
      "Student Management",
      "Admission Enquiries",
      "Teachers & Staff",
      "Attendance Tracking",
      "Timetable Management",
      "Fees & Receipts",
      "Exams & Results",
      "Parent Portal",
      "Reports",
    ],
    platforms: ["Web Portal", "Admin & Parent Dashboards"],
  },
  {
    id: "employee-tracker",
    slug: "employee-tracker",
    name: "Employee Time Tracking Software",
    category: "HR & Operations",
    status: "In Development",
    description:
      "Lightweight attendance, shift logging, and project timesheet tracking built for distributed teams.",
    overview:
      "Designed for agencies and remote-friendly teams to log daily check-ins, track project hours, and generate transparent productivity and payroll-ready summaries.",
    highlights: ["Daily Check-In / Out", "Project Timesheets", "Exportable Reports"],
    modules: [
      "Employee Management",
      "Time Tracking",
      "Attendance Logs",
      "Task Assignment",
      "Productivity Reports",
      "Salary Integration",
    ],
    platforms: ["Web App", "Desktop Companion (Planned)"],
  },
  {
    id: "task-management",
    slug: "task-management",
    name: "Task Management System",
    category: "Productivity",
    status: "Demo Available",
    description:
      "Custom Kanban boards, milestone tracking, and team collaboration workspaces tailored for agencies and operations teams.",
    overview:
      "A clean, fast task workspace with Kanban, list, and calendar views, role-based permissions, and deadline tracking.",
    highlights: ["Kanban & List Views", "Deadline & Role Tracking", "Activity Logs"],
    modules: [
      "Kanban Boards",
      "Project & Milestone Tracking",
      "Team Roles & Permissions",
      "Comments & Activity Logs",
      "Deadline Reminders",
    ],
    platforms: ["Web App (Next.js)", "Mobile-Responsive"],
  },
  {
    id: "real-estate-crm",
    slug: "real-estate-crm",
    name: "Real Estate CRM",
    category: "Real Estate",
    status: "Demo Available",
    description:
      "Lead capture, site-visit scheduling, unit inventory status, and broker follow-up management for builders and agencies.",
    overview:
      "Helps real estate developers and brokers track property enquiries, schedule site visits, manage unit availability, and monitor agent follow-ups.",
    highlights: ["Site-Visit Pipeline", "Unit Availability", "Automated Follow-ups"],
    modules: [
      "Lead Management",
      "Property Inventory",
      "Site Visits",
      "Follow-ups",
      "Bookings",
      "Payments",
      "Agent Management",
      "Reports",
    ],
    platforms: ["Web CRM", "Mobile-Responsive"],
  },
  {
    id: "billing-software",
    slug: "billing-software",
    name: "Billing & Invoice Management Software",
    category: "Finance & SMEs",
    status: "In Development",
    description:
      "Fast GST-ready invoicing, quotation generation, and payment status tracking for growing businesses.",
    overview:
      "Streamlines quotation-to-invoice workflows, GST calculations, client ledgers, and payment reminders for Indian SMEs.",
    highlights: ["GST Invoices & Quotes", "Payment Reminders", "Client Ledger"],
    modules: [
      "GST Invoice Generation",
      "Quotation Builder",
      "Client Ledger",
      "Payment Tracking",
      "Tax Summary Reports",
    ],
    platforms: ["Web App"],
  },
];

export function getProductBySlug(slug: string): SoftwareProduct | undefined {
  return softwareProducts.find((p) => p.slug === slug);
}
