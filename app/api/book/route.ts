import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { createClient } from '@supabase/supabase-js'

const resend = new Resend(process.env.RESEND_API_KEY)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(req: NextRequest) {
  const body = await req.json()

  // Save to database
  const { error: dbError } = await supabase.from('appointments').insert({
    customer_name: body.customer_name,
    customer_email: body.customer_email,
    customer_phone: body.customer_phone,
    device_type: body.device_type,
    device_brand: body.device_brand,
    device_model: body.device_model,
    issue_description: body.issue_description,
    preferred_date: body.preferred_date,
    preferred_time: body.preferred_time,
    status: 'pending',
  })

  if (dbError) {
    return NextResponse.json({ error: 'Failed to save appointment' }, { status: 500 })
  }

  // Send email to admin
  await resend.emails.send({
    from: 'TechToys Bookings <onboarding@resend.dev>',
    to: process.env.ADMIN_EMAIL!,
    subject: `New Repair Booking – ${body.customer_name}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: #f97316; padding: 20px; border-radius: 12px 12px 0 0; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 24px;">New Repair Booking!</h1>
        </div>
        <div style="background: white; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px; padding: 24px;">
          <h2 style="color: #111827; margin-top: 0;">Customer Details</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #6b7280; width: 40%;">Name</td><td style="padding: 8px 0; font-weight: 600; color: #111827;">${body.customer_name}</td></tr>
            <tr><td style="padding: 8px 0; color: #6b7280;">Phone</td><td style="padding: 8px 0; font-weight: 600; color: #111827;">${body.customer_phone}</td></tr>
            <tr><td style="padding: 8px 0; color: #6b7280;">Email</td><td style="padding: 8px 0; font-weight: 600; color: #111827;">${body.customer_email}</td></tr>
          </table>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
          <h2 style="color: #111827;">Device & Issue</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #6b7280; width: 40%;">Device</td><td style="padding: 8px 0; font-weight: 600; color: #111827;">${body.device_brand} ${body.device_model} (${body.device_type})</td></tr>
            <tr><td style="padding: 8px 0; color: #6b7280;">Issue</td><td style="padding: 8px 0; font-weight: 600; color: #111827;">${body.issue_description}</td></tr>
          </table>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
          <h2 style="color: #111827;">Appointment</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #6b7280; width: 40%;">Date</td><td style="padding: 8px 0; font-weight: 600; color: #111827;">${body.preferred_date}</td></tr>
            <tr><td style="padding: 8px 0; color: #6b7280;">Time</td><td style="padding: 8px 0; font-weight: 600; color: #111827;">${body.preferred_time}</td></tr>
          </table>
          <div style="margin-top: 24px; padding: 16px; background: #fff7ed; border-radius: 8px; border: 1px solid #fed7aa;">
            <p style="margin: 0; color: #9a3412; font-size: 14px;">⚡ Reply to this email or call the customer to confirm their appointment.</p>
          </div>
        </div>
      </div>
    `,
  })

  // Send confirmation email to customer
  await resend.emails.send({
    from: 'TechToys <onboarding@resend.dev>',
    to: body.customer_email,
    subject: 'Booking Received – TechToys Calgary',
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: #f97316; padding: 20px; border-radius: 12px 12px 0 0; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 24px;">Booking Received!</h1>
        </div>
        <div style="background: white; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px; padding: 24px;">
          <p style="color: #111827;">Hi <strong>${body.customer_name}</strong>,</p>
          <p style="color: #6b7280;">We've received your repair booking. We'll confirm your appointment shortly.</p>
          <div style="background: #f8fafc; border-radius: 8px; padding: 16px; margin: 16px 0;">
            <p style="margin: 4px 0; color: #374151;"><strong>Device:</strong> ${body.device_brand} ${body.device_model}</p>
            <p style="margin: 4px 0; color: #374151;"><strong>Date:</strong> ${body.preferred_date} at ${body.preferred_time}</p>
            <p style="margin: 4px 0; color: #374151;"><strong>Issue:</strong> ${body.issue_description}</p>
          </div>
          <p style="color: #6b7280;">Questions? Call us at <strong>780-804-6786</strong></p>
          <p style="color: #6b7280;">– The TechToys Team</p>
        </div>
      </div>
    `,
  })

  return NextResponse.json({ success: true })
}
