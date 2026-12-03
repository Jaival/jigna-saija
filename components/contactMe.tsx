'use client';
import { contact } from '@/data/data';
import { submitContactForm } from '@/app/actions/contact';
import { useForm } from 'react-hook-form';
import { useState } from 'react';

interface FormFields {
  name: string;
  email: string;
  subject: string;
  userMessage: string;
  website: string;
}

const fieldClass =
  'w-full min-h-12 border border-line bg-transparent px-4 py-3 rounded-none hover:border-ink disabled:opacity-60 transition-colors duration-150';
const labelClass = 'mb-2 block text-[0.9375rem]';
const errorClass = 'mt-2 text-[0.9375rem] text-danger';

export default function ContactMeComponent() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormFields>({ mode: 'onBlur' });

  const onSubmit = async (data: FormFields) => {
    setIsSubmitting(true);
    setStatus(null);

    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('email', data.email);
    formData.append('subject', data.subject);
    formData.append('userMessage', data.userMessage);
    formData.append('website', data.website ?? '');

    const result = await submitContactForm({}, formData).catch(() => null);

    if (result?.success) {
      setStatus({
        ok: true,
        message: result.message ?? 'Message sent. Thank you.',
      });
      reset();
    } else {
      setStatus({
        ok: false,
        message:
          result?.message ?? 'The message did not send. Please try again.',
      });
    }
    setIsSubmitting(false);
  };

  return (
    <div className="wrap pt-10 pb-24 md:pt-16 md:pb-32">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <h1 className="text-[clamp(2.25rem,5vw,3.75rem)]">Contact</h1>
          <p className="mt-6">
            Planning a home or an office? Email me, or send a message with the
            form.
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="font-display link-accent mt-8 inline-block min-h-11 text-2xl break-all md:text-3xl"
          >
            {contact.email}
          </a>
          <ul className="mt-8 space-y-4">
            <li>
              <span className="meta block">Instagram</span>
              <a
                href={contact.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet inline-flex min-h-11 items-center"
              >
                {contact.instagram.handle}
              </a>
            </li>
            <li>
              <span className="meta block">Facebook</span>
              <a
                href={contact.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet inline-flex min-h-11 items-center"
              >
                {contact.facebook.handle}
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-7">
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-6"
          >
            <div>
              <label htmlFor="name" className={labelClass}>
                Name
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                disabled={isSubmitting}
                aria-invalid={errors.name ? 'true' : 'false'}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className={fieldClass}
                {...register('name', {
                  required: 'Enter your name',
                  maxLength: { value: 100, message: 'Name is too long' },
                })}
              />
              {errors.name && (
                <p id="name-error" className={errorClass}>
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                disabled={isSubmitting}
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={fieldClass}
                {...register('email', {
                  required: 'Enter your email address',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Enter a valid email address',
                  },
                })}
              />
              {errors.email && (
                <p id="email-error" className={errorClass}>
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="subject" className={labelClass}>
                Subject
              </label>
              <input
                id="subject"
                type="text"
                disabled={isSubmitting}
                aria-invalid={errors.subject ? 'true' : 'false'}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
                className={fieldClass}
                {...register('subject', {
                  required: 'Enter a subject',
                  maxLength: { value: 150, message: 'Subject is too long' },
                })}
              />
              {errors.subject && (
                <p id="subject-error" className={errorClass}>
                  {errors.subject.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="userMessage" className={labelClass}>
                Message
              </label>
              <textarea
                id="userMessage"
                rows={6}
                disabled={isSubmitting}
                aria-invalid={errors.userMessage ? 'true' : 'false'}
                aria-describedby={
                  errors.userMessage ? 'message-error' : undefined
                }
                className={`${fieldClass} resize-y`}
                {...register('userMessage', {
                  required: 'Enter a message',
                  minLength: {
                    value: 10,
                    message: 'The message needs at least 10 characters',
                  },
                  maxLength: {
                    value: 5000,
                    message: 'Message is too long',
                  },
                })}
              />
              {errors.userMessage && (
                <p id="message-error" className={errorClass}>
                  {errors.userMessage.message}
                </p>
              )}
            </div>

            {/* Honeypot: hidden from people, filled by bots. */}
            <div
              aria-hidden="true"
              className="absolute -left-[9999px] h-px w-px overflow-hidden"
            >
              <label htmlFor="website">Website</label>
              <input
                id="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...register('website')}
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="min-h-12 bg-ink px-8 text-bg transition-opacity duration-150 hover:opacity-90 disabled:opacity-60"
              >
                {isSubmitting ? 'Sending…' : 'Send message'}
              </button>
              <p
                role="status"
                aria-live="polite"
                className={`mt-4 ${status && !status.ok ? 'text-danger' : ''}`}
              >
                {status?.message}
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
