'use client';
import { contact } from '@/data/data';
import { submitContactForm } from '@/app/actions/contact';
import { projectStages, projectTypes } from '@/lib/types/contactFormType';
import { useForm, useWatch, type FieldError } from 'react-hook-form';
import { useState } from 'react';

interface FormFields {
  name: string;
  email: string;
  city: string;
  projectType: string;
  stage: string;
  area: string;
  userMessage: string;
  website: string;
}

/*
 * The form is laid out as the title block of a drawing sheet: a grid of ruled
 * cells, each with a small caps label. The grid draws its top and left edge,
 * each cell its right and bottom edge, so the lines meet at any column count.
 */
const cellClass =
  'border-r border-b border-ink px-4 pt-3 pb-4 focus-within:bg-ph transition-colors duration-150';
const labelClass =
  'mb-1 block text-[0.75rem] tracking-[0.12em] text-muted uppercase';
const inputClass =
  'w-full bg-transparent text-lg placeholder:text-muted disabled:opacity-60';
const errorClass = 'mt-1 text-[0.875rem] text-danger';
const chipClass =
  'inline-flex min-h-11 cursor-pointer items-center border border-line px-3 text-[0.9375rem] press hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-bg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink';

function FieldErrorText({ id, error }: { id: string; error?: FieldError }) {
  if (!error) return null;
  return (
    <p id={id} className={errorClass}>
      {error.message}
    </p>
  );
}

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
    control,
    setValue,
    formState: { errors },
  } = useForm<FormFields>({ mode: 'onBlur' });
  const selectedStage = useWatch({ control, name: 'stage' });

  const onSubmit = async (data: FormFields) => {
    setIsSubmitting(true);
    setStatus(null);

    const formData = new FormData();
    for (const [key, value] of Object.entries(data)) {
      formData.append(key, value ?? '');
    }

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
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h1 data-reveal="up" className="text-[clamp(2.25rem,5vw,3.75rem)]">
          Contact
        </h1>
        <p className="meta" aria-hidden="true">
          Sheet A-01 · Scale NTS
        </p>
      </div>
      <p className="mt-4 max-w-xl">
        Planning a home or an office? Fill in the sheet below, or email me.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        data-reveal="up"
        className="mt-10 grid border-t border-l border-ink md:grid-cols-3"
      >
        <div className={cellClass}>
          <label htmlFor="name" className={labelClass}>
            Client name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            disabled={isSubmitting}
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={inputClass}
            {...register('name', {
              required: 'Enter your name',
              maxLength: { value: 100, message: 'Name is too long' },
            })}
          />
          <FieldErrorText id="name-error" error={errors.name} />
        </div>

        <div className={cellClass}>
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
            className={inputClass}
            {...register('email', {
              required: 'Enter your email address',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Enter a valid email address',
              },
            })}
          />
          <FieldErrorText id="email-error" error={errors.email} />
        </div>

        <div className={cellClass}>
          <label htmlFor="city" className={labelClass}>
            Site / city <span className="normal-case">(optional)</span>
          </label>
          <input
            id="city"
            type="text"
            autoComplete="address-level2"
            placeholder="Ahmedabad"
            disabled={isSubmitting}
            className={inputClass}
            {...register('city', {
              maxLength: { value: 100, message: 'City is too long' },
            })}
          />
          <FieldErrorText id="city-error" error={errors.city} />
        </div>

        <fieldset
          className={cellClass}
          aria-describedby={errors.projectType ? 'type-error' : undefined}
          disabled={isSubmitting}
        >
          <legend className={`${labelClass} float-left w-full`}>
            Project type
          </legend>
          <div className="clear-left flex flex-wrap gap-2 pt-1">
            {projectTypes.map((type) => (
              <label key={type}>
                <input
                  type="radio"
                  value={type}
                  className="peer sr-only"
                  {...register('projectType', {
                    required: 'Choose a project type',
                  })}
                />
                <span className={chipClass}>{type}</span>
              </label>
            ))}
          </div>
          <FieldErrorText id="type-error" error={errors.projectType} />
        </fieldset>

        <fieldset className={cellClass} disabled={isSubmitting}>
          <legend className={`${labelClass} float-left w-full`}>
            Stage <span className="normal-case">(optional)</span>
          </legend>
          <div className="clear-left flex flex-wrap gap-2 pt-1">
            {projectStages.map((stage) => (
              <label key={stage}>
                <input
                  type="radio"
                  value={stage}
                  className="peer sr-only"
                  {...register('stage')}
                  onClick={() => {
                    if (selectedStage === stage) {
                      setValue('stage', '', { shouldDirty: true });
                    }
                  }}
                />
                <span className={chipClass}>{stage}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className={cellClass}>
          <label htmlFor="area" className={labelClass}>
            Area, approx. <span className="normal-case">(optional)</span>
          </label>
          <input
            id="area"
            type="text"
            placeholder="1,800 sq ft"
            disabled={isSubmitting}
            className={inputClass}
            {...register('area', {
              maxLength: { value: 50, message: 'Area is too long' },
            })}
          />
          <FieldErrorText id="area-error" error={errors.area} />
        </div>

        <div className={`${cellClass} md:col-span-3`}>
          <label htmlFor="userMessage" className={labelClass}>
            Brief
          </label>
          <textarea
            id="userMessage"
            rows={5}
            placeholder="What you want to build or change, and anything I should know."
            disabled={isSubmitting}
            aria-invalid={errors.userMessage ? 'true' : 'false'}
            aria-describedby={errors.userMessage ? 'message-error' : undefined}
            className={`${inputClass} resize-y`}
            {...register('userMessage', {
              required: 'Enter a brief',
              minLength: {
                value: 10,
                message: 'The brief needs at least 10 characters',
              },
              maxLength: { value: 5000, message: 'The brief is too long' },
            })}
          />
          <FieldErrorText id="message-error" error={errors.userMessage} />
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

        <div className="flex flex-col gap-4 border-r border-b border-ink bg-ph px-4 py-4 sm:flex-row sm:items-center sm:justify-between md:col-span-3">
          <p className="meta" aria-hidden="true">
            Drawn by: you · Checked by: Jigna Saija
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="min-h-12 bg-ink px-8 text-bg press hover:opacity-90 disabled:opacity-60"
          >
            {isSubmitting ? 'Sending…' : 'Issue for review →'}
          </button>
        </div>
      </form>

      <p
        role="status"
        aria-live="polite"
        className={`mt-4 ${status && !status.ok ? 'text-danger' : ''}`}
      >
        {status?.message}
      </p>

      <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2">
        <li>
          <span className="meta mr-2">Email</span>
          <a
            href={`mailto:${contact.email}`}
            className="link-accent inline-flex min-h-11 items-center break-all"
          >
            {contact.email}
          </a>
        </li>
        <li>
          <span className="meta mr-2">Instagram</span>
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
          <span className="meta mr-2">Facebook</span>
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
  );
}
