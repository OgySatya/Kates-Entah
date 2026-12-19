import { supabase } from '../utils/supabase'

export async function getUsers() {
  const { data, error } = await supabase
    .from('users')
    .select('*')

  console.log('Users data:', data)
  console.log('Users error:', error)

  if (error) throw error

  return data ?? []
}