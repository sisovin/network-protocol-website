"use client";

import * as React from "react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface MobileNavProps {
  navItems?: Array<{ title: string; href: string }>;
}

export default function MobileNav({
  navItems = [
    { title: "Protocols", href: "/protocols" },
    { title: "Diagram", href: "/diagram" },
    { title: "Use Cases", href: "/use-cases" },
    { title: "Glossary", href: "/glossary" },
    { title: "About", href: "/about" },
  ],
}: MobileNavProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="bg-background w-[300px] p-0">
        <div className="flex flex-col h-full">
          <div className="px-6 py-6 border-b">
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-xl"
              onClick={() => setOpen(false)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              Network Protocols
            </Link>
          </div>
          <nav className="flex-1 px-6 py-4">
            <ul className="space-y-4">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-2 text-lg hover:text-primary transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="px-6 py-6 border-t">
            <div className="flex flex-col space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => setOpen(false)}
              >
                Sign In
              </Button>
              <Button
                className="w-full justify-start"
                onClick={() => setOpen(false)}
              >
                Sign Up
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
