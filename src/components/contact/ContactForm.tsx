'use client';

import { useState, useEffect, useRef, type FormEvent, type KeyboardEvent } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronDown,
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
} from 'lucide-react';
import {
  DIRECT_EMAIL,
  MESSAGE_MAX_LENGTH,
  MESSAGE_MIN_LENGTH,
  SUBJECT_OPTIONS,
  type SubjectOption,
} from './contactConfig';

interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  subject: SubjectOption;
  customSubject: string;
  message: string;
  website: string; // Honeypot spam-protection field
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; referenceId: string }
  | { status: 'integration_required'; message: string }
  | { status: 'error'; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CUSTOM_SUBJECT_MIN_LENGTH = 3;
const CUSTOM_SUBJECT_MAX_LENGTH = 150;

export default function ContactForm() {
  const prefersReducedMotion = useReducedMotion();
  const [values, setValues] = useState<FormValues>({
    firstName: '',
    lastName: '',
    email: '',
    subject: SUBJECT_OPTIONS[0],
    customSubject: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);

  const formLoadedAtRef = useRef<number>(0);
  const dropdownContainerRef = useRef<HTMLDivElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);
  const customSubjectInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const validateField = (field: keyof FormValues, nextValues: FormValues): string | undefined => {
    switch (field) {
      case 'firstName':
        return nextValues.firstName.trim().length < 1
          ? 'Please enter your first name.'
          : undefined;
      case 'lastName':
        return nextValues.lastName.trim().length < 1
          ? 'Please enter your last name.'
          : undefined;
      case 'email':
        return !EMAIL_PATTERN.test(nextValues.email.trim())
          ? 'Please enter a valid email address.'
          : undefined;
      case 'customSubject': {
        if (nextValues.subject !== 'Other') return undefined;
        const len = nextValues.customSubject.trim().length;
        if (len < CUSTOM_SUBJECT_MIN_LENGTH) {
          return `Please specify your subject (at least ${CUSTOM_SUBJECT_MIN_LENGTH} characters).`;
        }
        if (len > CUSTOM_SUBJECT_MAX_LENGTH) {
          return `Custom subject must not exceed ${CUSTOM_SUBJECT_MAX_LENGTH} characters.`;
        }
        return undefined;
      }
      case 'message': {
        const len = nextValues.message.trim().length;
        if (len < MESSAGE_MIN_LENGTH) {
          return `Please provide at least ${MESSAGE_MIN_LENGTH} characters in your message.`;
        }
        if (len > MESSAGE_MAX_LENGTH) {
          return `Message must not exceed ${MESSAGE_MAX_LENGTH} characters.`;
        }
        return undefined;
      }
      default:
        return undefined;
    }
  };

  const validateAll = (nextValues: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const fieldsToValidate: (keyof FormValues)[] = ['firstName', 'lastName', 'email', 'message'];
    if (nextValues.subject === 'Other') {
      fieldsToValidate.push('customSubject');
    }
    for (const field of fieldsToValidate) {
      const error = validateField(field, nextValues);
      if (error) nextErrors[field] = error;
    }
    return nextErrors;
  };

  const updateField = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (touched[field] || errors[field]) {
      const fieldError = validateField(field, nextValues);
      setErrors((prev) => ({ ...prev, [field]: fieldError }));
    }
    if (submission.status !== 'idle' && submission.status !== 'submitting') {
      setSubmission({ status: 'idle' });
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldError = validateField(field, values);
    setErrors((prev) => ({ ...prev, [field]: fieldError }));
  };

  const selectSubjectOption = (option: SubjectOption) => {
    const nextValues = { ...values, subject: option };
    setValues(nextValues);

    if (option !== 'Other') {
      setErrors((prev) => ({ ...prev, customSubject: undefined }));
      setTouched((prev) => ({ ...prev, customSubject: false }));
    }
    if (submission.status !== 'idle' && submission.status !== 'submitting') {
      setSubmission({ status: 'idle' });
    }
    setDropdownOpen(false);
    if (option === 'Other') {
      window.setTimeout(() => {
        customSubjectInputRef.current?.focus();
      }, 50);
    } else {
      dropdownTriggerRef.current?.focus();
    }
  };

  const toggleDropdown = () => {
    setDropdownOpen((open) => {
      const next = !open;
      if (next) {
        setHighlightedIndex(Math.max(0, SUBJECT_OPTIONS.indexOf(values.subject)));
      }
      return next;
    });
  };

  const handleDropdownKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!dropdownOpen) {
        setHighlightedIndex(Math.max(0, SUBJECT_OPTIONS.indexOf(values.subject)));
        setDropdownOpen(true);
        return;
      }
      setHighlightedIndex((prev) => (prev + 1) % SUBJECT_OPTIONS.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!dropdownOpen) {
        setHighlightedIndex(Math.max(0, SUBJECT_OPTIONS.indexOf(values.subject)));
        setDropdownOpen(true);
        return;
      }
      setHighlightedIndex((prev) => (prev - 1 + SUBJECT_OPTIONS.length) % SUBJECT_OPTIONS.length);
    } else if (event.key === 'Home' && dropdownOpen) {
      event.preventDefault();
      setHighlightedIndex(0);
    } else if (event.key === 'End' && dropdownOpen) {
      event.preventDefault();
      setHighlightedIndex(SUBJECT_OPTIONS.length - 1);
    } else if (event.key === 'Escape' && dropdownOpen) {
      event.preventDefault();
      setDropdownOpen(false);
    } else if ((event.key === 'Enter' || event.key === ' ') && dropdownOpen) {
      event.preventDefault();
      const option = SUBJECT_OPTIONS[highlightedIndex];
      if (option) selectSubjectOption(option);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setTouched({
      firstName: true,
      lastName: true,
      email: true,
      customSubject: values.subject === 'Other',
      message: true,
    });

    const validationErrors = validateAll(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmission({
        status: 'error',
        message: 'Please review the highlighted fields before submitting your inquiry.',
      });
      return;
    }

    if (values.website.trim().length > 0) {
      setSubmission({
        status: 'error',
        message: 'Unable to submit this form. Please refresh and try again.',
      });
      return;
    }

    setSubmission({ status: 'submitting' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: values.firstName.trim(),
          lastName: values.lastName.trim(),
          email: values.email.trim(),
          subject: values.subject,
          customSubject: values.subject === 'Other' ? values.customSubject.trim() : undefined,
          message: values.message.trim(),
          website: values.website,
          formLoadedAt: formLoadedAtRef.current,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
        message?: string;
        referenceId?: string;
        fieldErrors?: FormErrors;
      } | null;

      if (response.ok && data?.ok) {
        setSubmission({
          status: 'success',
          referenceId: data.referenceId || 'CONFIRMED',
        });
        setValues({
          firstName: '',
          lastName: '',
          email: '',
          subject: SUBJECT_OPTIONS[0],
          customSubject: '',
          message: '',
          website: '',
        });
        setTouched({});
        setErrors({});
        return;
      }

      if (response.status === 503 && data?.code === 'INTEGRATION_REQUIRED') {
        setSubmission({
          status: 'integration_required',
          message:
            data.message ||
            'Online form delivery is currently unavailable because no backend endpoint is configured.',
        });
        return;
      }

      if (data?.fieldErrors) {
        setErrors((prev) => ({ ...prev, ...data.fieldErrors }));
      }

      setSubmission({
        status: 'error',
        message:
          data?.message || 'Unable to process your inquiry right now. Please try again shortly.',
      });
    } catch {
      setSubmission({
        status: 'error',
        message: 'A network error occurred while submitting your inquiry. Please try again.',
      });
    }
  };

  const inputBaseClass =
    'w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-[15px] text-[#16171A] placeholder:text-[#7A7872] transition-colors duration-150 focus:outline-none focus-visible:ring-0';

  const getInputClass = (hasError: boolean) =>
    `${inputBaseClass} ${
      hasError
        ? 'border-red-600 focus:border-red-600'
        : 'border-[#CFCBC2] focus:border-[#16171A]'
    }`;

  if (submission.status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border-t border-[#DCDAD3] pt-8"
      >
        <div className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCDAD3] bg-[#FFFFFF] text-[#16171A] mb-5">
          <CheckCircle2 className="h-4 w-4" />
        </div>
        <h2 className="text-xl font-medium tracking-[-0.02em] text-[#16171A]">
          Message Received
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#5E5E5B]">
          Thank you for contacting OVIC Labs. Your inquiry has been delivered to our team, and we
          will respond to the email address you provided.
        </p>
        <div className="mt-5 border-y border-[#DCDAD3] py-3 text-xs font-mono text-[#5E5E5B]">
          Reference ID: {submission.referenceId}
        </div>
        <button
          type="button"
          onClick={() => setSubmission({ status: 'idle' })}
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#16171A]/25 px-6 py-2.5 text-sm font-medium text-[#16171A] hover:border-[#16171A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16171A]/30 cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={submission.status === 'submitting'}
      className="w-full"
    >
      <div className="mb-8">
        <h2
          id="contact-form-heading"
          className="text-xl font-medium tracking-[-0.02em] text-[#16171A]"
        >
          Send us a message
        </h2>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setValues((prev) => ({ ...prev, website: e.target.value }))}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
        {/* First Name */}
        <div className="flex flex-col gap-1">
          <label htmlFor="firstName" className="text-xs font-medium text-[#5E5E5B]">
            First Name <span className="text-[#16171A]" aria-hidden="true">*</span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            autoComplete="given-name"
            placeholder="John"
            value={values.firstName}
            onChange={(e) => updateField('firstName', e.target.value)}
            onBlur={() => handleBlur('firstName')}
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={errors.firstName ? 'firstName-error' : undefined}
            className={getInputClass(Boolean(errors.firstName))}
          />
          {errors.firstName && (
            <p id="firstName-error" role="alert" className="pt-1 text-xs text-red-700">
              {errors.firstName}
            </p>
          )}
        </div>

        {/* Last Name */}
        <div className="flex flex-col gap-1">
          <label htmlFor="lastName" className="text-xs font-medium text-[#5E5E5B]">
            Last Name <span className="text-[#16171A]" aria-hidden="true">*</span>
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            autoComplete="family-name"
            placeholder="Doe"
            value={values.lastName}
            onChange={(e) => updateField('lastName', e.target.value)}
            onBlur={() => handleBlur('lastName')}
            aria-invalid={Boolean(errors.lastName)}
            aria-describedby={errors.lastName ? 'lastName-error' : undefined}
            className={getInputClass(Boolean(errors.lastName))}
          />
          {errors.lastName && (
            <p id="lastName-error" role="alert" className="pt-1 text-xs text-red-700">
              {errors.lastName}
            </p>
          )}
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
        {/* Email Address */}
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-xs font-medium text-[#5E5E5B]">
            Email Address <span className="text-[#16171A]" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="john@company.com"
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={getInputClass(Boolean(errors.email))}
          />
          {errors.email && (
            <p id="email-error" role="alert" className="pt-1 text-xs text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        {/* Subject Dropdown */}
        <div className="flex flex-col gap-1" ref={dropdownContainerRef}>
          <label
            id="subject-label"
            htmlFor="subject-trigger"
            className="text-xs font-medium text-[#5E5E5B]"
          >
            Subject <span className="text-[#16171A]" aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <button
              ref={dropdownTriggerRef}
              id="subject-trigger"
              type="button"
              aria-labelledby="subject-label subject-trigger"
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
              onClick={toggleDropdown}
              onKeyDown={handleDropdownKeyDown}
              className={`${getInputClass(false)} flex items-center justify-between text-left cursor-pointer focus-visible:border-[#16171A]`}
            >
              <span className="truncate">{values.subject}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#5E5E5B] transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180 text-[#16171A]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.ul
                  role="listbox"
                  aria-labelledby="subject-label"
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.14, ease: 'easeOut' }}
                  className="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-60 overflow-y-auto rounded-xl border border-[#DCDAD3] bg-[#FFFFFF] p-1.5 shadow-lg shadow-black/[0.04]"
                >
                  {SUBJECT_OPTIONS.map((option, index) => {
                    const isSelected = values.subject === option;
                    const isHighlighted = highlightedIndex === index;
                    return (
                      <li
                        key={option}
                        role="option"
                        aria-selected={isSelected}
                        onMouseEnter={() => setHighlightedIndex(index)}
                        onClick={() => selectSubjectOption(option)}
                        className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-[#F4F3EF] text-[#16171A] font-medium'
                            : isHighlighted
                            ? 'bg-[#F4F3EF]/60 text-[#16171A]'
                            : 'text-[#5E5E5B]'
                        }`}
                      >
                        <span>{option}</span>
                        {isSelected && <Check className="h-4 w-4 text-[#16171A]" />}
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Custom Subject when "Other" is selected */}
      <AnimatePresence initial={false}>
        {values.subject === 'Other' && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="mt-7 flex flex-col gap-1">
              <label htmlFor="customSubject" className="text-xs font-medium text-[#5E5E5B]">
                Custom Subject <span className="text-[#16171A]" aria-hidden="true">*</span>
              </label>
              <input
                ref={customSubjectInputRef}
                id="customSubject"
                name="customSubject"
                type="text"
                required
                maxLength={CUSTOM_SUBJECT_MAX_LENGTH}
                placeholder="Specify your inquiry subject"
                value={values.customSubject}
                onChange={(e) => updateField('customSubject', e.target.value)}
                onBlur={() => handleBlur('customSubject')}
                aria-invalid={Boolean(errors.customSubject)}
                aria-describedby={errors.customSubject ? 'customSubject-error' : undefined}
                className={getInputClass(Boolean(errors.customSubject))}
              />
              {errors.customSubject && (
                <p id="customSubject-error" role="alert" className="pt-1 text-xs text-red-700">
                  {errors.customSubject}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Message */}
      <div className="mt-7 flex flex-col gap-1">
        <label htmlFor="message" className="text-xs font-medium text-[#5E5E5B]">
          Message <span className="text-[#16171A]" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          maxLength={MESSAGE_MAX_LENGTH}
          placeholder="How can we help you?"
          value={values.message}
          onChange={(e) => updateField('message', e.target.value)}
          onBlur={() => handleBlur('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`${getInputClass(Boolean(errors.message))} resize-y min-h-[120px]`}
        />
        {errors.message && (
          <p id="message-error" role="alert" className="pt-1 text-xs text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      {/* Status Banners */}
      {submission.status === 'error' && (
        <div
          role="alert"
          aria-live="assertive"
          className="mt-7 flex items-start gap-3 rounded-lg border border-red-300 bg-[#FFFFFF] px-4 py-3.5 text-xs text-red-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{submission.message}</span>
        </div>
      )}

      {submission.status === 'integration_required' && (
        <div
          role="status"
          aria-live="polite"
          className="mt-7 flex items-start gap-3 rounded-lg border border-[#DCDAD3] bg-[#FFFFFF] px-4 py-4 text-xs leading-relaxed text-[#16171A]"
        >
          <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#16171A]" />
          <div>
            <p className="font-medium">{submission.message}</p>
            <p className="mt-1 text-[#5E5E5B]">
              No message was delivered. Please contact us directly at{' '}
              <a
                href={DIRECT_EMAIL.href}
                className="font-medium text-[#16171A] underline underline-offset-2"
              >
                {DIRECT_EMAIL.address}
              </a>
              .
            </p>
          </div>
        </div>
      )}

      {/* Submit Action */}
      <div className="mt-9">
        <button
          type="submit"
          disabled={submission.status === 'submitting'}
          className="w-full sm:w-auto min-w-[200px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#16171A] px-7 py-3.5 text-sm font-medium text-[#F4F3EF] hover:bg-[#2C2D32] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16171A]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F3EF] cursor-pointer group"
        >
          {submission.status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <span>Submit Inquiry</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
