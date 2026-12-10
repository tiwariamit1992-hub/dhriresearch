/**
 * DHRI Research — Serverless Contact Form Handler (Vercel / Node.js)
 * Receives validated JSON enquiry payloads, verifies honeypot + timing,
 * and forwards enquiries via Resend or SMTP webhook.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const body = req.body || {};

  // Spam protection checks
  if (body._gotcha && String(body._gotcha).trim() !== '') {
    return res.status(400).json({ ok: false, error: 'Spam check failed' });
  }
  const loadedAt = Number(body.formLoadedAt || 0);
  if (loadedAt > 0 && Date.now() - loadedAt < 2000) {
    return res.status(400).json({ ok: false, error: 'Submission too fast' });
  }

  const requiredFields = [
    'fullName',
    'email',
    'whatsappNumber',
    'country',
    'subjectArea',
    'serviceRequired',
    'preferredContact',
    'message'
  ];

  for (const field of requiredFields) {
    if (!body[field] || String(body[field]).trim() === '') {
      return res.status(400).json({ ok: false, error: `Missing required field: ${field}` });
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(body.email).trim())) {
    return res.status(400).json({ ok: false, error: 'Invalid email address' });
  }

  if (!body.privacyConsent) {
    return res.status(400).json({ ok: false, error: 'Privacy policy consent is required' });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.DHRI_CONTACT_EMAIL;
  const fromEmail = process.env.DHRI_FROM_EMAIL || 'enquiries@dhriresearch.com';

  if (!resendApiKey || !toEmail) {
    return res.status(500).json({
      ok: false,
      error: 'Email service environment variables (RESEND_API_KEY, DHRI_CONTACT_EMAIL) are not configured.'
    });
  }

  try {
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: `DHRI Research Website <${fromEmail}>`,
        to: [toEmail],
        reply_to: String(body.email).trim(),
        subject: `New Academic Enquiry: ${body.serviceRequired} (${body.country})`,
        text: [
          `Full Name: ${body.fullName}`,
          `Email: ${body.email}`,
          `WhatsApp: ${body.whatsappNumber}`,
          `Country of Study: ${body.country}`,
          `University: ${body.university || 'Not specified'}`,
          `Subject Area: ${body.subjectArea}`,
          `Service Required: ${body.serviceRequired}`,
          `Preferred Contact: ${body.preferredContact}`,
          '',
          'Message:',
          String(body.message)
        ].join('\n')
      })
    });

    if (!emailResponse.ok) {
      const errData = await emailResponse.json().catch(() => ({}));
      return res.status(502).json({
        ok: false,
        error: errData.message || 'Failed to deliver enquiry email'
      });
    }

    return res.status(200).json({ ok: true, message: 'Enquiry received' });
  } catch (error) {
    return res.status(500).json({ ok: false, error: 'Internal server error' });
  }
}
