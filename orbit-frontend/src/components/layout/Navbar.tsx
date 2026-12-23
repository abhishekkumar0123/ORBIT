import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import "./Navbar.css";

export interface NavbarProps {
  isAuthenticated?: boolean;
  username?: string;
  onLogout?: () => void;
}

export function Navbar({ isAuthenticated = false, username, onLogout }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home", current: false },
    { href: "/explore", label: "Explore", current: false },
    { href: "/creators", label: "Creators", current: false },
    { href: "/collections", label: "Collections", current: false },
  ];

  const authNavItems = [
    { href: "/", label: "Home", current: false },
    { href: "/explore", label: "Explore", current: false },
    { href: "/creator-profile", label: "Profile", current: false },
    { href: "/logout", label: "Logout", current: false },
  ];

  const navLinks = isAuthenticated ? authNavItems : navItems;

  return (
    <nav className="navbar bg-background border-b border-border fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between flex-wrap gap-4">
        {/* Logo/Title */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
            <svg
              className="w-5 h-5 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 7v6l4 2-4 2v-6l-4-2 4-2zm0 4v6l6 3-6 3v-6l-6-3 6-3z" />
            </svg>
          </div>
          <h1 className="text-xl font-semibold tracking-tight">ORBIT</h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className={
                item.current
                  ? "text-primary font-medium"
                  : "text-neutral-charcoal hover:text-primary transition-colors"
              }
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-md hover:bg-neutral-warm-slate transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mobile-menu fixed inset-y-left right-0 top-0 w-64 bg-background border-l border-border shadow-lg flex flex-col items-center py-8 gap-6">
            <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute right-4 top-4 p-2 rounded-md hover:bg-neutral-warm-slate transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
            <Link href="/" className="w-full text-left py-3 px-4 rounded-md hover:bg-neutral-warm-slate transition-colors">
              Home
            </Link>
            <Link href="/explore" className="w-full text-left py-3 px-4 rounded-md hover:bg-neutral-warm-slate transition-colors">
              Explore
            </Link>
            <Link href="/creators" className="w-full text-left py-3 px-4 rounded-md hover:bg-neutral-warm-slate transition-colors">
              Creators
            </Link>
            {isAuthenticated && (
              <div className="mt-8 pt-8 border-t border-border w-full">
                {username ? (
                  <div className="text-sm text-neutral-muted mb-4">
                    Welcome, {username}
                  </div>
                ) : null}
                <button
                  onClick={onLogout}
                  className="w-full text-left py-3 px-4 rounded-md text-error hover:bg-state-error/10 transition-colors"
                >
                  Logout
                </button>
              </div>
            )}
            {!isAuthenticated && (
              <div className="mt-8 pt-8 border-t border-border w-full">
                <Link href="/login" className="w-full text-left py-3 px-4 rounded-md hover:bg-neutral-warm-slate transition-colors">
                  Login
                </Link>
                <Link href="/register" className="w-full text-left py-3 px-4 rounded-md bg-primary text-white hover:bg-primary-hover transition-colors">
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
