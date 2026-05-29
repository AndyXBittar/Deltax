import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  service: z.string().min(1),
  budget: z.string().min(1),
  message: z.string().min(20),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = schema.parse(body)

    // ─────────────────────────────────────────────────────────────
    // OPTION A: Send via Resend (recommended — free tier available)
    // npm install resend
    // Set RESEND_API_KEY in .env.local
    //
    // import { Resend } from 'resend'
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({
    //   from: 'contact@deltax.solutions',
    //   to: 'hello@deltax.solutions',
    //   subject: `New project inquiry from ${data.name}`,
    //   html: buildEmailHtml(data),
    // })
    //
    // ─────────────────────────────────────────────────────────────
    // OPTION B: Send via SendGrid
    // npm install @sendgrid/mail
    // Set SENDGRID_API_KEY in .env.local
    //
    // ─────────────────────────────────────────────────────────────
    // OPTION C: Post to HubSpot CRM
    // POST to https://api.hsforms.com/submissions/v3/integration/submit/:portalId/:formGuid
    //
    // ─────────────────────────────────────────────────────────────

    // For now, log the submission (replace with your chosen provider above)
    console.log('📬 New contact form submission:', data)

    return NextResponse.json(
      { success: true, message: 'Message received' },
      { status: 200 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: error.flatten().fieldErrors },
        { status: 400 }
      )
    }
    console.error('Contact form error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

function buildEmailHtml(data: {
  name: string
  email: string
  company?: string
  service: string
  budget: string
  message: string
}) {
  return `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background: #111; color: #eee; padding: 32px; border-radius: 4px;">
      <h2 style="color: #C8A96E; margin-top: 0;">New Project Inquiry</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 8px 0; color: #888; width: 120px;">Name</td><td style="padding: 8px 0;">${data.name}</td></tr>
        <tr><td style="padding: 8px 0; color: #888;">Email</td><td style="padding: 8px 0;"><a href="mailto:${data.email}" style="color: #C8A96E;">${data.email}</a></td></tr>
        ${data.company ? `<tr><td style="padding: 8px 0; color: #888;">Company</td><td style="padding: 8px 0;">${data.company}</td></tr>` : ''}
        <tr><td style="padding: 8px 0; color: #888;">Service</td><td style="padding: 8px 0;">${data.service}</td></tr>
        <tr><td style="padding: 8px 0; color: #888;">Budget</td><td style="padding: 8px 0;">${data.budget}</td></tr>
      </table>
      <div style="margin-top: 24px; padding: 16px; background: #161616; border-left: 2px solid #C8A96E; border-radius: 2px;">
        <p style="color: #888; margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Message</p>
        <p style="margin: 0; line-height: 1.6;">${data.message.replace(/\n/g, '<br>')}</p>
      </div>
    </div>
  `
}
