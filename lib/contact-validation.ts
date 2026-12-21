export interface ContactFormValues {
  name: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
  sanitized: ContactFormValues;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function cleanLine(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\0]+/g, ' ').trim().slice(0, maxLength);
}

function cleanBlock(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\0/g, '').trim().slice(0, maxLength);
}

export function validateContactForm(input: Partial<ContactFormValues>): ContactValidationResult {
  const sanitized: ContactFormValues = {
    name: cleanLine(input.name, 120),
    email: cleanLine(input.email, 200),
    organization: cleanLine(input.organization, 160),
    subject: cleanLine(input.subject, 160),
    message: cleanBlock(input.message, 4000),
  };

  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  if (!sanitized.name) {
    errors.name = 'Please enter your name.';
  } else if (sanitized.name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!sanitized.email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(sanitized.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!sanitized.subject) {
    errors.subject = 'Please add a subject for your enquiry.';
  } else if (sanitized.subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!sanitized.message) {
    errors.message = 'Please share a brief overview of your enquiry.';
  } else if (sanitized.message.length < 15) {
    errors.message = 'Please provide at least 15 characters so our team has context.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export function buildMailtoHref(toEmail: string, values: ContactFormValues): string {
  const lines = [
    `Name: ${values.name}`,
    values.organization ? `Organisation: ${values.organization}` : null,
    `Reply-To: ${values.email}`,
    '',
    values.message,
  ].filter((line): line is string => line !== null);

  const params = new URLSearchParams({
    subject: `[InnoBox Enquiry] ${values.subject}`,
    body: lines.join('\n'),
  });

  return `mailto:${toEmail}?${params.toString().replace(/\+/g, '%20')}`;
}
