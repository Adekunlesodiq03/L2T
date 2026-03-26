'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function signup(formData: FormData) {
  const supabase = await createClient()

  // type-casting here for simplicity
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const role = formData.get('role') as string // 'LANDLORD' or 'TENANT'

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        role: role, // Storing role in user metadata
      }
    }
  })

  if (error) {
    redirect(`/register?message=${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/', 'layout')
  redirect('/login?message=Check email to continue sign in process')
}
