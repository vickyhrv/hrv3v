export type SubmitResult = { ok: true; reference: string } | { ok: false; error: string }

/** Posts multipart form data to the existing HRV inbox endpoints served by deploy/server.mjs. */
export async function submitForm(endpoint: '/api/enquiries' | '/api/applications', data: FormData): Promise<SubmitResult> {
  try {
    const res = await fetch(endpoint, { method: 'POST', body: data, headers: { 'x-hrv-form': '1' }, credentials: 'same-origin' })
    const body = (await res.json().catch(() => ({}))) as { reference?: string; error?: string }
    if (res.ok && body.reference) return { ok: true, reference: body.reference }
    return { ok: false, error: body.error ?? 'We could not send this right now. Email sales@hrvpharma.com instead.' }
  } catch {
    return { ok: false, error: 'You appear to be offline. Check your connection and send again.' }
  }
}
