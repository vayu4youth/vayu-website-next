"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Users, BookOpen, Home, Calendar, Library } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    const navItems = [
        { name: "Home",   path: "/",       icon: Home },
        { name: "About",  path: "/about",  icon: BookOpen },
        { name: "Team",   path: "/team",   icon: Users },
        { name: "Events", path: "/events", icon: Calendar },
        { name: "Publications", path: "/publications", icon: Library },
    ];

    // Highlight a section's link on its sub-pages too (e.g. an article inside Publications).
    const isActive = (path) => (path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`));

    return (
        <nav className="fixed top-0 w-full z-50 bg-orange-50 border-b border-orange-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex items-center justify-between">

                    <Link href="/" className="flex items-center gap-3 group">
                        <img src="/logos/APSA_logo.png" alt="APSA Logo" className="w-12 h-12 object-contain" />
                        <img src="/logos/VAYU_logo.png" alt="VAYU Logo" className="w-12 h-12 object-contain rounded-full" />
                        <span className="inline-block text-2xl font-bold text-crimson dark:text-[#f7a63b] drop-shadow-sm font-['Playfair_Display'] tracking-widest">
              VAYU
            </span>
                    </Link>

                    <div className="hidden lg:flex items-center gap-4 xl:gap-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.path}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                                    isActive(item.path)
                                        ? "bg-orange-100 text-ember shadow-sm"
                                        : "text-crimson hover:text-maroon hover:bg-orange-50"
                                }`}
                            >
                                <item.icon className="w-4 h-4" />
                                <span className="font-semibold font-['Playfair_Display']">{item.name}</span>
                            </Link>
                        ))}
                        <ThemeToggle />
                    </div>

                    <div className="flex items-center gap-2 lg:hidden">
                        <ThemeToggle />
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="text-orange-600 p-2"
                        >
                            <div className="space-y-1.5">
                                <span className="block w-6 h-0.5 bg-orange-600"></span>
                                <span className="block w-6 h-0.5 bg-orange-600"></span>
                                <span className="block w-6 h-0.5 bg-orange-600"></span>
                            </div>
                        </button>
                    </div>
                </div>

                {mobileMenuOpen && (
                    <div className="lg:hidden mt-4 pb-4 space-y-2">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.path}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-all ${
                                    isActive(item.path)
                                        ? "bg-orange-100 text-ember"
                                        : "text-crimson hover:text-maroon hover:bg-orange-50"
                                }`}
                            >
                                <item.icon className="w-4 h-4" />
                                <span className="font-semibold font-['Playfair_Display']">{item.name}</span>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
}