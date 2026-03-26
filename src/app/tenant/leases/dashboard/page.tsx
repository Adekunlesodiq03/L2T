import { CreditCard, FileText, Home, MoreVertical, WalletCards } from "lucide-react";
import Link from "next/link";

export default function TenantLeaseDashboard() {
  return (
    <div className="min-h-screen bg-[var(--background)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)] mb-8">My Home</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Active Lease Card */}
          <div className="md:col-span-2 overflow-hidden rounded-3xl bg-[var(--card)] shadow-sm border border-[var(--border)] relative">
            <div className="h-32 bg-[var(--primary)]/10 w-full relative">
              <div className="absolute top-4 right-4 rounded-full bg-green-100 text-green-700 px-3 py-1 text-xs font-semibold shadow-sm flex items-center border border-green-200">
                Active Lease
              </div>
            </div>
            <div className="px-8 pb-8">
              <div className="-mt-12 mb-4 bg-white p-2 rounded-2xl w-fit border border-slate-100 shadow-sm">
                <div className="flex justify-center items-center h-16 w-16 bg-slate-100 rounded-xl">
                  <Home className="h-8 w-8 text-slate-500" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-[var(--foreground)]">Luxury Downtown Loft</h2>
              <p className="text-[var(--muted-foreground)]">456 Market St, San Francisco, CA</p>
              
              <div className="mt-8 grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-[var(--muted-foreground)]">Lease Starts</p>
                  <p className="font-medium mt-1">April 1, 2026</p>
                </div>
                <div>
                  <p className="text-sm text-[var(--muted-foreground)]">Lease Ends</p>
                  <p className="font-medium mt-1">March 31, 2027</p>
                </div>
                <div>
                  <p className="text-sm text-[var(--muted-foreground)]">Monthly Rent</p>
                  <p className="font-medium mt-1">$3,200.00</p>
                </div>
                <div>
                  <p className="text-sm text-[var(--muted-foreground)]">Documents</p>
                  <Link href="#" className="font-medium mt-1 text-[var(--primary)] hover:underline flex items-center">
                    <FileText className="h-4 w-4 mr-1" /> Lease_Agreement.pdf
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Card */}
          <div className="overflow-hidden rounded-3xl bg-[var(--card)] shadow-sm border border-[var(--border)] p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-[var(--foreground)]">Next Payment</h3>
              <p className="mt-1 text-[var(--muted-foreground)] text-sm">Due April 1st, 2026</p>
              <div className="mt-6">
                <span className="text-4xl font-bold text-[var(--foreground)]">$3,200</span>
                <span className="text-[var(--muted-foreground)]">.00</span>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl border border-[var(--border)] bg-[var(--muted)]/50">
                <div className="flex items-center gap-3">
                  <div className="bg-slate-800 text-white rounded p-1 text-xs font-bold leading-none">VISA</div>
                  <div className="text-sm font-medium">•••• 4242</div>
                </div>
                <MoreVertical className="h-4 w-4 text-[var(--muted-foreground)] cursor-pointer" />
              </div>

              <Link
                href="/tenant/payments/success"
                className="flex w-full items-center justify-center rounded-xl bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-[var(--primary-foreground)] shadow-sm hover:bg-[var(--primary)]/90 transition-colors"
              >
                <WalletCards className="mr-2 h-4 w-4" /> Pay Rent
              </Link>
            </div>
          </div>
        </div>

        {/* Payment History */}
        <div className="overflow-hidden rounded-3xl bg-[var(--card)] shadow-sm border border-[var(--border)]">
          <div className="px-8 py-6 border-b border-[var(--border)] flex justify-between items-center">
            <h3 className="text-lg font-semibold text-[var(--foreground)]">Payment History</h3>
            <button className="text-sm font-medium text-[var(--primary)]">View All</button>
          </div>
          <div className="divide-y divide-[var(--border)] px-8">
            <div className="py-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 flex items-center justify-center rounded-full bg-green-100 text-green-600">
                  <CreditCard className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--foreground)]">Security Deposit</p>
                  <p className="text-xs text-[var(--muted-foreground)]">March 26, 2026</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-[var(--foreground)]">$3,200.00</p>
                <p className="text-xs text-green-600 font-medium">Completed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
