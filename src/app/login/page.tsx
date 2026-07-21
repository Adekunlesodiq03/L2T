import { Building2 } from "lucide-react";
import Link from "next/link";
import { login } from "./actions";

export default async function LoginPage(props: { searchParams: Promise<{ message?: string }> }) {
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
          Sign in to your account
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form action={login} className="space-y-6">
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
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="block text-sm font-medium leading-6 text-[var(--foreground)]">
                Password
              </label>
              <div className="text-sm">
                <Link href="#" className="font-semibold text-[var(--primary)] hover:text-[var(--primary)]/80">
                  Forgot password?
                </Link>
              </div>
            </div>
            <div className="mt-2">
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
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
              className="flex w-full justify-center rounded-md bg-[var(--foreground)] px-3 py-1.5 text-sm font-semibold leading-6 text-[var(--background)] shadow-sm hover:bg-[var(--foreground)]/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Sign in
            </button>
          </div>
        </form>

        <p className="mt-10 text-center text-sm text-[var(--muted-foreground)]">
          Not a member?{' '}
          <Link href="/register" className="font-semibold leading-6 text-[var(--primary)] hover:text-[var(--primary)]/80">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
