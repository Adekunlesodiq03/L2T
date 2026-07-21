import { Building2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { addProperty } from "./actions";

export default async function NewPropertyPage(props: { searchParams: Promise<{ message?: string }> }) {
  const searchParams = await props.searchParams;
  return (
    <div className="min-h-screen bg-[var(--background)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <Link href="/landlord" className="inline-flex items-center text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
          </Link>
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] shadow-sm">
              <Building2 size={24} strokeWidth={2} />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">Add New Property</h1>
              <p className="mt-1 text-sm text-[var(--muted-foreground)]">List a new property for tenants to view.</p>
            </div>
          </div>
        </div>

        <div className="bg-[var(--card)] p-8 rounded-2xl shadow-sm border border-[var(--border)]">
          <form action={addProperty} className="space-y-8">
            {/* General Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b border-[var(--border)] pb-2">Listing Details</h3>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="title" className="block text-sm font-medium text-[var(--foreground)]">Property Title</label>
                  <input type="text" name="title" id="title" required className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-[var(--foreground)] bg-[var(--background)] ring-1 ring-inset ring-[var(--border)] focus:ring-2 focus:ring-[var(--primary)] sm:text-sm" placeholder="e.g. Luxury Downtown Loft" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="description" className="block text-sm font-medium text-[var(--foreground)]">Description</label>
                  <textarea name="description" id="description" rows={3} className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-[var(--foreground)] bg-[var(--background)] ring-1 ring-inset ring-[var(--border)] focus:ring-2 focus:ring-[var(--primary)] sm:text-sm"></textarea>
                </div>
                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-[var(--foreground)]">Monthly Rent ($)</label>
                  <input type="number" name="price" id="price" required min="0" step="0.01" className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-[var(--foreground)] bg-[var(--background)] ring-1 ring-inset ring-[var(--border)] focus:ring-2 focus:ring-[var(--primary)] sm:text-sm" />
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b border-[var(--border)] pb-2">Location</h3>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-6">
                <div className="sm:col-span-6">
                  <label htmlFor="address" className="block text-sm font-medium text-[var(--foreground)]">Street Address</label>
                  <input type="text" name="address" id="address" required className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-[var(--foreground)] bg-[var(--background)] ring-1 ring-inset ring-[var(--border)] focus:ring-2 focus:ring-[var(--primary)] sm:text-sm" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="city" className="block text-sm font-medium text-[var(--foreground)]">City</label>
                  <input type="text" name="city" id="city" required className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-[var(--foreground)] bg-[var(--background)] ring-1 ring-inset ring-[var(--border)] focus:ring-2 focus:ring-[var(--primary)] sm:text-sm" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="state" className="block text-sm font-medium text-[var(--foreground)]">State</label>
                  <input type="text" name="state" id="state" required className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-[var(--foreground)] bg-[var(--background)] ring-1 ring-inset ring-[var(--border)] focus:ring-2 focus:ring-[var(--primary)] sm:text-sm" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="zip" className="block text-sm font-medium text-[var(--foreground)]">ZIP Code</label>
                  <input type="text" name="zip" id="zip" required className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-[var(--foreground)] bg-[var(--background)] ring-1 ring-inset ring-[var(--border)] focus:ring-2 focus:ring-[var(--primary)] sm:text-sm" />
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b border-[var(--border)] pb-2">Features</h3>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div>
                  <label htmlFor="beds" className="block text-sm font-medium text-[var(--foreground)]">Bedrooms</label>
                  <input type="number" name="beds" id="beds" required min="0" className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-[var(--foreground)] bg-[var(--background)] ring-1 ring-inset ring-[var(--border)] focus:ring-2 focus:ring-[var(--primary)] sm:text-sm" />
                </div>
                <div>
                  <label htmlFor="baths" className="block text-sm font-medium text-[var(--foreground)]">Bathrooms</label>
                  <input type="number" name="baths" id="baths" required min="0" step="0.5" className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-[var(--foreground)] bg-[var(--background)] ring-1 ring-inset ring-[var(--border)] focus:ring-2 focus:ring-[var(--primary)] sm:text-sm" />
                </div>
                <div>
                  <label htmlFor="sqft" className="block text-sm font-medium text-[var(--foreground)]">Square Feet</label>
                  <input type="number" name="sqft" id="sqft" required min="0" className="mt-2 block w-full rounded-md border-0 py-2 px-3 text-[var(--foreground)] bg-[var(--background)] ring-1 ring-inset ring-[var(--border)] focus:ring-2 focus:ring-[var(--primary)] sm:text-sm" />
                </div>
              </div>
              <div className="pt-4 flex items-center">
                <input type="checkbox" name="is_pet_friendly" id="is_pet_friendly" className="h-4 w-4 rounded border-[var(--border)] text-[var(--primary)] focus:ring-[var(--primary)]" />
                <label htmlFor="is_pet_friendly" className="ml-2 block text-sm font-medium text-[var(--foreground)]">Pet Friendly</label>
              </div>
            </div>

            {searchParams?.message && (
              <p className="text-sm text-red-500 bg-red-100 p-3 rounded-md border border-red-200">
                {searchParams.message}
              </p>
            )}

            <div className="border-t border-[var(--border)] pt-6 flex justify-end">
              <button type="submit" className="rounded-md bg-[var(--primary)] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[var(--primary)]/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                List Property
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
