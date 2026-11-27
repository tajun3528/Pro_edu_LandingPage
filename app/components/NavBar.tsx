import { useState } from "react";
import { Link } from "react-router";
import Button from "./Button";

const links = [
  { href: "#home", label: "Home" },
  { href: "#courses", label: "Courses" },
  { href: "#deals", label: "Deals" },
  { href: "#about", label: "About" },
  { href: "#success", label: "Success" },
  { href: "register", label: "Register" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="container-x flex items-center justify-between py-4">
        <Link to="/" className="text-xl font-bold text-ink">
          Pro Edu
        </Link>

        <nav className="hidden gap-8 text-sm lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-gray-600 hover:text-brand">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button size="sm" className="hidden md:inline-block">
            Register
          </Button>
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="rounded p-2 hover:bg-gray-100 lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-gray-100 bg-white lg:hidden">
          <div className="container-x flex flex-col gap-4 py-4 text-sm">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-gray-600 hover:text-brand"
              >
                {l.label}
              </a>
            ))}
            <Button size="sm" className="w-fit md:hidden">
              Register
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}