"use client";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ className = "" }) {
    const toggle = () => {
        const dark = document.documentElement.classList.toggle("dark");
        try {
            localStorage.setItem("theme", dark ? "dark" : "light");
        } catch {
            // Storage can be blocked (e.g. private browsing); the toggle still works for this visit.
        }
    };

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label="Switch between light and dark mode"
            title="Switch between light and dark mode"
            className={`p-2 rounded-lg text-crimson hover:text-maroon hover:bg-orange-100 transition-colors duration-300 cursor-pointer ${className}`}
        >
            <Moon className="w-5 h-5 dark:hidden" />
            <Sun className="w-5 h-5 hidden dark:block" />
        </button>
    );
}
