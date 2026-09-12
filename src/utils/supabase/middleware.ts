import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const path = request.nextUrl.pathname
  const isLandlord = path === '/landlord' || path.startsWith('/landlord/')
  const isProtectedTenant =
    path.startsWith('/tenant/leases') || path.startsWith('/tenant/payments')

  if ((isLandlord || isProtectedTenant) && !user) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    url.searchParams.set('message', 'Sign in to continue')
    return NextResponse.redirect(url)
  }

  if (isLandlord && user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (profile?.role !== 'LANDLORD' && profile?.role !== 'ADMIN') {
      const url = request.nextUrl.clone()
      url.pathname = '/tenant'
      url.searchParams.set('message', 'Landlord access required')
      return NextResponse.redirect(url)
    }
  }

  return supabaseResponse
}
