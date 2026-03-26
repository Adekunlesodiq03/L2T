import {
  Search,
  Filter,
  MapPin,
  BedDouble,
  Bath,
  Maximize
} from "lucide-react";
import Link from "next/link";
import { createClient } from "@/utils/supabase/server";

export default async function TenantSearch() {
  const supabase = await createClient();
  const { data: properties } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false });

  const totalProperties = properties?.length || 0;

  return (
    <div className="min-h-screen bg-[var(--background)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Search Header */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">Find Your Next Home</h1>
            <p className="mt-1 text-sm text-[var(--muted-foreground)]">{totalProperties} verified properties available in your area.</p>
          </div>
          
          <div className="flex flex-1 items-center gap-4 md:max-w-xl">
            <div className="relative flex-1">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="h-5 w-5 text-[var(--muted-foreground)]" aria-hidden="true" />
              </div>
              <input
                type="text"
                className="block w-full rounded-full border-0 py-3 pl-10 pr-4 text-[var(--foreground)] ring-1 ring-inset ring-[var(--border)] bg-[var(--card)] placeholder:text-[var(--muted-foreground)] focus:ring-2 focus:ring-inset focus:ring-[var(--primary)] sm:text-sm sm:leading-6"
                placeholder="Search by city, neighborhood, or zip code"
              />
            </div>
            <button className="flex items-center justify-center rounded-full bg-[var(--muted)] p-3 text-[var(--foreground)] transition-colors hover:bg-[var(--border)]">
              <Filter className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mb-8 flex flex-wrap gap-2">
          {['Any Price', 'Beds & Baths', 'Pet Friendly', 'In-unit Washer/Dryer'].map((filter) => (
            <button key={filter} className="rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-1.5 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors">
              {filter}
            </button>
          ))}
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {properties?.map((property) => (
            <Link key={property.id} href={`/tenant/properties/${property.id}`} className="group flex flex-col overflow-hidden rounded-2xl bg-[var(--card)] shadow-sm border border-[var(--border)] transition-all hover:-translate-y-1 hover:shadow-lg">
              <div className="aspect-[4/3] w-full bg-slate-200 relative">
                <div className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-black backdrop-blur-sm shadow-sm">
                  Verified
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-[var(--foreground)]">${property.price}<span className="text-sm font-normal text-[var(--muted-foreground)]">/mo</span></h3>
                </div>
                <p className="mt-2 text-base font-medium leading-6 text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors">{property.title}</p>
                <div className="mt-2 flex items-center text-sm text-[var(--muted-foreground)]">
                  <MapPin className="mr-1 h-4 w-4 flex-none" />
                  <span className="truncate">{property.address}, {property.city}</span>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4 text-sm text-[var(--muted-foreground)]">
                  <div className="flex items-center gap-1">
                    <BedDouble className="h-4 w-4" />
                    <span>{property.beds} <span className="hidden sm:inline">Beds</span></span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath className="h-4 w-4" />
                    <span>{property.baths} <span className="hidden sm:inline">Baths</span></span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Maximize className="h-4 w-4" />
                    <span>{property.sqft} <span className="hidden sm:inline">sqft</span></span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {totalProperties === 0 && (
          <div className="py-12 text-center text-[var(--muted-foreground)]">
            <Search className="mx-auto h-12 w-12 text-[var(--border)] mb-4" />
            <p>No properties found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
