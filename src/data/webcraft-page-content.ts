/**
 * Webcraft05: complete route-keyed editorial content data.
 * 52 updated editorial routes + 2 protected legal routes.
 */
export type ContentCategory = "service" | "product" | "industry" | "portfolio" | "blog" | "landing" | "enquiry" | "main";
export type ContentBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "reference"; href: string; label: string };
export interface ContentSection { heading: string; blocks: ContentBlock[] }
export interface ContentFaq { question: string; answer: string }
export interface ContentCta {
  label: string;
  href: string;
  placement: "primary" | "secondary" | "closing";
  preservePrefill?: boolean;
}
export interface UpdatedPageContent {
  route: string;
  category: ContentCategory;
  mode: "update";
  h1: string;
  intro: string[];
  sections: ContentSection[];
  faqs: ContentFaq[];
  ctas: ContentCta[];
  relatedRoutes: string[];
  listingHeading?: string;
  formHelper?: string;
  formSubmitLabel?: string;
  notice?: string;
  integrationNote?: string;
}
export interface PreservedLegalPage {
  route: string;
  category: "legal";
  mode: "preserve";
  reviewNote: string;
}
export type PageContent = UpdatedPageContent | PreservedLegalPage;

export const pageContent: Readonly<Record<string, PageContent>> = {
  "/": {
    route: "/",
    category: "main",
    mode: "update",
    h1: "Websites and Software That Work for Your Business",
    intro: [
      "Webcraft05 develops websites, mobile applications and custom software for businesses that need a practical digital presence. Based in Jaipur, Rajasthan, we work with businesses across India to plan and build solutions around their customers and operations.",
    ],
    sections: [
      {
        heading: "Websites, apps and business software",
        blocks: [{ kind: "paragraph", text: "From a website that explains your services to a CRM that organizes incoming enquiries, we help you choose what to build first. Our work covers responsive websites, e-commerce, interactive 3D experiences, mobile apps and custom business workflows." }],
      },
      {
        heading: "Development built around your requirements",
        blocks: [{ kind: "paragraph", text: "A good project starts with understanding what your team needs to do, who will use it and how it fits into your existing systems. We turn those requirements into a clear scope, a design and a maintainable application. We plan for mobile usability, search visibility, accessibility and ongoing maintenance from the start." }],
      },
      {
        heading: "Software for everyday operations",
        blocks: [{ kind: "paragraph", text: "Explore our transport management, school CRM, task management, real estate CRM, employee tracking and billing software. Product availability and demo access vary; contact us to discuss the current scope." }],
      },
      {
        heading: "Why work with Webcraft05?",
        blocks: [{ kind: "list", items: ["Business-first planning: Build the features your team and customers actually need.", "Clear development process: Review requirements, designs and progress before moving to the next step.", "Maintainable technology: Structure code so changes and future integrations are easier.", "Practical launch support: Discuss hosting, deployment, handover and maintenance as part of the project."] }],
      },
    ],
    faqs: [
      { question: "Can you improve my existing website?", answer: "Yes. We can review existing content, navigation, mobile experience and technical structure before recommending changes." },
      { question: "How much does a project cost?", answer: "It depends on the pages, features, integrations, content and hosting requirements. Share your brief for an estimate." },
      { question: "Can I start with a smaller version?", answer: "Yes. A focused initial release can be planned, with additional features added as requirements evolve." },
    ],
    ctas: [
      { label: "Discuss Your Project", href: "/get-a-quote", placement: "primary" },
      { label: "View Our Work", href: "/portfolio", placement: "secondary" },
      { label: "Tell Us About Your Project", href: "/get-a-quote", placement: "closing" },
    ],
    relatedRoutes: [],
  },
  "/about": {
    route: "/about",
    category: "main",
    mode: "update",
    h1: "About Webcraft05",
    intro: ["Webcraft05 is a web and software development business based in Jaipur, Rajasthan. We work with business owners and teams that want a website, application or internal system designed around their real needs."],
    sections: [
      { heading: "What we do", blocks: [{ kind: "paragraph", text: "We create responsive websites, interactive 3D web experiences, mobile applications, e-commerce interfaces and custom software. Our focus is on clear communication, practical functionality and code that can be maintained after launch." }] },
      { heading: "Who we work with", blocks: [{ kind: "paragraph", text: "Our solutions are relevant to healthcare practices, schools, transport operators, property businesses, retailers, startups and service providers. Each project starts with the audience, workflows and objectives rather than a fixed template." }] },
      { heading: "How we approach development", blocks: [{ kind: "paragraph", text: "We begin by understanding the problem and defining the scope. Then we plan the page structure or application workflow, review the design, build the functionality and test the result across supported devices. Hosting, documentation, training and maintenance can be discussed based on the project." }] },
      { heading: "Technologies we work with", blocks: [{ kind: "paragraph", text: "Our development approach includes React, Next.js, TypeScript, Node.js, Express, PHP, MySQL, Flutter and Three.js. We select the stack according to the requirements, not simply because a technology is popular." }] },
      { heading: "Let's discuss the right solution", blocks: [{ kind: "paragraph", text: "Whether you are starting with a new idea or improving an existing website, we can review the scope and discuss a sensible next step." }] },
    ],
    faqs: [],
    ctas: [{ label: "Book a Consultation", href: "/consultation", placement: "primary" }],
    relatedRoutes: [],
  },
  "/products/fleetpro": {
    route: "/products/fleetpro",
    category: "product",
    mode: "update",
    h1: "FleetPro — Transport Management Software",
    intro: ["FleetPro brings vehicle records, trip dispatch, freight documentation, expenses and billing into an organized transport operations workflow. It is designed for transport businesses that need a clearer view of their vehicles, clients and active trips."],
    sections: [
      { heading: "Replace disconnected trip records", blocks: [{ kind: "paragraph", text: "A transporter may maintain vehicle information in one register, trip expenses in another and client billing in a separate file. FleetPro is designed to connect these activities so staff can review related information while handling dispatch and settlement." }] },
      { heading: "Modules", blocks: [{ kind: "paragraph", text: "The current product page lists vehicle and driver management, trip management, fleet dispatch, fuel and expenses, maintenance logs, billing and invoices, client management and branch reports. Confirm the exact availability of each module during the demo." }] },
      { heading: "Example workflow", blocks: [{ kind: "paragraph", text: "A dispatcher selects a vehicle and driver for a client trip. Staff record the agreed freight details, LR/Bilty information and trip expenses. At completion, the accounts team can review the trip record for billing and settlement. The workflow should match the company's document formats and approval rules." }] },
      { heading: "Who should explore FleetPro?", blocks: [{ kind: "paragraph", text: "Fleet owners, branch-based transport companies, dispatch teams and logistics businesses that manage recurring trips and client accounts." }] },
      { heading: "Deployment and onboarding", blocks: [{ kind: "paragraph", text: "Review existing vehicle masters, client records, branch roles and invoice formats before importing data. The listed technology stack includes Flutter, Node.js, Express and MySQL with a web administration interface. Confirm platform access and current integration capabilities during consultation." }] },
    ],
    faqs: [
      { question: "Can our LR/Bilty format be reviewed?", answer: "Share a sample during the demo so customization requirements can be assessed." },
      { question: "Can I manage vehicle and driver records?", answer: "These modules are listed in FleetPro; review their current behavior during the demo." },
      { question: "Is live tracking included?", answer: "Do not assume it is included; confirm tracking and provider requirements separately." },
      { question: "Can existing trip records be imported?", answer: "Import support depends on data formats and the agreed migration scope." },
      { question: "Can I see the software before deciding?", answer: "Request a demo to review current capabilities." },
    ],
    ctas: [{ label: "Request FleetPro Demo", href: "/consultation", placement: "primary", preservePrefill: true }],
    relatedRoutes: ["/services/transport-saas-platform", "/products/billing-software"],
  },
  "/products/school-crm": {
    route: "/products/school-crm",
    category: "product",
    mode: "update",
    h1: "School CRM & ERP Software",
    intro: ["Manage recurring school administration activities through a structured system for student information, admissions, attendance, fees and communication. The product is intended for schools and institutes that want to reduce duplicate data entry across administrative workflows."],
    sections: [
      { heading: "Coordinate records across departments", blocks: [{ kind: "paragraph", text: "Admission staff, teachers and accounts teams often work with the same student details for different reasons. A shared student record and clearly assigned responsibilities can make it easier to avoid inconsistent records and locate relevant information." }] },
      { heading: "Main workflows", blocks: [{ kind: "list", items: ["Admission enquiries and student registration.", "Class and student information.", "Attendance, timetables and academic records.", "Fee records and payment reminders.", "Parent and teacher communication."] }, { kind: "paragraph", text: "Review which listed features are enabled in the current demo. Additional modules are subject to the agreed scope." }] },
      { heading: "Example school day", blocks: [{ kind: "paragraph", text: "An administrator adds or updates a student's information. A teacher records attendance for an assigned class. The accounts team reviews relevant fee records, while school management checks consolidated information according to their permissions. Parent-facing access should expose only the appropriate student data." }] },
      { heading: "Implementation considerations", blocks: [{ kind: "paragraph", text: "Start with clean class, section and student master data. Define academic years, fee categories, role permissions and retention requirements before onboarding. Review the school's existing processes with the staff who will use the software." }] },
    ],
    faqs: [
      { question: "Can we review our admission and fee workflows?", answer: "Yes, these are useful starting points for a demo." },
      { question: "Can existing student records be imported?", answer: "Review formats, field mapping and validation before migration." },
      { question: "Can teachers have separate access?", answer: "Discuss the supported role permissions during the demonstration." },
      { question: "Can parents see information online?", answer: "Confirm which parent-facing functions are available." },
      { question: "Can the system be customized?", answer: "School-specific requirements can be assessed separately." },
    ],
    ctas: [{ label: "Request School CRM Demo", href: "/consultation", placement: "primary", preservePrefill: true }],
    relatedRoutes: ["/services/school-crm-software"],
  },
  "/products/employee-tracker": {
    route: "/products/employee-tracker",
    category: "product",
    mode: "update",
    h1: "Employee Time Tracking Software",
    intro: ["A planned workspace for recording attendance, working hours and project time so employees and managers can review consistent records. The current product is listed as in development; register interest to discuss scope and anticipated workflows."],
    sections: [
      { heading: "Why consistent time records matter", blocks: [{ kind: "paragraph", text: "Distributed teams often need to reconcile attendance, shifts and time allocated to projects. When information sits across chat messages, spreadsheets and separate tools, managers may spend extra time resolving discrepancies." }] },
      { heading: "Planned or listed areas", blocks: [{ kind: "list", items: ["Employee attendance and shift information.", "Daily working hours and timesheets.", "Project-based time records.", "Reviewable productivity and time reports.", "Export or integration requirements for payroll workflows."] }, { kind: "paragraph", text: "Confirm availability before relying on any listed function." }] },
      { heading: "Example workflow", blocks: [{ kind: "paragraph", text: "An employee records a work session against the relevant project. A manager reviews the entries and resolves discrepancies before a timesheet is finalized. Where payroll integration is required, the team should define employee identifiers, approval rules and export formats." }] },
      { heading: "Employee transparency", blocks: [{ kind: "paragraph", text: "Any monitoring feature should have a clear purpose, visible notice and appropriate access controls. Agree on permitted data collection, retention and review procedures before introducing the system. Do not collect more information than needed." }] },
    ],
    faqs: [
      { question: "Is the product ready for deployment?", answer: "It is currently listed as in development; contact us for current status." },
      { question: "Can it support shift-based teams?", answer: "Shift requirements can be discussed during product planning." },
      { question: "Can attendance connect to payroll?", answer: "This requires confirmed data mapping and integration scope." },
      { question: "Who can view employee records?", answer: "Role permissions and privacy requirements should be agreed before deployment." },
      { question: "Can I register interest now?", answer: "Yes, share your requirements through the existing enquiry form." },
    ],
    ctas: [{ label: "Register Interest", href: "/get-a-quote", placement: "primary", preservePrefill: true }],
    relatedRoutes: ["/products/task-management"],
  },
  "/products/task-management": {
    route: "/products/task-management",
    category: "product",
    mode: "update",
    h1: "Task Management System for Teams",
    intro: ["Organize assignments, project deadlines and team responsibilities in one workspace. The product is intended for agencies and operations teams that need an understandable view of pending and completed work."],
    sections: [
      { heading: "Keep tasks connected to projects", blocks: [{ kind: "paragraph", text: "When instructions are spread across messages and meetings, it becomes difficult to know who owns a task and whether it is still pending. A task workspace makes the assignment, status and deadline easier to review together." }] },
      { heading: "Product workflows", blocks: [{ kind: "paragraph", text: "The current listing describes Kanban boards, list and calendar views, milestones, role-based permissions and team collaboration. Confirm the available views and configuration options during the demonstration." }] },
      { heading: "Example workflow", blocks: [{ kind: "paragraph", text: "A project manager creates a task, assigns a team member and sets a deadline. The team member updates its status as work progresses. A manager reviews pending items and milestones before the next project review. Relevant comments and responsibilities should remain connected to the task." }] },
      { heading: "Who it is for", blocks: [{ kind: "paragraph", text: "Small teams, service businesses, agencies and operations departments that want to replace informal follow-ups with a shared project workflow." }] },
    ],
    faqs: [
      { question: "Can we define our own task statuses?", answer: "Review the available configuration during the demo." },
      { question: "Can I view deadlines on a calendar?", answer: "The listing includes calendar views; confirm current behavior." },
      { question: "Can managers restrict project access?", answer: "Discuss role and permission requirements." },
      { question: "Can it connect to an employee tracking system?", answer: "Such integration requires a separately agreed scope." },
      { question: "Is a demo available?", answer: "The product is listed as demo available." },
    ],
    ctas: [{ label: "Request Task Management Demo", href: "/consultation", placement: "primary", preservePrefill: true }],
    relatedRoutes: ["/services/task-management-software", "/products/employee-tracker"],
  },
  "/products/real-estate-crm": {
    route: "/products/real-estate-crm",
    category: "product",
    mode: "update",
    h1: "Real Estate CRM for Builders and Property Businesses",
    intro: ["Track property enquiries, buyer follow-ups, site visits and unit availability in an organized sales workspace. The product is designed for builders, developers and brokers who need a clearer view of their active enquiries."],
    sections: [
      { heading: "Improve follow-up visibility", blocks: [{ kind: "paragraph", text: "A property enquiry can involve several calls, a site visit and discussions about available units. Without a shared record, important details may be lost when an agent is unavailable or a buyer returns after several weeks." }] },
      { heading: "Core product areas", blocks: [{ kind: "paragraph", text: "The existing listing identifies lead capture, site-visit scheduling, unit inventory status and broker follow-up management. Additional booking, payment, campaign or portal integration requirements should be confirmed before purchase." }] },
      { heading: "Example sales journey", blocks: [{ kind: "paragraph", text: "An agent records an enquiry and the buyer's preferences. The team schedules a site visit and saves the follow-up status. When a buyer is interested in a unit, staff review the current inventory status before taking the next step. Management can review the pipeline according to enabled reporting features." }] },
      { heading: "Setup requirements", blocks: [{ kind: "paragraph", text: "Organize property and unit records, enquiry sources, user roles and follow-up stages before onboarding. Inventory updates need a clear owner to avoid conflicting availability information." }] },
    ],
    faqs: [
      { question: "Can agents record property enquiries?", answer: "Lead capture is part of the listed scope; review current screens in the demo." },
      { question: "Can we track site visits?", answer: "Site-visit scheduling is listed." },
      { question: "Can external property portals send leads automatically?", answer: "Confirm provider access and integration requirements separately." },
      { question: "Can multiple projects be managed?", answer: "Discuss the required project and unit structure." },
      { question: "Can I see the CRM before deciding?", answer: "The product is listed as demo available." },
    ],
    ctas: [{ label: "Request Real Estate CRM Demo", href: "/consultation", placement: "primary", preservePrefill: true }],
    relatedRoutes: ["/industries/real-estate-architecture"],
  },
  "/products/billing-software": {
    route: "/products/billing-software",
    category: "product",
    mode: "update",
    h1: "Billing and Invoice Management Software",
    intro: ["A planned billing workspace for small and growing businesses that need to organize quotations, customer invoices and payment records. The product is currently listed as in development."],
    sections: [
      { heading: "Simplify the quotation-to-invoice process", blocks: [{ kind: "paragraph", text: "A business may prepare a quotation in one file, record an invoice in another and track payments manually. A connected workflow can make it easier to review the relationship between an agreed price, issued invoice and outstanding balance." }] },
      { heading: "Intended product areas", blocks: [{ kind: "list", items: ["Quotation and invoice records.", "Customer or client ledgers.", "GST-related invoice fields and calculations.", "Payment status and outstanding balances.", "Reporting and payment reminder requirements."] }, { kind: "paragraph", text: "These areas describe the intended scope; confirm current availability and configuration before use." }] },
      { heading: "Example workflow", blocks: [{ kind: "paragraph", text: "Staff prepare a quotation for a client and review the agreed line items. Once the sale is confirmed, they create the appropriate invoice and record payments against it. Accounts staff can review outstanding amounts and reconcile records according to approved business rules." }] },
      { heading: "Business setup", blocks: [{ kind: "paragraph", text: "Invoice numbering, product or service categories, tax settings and accounting responsibilities should be defined before deployment. Tax configuration should be checked by the business's qualified accountant or advisor." }] },
    ],
    faqs: [
      { question: "Is the software ready to use?", answer: "It is listed as in development; register interest for the current status." },
      { question: "Can quotations be converted into invoices?", answer: "This is part of the intended workflow and must be confirmed." },
      { question: "Does it support GST?", answer: "GST-related billing is planned; actual configuration and statutory requirements need verification." },
      { question: "Can it replace my accounting software?", answer: "Do not assume so; define what your accountant and existing records require." },
      { question: "Can I request customization?", answer: "Yes, share required formats and workflows through the enquiry form." },
    ],
    ctas: [{ label: "Register Interest", href: "/get-a-quote", placement: "primary", preservePrefill: true }],
    relatedRoutes: ["/products/fleetpro", "/services/full-stack-apis"],
  },
  "/industries/healthcare-wellness": {
    route: "/industries/healthcare-wellness",
    category: "industry",
    mode: "update",
    h1: "Websites and Digital Solutions for Healthcare",
    intro: ["Patients should be able to understand available services, find the right contact and request an appointment without struggling with navigation. We develop digital solutions around the information and workflows healthcare organizations need."],
    sections: [
      { heading: "Common requirements", blocks: [{ kind: "paragraph", text: "Hospitals and clinics often need separate doctor and department profiles, approved treatment information, location details and a clear appointment path. Larger organizations may also need an administrative workflow to keep these details current." }] },
      { heading: "Solutions to consider", blocks: [{ kind: "paragraph", text: "A patient-facing website can organize specialties and doctor information, while appointment enquiry integration can help the practice route requests. A content workflow should allow authorized teams to review and update clinical information. Internal administrative features should be scoped separately according to the data involved." }] },
      { heading: "Practical use case", blocks: [{ kind: "paragraph", text: "A visitor searching for a specialty can open the relevant department page, review an approved doctor profile and contact the practice using the available booking or enquiry method." }] },
    ],
    faqs: [
      { question: "Can hospitals and individual doctors have different layouts?", answer: "Yes, their information requirements differ." },
      { question: "Can appointment requests connect to an existing system?", answer: "Review API access and workflow requirements first." },
      { question: "Who should approve medical content?", answer: "Authorized healthcare professionals should review clinical information." },
    ],
    ctas: [{ label: "Discuss Healthcare Website Requirements", href: "/get-a-quote", placement: "primary" }],
    relatedRoutes: ["/services/hospital-website-development", "/services/doctor-website-development"],
  },
  "/industries/real-estate-architecture": {
    route: "/industries/real-estate-architecture",
    category: "industry",
    mode: "update",
    h1: "Digital Solutions for Real Estate and Architecture",
    intro: ["Present property details clearly and help potential buyers move from browsing to a meaningful enquiry. We plan property websites, project showcases and CRM workflows for real estate businesses and architecture teams."],
    sections: [
      { heading: "Challenges in property marketing", blocks: [{ kind: "paragraph", text: "Buyers need understandable information about location, unit configuration, amenities, project progress and site visits. Sales teams need a consistent record of enquiries and availability. A website and internal workflow should support both needs without requiring duplicate data entry where integration is feasible." }] },
      { heading: "Solutions to consider", blocks: [{ kind: "paragraph", text: "Property listing pages, image galleries, project detail pages, enquiry and site-visit forms, interactive 3D presentations and real estate CRM workflows can be scoped according to the business. Display current and approved property information, and clearly distinguish concept imagery from completed developments." }] },
      { heading: "Practical use case", blocks: [{ kind: "paragraph", text: "A buyer explores a relevant project, checks available information and requests a visit. The sales team records the enquiry and plans follow-up according to the agreed workflow." }] },
    ],
    faqs: [
      { question: "Can we showcase architectural models?", answer: "Yes, subject to supplied assets and performance requirements." },
      { question: "Can the website link to CRM?", answer: "Integrations depend on the CRM and its APIs." },
      { question: "Can listings be updated?", answer: "A suitable listing administration workflow can be planned." },
    ],
    ctas: [{ label: "Discuss Your Property Website", href: "/get-a-quote", placement: "primary" }],
    relatedRoutes: ["/services/interactive-3d-webgl", "/products/real-estate-crm"],
  },
  "/industries/ecommerce-d2c": {
    route: "/industries/ecommerce-d2c",
    category: "industry",
    mode: "update",
    h1: "E-Commerce and D2C Digital Solutions",
    intro: ["Help customers understand products and navigate the buying journey with confidence. We develop storefront experiences and supporting integrations based on the catalog, fulfillment model and customer needs of the business."],
    sections: [
      { heading: "Common requirements", blocks: [{ kind: "paragraph", text: "Customers need useful product descriptions, variant information, images, delivery details and straightforward checkout or enquiry options. Operations teams need accurate inventory and order information; the website must match the systems managing those records." }] },
      { heading: "Solutions to consider", blocks: [{ kind: "paragraph", text: "Product catalogs, collection pages, filters, variant selection, checkout workflows, payment integration, order administration and technical SEO can be scoped around the selected commerce platform. A headless approach may be suitable when custom frontend requirements justify it." }] },
      { heading: "Practical use case", blocks: [{ kind: "paragraph", text: "A shopper filters a collection, compares product details and selects the appropriate variant. The store presents clear order or enquiry options, and the business processes the request using the agreed order workflow." }] },
    ],
    faqs: [
      { question: "Can a catalog work without direct checkout?", answer: "Yes, an enquiry-based experience may suit some businesses." },
      { question: "Can we connect an existing inventory platform?", answer: "Review available integration options." },
      { question: "Can product pages be prepared for search?", answer: "Yes, with accurate content, metadata and crawlable structure." },
    ],
    ctas: [{ label: "Plan Your E-Commerce Website", href: "/get-a-quote", placement: "primary" }],
    relatedRoutes: ["/services/ecommerce-platforms", "/services/performance-seo-audits"],
  },
  "/industries/saas-technology": {
    route: "/industries/saas-technology",
    category: "industry",
    mode: "update",
    h1: "Websites and Web Applications for SaaS Businesses",
    intro: ["Explain your software clearly, help prospects understand how it works and provide a path to request a demo or use the product. We develop marketing websites and application interfaces for technology businesses."],
    sections: [
      { heading: "Common requirements", blocks: [{ kind: "paragraph", text: "A SaaS business needs more than a polished homepage. Prospects need feature explanations, use cases and the next step to evaluate the product. Existing users need reliable sign-in, navigation, account actions and understandable application states." }] },
      { heading: "Solutions to consider", blocks: [{ kind: "paragraph", text: "Product websites, feature pages, demo enquiry flows, onboarding interfaces, authenticated dashboards, API-connected application views and documentation structures can be scoped separately or together. Performance work should focus on actual bottlenecks and meaningful user actions." }] },
      { heading: "Practical use case", blocks: [{ kind: "paragraph", text: "A prospect reads a use-case page, reviews a relevant feature and requests a demo. If a self-service trial is supported, the interface can guide them to the appropriate sign-up and onboarding flow." }] },
    ],
    faqs: [
      { question: "Can you develop only the marketing site?", answer: "Yes, or discuss application interfaces separately." },
      { question: "Can you connect our existing backend?", answer: "Review API contracts and authentication." },
      { question: "Can onboarding be improved?", answer: "We can review the steps and user feedback to identify changes." },
    ],
    ctas: [{ label: "Discuss Your SaaS Project", href: "/get-a-quote", placement: "primary" }],
    relatedRoutes: ["/services/nextjs-web-development", "/services/full-stack-apis"],
  },
  "/industries/fintech-banking": {
    route: "/industries/fintech-banking",
    category: "industry",
    mode: "update",
    h1: "Digital Interfaces for Fintech and Financial Services",
    intro: ["Develop clear, accessible interfaces for financial information and business workflows while accounting for the sensitivity of financial data. We scope website and application requirements with the client's technical and compliance teams."],
    sections: [
      { heading: "Common requirements", blocks: [{ kind: "paragraph", text: "Financial users need understandable navigation, accurate product information and clear explanations of actions. Internal teams may need controlled access to records, approvals and reporting. These requirements call for careful planning of permissions and data handling." }] },
      { heading: "Solutions to consider", blocks: [{ kind: "paragraph", text: "Public informational websites, enquiry flows, administrative dashboards, reporting screens and documented API integrations can be planned according to the project. Identity verification, payments, lending or transaction capabilities require separate review, approved providers and applicable compliance requirements." }] },
      { heading: "Practical use case", blocks: [{ kind: "paragraph", text: "An authorized operations user reviews a record, checks its status and follows an approved review workflow. Access and activity logging are defined by the client's policies and the system design." }] },
    ],
    faqs: [
      { question: "Can you build financial dashboards?", answer: "We can scope data visualization and access requirements." },
      { question: "Do you guarantee regulatory compliance?", answer: "No. Compliance requirements must be confirmed by qualified client specialists." },
      { question: "Can you integrate payment or identity providers?", answer: "Only after reviewing approved access, provider requirements and risk controls." },
    ],
    ctas: [{ label: "Discuss Your Financial Platform Requirements", href: "/get-a-quote", placement: "primary" }],
    relatedRoutes: ["/services/full-stack-apis", "/services/ui-ux-motion-design"],
  },
};

export const contentRoutes = Object.keys(pageContent);

export function getPageContent(pathname: string): PageContent | undefined {
  const route = (pathname.split(/[?#]/, 1)[0] ?? "").replace(/\/+$/, "") || "/";
  return Object.prototype.hasOwnProperty.call(pageContent, route) ? pageContent[route] : undefined;
}

