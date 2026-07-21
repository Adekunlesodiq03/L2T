import {
  Home,
  PlusCircle,
  TrendingUp,
  Users,
  AlertCircle,
  CheckCircle2,
  Clock,
  LogOut
} from "lucide-react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function LandlordDashboard() {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData?.user) {
    redirect('/login');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', authData.user.id)
    .single();

  if (profile?.role !== 'LANDLORD') {
    return (
      <div className="flex h-screen items-center justify-center flex-col text-center">
        <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
        <h2 className="text-2xl font-bold">Access Denied</h2>
        <p className="text-[var(--muted-foreground)] mb-6">You must be a landlord to view this page.</p>
        <Link href="/" className="px-4 py-2 bg-[var(--primary)] text-white rounded-md">Go Home</Link>
      </div>
    );
  }

  // Fetch properties belonging to the landlord
  const { data: properties } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false });

  const totalProperties = properties?.length || 0;
  
  // Real data could replace these
  const stats = [
    { name: "Total Properties", value: totalProperties.toString(), icon: Home, trend: "Live data" },
    { name: "Active Leases", value: "0", icon: Users, trend: "Pending feature implementation" },
    { name: "Monthly Revenue", value: "$0.00", icon: TrendingUp, trend: "Pending feature implementation" },
  ];

  const recentActivity = [
    { id: 1, type: "system", content: "Welcome to L2T Connect!", date: "Just now", icon: CheckCircle2, iconColor: "text-green-500" },
  ];

  return (
    <div className="min-h-screen bg-[var(--background)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">Landlord Dashboard</h1>
            <p className="mt-1 text-sm text-[var(--muted-foreground)]">Welcome back, {profile?.email || 'Landlord'}</p>
          </div>
          <div className="flex gap-4">
            <Link
              href="/landlord/properties/new"
              className="inline-flex items-center justify-center rounded-xl bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] shadow-sm transition-colors hover:bg-[var(--primary)]/90"
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Property
            </Link>
            <form action="/auth/signout" method="POST" className="inline-flex">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-xl bg-red-50 text-red-600 px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-red-100"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </button>
            </form>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-8">
          {stats.map((stat) => (
            <div key={stat.name} className="relative overflow-hidden rounded-2xl bg-[var(--card)] px-6 py-8 shadow-sm border border-[var(--border)] transition-all hover:shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="truncate text-sm font-medium text-[var(--muted-foreground)]">{stat.name}</p>
                  <p className="mt-2 text-3xl font-semibold tracking-tight text-[var(--foreground)]">{stat.value}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-[var(--muted-foreground)]">
                <TrendingUp className="mr-1 h-4 w-4 text-[var(--primary)]" />
                <span>{stat.trend}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Properties List */}
          <div className="lg:col-span-2 overflow-hidden rounded-2xl bg-[var(--card)] shadow-sm border border-[var(--border)]">
            <div className="border-b border-[var(--border)] px-6 py-5">
              <h3 className="text-base font-semibold leading-6 text-[var(--foreground)]">Your Properties</h3>
            </div>
            {totalProperties === 0 ? (
              <div className="px-6 py-12 text-center text-[var(--muted-foreground)]">
                <Home className="mx-auto h-12 w-12 text-[var(--border)] mb-4" />
                <p>No properties found.</p>
                <Link href="/landlord/properties/new" className="text-[var(--primary)] hover:underline mt-2 inline-block">Add your first property</Link>
              </div>
            ) : (
              <ul className="divide-y divide-[var(--border)]">
                {properties?.map((property) => (
                  <li key={property.id} className="flex items-center justify-between gap-x-6 px-6 py-5 hover:bg-[var(--muted)]/50 transition-colors cursor-pointer">
                    <div className="flex min-w-0 gap-x-4">
                      <div className="h-12 w-12 flex-none rounded-lg bg-[var(--muted)] border border-[var(--border)] flex items-center justify-center">
                        <Home className="h-6 w-6 text-[var(--muted-foreground)]" />
                      </div>
                      <div className="min-w-0 flex-auto">
                        <p className="text-sm font-semibold leading-6 text-[var(--foreground)]">{property.title}</p>
                        <p className="mt-1 truncate text-xs leading-5 text-[var(--muted-foreground)]">{property.address}, {property.city}, {property.state}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <p className="text-sm leading-6 text-[var(--foreground)]">${property.price}/mo</p>
                      <p className="mt-1 flex gap-2 text-xs leading-5 text-[var(--muted-foreground)]">
                        <span>{property.beds} Bed</span> • <span>{property.baths} Bath</span>
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <div className="border-t border-[var(--border)] px-6 py-4">
              <Link href="/landlord/properties/new" className="text-sm font-medium text-[var(--primary)] hover:text-[var(--primary)]/80">Add more properties →</Link>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="overflow-hidden rounded-2xl bg-[var(--card)] shadow-sm border border-[var(--border)] h-fit">
            <div className="border-b border-[var(--border)] px-6 py-5">
              <h3 className="text-base font-semibold leading-6 text-[var(--foreground)]">Recent Activity</h3>
            </div>
            <ul className="divide-y divide-[var(--border)] p-6">
              {recentActivity.map((activity) => (
                <li key={activity.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-start gap-x-3">
                    <activity.icon className={`mt-0.5 h-5 w-5 flex-none ${activity.iconColor}`} aria-hidden="true" />
                    <div className="flex-auto">
                      <p className="text-sm leading-6 text-[var(--foreground)]">{activity.content}</p>
                      <p className="mt-1 text-xs leading-5 text-[var(--muted-foreground)]">{activity.date}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

