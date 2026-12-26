export interface SoftwareProduct {
  id: string;
  name: string;
  category: string;
  status: "Live Solution" | "Interactive Demo" | "In Development";
  description: string;
  highlights: string[];
}

export const softwareProducts: SoftwareProduct[] = [
  {
    id: "fleetpro",
    name: "FleetPro — Transport Management Software",
    category: "Transport & Logistics",
    status: "Live Solution",
    description:
      "Cloud-based fleet dispatch, LR/Bilty generation, GST billing, and trip settlement software for transporters and logistics companies.",
    highlights: ["Trip & Fleet Dispatch", "LR / Bilty & GST Billing", "Party Ledger Tracking"],
  },
  {
    id: "school-crm",
    name: "School CRM & ERP",
    category: "Education",
    status: "Live Solution",
    description:
      "Complete admissions pipeline, student records, fee reminders, attendance, and parent communication portal for schools and institutes.",
    highlights: ["Admission Enquiry CRM", "Fee & Receipt Tracking", "Parent-Teacher Portal"],
  },
  {
    id: "task-management",
    name: "Task Management System",
    category: "Productivity",
    status: "Interactive Demo",
    description:
      "Custom Kanban boards, milestone tracking, and team collaboration workspaces tailored for agencies and operations teams.",
    highlights: ["Kanban & List Views", "Deadline & Role Tracking", "Activity Logs"],
  },
  {
    id: "employee-time-tracking",
    name: "Employee Time Tracking Software",
    category: "HR & Operations",
    status: "In Development",
    description:
      "Lightweight attendance, shift logging, and project timesheet tracking built for distributed teams.",
    highlights: ["Daily Check-In / Out", "Project Timesheets", "Exportable Reports"],
  },
  {
    id: "real-estate-crm",
    name: "Real Estate CRM",
    category: "Real Estate",
    status: "Interactive Demo",
    description:
      "Lead capture, site-visit scheduling, unit inventory status, and broker follow-up management for builders and agencies.",
    highlights: ["Site-Visit Pipeline", "Unit Availability", "Automated Follow-ups"],
  },
  {
    id: "billing-invoice",
    name: "Billing & Invoice Management Software",
    category: "Finance & SMEs",
    status: "In Development",
    description:
      "Fast GST-ready invoicing, quotation generation, and payment status tracking for growing businesses.",
    highlights: ["GST Invoices & Quotes", "Payment Reminders", "Client Ledger"],
  },
];

