import { CheckCircle2, Home } from "lucide-react";
import Link from "next/link";

export default function PaymentSuccess() {
  return (
    <div className="min-h-screen bg-[var(--background)] flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100 mb-8">
          <CheckCircle2 className="h-12 w-12 text-green-600" />
        </div>
        <h2 className="text-3xl font-extrabold text-[var(--foreground)] tracking-tight">Payment Successful!</h2>
        <p className="mt-4 text-lg text-[var(--muted-foreground)]">
          Thank you. Your mock rent payment of <strong>$3,200.00</strong> was processed successfully.
        </p>
        
        <div className="mt-10 bg-[var(--card)] rounded-2xl p-6 shadow-sm border border-[var(--border)] text-left">
          <h3 className="text-sm font-semibold text-[var(--foreground)] mb-4 border-b border-[var(--border)] pb-2 flex items-center">
            <Home className="w-4 h-4 mr-2" />
            Transaction Details
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[var(--muted-foreground)]">Date</span>
              <span className="font-medium text-[var(--foreground)]">March 26, 2026</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted-foreground)]">Property</span>
              <span className="font-medium text-[var(--foreground)]">Luxury Downtown Loft</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted-foreground)]">Payment Method</span>
              <span className="font-medium text-[var(--foreground)]">VISA •••• 4242</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--muted-foreground)]">Confirmation #</span>
              <span className="font-medium text-[var(--foreground)] text-xs font-mono">TRX-857392-MOCK</span>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <Link
            href="/tenant/leases/dashboard"
            className="flex w-full justify-center rounded-xl bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-[var(--primary-foreground)] shadow-sm hover:bg-[var(--primary)]/90 transition-all focus-visible:outline focus-visible:outline-2"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
