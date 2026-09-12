'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

const ALLOWED_ROLES = new Set(['TENANT', 'LANDLORD'])

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')
  const requestedRole = String(formData.get('role') ?? 'TENANT').toUpperCase()
  const role = ALLOWED_ROLES.has(requestedRole) ? requestedRole : 'TENANT'

  if (!email || password.length < 8) {
    redirect('/register?message=Email and a password of at least 8 characters are required')
  }

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        role,
      },
    },
  })

  if (error) {
    redirect(`/register?message=${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/', 'layout')
  redirect('/login?message=Check email to continue sign in process')
}
