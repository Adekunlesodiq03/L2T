import { Building2 } from "lucide-react";
import Link from "next/link";
import { signup } from "./actions";

export default async function RegisterPage(props: { searchParams: Promise<{ message?: string }> }) {
  const searchParams = await props.searchParams;
  return (
    <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8 bg-[var(--background)]">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <div className="flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm">
            <Building2 size={24} strokeWidth={2.5} />
          </div>
        </div>
        <h2 className="mt-6 text-center text-2xl font-bold leading-9 tracking-tight text-[var(--foreground)]">
          Create an account
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form action={signup} className="space-y-6">
          <div>
            <label htmlFor="role" className="block text-sm font-medium leading-6 text-[var(--foreground)]">
              I am a...
            </label>
            <div className="mt-2">
              <select
                id="role"
                name="role"
                required
                className="block w-full rounded-md border-0 py-2.5 px-3 text-[var(--foreground)] shadow-sm ring-1 ring-inset ring-[var(--border)] bg-[var(--card)] focus:ring-2 focus:ring-inset focus:ring-[var(--primary)] sm:text-sm sm:leading-6"
              >
                <option value="TENANT">Tenant (Looking to rent)</option>
                <option value="LANDLORD">Landlord (Listing properties)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium leading-6 text-[var(--foreground)]">
              Email address
            </label>
            <div className="mt-2">
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="block w-full rounded-md border-0 py-1.5 px-3 text-[var(--foreground)] shadow-sm ring-1 ring-inset ring-[var(--border)] bg-[var(--card)] placeholder:text-[var(--muted-foreground)] focus:ring-2 focus:ring-inset focus:ring-[var(--primary)] sm:text-sm sm:leading-6"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium leading-6 text-[var(--foreground)]">
              Password
            </label>
            <div className="mt-2">
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                className="block w-full rounded-md border-0 py-1.5 px-3 text-[var(--foreground)] shadow-sm ring-1 ring-inset ring-[var(--border)] bg-[var(--card)] placeholder:text-[var(--muted-foreground)] focus:ring-2 focus:ring-inset focus:ring-[var(--primary)] sm:text-sm sm:leading-6"
              />
            </div>
          </div>

          {searchParams?.message && (
            <p className="text-sm text-red-500 bg-red-100 p-3 rounded-md border border-red-200">
              {searchParams.message}
            </p>
          )}

          <div>
            <button
              type="submit"
              className="flex w-full justify-center rounded-md bg-[var(--primary)] px-3 py-1.5 text-sm font-semibold leading-6 text-[var(--primary-foreground)] shadow-sm hover:bg-[var(--primary)]/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Sign up
            </button>
          </div>
        </form>

        <p className="mt-10 text-center text-sm text-[var(--muted-foreground)]">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold leading-6 text-[var(--primary)] hover:text-[var(--primary)]/80">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
