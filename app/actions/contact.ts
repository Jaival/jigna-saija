'use server';

import {
  contactFormSchema,
  type ContactFormData,
} from '@/lib/types/contactFormType';
import { transporter, mailOptions } from '@/lib/transporter';

type ActionState = {
  success?: boolean;
  message?: string;
  errors?: Record<string, string[]>;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function generateEmailHtml(data: ContactFormData) {
  const name = escapeHtml(data.name);
  const email = escapeHtml(data.email);
  const message = escapeHtml(data.userMessage);
  const label =
    'margin:0 0 4px;font-size:13px;color:#5e5f62;text-transform:uppercase;letter-spacing:0.04em;';
  const value = 'margin:0 0 20px;font-size:16px;color:#1c1d1f;';
  // Optional fields left empty show as a dash.
  const rows = [
    ['Project type', data.projectType],
    ['Stage', data.stage],
    ['City', data.city],
    ['Area', data.area],
  ]
    .map(
      ([title, text]) =>
        `<p style="${label}">${title}</p>\n    <p style="${value}">${text ? escapeHtml(text) : '—'}</p>`,
    )
    .join('\n    ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>New contact form message</title>
</head>
<body style="margin:0;padding:24px;background:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;line-height:1.6;color:#1c1d1f;">
<div style="max-width:600px;margin:0 auto;">
  <h1 style="margin:0 0 24px;font-size:20px;font-weight:600;color:#1c1d1f;">New message from the website</h1>
  <div style="border-top:1px solid #d6d5d1;padding-top:20px;">
    <p style="${label}">Name</p>
    <p style="${value}">${name}</p>
    <p style="${label}">Email</p>
    <p style="${value}"><a href="mailto:${email}" style="color:#7a5c3a;">${email}</a></p>
    ${rows}
    <p style="${label}">Brief</p>
    <p style="${value}white-space:pre-wrap;">${message}</p>
  </div>
  <p style="margin:24px 0 0;border-top:1px solid #d6d5d1;padding-top:16px;font-size:13px;color:#5e5f62;">Sent from the contact form. Reply to this email to answer ${name}.</p>
</div>
</body>
</html>`;
}

export async function submitContactForm(
  prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  // Honeypot: bots fill this hidden field. Pretend success, send nothing.
  const honeypot = formData.get('website');
  if (typeof honeypot === 'string' && honeypot.trim() !== '') {
    return { success: true, message: 'Message sent. Thank you.' };
  }

  const result = contactFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    city: formData.get('city') ?? '',
    projectType: formData.get('projectType'),
    stage: formData.get('stage') ?? '',
    area: formData.get('area') ?? '',
    userMessage: formData.get('userMessage'),
  });

  if (!result.success) {
    return {
      success: false,
      message: 'Please check the form and try again.',
      errors: result.error.flatten().fieldErrors,
    };
  }

  const data = result.data;

  try {
    await transporter.sendMail({
      ...mailOptions,
      replyTo: data.email,
      subject: `New enquiry: ${data.projectType} — ${data.name.replace(/[\r\n]+/g, ' ')}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Project type: ${data.projectType}`,
        `Stage: ${data.stage || '—'}`,
        `City: ${data.city || '—'}`,
        `Area: ${data.area || '—'}`,
        '',
        data.userMessage,
      ].join('\n'),
      html: generateEmailHtml(data),
    });
  } catch (error) {
    console.error('Contact form error:', error);
    return {
      success: false,
      message: 'The message did not send. Please try again later.',
    };
  }

  return { success: true, message: 'Message sent. Thank you.' };
}
