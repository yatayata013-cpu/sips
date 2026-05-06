import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import SummaryClient from '@/components/summary/SummaryClient'

export default async function SessionSummaryPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: session } = await supabase
    .from('sessions')
    .select('*')
    .eq('id', id)
    .single()

  if (!session) notFound()

  const { data: snaps } = await supabase
    .from('snaps')
    .select('*')
    .eq('session_id', id)
    .order('snapped_at', { ascending: true })

  return <SummaryClient session={session} snaps={snaps ?? []} />
}
