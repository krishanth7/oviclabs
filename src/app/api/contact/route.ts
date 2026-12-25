import { NextResponse } from 'next/server';
import {
  MESSAGE_MAX_LENGTH,
  MESSAGE_MIN_LENGTH,
  SUBJECT_OPTIONS,
  type SubjectOption,
} from '@/components/contact/contactConfig';

interface ContactRequestBody {
  firstName?: unknown;
  lastName?: unknown;
  email?: unknown;
  subject?: unknown;
  customSubject?: unknown;
  message?: unknown;
  website?: unknown;
  formLoadedAt?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FORM_FILL_MS = 1200;
const CUSTOM_SUBJECT_MIN_LENGTH = 3;
const CUSTOM_SUBJECT_MAX_LENGTH = 150;

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function isValidSubject(value: string): value is SubjectOption {
  return (SUBJECT_OPTIONS as readonly string[]).includes(value);
}

export async function POST(request: Request) {
  let body: ContactRequestBody;
  try {
    body = (await request.json()) as ContactRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, code: 'INVALID_JSON', message: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  // Honeypot spam protection
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, code: 'SPAM_DETECTED', message: 'Submission rejected by spam protection.' },
      { status: 400 }
    );
  }

  // Timing-based spam protection
  if (typeof body.formLoadedAt === 'number') {
    const elapsedMs = Date.now() - body.formLoadedAt;
    if (elapsedMs >= 0 && elapsedMs < MIN_FORM_FILL_MS) {
      return NextResponse.json(
        {
          ok: false,
          code: 'TOO_FAST',
          message: 'Please take a moment to review your inquiry before submitting.',
        },
        { status: 429 }
      );
    }
  }

  const firstName = sanitizeText(body.firstName, 80);
  const lastName = sanitizeText(body.lastName, 80);
  const email = sanitizeText(body.email, 254);
  const subject = sanitizeText(body.subject, 80);
  const customSubject = sanitizeText(body.customSubject, CUSTOM_SUBJECT_MAX_LENGTH);
  const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';

  const fieldErrors: Record<string, string> = {};

  if (firstName.length < 1) {
    fieldErrors.firstName = 'Please enter your first name.';
  }
  if (lastName.length < 1) {
    fieldErrors.lastName = 'Please enter your last name.';
  }
  if (!EMAIL_PATTERN.test(email)) {
    fieldErrors.email = 'Please enter a valid email address.';
  }
  if (!isValidSubject(subject)) {
    fieldErrors.subject = 'Please select a valid inquiry subject.';
  } else if (subject === 'Other' && customSubject.length < CUSTOM_SUBJECT_MIN_LENGTH) {
    fieldErrors.customSubject = `Please specify your subject (at least ${CUSTOM_SUBJECT_MIN_LENGTH} characters).`;
  }
  if (rawMessage.length < MESSAGE_MIN_LENGTH) {
    fieldErrors.message = `Please provide at least ${MESSAGE_MIN_LENGTH} characters in your message.`;
  } else if (rawMessage.length > MESSAGE_MAX_LENGTH) {
    fieldErrors.message = `Message must not exceed ${MESSAGE_MAX_LENGTH} characters.`;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Please review the highlighted fields and try again.',
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const message = rawMessage.slice(0, MESSAGE_MAX_LENGTH);
  const resolvedSubject = subject === 'Other' ? customSubject : subject;

  const payload = {
    firstName,
    lastName,
    email,
    subject,
    customSubject: subject === 'Other' ? customSubject : null,
    resolvedSubject,
    message,
    submittedAt: new Date().toISOString(),
  };

  // Option A: Configured webhook endpoint
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            code: 'DELIVERY_FAILED',
            message:
              'The configured inquiry delivery service returned an error. Please email contact@oviclabs.com or try again shortly.',
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        referenceId: `OVIC-${Date.now().toString(36).toUpperCase()}`,
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          code: 'DELIVERY_FAILED',
          message:
            'Unable to reach the configured inquiry delivery service. Please email contact@oviclabs.com or try again shortly.',
        },
        { status: 502 }
      );
    }
  }

  // Option B: Configured Resend transactional email service
  const resendApiKey = process.env.RESEND_API_KEY;
  const contactToEmail = process.env.CONTACT_TO_EMAIL;
  const contactFromEmail = process.env.CONTACT_FROM_EMAIL;

  if (resendApiKey && contactToEmail && contactFromEmail) {
    try {
      const upstream = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: contactFromEmail,
          to: [contactToEmail],
          reply_to: email,
          subject: `[OVIC Labs — ${resolvedSubject}] ${firstName} ${lastName}`,
          text: [
            `Name: ${firstName} ${lastName}`,
            `Email: ${email}`,
            `Subject: ${resolvedSubject}`,
            '',
            message,
          ].join('\n'),
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            code: 'DELIVERY_FAILED',
            message:
              'The email delivery provider rejected the request. Please email contact@oviclabs.com directly.',
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        referenceId: `OVIC-${Date.now().toString(36).toUpperCase()}`,
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          code: 'DELIVERY_FAILED',
          message:
            'Unable to reach the configured email delivery service. Please email contact@oviclabs.com directly.',
        },
        { status: 502 }
      );
    }
  }

  // No backend configured: explicitly inform the client rather than simulating delivery.
  return NextResponse.json(
    {
      ok: false,
      code: 'INTEGRATION_REQUIRED',
      message:
        'Online form delivery is currently unavailable because no backend endpoint is configured.',
      integrationRequirement:
        'Configure CONTACT_WEBHOOK_URL (or RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL) in /api/contact, or email contact@oviclabs.com directly.',
    },
    { status: 503 }
  );
}
