import { FileText, CheckCircle2, User, Building2 } from "lucide-react";
import Link from "next/link";

export default function MockLeaseApplication() {
  return (
    <div className="min-h-screen bg-[var(--background)] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl bg-[var(--card)] p-8 sm:p-12 rounded-3xl shadow-sm border border-[var(--border)]">
        <div className="text-center mb-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--primary)]/10">
            <FileText className="h-8 w-8 text-[var(--primary)]" />
          </div>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-[var(--foreground)]">Lease Application</h1>
          <p className="mt-2 text-sm text-[var(--muted-foreground)]">Complete the mock application to sign your lease.</p>
        </div>

        <div className="space-y-8">
          <div className="rounded-2xl border border-[var(--border)] p-6 bg-[var(--muted)]/30">
            <h3 className="font-semibold text-lg flex items-center gap-2 mb-4">
              <CheckCircle2 className="text-green-500 h-5 w-5" />
              Pre-approved Profile
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="block text-[var(--muted-foreground)]">Applicant</span>
                <span className="font-medium text-[var(--foreground)]">John Doe</span>
              </div>
              <div>
                <span className="block text-[var(--muted-foreground)]">Credit Score</span>
                <span className="font-medium text-green-600">Excellent (750+)</span>
              </div>
              <div>
                <span className="block text-[var(--muted-foreground)]">Background Check</span>
                <span className="font-medium text-green-600">Cleared</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold border-b border-[var(--border)] pb-2">E-Sign Lease Agreement</h3>
            <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
              By typing your full name below, you agree to the terms of the Standard Residential Lease Agreement as mocked in this trial application. You understand that this is a simulated contract and no real funds will be transferred.
            </p>
            <div>
              <label htmlFor="signature" className="block text-sm font-medium text-[var(--foreground)]">Electronic Signature</label>
              <input type="text" id="signature" className="mt-2 block w-full rounded-md border-0 py-2.5 px-3 text-[var(--foreground)] bg-[var(--background)] ring-1 ring-inset ring-[var(--border)] focus:ring-2 focus:ring-[var(--primary)] sm:text-sm font-serif" placeholder="Type your full legal name" />
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--border)]">
            <Link
              href="/tenant/leases/dashboard"
              className="flex w-full justify-center rounded-xl bg-[var(--foreground)] px-4 py-3.5 text-sm font-semibold text-[var(--background)] shadow-sm hover:bg-[var(--foreground)]/90 transition-all focus-visible:outline focus-visible:outline-2"
            >
              Sign & Proceed to Payment Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
