import { useMemo, useState, type FormEvent, type RefObject } from 'react';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import { BUSINESS_TYPES, TIME_SLOTS } from '../data/content';
import { PACKAGES } from '../data/services';
import { SITE } from '../data/site';
import { Reveal } from './Reveal';
import { WhatsAppIcon } from './Icons';

interface BookingFormProps {
  selectedPackageId: string;
  onChangePackageId: (packageId: string) => void;
  submitAreaRef: RefObject<HTMLDivElement | null>;
}

interface FormValues {
  fullName: string;
  businessName: string;
  whatsapp: string;
  city: string;
  businessType: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  businessName?: string;
  whatsapp?: string;
  packageId?: string;
  preferredDate?: string;
}

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function BookingForm({
  selectedPackageId,
  onChangePackageId,
  submitAreaRef,
}: BookingFormProps) {
  const today = useMemo(() => getTodayDateString(), []);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    businessName: '',
    whatsapp: '',
    city: '',
    businessType: '',
    preferredDate: '',
    preferredTime: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string | null>(null);

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (lastWhatsappUrl) {
      setLastWhatsappUrl(null);
    }
  };

  const validate = (): { valid: boolean; normalizedPhone: string } => {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!values.businessName.trim()) {
      nextErrors.businessName = 'Please enter your business name.';
    }

    const normalizedPhone = normalizeIndianMobile(values.whatsapp);
    if (!values.whatsapp.trim()) {
      nextErrors.whatsapp = 'Please enter your 10-digit WhatsApp number.';
    } else if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
      nextErrors.whatsapp =
        'Enter a valid 10-digit Indian mobile number (starting with 6–9).';
    }

    if (!selectedPackageId || !PACKAGES.some((pkg) => pkg.id === selectedPackageId)) {
      nextErrors.packageId = 'Please select a promotion package.';
    }

    if (values.preferredDate && values.preferredDate < today) {
      nextErrors.preferredDate = 'Please choose today or a future date.';
    }

    setErrors(nextErrors);
    return { valid: Object.keys(nextErrors).length === 0, normalizedPhone };
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const { valid, normalizedPhone } = validate();
    if (!valid) return;

    const chosenPackage = PACKAGES.find((pkg) => pkg.id === selectedPackageId);
    const lines = [
      `Hello ${SITE.name}, I would like to book a promotion.`,
      '',
      `Full Name: ${values.fullName.trim()}`,
      `Business Name: ${values.businessName.trim()}`,
      `WhatsApp Number: +91 ${normalizedPhone}`,
    ];

    if (values.city.trim()) {
      lines.push(`City / Area: ${values.city.trim()}`);
    }
    if (values.businessType) {
      lines.push(`Business Type: ${values.businessType}`);
    }
    if (chosenPackage) {
      lines.push(`Package: ${chosenPackage.name} (${chosenPackage.price} ${chosenPackage.unit})`);
    }
    if (values.preferredDate) {
      lines.push(`Preferred Meeting Date: ${values.preferredDate}`);
    }
    if (values.preferredTime) {
      lines.push(`Preferred Time: ${values.preferredTime}`);
    }
    if (values.message.trim()) {
      lines.push(`Message: ${values.message.trim()}`);
    }

    const whatsappUrl = `${SITE.whatsappBaseUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
    setLastWhatsappUrl(whatsappUrl);

    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const inputBase =
    'min-h-[50px] w-full rounded-2xl border bg-[#F4F8FF]/70 px-4 py-3 text-base text-[#12131C] placeholder:text-slate-400 transition-all duration-150 focus:border-[#0A7CFF] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0A7CFF]/12';

  return (
    <section id="book" className="bg-[#F4F8FF] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="font-heading text-sm font-semibold tracking-wide text-[#0A7CFF] uppercase">
            Book Promotion
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#12131C] sm:text-4xl">
            Send Your Booking on WhatsApp
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-base text-[#334155]">
            Share your details below to start your promotion request directly on WhatsApp.
          </p>
        </Reveal>

        <Reveal delayMs={80}>
          <form
            noValidate
            onSubmit={handleSubmit}
            className="mt-10 rounded-[28px] border border-[#DBEAFE] bg-white p-5 shadow-[0_24px_60px_-24px_rgba(10,124,255,0.28)] sm:p-8 lg:p-10"
          >
            {/* Package selector highlighted cleanly at the top for quick selection */}
            <div className="mb-6 rounded-2xl border border-[#DBEAFE] bg-[#F4F8FF] p-4 sm:p-5">
              <label
                htmlFor="booking-package"
                className="mb-2 block text-sm font-semibold text-[#12131C]"
              >
                Selected Package <span className="text-[#0A7CFF]">*</span>
              </label>
              <select
                id="booking-package"
                value={selectedPackageId}
                onChange={(e) => {
                  onChangePackageId(e.target.value);
                  if (errors.packageId) {
                    setErrors((prev) => ({ ...prev, packageId: undefined }));
                  }
                  if (lastWhatsappUrl) {
                    setLastWhatsappUrl(null);
                  }
                }}
                aria-invalid={Boolean(errors.packageId)}
                aria-describedby={errors.packageId ? 'error-package' : undefined}
                className={`min-h-[50px] w-full rounded-xl border bg-white px-4 py-3 text-base font-medium text-[#12131C] transition-all focus:border-[#0A7CFF] focus:outline-none focus:ring-4 focus:ring-[#0A7CFF]/12 ${
                  errors.packageId ? 'border-red-500' : 'border-[#93C5FD]'
                }`}
              >
                <option value="">Select a package</option>
                {PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.selectLabel}
                  </option>
                ))}
              </select>
              {errors.packageId && (
                <p id="error-package" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.packageId}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="booking-full-name"
                  className="mb-1.5 block text-sm font-semibold text-[#12131C]"
                >
                  Full Name <span className="text-[#0A7CFF]">*</span>
                </label>
                <input
                  id="booking-full-name"
                  type="text"
                  autoComplete="name"
                  value={values.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                  className={`${inputBase} ${
                    errors.fullName ? 'border-red-500 bg-white' : 'border-[#DBEAFE]'
                  }`}
                />
                {errors.fullName && (
                  <p id="error-full-name" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Business Name */}
              <div>
                <label
                  htmlFor="booking-business-name"
                  className="mb-1.5 block text-sm font-semibold text-[#12131C]"
                >
                  Business Name <span className="text-[#0A7CFF]">*</span>
                </label>
                <input
                  id="booking-business-name"
                  type="text"
                  autoComplete="organization"
                  value={values.businessName}
                  onChange={(e) => updateField('businessName', e.target.value)}
                  placeholder="Shop, brand, or service"
                  aria-invalid={Boolean(errors.businessName)}
                  aria-describedby={errors.businessName ? 'error-business-name' : undefined}
                  className={`${inputBase} ${
                    errors.businessName ? 'border-red-500 bg-white' : 'border-[#DBEAFE]'
                  }`}
                />
                {errors.businessName && (
                  <p
                    id="error-business-name"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-600"
                  >
                    {errors.businessName}
                  </p>
                )}
              </div>

              {/* WhatsApp Number */}
              <div>
                <label
                  htmlFor="booking-whatsapp"
                  className="mb-1.5 block text-sm font-semibold text-[#12131C]"
                >
                  WhatsApp Number <span className="text-[#0A7CFF]">*</span>
                </label>
                <input
                  id="booking-whatsapp"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  value={values.whatsapp}
                  onChange={(e) => updateField('whatsapp', e.target.value)}
                  placeholder="10-digit mobile number"
                  aria-invalid={Boolean(errors.whatsapp)}
                  aria-describedby={errors.whatsapp ? 'error-whatsapp' : undefined}
                  className={`${inputBase} ${
                    errors.whatsapp ? 'border-red-500 bg-white' : 'border-[#DBEAFE]'
                  }`}
                />
                {errors.whatsapp && (
                  <p id="error-whatsapp" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.whatsapp}
                  </p>
                )}
              </div>

              {/* City/Area */}
              <div>
                <label
                  htmlFor="booking-city"
                  className="mb-1.5 block text-sm font-semibold text-[#12131C]"
                >
                  City / Area
                </label>
                <input
                  id="booking-city"
                  type="text"
                  autoComplete="address-level2"
                  value={values.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  placeholder="Your city or locality"
                  className={`${inputBase} border-[#DBEAFE]`}
                />
              </div>

              {/* Business Type */}
              <div>
                <label
                  htmlFor="booking-business-type"
                  className="mb-1.5 block text-sm font-semibold text-[#12131C]"
                >
                  Business Type
                </label>
                <select
                  id="booking-business-type"
                  value={values.businessType}
                  onChange={(e) => updateField('businessType', e.target.value)}
                  className={`${inputBase} border-[#DBEAFE]`}
                >
                  <option value="">Select type</option>
                  {BUSINESS_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Preferred Time */}
              <div>
                <label
                  htmlFor="booking-time"
                  className="mb-1.5 block text-sm font-semibold text-[#12131C]"
                >
                  Preferred Time
                </label>
                <select
                  id="booking-time"
                  value={values.preferredTime}
                  onChange={(e) => updateField('preferredTime', e.target.value)}
                  className={`${inputBase} border-[#DBEAFE]`}
                >
                  <option value="">Anytime</option>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              {/* Preferred Meeting Date */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="booking-date"
                  className="mb-1.5 block text-sm font-semibold text-[#12131C]"
                >
                  Preferred Meeting Date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  min={today}
                  value={values.preferredDate}
                  onChange={(e) => updateField('preferredDate', e.target.value)}
                  aria-invalid={Boolean(errors.preferredDate)}
                  aria-describedby={errors.preferredDate ? 'error-date' : undefined}
                  className={`${inputBase} ${
                    errors.preferredDate ? 'border-red-500 bg-white' : 'border-[#DBEAFE]'
                  }`}
                />
                {errors.preferredDate && (
                  <p id="error-date" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.preferredDate}
                  </p>
                )}
              </div>
            </div>

            {/* Message */}
            <div className="mt-4 sm:mt-5">
              <label
                htmlFor="booking-message"
                className="mb-1.5 block text-sm font-semibold text-[#12131C]"
              >
                Message <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <textarea
                id="booking-message"
                rows={3}
                value={values.message}
                onChange={(e) => updateField('message', e.target.value)}
                placeholder="Tell us about your product, offer, shop, or event"
                className={`${inputBase} min-h-[104px] resize-y border-[#DBEAFE]`}
              />
            </div>

            {/* Submit area observed so the floating WhatsApp button never overlaps */}
            <div ref={submitAreaRef} className="mt-7">
              <button
                type="submit"
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#0A7CFF] to-[#1D4ED8] px-6 font-heading text-base font-semibold text-white shadow-[0_14px_30px_-10px_rgba(10,124,255,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#1D4ED8] hover:to-[#1E40AF] active:translate-y-0 active:scale-[0.99]"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Book on WhatsApp</span>
              </button>

              <p className="mt-3 text-center text-xs leading-relaxed text-[#334155] sm:text-sm">
                WhatsApp will open with your details. Press Send to submit. The meeting is
                confirmed only after a reply.
              </p>

              {lastWhatsappUrl && (
                <div
                  role="status"
                  className="mt-4 flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#93C5FD] bg-[#F4F8FF] p-4 text-center sm:flex-row sm:text-left"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0A7CFF]"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-medium text-[#12131C]">
                      Your booking message is ready. If WhatsApp did not open automatically,
                      tap the button.
                    </p>
                  </div>
                  <a
                    href={lastWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[#0A7CFF] px-5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1D4ED8]"
                  >
                    <span>Open WhatsApp</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
