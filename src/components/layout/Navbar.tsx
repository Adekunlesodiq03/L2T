import Link from "next/link";
import { Building2, User, Search } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm">
              <Building2 size={20} strokeWidth={2.5} />
            </div>
            <span className="text-xl font-bold tracking-tight">L2T Connect</span>
          </Link>
          <div className="hidden md:block">
            <div className="flex items-center space-x-4">
              <Link
                href="/landlord"
                className="text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
              >
                For Landlords
              </Link>
              <Link
                href="/tenant"
                className="text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
              >
                For Tenants
              </Link>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/tenant"
            className="hidden items-center justify-center rounded-full p-2 text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--foreground)] sm:flex"
            aria-label="Search properties"
          >
            <Search size={20} />
          </Link>
          <Link
            href="/login"
            className="flex items-center justify-center rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium transition-colors hover:bg-[var(--muted)]"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="flex items-center justify-center rounded-full bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] shadow-sm transition-colors hover:bg-[var(--primary)]/90"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}
