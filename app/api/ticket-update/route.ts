import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { createClient } from '@supabase/supabase-js'

const resend = new Resend(process.env.RESEND_API_KEY)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const statusLabels: Record<string, string> = {
  received: '📦 Device Received',
  diagnosing: '🔍 Diagnosing Issue',
  waiting_for_parts: '⏳ Waiting for Parts',
  in_repair: '🔧 Currently Being Repaired',
  ready_for_pickup: '✅ Ready for Pickup!',
  completed: '🎉 Repair Completed',
  cannot_repair: '❌ Unfortunately Cannot Repair',
}

export async function POST(req: NextRequest) {
  const { ticketId, status, technician_notes, estimated_cost, final_cost } = await req.json()

  const updates: Record<string, unknown> = {
    status,
    updated_at: new Date().toISOString(),
  }
  if (technician_notes !== undefined) updates.technician_notes = technician_notes
  if (estimated_cost !== undefined) updates.estimated_cost = estimated_cost
  if (final_cost !== undefined) updates.final_cost = final_cost

  const { data: ticket, error } = await supabase
    .from('repair_tickets')
    .update(updates)
    .eq('id', ticketId)
    .select()
    .single()

  if (error || !ticket) {
    return NextResponse.json({ error: 'Failed to update ticket' }, { status: 500 })
  }

  // Send email to customer
  if (ticket.customer_email) {
    await resend.emails.send({
      from: 'TechToys Repairs <onboarding@resend.dev>',
      to: ticket.customer_email,
      subject: `Repair Update: ${statusLabels[status] || status} – ${ticket.ticket_number}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: #f97316; padding: 20px; border-radius: 12px 12px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 22px;">Repair Status Update</h1>
          </div>
          <div style="background: white; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px; padding: 24px;">
            <p style="color: #111827;">Hi <strong>${ticket.customer_name}</strong>,</p>
            <p style="color: #6b7280;">Your repair status has been updated:</p>
            <div style="background: #fff7ed; border: 1px solid #fed7aa; border-radius: 10px; padding: 16px; margin: 16px 0; text-align: center;">
              <p style="font-size: 20px; font-weight: 700; color: #ea580c; margin: 0;">${statusLabels[status] || status}</p>
            </div>
            <div style="background: #f8fafc; border-radius: 8px; padding: 16px; margin: 16px 0;">
              <p style="margin: 4px 0; color: #374151;"><strong>Ticket #:</strong> ${ticket.ticket_number}</p>
              <p style="margin: 4px 0; color: #374151;"><strong>Device:</strong> ${ticket.device_brand} ${ticket.device_model}</p>
              ${technician_notes ? `<p style="margin: 4px 0; color: #374151;"><strong>Technician Notes:</strong> ${technician_notes}</p>` : ''}
              ${estimated_cost ? `<p style="margin: 4px 0; color: #374151;"><strong>Estimated Cost:</strong> $${Number(estimated_cost).toFixed(2)}</p>` : ''}
              ${final_cost ? `<p style="margin: 4px 0; color: #374151;"><strong>Final Cost:</strong> $${Number(final_cost).toFixed(2)}</p>` : ''}
            </div>
            <p style="color: #6b7280;">Track your repair anytime at <a href="https://techtoysyyc.ca/track" style="color: #f97316;">techtoysyyc.ca/track</a> using your ticket number.</p>
            <p style="color: #6b7280;">Questions? Call us at <strong>780-804-6786</strong></p>
            <p style="color: #6b7280;">– The TechToys Team</p>
          </div>
        </div>
      `,
    })
  }

  return NextResponse.json({ success: true, ticket })
}
