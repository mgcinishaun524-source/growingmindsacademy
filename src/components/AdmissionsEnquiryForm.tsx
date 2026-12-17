import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MessageSquare, RotateCcw } from 'lucide-react';
import {
  ACADEMIC_PROGRAMMES,
  buildWhatsAppUrl,
  SCHOOL_IDENTITY,
} from '../data/academyData';
import { BrandWordmark } from './BrandWordmarkText';

interface FormValues {
  parentName: string;
  phone: string;
  email: string;
  programme: string;
  childAge: string;
  notes: string;
}

interface FormErrors {
  parentName?: string;
  phone?: string;
  email?: string;
  programme?: string;
  childAge?: string;
}

const INITIAL_VALUES: FormValues = {
  parentName: '',
  phone: '',
  email: '',
  programme: 'Toddler',
  childAge: '',
  notes: '',
};

export const AdmissionsEnquiryForm: React.FC<{ initialProgramme?: string }> = ({
  initialProgramme,
}) => {
  const [values, setValues] = useState<FormValues>({
    ...INITIAL_VALUES,
    programme: initialProgramme || INITIAL_VALUES.programme,
  });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.parentName.trim() || data.parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter the parent or guardian’s full name.';
    }

    const cleanedPhone = data.phone.replace(/[\s()-]/g, '');
    if (!cleanedPhone || cleanedPhone.length < 7 || !/^\+?\d{7,15}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Please enter a valid contact phone or WhatsApp number.';
    }

    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!data.programme) {
      nextErrors.programme = 'Please select an academic programme.';
    }

    if (!data.childAge.trim()) {
      nextErrors.childAge = 'Please indicate your child’s age for 2027 placement.';
    }

    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) {
      return;
    }
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const formattedMessage = [
    `Admissions 2027 Enquiry — Growing Minds Academy`,
    `Parent / Guardian: ${values.parentName.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim()}`,
    `Programme of Interest: ${values.programme}`,
    `Child's Age (2027): ${values.childAge.trim()}`,
    values.notes.trim() ? `Notes: ${values.notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const mailtoHref = `mailto:${SCHOOL_IDENTITY.email}?subject=${encodeURIComponent(
    `2027 Admissions Enquiry — ${values.programme} (${values.parentName.trim()})`
  )}&body=${encodeURIComponent(formattedMessage)}`;

  const whatsAppHref = buildWhatsAppUrl(formattedMessage);

  if (submitted) {
    return (
      <div
        className="gma-surface-elevated p-7 sm:p-10"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3.5 border-b border-[#14264A]/12 pb-6">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-[#14264A] mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#C9A45C]">
              Enquiry Prepared · Admissions 2027
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-[#14264A]">
              Thank you, {values.parentName.trim()}.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#17243A]/75">
              Your 2027 admission enquiry summary is ready below. Send it directly to the{' '}
              <BrandWordmark className="text-[#14264A]" /> Admissions Desk via WhatsApp or Email to receive campus details and next steps in Bulawayo.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-4 border-b border-[#14264A]/12 py-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-[#17243A]/55">Programme Selected</dt>
            <dd className="mt-0.5 font-medium text-[#14264A]">{values.programme}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#17243A]/55">Learner Age (2027)</dt>
            <dd className="mt-0.5 font-medium text-[#14264A] tabular-nums">{values.childAge}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#17243A]/55">Contact Number</dt>
            <dd className="mt-0.5 font-medium text-[#14264A] tabular-nums">{values.phone}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#17243A]/55">Email Address</dt>
            <dd className="mt-0.5 font-medium text-[#14264A] break-all">{values.email}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="gma-btn-navy inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>Send Enquiry on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={mailtoHref}
            className="gma-btn-white gma-btn-secondary inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Send via Email</span>
          </a>

          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="gma-btn-glass-light gma-btn-compact inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit Details</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="gma-surface-elevated p-7 sm:p-10"
    >
      <div className="border-b border-[#14264A]/12 pb-6 mb-7">
        <p className="text-xs font-semibold tracking-wide text-[#C9A45C]">
          Admissions 2027 · Parent Enquiry
        </p>
        <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#14264A]">
          Request Enrolment Information
        </h3>
        <p className="mt-2 text-sm text-[#17243A]/70">
          Share your details below to prepare a direct enquiry for our admissions office in Bulawayo.
        </p>
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="admissions-website">Website</label>
        <input
          id="admissions-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="parentName"
            className="block text-xs font-semibold text-[#14264A] mb-2"
          >
            Parent or Guardian Full Name *
          </label>
          <input
            id="parentName"
            name="parentName"
            type="text"
            autoComplete="name"
            value={values.parentName}
            onChange={handleChange}
            placeholder="e.g. Tendai Moyo"
            aria-invalid={Boolean(errors.parentName)}
            aria-describedby={errors.parentName ? 'parentName-error' : undefined}
            className={`gma-input w-full px-4 py-3 text-sm ${
              errors.parentName ? 'gma-input-error' : ''
            }`}
          />
          {errors.parentName && (
            <p id="parentName-error" className="mt-1.5 text-xs font-medium text-[#9A3412]">
              Error: {errors.parentName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold text-[#14264A] mb-2"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange}
            placeholder="e.g. +263 77 000 0000"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            className={`gma-input w-full px-4 py-3 text-sm tabular-nums ${
              errors.phone ? 'gma-input-error' : ''
            }`}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 text-xs font-medium text-[#9A3412]">
              Error: {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold text-[#14264A] mb-2"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            placeholder="name@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={`gma-input w-full px-4 py-3 text-sm ${
              errors.email ? 'gma-input-error' : ''
            }`}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs font-medium text-[#9A3412]">
              Error: {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="programme"
            className="block text-xs font-semibold text-[#14264A] mb-2"
          >
            2027 Programme of Interest *
          </label>
          <select
            id="programme"
            name="programme"
            value={values.programme}
            onChange={handleChange}
            aria-invalid={Boolean(errors.programme)}
            className="gma-input w-full px-4 py-3 text-sm cursor-pointer"
          >
            {ACADEMIC_PROGRAMMES.map((prog) => (
              <option key={prog.id} value={prog.title}>
                {prog.title}{prog.fee ? ` — ${prog.fee}` : ''}
              </option>
            ))}
            <option value="Boarding Facility">Boarding Facility — $400</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="childAge"
            className="block text-xs font-semibold text-[#14264A] mb-2"
          >
            Child’s Age in 2027 *
          </label>
          <input
            id="childAge"
            name="childAge"
            type="text"
            value={values.childAge}
            onChange={handleChange}
            placeholder="e.g. 4 years old"
            aria-invalid={Boolean(errors.childAge)}
            aria-describedby={errors.childAge ? 'childAge-error' : undefined}
            className={`gma-input w-full px-4 py-3 text-sm ${
              errors.childAge ? 'gma-input-error' : ''
            }`}
          />
          {errors.childAge && (
            <p id="childAge-error" className="mt-1.5 text-xs font-medium text-[#9A3412]">
              Error: {errors.childAge}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="notes"
            className="block text-xs font-semibold text-[#14264A] mb-2"
          >
            Questions or Campus Visit Preferences (Optional)
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={4}
            value={values.notes}
            onChange={handleChange}
            placeholder="Tell us what you would like to know about our programmes, robotics and coding, or scheduling a school tour in Bulawayo."
            className="gma-input w-full px-4 py-3 text-sm resize-y"
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 border-t border-[#14264A]/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#17243A]/65 max-w-md leading-relaxed">
          Your enquiry details remain in your browser until you send them via WhatsApp or email, and are used solely by Growing Minds Academy to respond regarding 2027 enrolment.
        </p>
        <button
          type="submit"
          className="gma-btn-navy inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          Prepare 2027 Enquiry
        </button>
      </div>
    </form>
  );
};
