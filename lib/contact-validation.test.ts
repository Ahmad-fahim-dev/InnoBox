import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactForm, buildMailtoHref } from './contact-validation';

test('validateContactForm accepts complete valid enquiry', () => {
  const result = validateContactForm({
    name: 'Dr Sarah Patel',
    email: 'sarah.patel@university.ac.uk',
    organization: 'Centre for Applied AI',
    subject: 'Research collaboration enquiry',
    message: 'We would like to discuss a joint prototyping and impact assessment phase.',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.sanitized.name, 'Dr Sarah Patel');
});

test('validateContactForm rejects empty required fields', () => {
  const result = validateContactForm({
    name: '',
    email: '',
    organization: '',
    subject: '',
    message: '',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
  assert.equal(result.errors.organization, undefined);
});

test('validateContactForm rejects malformed email and short message', () => {
  const result = validateContactForm({
    name: 'Alex',
    email: 'not-an-email',
    organization: '',
    subject: 'AI project',
    message: 'Hi there',
  });

  assert.equal(result.valid, false);
  assert.match(result.errors.email ?? '', /valid email/i);
  assert.match(result.errors.message ?? '', /15 characters/i);
});

test('validateContactForm strips CR/LF from single-line header fields', () => {
  const result = validateContactForm({
    name: 'Jordan\r\nBcc:evil@example.com',
    email: 'jordan@example.org',
    organization: 'Lab\nOne',
    subject: 'Partnership\r\nInject',
    message: 'Exploring technology scouting and licensing options for Q2.',
  });

  assert.equal(result.valid, true);
  assert.equal(result.sanitized.name.includes('\r'), false);
  assert.equal(result.sanitized.name.includes('\n'), false);
  assert.equal(result.sanitized.subject.includes('\r'), false);
});

test('buildMailtoHref encodes enquiry details cleanly', () => {
  const href = buildMailtoHref('contact@innobox.co.uk', {
    name: 'Maya Chen',
    email: 'maya@example.co.uk',
    organization: 'Nordic Bio',
    subject: 'Technology scouting',
    message: 'Interested in evaluating emerging sensors for our roadmap.',
  });

  assert.ok(href.startsWith('mailto:contact@innobox.co.uk?'));
  assert.ok(href.includes('subject=%5BInnoBox%20Enquiry%5D%20Technology%20scouting'));
  assert.ok(href.includes('Maya%20Chen'));
});
