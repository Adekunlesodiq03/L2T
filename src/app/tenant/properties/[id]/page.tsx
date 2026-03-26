import { createClient } from "@/utils/supabase/server";
import { ArrowLeft, MapPin, BedDouble, Bath, Maximize, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function PropertyDetail({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: property, error } = await supabase
    .from('properties')
    .select('*')
    .eq('id', params.id)
    .single();

  if (error || !property) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[var(--background)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/tenant" className="inline-flex items-center text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Search
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="aspect-video w-full rounded-3xl bg-slate-200 border border-[var(--border)] relative overflow-hidden flex items-center justify-center">
              <span className="text-slate-400 font-medium text-lg">Property Image Placeholder</span>
              <div className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-black backdrop-blur-sm shadow-sm flex items-center">
                <ShieldCheck className="w-3 h-3 mr-1 text-green-600" />
                Verified Listing
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-4xl font-bold tracking-tight text-[var(--foreground)]">{property.title}</h1>
                  <p className="mt-2 text-lg text-[var(--muted-foreground)] flex items-center">
                    <MapPin className="mr-1 h-5 w-5" />
                    {property.address}, {property.city}, {property.state} {property.zip}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-6 border-y border-[var(--border)] py-6">
                <div className="flex items-center gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                    <BedDouble className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-[var(--foreground)]">{property.beds}</p>
                    <p className="text-sm text-[var(--muted-foreground)]">Bedrooms</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                    <Bath className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-[var(--foreground)]">{property.baths}</p>
                    <p className="text-sm text-[var(--muted-foreground)]">Bathrooms</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
                    <Maximize className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-[var(--foreground)]">{property.sqft}</p>
                    <p className="text-sm text-[var(--muted-foreground)]">Square Feet</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h2 className="text-xl font-bold text-[var(--foreground)]">About this home</h2>
                <p className="mt-4 text-[var(--muted-foreground)] leading-relaxed">
                  {property.description || "No description provided for this property."}
                </p>
              </div>

              <div className="mt-8">
                <h2 className="text-xl font-bold text-[var(--foreground)]">Details & Amenities</h2>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <li className="flex items-center text-[var(--muted-foreground)]">
                    <CheckCircle2 className="mr-2 h-5 w-5 text-green-500" />
                    Security Score: {property.security_score}/100
                  </li>
                  <li className="flex items-center text-[var(--muted-foreground)]">
                    <CheckCircle2 className={`mr-2 h-5 w-5 ${property.is_pet_friendly ? 'text-green-500' : 'text-slate-300'}`} />
                    Pet Friendly: {property.is_pet_friendly ? 'Yes' : 'No'}
                  </li>
                  <li className="flex items-center text-[var(--muted-foreground)]">
                    <CheckCircle2 className="mr-2 h-5 w-5 text-green-500" />
                    In-unit Washer/Dryer
                  </li>
                  <li className="flex items-center text-[var(--muted-foreground)]">
                    <CheckCircle2 className="mr-2 h-5 w-5 text-green-500" />
                    Central Air Conditioning
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-3xl bg-[var(--card)] p-8 shadow-sm border border-[var(--border)]">
              <h2 className="text-3xl font-bold text-[var(--foreground)]">${property.price}<span className="text-lg font-normal text-[var(--muted-foreground)]">/mo</span></h2>
              <p className="mt-2 text-sm text-[var(--muted-foreground)]">Available Now • 12 Month Lease</p>
              
              <div className="mt-6 space-y-4">
                <div className="flex justify-between text-sm text-[var(--muted-foreground)]">
                  <span>Security Deposit</span>
                  <span className="font-semibold text-[var(--foreground)]">${property.price}</span>
                </div>
                <div className="flex justify-between text-sm text-[var(--muted-foreground)]">
                  <span>Application Fee</span>
                  <span className="font-semibold text-[var(--foreground)]">$50</span>
                </div>
                <div className="border-t border-[var(--border)] pt-4 flex justify-between text-base font-semibold text-[var(--foreground)]">
                  <span>Due at Signing</span>
                  <span>${(parseFloat(property.price) * 2 + 50).toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/tenant/leases/apply"
                  className="flex w-full items-center justify-center rounded-xl bg-[var(--primary)] px-4 py-3 text-base font-bold text-[var(--primary-foreground)] shadow-sm hover:bg-[var(--primary)]/90 transition-colors"
                >
                  Apply to Lease <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <p className="mt-4 text-center text-xs text-[var(--muted-foreground)]">
                  You won't be charged yet. This forms a mock application flow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
