// src/app/api/contact/route.ts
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

        // ── Send via Resend ──────────────────────────────────────────────
        // 1. Sign up free at https://resend.com
        // 2. Add your domain (deltax.solutions) in Resend → Domains
        //    and verify the DNS records they give you (takes ~5 min)
        // 3. Create an API key at Resend → API Keys
        // 4. Add it to your .env.local:  RESEND_API_KEY=re_xxxxxxxxx
        // 5. Run:  npm install resend
        // ─────────────────────────────────────────────────────────────────
        const apiKey = process.env.RESEND_API_KEY

        if (!apiKey) {
            console.error('RESEND_API_KEY is not set in .env.local')
            return NextResponse.json(
                { success: false, message: 'Email service not configured. Please set RESEND_API_KEY.' },
                { status: 500 }
            )
        }

        const response = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                // 'from' must be a verified domain on your Resend account.
                // Once deltax.solutions is verified, change this to:
                // from: 'DeltaX Contact Form <noreply@deltax.solutions>'
                from: 'DeltaX Contact Form <noreply@deltax.solutions>',
                to: ['Hello@deltax.solutions'],
                reply_to: data.email,
                subject: `New project inquiry from ${data.name}`,
                html: buildEmail(data),
            }),
        })

        if (!response.ok) {
            const error = await response.text()
            console.error('Resend API error:', error)
            return NextResponse.json(
                { success: false, message: 'Failed to send email. Please try again.' },
                { status: 500 }
            )
        }

        return NextResponse.json({ success: true, message: 'Message sent successfully' })

    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { success: false, errors: error.flatten().fieldErrors },
                { status: 400 }
            )
        }
        console.error('Contact form error:', error)
        return NextResponse.json(
            { success: false, message: 'Something went wrong. Please try again.' },
            { status: 500 }
        )
    }
}

// ── Email HTML template ──────────────────────────────────────────────
function buildEmail(data: {
    name: string
    email: string
    company?: string
    service: string
    budget: string
    message: string
}) {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Contact Form Submission</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0"
          style="background:#ffffff;border-radius:8px;overflow:hidden;
                 box-shadow:0 2px 12px rgba(0,0,0,0.08);max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background:#7B1C1C;padding:32px 40px;">
              <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:700;
                         letter-spacing:0.02em;">
                Delta<span style="color:#ffaaaa;">X</span> Solutions
              </h1>
              <p style="margin:6px 0 0;color:rgba(255,255,255,0.7);
                        font-size:13px;letter-spacing:0.08em;text-transform:uppercase;">
                New Project Inquiry
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:36px 40px;">
              <p style="margin:0 0 24px;color:#444;font-size:15px;line-height:1.6;">
                You have received a new message through the Contact Us form on
                <strong>deltax.solutions</strong>.
              </p>

              <!-- Details table -->
              <table width="100%" cellpadding="0" cellspacing="0"
                style="border-collapse:collapse;margin-bottom:28px;">
                ${row('Name', data.name)}
                ${row('Email', data.email, true)}
                ${data.company ? row('Company', data.company) : ''}
                ${row('Service Needed', data.service)}
                ${row('Budget Range', data.budget)}
              </table>

              <!-- Message -->
              <p style="margin:0 0 8px;color:#7B1C1C;font-size:12px;font-weight:700;
                        letter-spacing:0.12em;text-transform:uppercase;">
                Message
              </p>
              <div style="background:#fdf8f8;border-left:3px solid #7B1C1C;
                          border-radius:0 6px 6px 0;padding:16px 20px;
                          color:#333;font-size:15px;line-height:1.7;
                          white-space:pre-wrap;">
                ${escapeHtml(data.message)}
              </div>
            </td>
          </tr>

          <!-- Reply CTA -->
          <tr>
            <td style="padding:0 40px 36px;">
              <a href="mailto:${data.email}"
                style="display:inline-block;background:#7B1C1C;color:#ffffff;
                       text-decoration:none;padding:12px 28px;border-radius:50px;
                       font-size:14px;font-weight:600;letter-spacing:0.03em;">
                Reply to ${data.name} →
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#f9f9f9;border-top:1px solid #eee;
                       padding:20px 40px;color:#999;font-size:12px;">
              This email was sent automatically from the contact form at
              <a href="https://deltax.solutions"
                style="color:#7B1C1C;text-decoration:none;">deltax.solutions</a>.
              Do not reply to this email directly — use the button above.
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim()
}

function row(label: string, value: string, isEmail = false) {
    return `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;
                 color:#888;font-size:12px;font-weight:600;
                 letter-spacing:0.08em;text-transform:uppercase;
                 width:38%;vertical-align:top;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:10px 0 10px 16px;border-bottom:1px solid #f0f0f0;
                 color:#222;font-size:15px;vertical-align:top;">
        ${isEmail
            ? `<a href="mailto:${escapeHtml(value)}"
               style="color:#7B1C1C;text-decoration:none;">${escapeHtml(value)}</a>`
            : escapeHtml(value)
        }
      </td>
    </tr>
  `
}

function escapeHtml(str: string) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;')
}