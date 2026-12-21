import { NextRequest, NextResponse } from 'next/server';
import { validateContactForm } from '@/lib/contact-validation';
import { SITE_INFO } from '@/lib/innobox-data';

const MAX_BODY_BYTES = 16_384;

export async function POST(req: NextRequest) {
  const contentLength = Number(req.headers.get('content-length') ?? '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { delivered: false, message: 'Enquiry payload is too large. Please shorten your message.' },
      { status: 413 }
    );
  }

  let body: Record<string, unknown>;
  try {
    const raw = await req.json();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return NextResponse.json(
        { delivered: false, message: 'Invalid enquiry payload.' },
        { status: 400 }
      );
    }
    body = raw as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { delivered: false, message: 'Request body must be valid JSON.' },
      { status: 400 }
    );
  }

  // Honeypot anti-spam check
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json(
      { delivered: false, message: 'Unable to process enquiry.' },
      { status: 400 }
    );
  }

  const validation = validateContactForm({
    name: typeof body.name === 'string' ? body.name : '',
    email: typeof body.email === 'string' ? body.email : '',
    organization: typeof body.organization === 'string' ? body.organization : '',
    subject: typeof body.subject === 'string' ? body.subject : '',
    message: typeof body.message === 'string' ? body.message : '',
  });

  if (!validation.valid) {
    return NextResponse.json(
      {
        delivered: false,
        message: 'Please review the highlighted fields before sending.',
        errors: validation.errors,
      },
      { status: 422 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || SITE_INFO.email;

  if (!resendApiKey || !fromEmail) {
    return NextResponse.json(
      {
        delivered: false,
        configured: false,
        toEmail,
        message:
          'Automated email delivery is not configured on this server yet. Your message has been validated—please send it directly to contact@innobox.co.uk using your email client below.',
      },
      { status: 503 }
    );
  }

  const { sanitized } = validation;
  const plainText = [
    `Name: ${sanitized.name}`,
    `Email: ${sanitized.email}`,
    sanitized.organization ? `Organisation: ${sanitized.organization}` : null,
    `Subject: ${sanitized.subject}`,
    '',
    sanitized.message,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: sanitized.email,
        subject: `[InnoBox Enquiry] ${sanitized.subject}`,
        text: plainText,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          delivered: false,
          configured: true,
          toEmail,
          message:
            'We could not deliver your message right now. Please try again shortly or email contact@innobox.co.uk directly.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        delivered: true,
        configured: true,
        message:
          'Thank you for getting in touch. Your enquiry has been delivered to our team at contact@innobox.co.uk.',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        delivered: false,
        configured: true,
        toEmail,
        message:
          'A network error interrupted delivery. Please email contact@innobox.co.uk directly.',
      },
      { status: 502 }
    );
  }
}
