interface MailtoOptions {
  to: string
  subject: string
  body: string
}

function buildMailtoHref({ to, subject, body }: MailtoOptions): string {
  const params = new URLSearchParams({ subject, body })
  return `mailto:${to}?${params.toString().replace(/\+/g, '%20')}`
}

/**
 * Tries to open the visitor's email client with a prefilled message. There is
 * no reliable browser API to detect whether a mail client is actually
 * configured, so this uses the standard heuristic: if opening the mailto
 * link doesn't blur/hide the tab within `timeout`ms (i.e. no external app
 * took over), assume no mail client is available and run `fallback` instead.
 */
export function openMailtoWithFallback(options: MailtoOptions, fallback: () => void, timeout = 600) {
  let handedOff = false
  const markHandedOff = () => {
    handedOff = true
  }

  window.addEventListener('blur', markHandedOff, { once: true })
  document.addEventListener('visibilitychange', markHandedOff, { once: true })

  window.location.href = buildMailtoHref(options)

  window.setTimeout(() => {
    window.removeEventListener('blur', markHandedOff)
    document.removeEventListener('visibilitychange', markHandedOff)
    if (!handedOff) fallback()
  }, timeout)
}
