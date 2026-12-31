/* Set VITE_ENQUIRY_URL to an address that accepts a JSON POST to receive real enquiries.
   Until then this is a demonstration: nothing leaves the visitor's browser. */
const URL = import.meta.env.VITE_ENQUIRY_URL
export const isDemo = !URL // the message after sending says so while this is true

export async function sendEnquiry(data) {
  if (!navigator.onLine) throw new Error('offline')
  if (!URL) return new Promise(r => setTimeout(r, 1700))
  const res = await fetch(URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: AbortSignal.timeout(15000) })
  if (!res.ok) throw new Error('Enquiry failed: ' + res.status)
}
