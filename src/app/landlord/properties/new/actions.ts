'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function addProperty(formData: FormData) {
  const supabase = await createClient()

  const { data: userData, error: authError } = await supabase.auth.getUser()

  if (authError || !userData?.user) {
    redirect('/login')
  }

  // Ensure Landlord role
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', userData.user.id).single()
  if (profile?.role !== 'LANDLORD') {
    redirect(`/landlord/properties/new?message=${encodeURIComponent('Unauthorized to add properties')}`)
  }

  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const price = parseFloat(formData.get('price') as string)
  const address = formData.get('address') as string
  const city = formData.get('city') as string
  const state = formData.get('state') as string
  const zip = formData.get('zip') as string
  const beds = parseInt(formData.get('beds') as string, 10)
  const baths = parseFloat(formData.get('baths') as string)
  const sqft = parseInt(formData.get('sqft') as string, 10)
  const is_pet_friendly = formData.get('is_pet_friendly') === 'on'

  const { error } = await supabase.from('properties').insert({
    landlord_id: userData.user.id,
    title,
    description,
    price,
    address,
    city,
    state,
    zip,
    beds,
    baths,
    sqft,
    is_pet_friendly
  })

  if (error) {
    console.error('Error adding property', error)
    redirect(`/landlord/properties/new?message=${encodeURIComponent('Could not add property')}`)
  }

  revalidatePath('/landlord')
  redirect('/landlord')
}
