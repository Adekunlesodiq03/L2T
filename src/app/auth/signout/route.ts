import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export async function POSTPathHandler() {}
// signout handler route to match the landlord form action
export async function POST(request: Request) {
  const supabase = await createClient()
  await supabase.auth.signOut()
  return redirect('/')
}
