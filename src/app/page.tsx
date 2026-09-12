import Link from "next/link";
import { ArrowRight, Key, ShieldCheck, WalletCards } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center">
      <section className="w-full px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <div className="inline-flex animate-fade-in items-center rounded-full border border-[var(--border)] bg-[var(--muted)] px-3 py-1 text-sm font-medium text-[var(--muted-foreground)] mb-8">
            <span className="flex h-2 w-2 rounded-full bg-[var(--primary)] mr-2"></span>
            Early preview
          </div>
          <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-6xl lg:text-7xl">
            Where great <span className="text-[var(--primary)]">Landlords</span> meet perfect <span className="text-[var(--primary)]">Tenants</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[var(--muted-foreground)]">
            List a property or browse current listings. Leases, screening, and payments are not live yet.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/register"
              className="flex items-center justify-center rounded-full bg-[var(--foreground)] px-8 py-3.5 text-sm font-semibold text-[var(--background)] shadow-sm hover:bg-[var(--foreground)]/90 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Create an account <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/tenant"
              className="text-sm font-semibold leading-6 text-[var(--foreground)] transition-colors hover:text-[var(--primary)]"
            >
              Browse listings <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full bg-[var(--muted)]/50 px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-[var(--foreground)]">What works today</h2>
            <p className="mt-4 text-lg text-[var(--muted-foreground)]">
              Core listing flow only. Everything else is planned.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {[
                {
                  name: "Listings",
                  description: "Landlords can publish a property. Tenants can browse published listings.",
                  icon: ShieldCheck,
                },
                {
                  name: "Accounts",
                  description: "Email signup as tenant or landlord. Role cannot be escalated to admin from the form.",
                  icon: Key,
                },
                {
                  name: "Payments and leases",
                  description: "Not available yet. Do not enter payment details anywhere in this preview.",
                  icon: WalletCards,
                },
              ].map((feature) => (
                <div key={feature.name} className="flex flex-col bg-[var(--card)] p-8 rounded-3xl shadow-sm border border-[var(--border)] transition-transform hover:-translate-y-1">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-[var(--foreground)] mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                      <feature.icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    {feature.name}
                  </dt>
                  <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-[var(--muted-foreground)]">
                    <p className="flex-auto">{feature.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
