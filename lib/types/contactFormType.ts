import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { error: 'Your name is required' })
    .max(100, { error: 'Name is too long' }),
  email: z
    .email({ error: 'Enter a valid email address' })
    .max(200, { error: 'Email is too long' }),
  subject: z
    .string()
    .trim()
    .min(1, { error: 'A subject is required' })
    .max(150, { error: 'Subject is too long' }),
  userMessage: z
    .string()
    .trim()
    .min(1, { error: 'A message is required' })
    .max(5000, { error: 'Message is too long' }),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
