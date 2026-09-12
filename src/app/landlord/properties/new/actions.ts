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

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', userData.user.id).single()
  if (profile?.role !== 'LANDLORD' && profile?.role !== 'ADMIN') {
    redirect(`/landlord/properties/new?message=${encodeURIComponent('Unauthorized to add properties')}`)
  }

  const title = String(formData.get('title') ?? '').trim()
  const description = String(formData.get('description') ?? '').trim()
  const price = parseFloat(String(formData.get('price') ?? ''))
  const address = String(formData.get('address') ?? '').trim()
  const city = String(formData.get('city') ?? '').trim()
  const state = String(formData.get('state') ?? '').trim()
  const zip = String(formData.get('zip') ?? '').trim()
  const beds = parseInt(String(formData.get('beds') ?? '0'), 10)
  const baths = parseFloat(String(formData.get('baths') ?? '0'))
  const sqft = parseInt(String(formData.get('sqft') ?? '0'), 10)
  const is_pet_friendly = formData.get('is_pet_friendly') === 'on'

  if (!title || !address || !city || !state || !zip || !Number.isFinite(price) || price <= 0) {
    redirect(`/landlord/properties/new?message=${encodeURIComponent('Title, address, and a valid price are required')}`)
  }

  const { error } = await supabase.from('properties').insert({
    landlord_id: userData.user.id,
    title,
    description,
    price,
    address,
    city,
    state,
    zip,
    beds: Number.isFinite(beds) ? beds : 0,
    baths: Number.isFinite(baths) ? baths : 0,
    sqft: Number.isFinite(sqft) ? sqft : 0,
    is_pet_friendly,
  })

  if (error) {
    console.error('Error adding property', error)
    redirect(`/landlord/properties/new?message=${encodeURIComponent('Could not add property')}`)
  }

  revalidatePath('/landlord')
  redirect('/landlord')
}
