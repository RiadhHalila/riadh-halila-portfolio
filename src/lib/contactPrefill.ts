const EVENT_NAME = 'contact-message-prefill'

export function requestCvMessage(text: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT_NAME, { detail: text }))
}

export function onCvMessageRequest(handler: (text: string) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<string>).detail)
  window.addEventListener(EVENT_NAME, listener)
  return () => window.removeEventListener(EVENT_NAME, listener)
}
