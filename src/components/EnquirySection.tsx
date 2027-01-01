import { useState, useEffect, type FormEvent } from 'react';
import {
  CalendarClock,
  Check,
  Copy,
  Info,
  Mail,
  MapPin,
  PhoneOff,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  PREFERRED_SLOTS,
  SERVICE_PATHWAYS,
  SITE_CONFIG,
} from '../config/siteConfig';
import type { ServicePathway } from '../types/site';

interface EnquirySectionProps {
  selectedPathwayId: string;
  onPathwayChange: (pathwayId: string) => void;
}

interface EnquiryFormState {
  name: string;
  contactMethod: 'email' | 'phone' | 'callback';
  contactValue: string;
  pathwayId: string;
  slotId: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  contactValue?: string;
  pathwayId?: string;
  slotId?: string;
}

const INITIAL_NOTES = '';

export function EnquirySection({
  selectedPathwayId,
  onPathwayChange,
}: EnquirySectionProps) {
  const [form, setForm] = useState<EnquiryFormState>({
    name: '',
    contactMethod: 'email',
    contactValue: '',
    pathwayId: selectedPathwayId || SERVICE_PATHWAYS[0].id,
    slotId: PREFERRED_SLOTS[0].id,
    notes: INITIAL_NOTES,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [previewData, setPreviewData] = useState<{
    summaryText: string;
    name: string;
    contactMethod: string;
    contactValue: string;
    pathway: ServicePathway;
    slotLabel: string;
    notes: string;
    generatedAt: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync external pathway selection from ServicePathways section
  useEffect(() => {
    if (selectedPathwayId) {
      setForm((prev) => ({ ...prev, pathwayId: selectedPathwayId }));
    }
  }, [selectedPathwayId]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = form.name.trim();
    const trimmedContact = form.contactValue.trim();

    if (!trimmedName || trimmedName.length < 2) {
      nextErrors.name = 'Please enter a name or alias (at least 2 characters).';
    }

    if (!trimmedContact) {
      nextErrors.contactValue =
        form.contactMethod === 'email'
          ? 'Please enter a placeholder email (e.g. visitor@example.com).'
          : 'Please enter a placeholder contact note or number.';
    } else if (
      form.contactMethod === 'email' &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact)
    ) {
      nextErrors.contactValue = 'Please use a valid email format (e.g. name@example.com).';
    } else if (
      form.contactMethod !== 'email' &&
      trimmedContact.length < 5
    ) {
      nextErrors.contactValue = 'Please enter at least 5 characters for your placeholder contact.';
    }

    if (!form.pathwayId) {
      nextErrors.pathwayId = 'Please select a service pathway.';
    }

    if (!form.slotId) {
      nextErrors.slotId = 'Please select a preferred time window.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreviewData(null);
      return;
    }

    const pathway =
      SERVICE_PATHWAYS.find((p) => p.id === form.pathwayId) ?? SERVICE_PATHWAYS[0];
    const slot =
      PREFERRED_SLOTS.find((s) => s.id === form.slotId) ?? PREFERRED_SLOTS[0];
    const slotLabel = `${slot.dayWindow} (${slot.timeWindow})`;
    const methodLabel =
      form.contactMethod === 'email'
        ? 'Email placeholder'
        : form.contactMethod === 'phone'
          ? 'Phone placeholder'
          : 'Callback window preference';

    const generatedAt = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const summaryText = [
      `LEO Physiotherapy — Consultation Enquiry Preview (DEMO ONLY)`,
      `Name / Alias: ${form.name.trim()}`,
      `Preferred Contact: ${methodLabel} — ${form.contactValue.trim()}`,
      `Service Pathway: ${pathway.title}`,
      `Preferred Slot: ${slotLabel}`,
      form.notes.trim() ? `Scheduling Note: ${form.notes.trim()}` : '',
      `Status: Demo only — no enquiry has been sent.`,
    ]
      .filter(Boolean)
      .join('\n');

    setPreviewData({
      summaryText,
      name: form.name.trim(),
      contactMethod: methodLabel,
      contactValue: form.contactValue.trim(),
      pathway,
      slotLabel,
      notes: form.notes.trim(),
      generatedAt,
    });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!previewData) return;
    try {
      await navigator.clipboard.writeText(previewData.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setForm({
      name: '',
      contactMethod: 'email',
      contactValue: '',
      pathwayId: SERVICE_PATHWAYS[0].id,
      slotId: PREFERRED_SLOTS[0].id,
      notes: INITIAL_NOTES,
    });
    setErrors({});
    setPreviewData(null);
    setCopied(false);
    onPathwayChange(SERVICE_PATHWAYS[0].id);
  };

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="py-16 sm:py-20 lg:py-24 bg-oat-50 border-t border-oat-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Context & Editable Placeholders Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terra-600 mb-3">
              06 · Appointment CTA &amp; Enquiry Preview
            </p>
            <h2
              id="enquiry-heading"
              className="font-display text-3xl sm:text-4xl font-medium text-warmblue-900 tracking-tight"
            >
              Request a consultation window preview.
            </h2>
            <p className="mt-4 text-base text-ink-body leading-relaxed">
              Use this interactive selector to pick a service category and preferred time window.
              Submitting generates an immediate local summary — nothing leaves your browser.
            </p>

            {/* Clear Non-Clinical Privacy Notice */}
            <div className="mt-6 rounded-2xl bg-warmblue-50 border border-warmblue-200 p-4 flex items-start gap-3">
              <Info className="w-5 h-5 text-warmblue-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs sm:text-sm text-warmblue-900 leading-relaxed">
                <p className="font-semibold mb-1">Enquiry preview ≠ confirmed booking</p>
                <p className="text-ink-body">
                  Please use placeholder details only. Do not share medical diagnoses, symptoms,
                  prescriptions, or ID documents.
                </p>
              </div>
            </div>

            {/* Editable Business Detail Placeholders */}
            <div className="mt-8 space-y-4 pt-6 border-t border-oat-200 text-sm text-ink-body">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-terra-500 mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <span className="block font-semibold text-warmblue-900">Studio Location</span>
                  <span className="text-ink-muted">{SITE_CONFIG.contactPlaceholders.locationLabel}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CalendarClock className="w-4 h-4 text-terra-500 mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <span className="block font-semibold text-warmblue-900">Operating Hours</span>
                  <span className="text-ink-muted">{SITE_CONFIG.contactPlaceholders.hoursLabel}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <PhoneOff className="w-4 h-4 text-ink-muted mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <span className="block font-semibold text-warmblue-900">Direct Phone / WhatsApp</span>
                  <span className="text-ink-muted">{SITE_CONFIG.contactPlaceholders.phoneLabel}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-ink-muted mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <span className="block font-semibold text-warmblue-900">Direct Email</span>
                  <span className="text-ink-muted">{SITE_CONFIG.contactPlaceholders.emailLabel}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-oat-200 p-6 sm:p-8 lg:p-10 shadow-elevated">
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Service Category Selector */}
                <div>
                  <label
                    htmlFor="pathway-select"
                    className="block text-sm font-semibold text-warmblue-900 mb-2"
                  >
                    Service Category <span className="text-terra-600">*</span>
                  </label>
                  <select
                    id="pathway-select"
                    value={form.pathwayId}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, pathwayId: e.target.value }));
                      onPathwayChange(e.target.value);
                    }}
                    className="w-full rounded-xl border border-oat-300 bg-oat-50/60 px-4 py-3 text-sm text-warmblue-900 focus:border-warmblue-600 focus:ring-2 focus:ring-warmblue-200 outline-none transition"
                  >
                    {SERVICE_PATHWAYS.map((pathway) => (
                      <option key={pathway.id} value={pathway.id}>
                        {pathway.title} — {pathway.durationExample}
                      </option>
                    ))}
                  </select>
                  {errors.pathwayId && (
                    <p role="alert" className="mt-1.5 text-xs text-terra-700 font-medium">
                      {errors.pathwayId}
                    </p>
                  )}
                </div>

                {/* Preferred Slot Picker */}
                <fieldset>
                  <legend className="block text-sm font-semibold text-warmblue-900 mb-2.5">
                    Preferred Time Window <span className="text-terra-600">*</span>
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PREFERRED_SLOTS.map((slot) => {
                      const active = form.slotId === slot.id;
                      return (
                        <label
                          key={slot.id}
                          className={`cursor-pointer rounded-2xl border p-3.5 transition-all flex flex-col gap-0.5 ${
                            active
                              ? 'border-warmblue-700 bg-warmblue-50 ring-1 ring-warmblue-700'
                              : 'border-oat-200 bg-oat-50/50 hover:border-oat-400'
                          }`}
                        >
                          <input
                            type="radio"
                            name="slotId"
                            value={slot.id}
                            checked={active}
                            onChange={() => setForm((prev) => ({ ...prev, slotId: slot.id }))}
                            className="sr-only"
                          />
                          <span className="text-sm font-semibold text-warmblue-900">
                            {slot.dayWindow}
                          </span>
                          <span className="text-xs text-ink-body">{slot.timeWindow}</span>
                          <span className="text-[11px] text-terra-600 mt-0.5">
                            {slot.availabilityNote}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Name / Alias */}
                <div>
                  <label
                    htmlFor="visitor-name"
                    className="block text-sm font-semibold text-warmblue-900 mb-2"
                  >
                    Name or Alias <span className="text-terra-600">*</span>
                  </label>
                  <input
                    id="visitor-name"
                    type="text"
                    autoComplete="off"
                    placeholder="e.g. Ananya (Demo)"
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-xl border bg-oat-50/60 px-4 py-3 text-sm text-warmblue-900 placeholder:text-ink-muted/70 outline-none focus:ring-2 focus:ring-warmblue-200 transition ${
                      errors.name ? 'border-terra-500' : 'border-oat-300 focus:border-warmblue-600'
                    }`}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-terra-700 font-medium">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Preferred Contact Method + Placeholder Value */}
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-method"
                      className="block text-sm font-semibold text-warmblue-900 mb-2"
                    >
                      Contact Method
                    </label>
                    <select
                      id="contact-method"
                      value={form.contactMethod}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          contactMethod: e.target.value as EnquiryFormState['contactMethod'],
                          contactValue: '',
                        }))
                      }
                      className="w-full rounded-xl border border-oat-300 bg-oat-50/60 px-3.5 py-3 text-sm text-warmblue-900 outline-none focus:border-warmblue-600 focus:ring-2 focus:ring-warmblue-200"
                    >
                      <option value="email">Email (placeholder)</option>
                      <option value="phone">Phone (placeholder)</option>
                      <option value="callback">Callback note</option>
                    </select>
                  </div>

                  <div className="sm:col-span-3">
                    <label
                      htmlFor="contact-value"
                      className="block text-sm font-semibold text-warmblue-900 mb-2"
                    >
                      Placeholder Contact <span className="text-terra-600">*</span>
                    </label>
                    <input
                      id="contact-value"
                      type={form.contactMethod === 'email' ? 'email' : 'text'}
                      autoComplete="off"
                      placeholder={
                        form.contactMethod === 'email'
                          ? 'visitor@example.com'
                          : form.contactMethod === 'phone'
                            ? '+91 00000 00000 (demo)'
                            : 'Prefer weekday mornings'
                      }
                      value={form.contactValue}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, contactValue: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.contactValue)}
                      className={`w-full rounded-xl border bg-oat-50/60 px-4 py-3 text-sm text-warmblue-900 placeholder:text-ink-muted/70 outline-none focus:ring-2 focus:ring-warmblue-200 transition ${
                        errors.contactValue
                          ? 'border-terra-500'
                          : 'border-oat-300 focus:border-warmblue-600'
                      }`}
                    />
                    {errors.contactValue && (
                      <p role="alert" className="mt-1.5 text-xs text-terra-700 font-medium">
                        {errors.contactValue}
                      </p>
                    )}
                  </div>
                </div>

                {/* Optional Non-Medical Scheduling Note */}
                <div>
                  <label
                    htmlFor="scheduling-notes"
                    className="block text-sm font-semibold text-warmblue-900 mb-2"
                  >
                    Optional Scheduling Preference{' '}
                    <span className="font-normal text-ink-muted">(non-medical only)</span>
                  </label>
                  <textarea
                    id="scheduling-notes"
                    rows={3}
                    maxLength={240}
                    placeholder="e.g. Prefer a quiet afternoon slot, or asking about a small team workshop."
                    value={form.notes}
                    onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                    className="w-full rounded-xl border border-oat-300 bg-oat-50/60 px-4 py-3 text-sm text-warmblue-900 placeholder:text-ink-muted/70 outline-none focus:border-warmblue-600 focus:ring-2 focus:ring-warmblue-200 resize-none"
                  />
                  <div className="mt-1 flex items-center justify-between text-[11px] text-ink-muted">
                    <span>No medical or health details please.</span>
                    <span>{form.notes.length} / 240</span>
                  </div>
                </div>

                {/* Form Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-warmblue-700 hover:bg-warmblue-800 text-oat-50 text-sm font-semibold transition-colors shadow-sm"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Preview Enquiry</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-oat-300 hover:bg-oat-100 text-ink-body text-sm font-medium transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </div>
              </form>

              {/* Local Preview Output */}
              {previewData && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 rounded-2xl bg-oat-50 border border-warmblue-300 p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-oat-200">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-terra-700 bg-terra-100 px-3 py-1 rounded-full">
                      Demo only — no enquiry has been sent
                    </span>
                    <span className="text-xs text-ink-muted">Previewed at {previewData.generatedAt}</span>
                  </div>

                  <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                    <div>
                      <dt className="text-xs text-ink-muted">Name / Alias</dt>
                      <dd className="font-semibold text-warmblue-900">{previewData.name}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-muted">Contact Preference</dt>
                      <dd className="font-semibold text-warmblue-900">
                        {previewData.contactValue}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-muted">Service Pathway</dt>
                      <dd className="font-semibold text-warmblue-900">
                        {previewData.pathway.title}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-muted">Preferred Window</dt>
                      <dd className="font-semibold text-warmblue-900">{previewData.slotLabel}</dd>
                    </div>
                    {previewData.notes && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-ink-muted">Scheduling Note</dt>
                        <dd className="text-ink-body">{previewData.notes}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-5 pt-4 border-t border-oat-200 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warmblue-700 hover:bg-warmblue-800 text-oat-50 text-xs font-semibold transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Summary copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy preview text</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-xs font-semibold text-ink-muted hover:text-warmblue-900 underline underline-offset-4"
                    >
                      Clear &amp; start over
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
