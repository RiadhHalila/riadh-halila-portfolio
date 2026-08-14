import type { VercelRequest, VercelResponse } from '@vercel/node'
import { Resend } from 'resend'

const TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? 'riadh_halila@yahoo.com'
const FROM_EMAIL = 'Portfolio Contact Form <onboarding@resend.dev>'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_LENGTH = { name: 100, email: 200, message: 5000 }

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey || !apiKey.startsWith('re_')) {
    console.error(
      `Server misconfiguration: RESEND_API_KEY is ${apiKey ? 'set but malformed (does not start with "re_")' : 'missing'}.`,
    )
    return res.status(500).json({ error: 'Server misconfigured' })
  }

  const { name, email, message } = (req.body ?? {}) as {
    name?: unknown
    email?: unknown
    message?: unknown
  }

  if (typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
    return res.status(400).json({ error: 'Invalid request body' })
  }

  const trimmedName = name.trim()
  const trimmedEmail = email.trim()
  const trimmedMessage = message.trim()

  if (!trimmedName || !trimmedEmail || !trimmedMessage) {
    return res.status(400).json({ error: 'Missing required fields' })
  }
  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    return res.status(400).json({ error: 'Invalid email address' })
  }
  if (
    trimmedName.length > MAX_LENGTH.name ||
    trimmedEmail.length > MAX_LENGTH.email ||
    trimmedMessage.length > MAX_LENGTH.message
  ) {
    return res.status(400).json({ error: 'Field too long' })
  }

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: trimmedEmail,
      subject: `Portfolio contact — ${trimmedName}`,
      html: `
        <p><strong>Name:</strong> ${escapeHtml(trimmedName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(trimmedEmail)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(trimmedMessage).replace(/\n/g, '<br>')}</p>
      `,
    })

    if (error) {
      console.error('Resend error:', JSON.stringify(error))
      return res.status(502).json({ error: 'Failed to send message' })
    }

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Contact form error:', err instanceof Error ? err.stack ?? err.message : JSON.stringify(err))
    return res.status(500).json({ error: 'Unexpected error' })
  }
}
