"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Home, BookOpen, Utensils, Info } from "lucide-react";

export default function Navigation() {
  const pathname = usePathname();

  // Automatically unregisters any leftover service worker from other projects running on port 3000
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        for (const registration of registrations) {
          registration.unregister().then((success) => {
            if (success) {
              console.log("Stale service worker unregistered successfully.");
              window.location.reload();
            }
          });
        }
      });
    }
  }, []);

  const navLinks = [
    { name: "Home", href: "/", icon: Home },
    { name: "Journal", href: "/journal", icon: BookOpen },
    { name: "Recipes", href: "/recipes", icon: Utensils },
    { name: "About", href: "/about", icon: Info },
  ];

  return (
    <>
      {/* Header for Desktop & Mobile */}
      <header className="sticky top-0 z-40 w-full bg-page-bg border-b border-border-hairline py-4 px-5 md:px-8">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          {/* Logo + Wordmark */}
          <Link href="/" className="flex items-center gap-2.5 select-none group">
            <div className="relative w-8 h-8 md:w-9 md:h-9 flex-shrink-0 bg-white border border-border-hairline rounded-full overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.015)] transition-transform duration-200 group-hover:scale-[1.02]">
              <Image
                src="/icons/icon.png"
                alt="Kala Kitchen Tales Logo"
                fill
                sizes="(max-width: 768px) 32px, 36px"
                priority
                className="object-contain"
              />
            </div>
            <span className="font-serif text-lg md:text-xl font-semibold tracking-tight text-primary-text">
              Kala Kitchen Tales
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = link.href === "/" 
                ? pathname === "/" 
                : pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-amber-accent ${
                    isActive ? "text-amber-accent font-semibold" : "text-secondary-text"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
 
      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface-card border-t border-border-hairline pb-safe-bottom shadow-[0_-2px_10px_rgba(0,0,0,0.015)]">
        <div className="flex justify-around items-center h-16 max-w-md mx-auto px-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = link.href === "/" 
              ? pathname === "/" 
              : pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                className="flex flex-col items-center justify-center flex-1 h-full py-2 select-none group"
              >
                <Icon
                  size={20}
                  className={`transition-colors duration-250 ${
                    isActive
                      ? "text-amber-accent stroke-[2.25px]"
                      : "text-secondary-text group-hover:text-primary-text stroke-[1.75px]"
                  }`}
                />
                <span
                  className={`text-[11px] font-medium tracking-wide mt-1 transition-colors duration-250 ${
                    isActive ? "text-amber-accent font-semibold" : "text-secondary-text"
                  }`}
                >
                  {link.name}
                </span >
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
