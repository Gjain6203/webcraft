"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

const serviceCategories = [
  {
    title: "Websites & Experiences",
    items: [
      { label: "Custom Website Development", href: "/services/custom-website-development" },
      { label: "Next.js Development", href: "/services/nextjs-web-development" },
      { label: "3D Websites", href: "/services/interactive-3d-webgl" },
      { label: "UI/UX & Motion Design", href: "/services/ui-ux-motion-design" },
      { label: "E-Commerce Development", href: "/services/ecommerce-platforms" },
    ],
  },
  {
    title: "Software Solutions",
    items: [
      { label: "School CRM", href: "/services/school-crm-software" },
      { label: "Task Management Software", href: "/services/task-management-software" },
      { label: "Transport & Logistics Software", href: "/services/transport-saas-platform" },
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
      { label: "Full-Stack APIs", href: "/services/full-stack-apis" },
    ],
  },
  {
    title: "Digital Growth",
    items: [
      { label: "Technical SEO & Audits", href: "/services/performance-seo-audits" },
      { label: "Hospital Website", href: "/services/hospital-website-development" },
      { label: "Doctor Website", href: "/services/doctor-website-development" },
    ],
  },
];

const topLinks = [
  { label: "Home", href: "/" },
  { label: "Industries", href: "/industries" },
  { label: "Our Work", href: "/portfolio" },
  { label: "Products", href: "/products" },
  { label: "Insights", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#243044] bg-[#060B16]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9D24] rounded-lg">
          <Image
            src="/logo.jpg"
            alt="Webcraft05"
            width={48}
            height={48}
            className="h-11 w-11 object-contain mix-blend-lighten"
            priority
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#F8FAFC]">
            Webcraft<span className="text-[#FF9D24]">05</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          <Link
            href="/"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              pathname === "/"
                ? "bg-[#101827] text-[#38BDF8]"
                : "text-[#A1ADBE] hover:text-[#F8FAFC]"
            }`}
          >
            Home
          </Link>

          {/* Services Mega Menu Trigger */}
          <div
            ref={megaRef}
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMegaOpen((prev) => !prev)}
              aria-expanded={megaOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                pathname.startsWith("/services")
                  ? "bg-[#101827] text-[#38BDF8]"
                  : "text-[#A1ADBE] hover:text-[#F8FAFC]"
              }`}
            >
              Services
              <ChevronDown className={`h-4 w-4 transition-transform ${megaOpen ? "rotate-180" : ""}`} />
            </button>

            {megaOpen && (
              <div className="absolute left-1/2 top-full z-50 w-[680px] -translate-x-1/2 pt-2">
                <div className="grid grid-cols-3 gap-6 rounded-2xl border border-[#243044] bg-[#101827] p-6 shadow-2xl">
                  {serviceCategories.map((cat) => (
                    <div key={cat.title}>
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#FF9D24]">
                        {cat.title}
                      </p>
                      <ul className="space-y-2">
                        {cat.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setMegaOpen(false)}
                              className="block rounded-md px-2 py-1 text-sm text-[#A1ADBE] transition-colors hover:bg-[#060B16] hover:text-[#F8FAFC]"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div className="col-span-3 flex items-center justify-between border-t border-[#243044] pt-4">
                    <span className="text-xs text-[#A1ADBE]">
                      Explore all 13 specialized web, 3D, CRM &amp; app services
                    </span>
                    <Link
                      href="/services"
                      onClick={() => setMegaOpen(false)}
                      className="text-xs font-semibold text-[#38BDF8] hover:underline"
                    >
                      View All Services →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {topLinks.slice(1).map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#101827] text-[#38BDF8]"
                    : "text-[#A1ADBE] hover:text-[#F8FAFC]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center lg:flex">
          <Link
            href="/get-a-quote"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF9D24] px-5 py-2.5 text-sm font-semibold text-[#111827] transition-all hover:bg-[#ffb04d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 text-[#F8FAFC] hover:bg-[#101827] lg:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="max-h-[85vh] overflow-y-auto border-t border-[#243044] bg-[#060B16] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            <Link
              href="/"
              className="rounded-lg px-3 py-3 text-sm font-medium text-[#F8FAFC] hover:bg-[#101827]"
            >
              Home
            </Link>

            <button
              type="button"
              onClick={() => setMobileServicesOpen((p) => !p)}
              aria-expanded={mobileServicesOpen}
              className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm font-medium text-[#F8FAFC] hover:bg-[#101827]"
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  mobileServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {mobileServicesOpen && (
              <div className="ml-3 space-y-3 border-l border-[#243044] pl-3 py-2">
                {serviceCategories.map((cat) => (
                  <div key={cat.title}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FF9D24]">
                      {cat.title}
                    </p>
                    <ul className="mt-1 space-y-1">
                      {cat.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="block py-1.5 text-sm text-[#A1ADBE] hover:text-[#F8FAFC]"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {topLinks.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-3 text-sm font-medium text-[#A1ADBE] hover:bg-[#101827] hover:text-[#F8FAFC]"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-3 border-t border-[#243044] pt-3">
              <Link
                href="/get-a-quote"
                className="block rounded-xl bg-[#FF9D24] px-4 py-3 text-center text-sm font-semibold text-[#111827]"
              >
                Start a Project
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
