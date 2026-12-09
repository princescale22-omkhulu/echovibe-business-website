import { FormEvent, RefObject, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  INQUIRY_OPTIONS,
  ServiceOptionValue,
  WHATSAPP_DISPLAY,
  buildWhatsAppLink,
} from '../data/agencyData';

interface ContactSectionProps {
  selectedService: ServiceOptionValue;
  onChangeService: (service: ServiceOptionValue) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

interface SubmittedInquiry {
  name: string;
  contact: string;
  service: ServiceOptionValue;
  message: string;
  formattedText: string;
  whatsappUrl: string;
}

function isValidEmailOrPhone(value: string): boolean {
  const trimmed = value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (emailPattern.test(trimmed)) return true;

  const digitsOnly = trimmed.replace(/[\s\-().+]/g, '');
  return /^\d{9,15}$/.test(digitsOnly);
}

export function ContactSection({
  selectedService,
  onChangeService,
  nameInputRef,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const directWhatsAppUrl = buildWhatsAppLink(
    "Hi EchoVibe Media! I'd love to chat about my business."
  );

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_DISPLAY);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleCopyInquiry = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      setCopiedMessage(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }

    if (!isValidEmailOrPhone(trimmedContact)) {
      nextErrors.contact =
        'Enter a valid email address or phone number (e.g. 082 123 4567).';
    }

    if (trimmedMessage.length < 5) {
      nextErrors.message =
        'Tell us briefly about your business (at least 5 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    const formattedText = [
      `Hello EchoVibe Media! My name is ${trimmedName} (${trimmedContact}).`,
      `Service: ${selectedService}`,
      `Message: ${trimmedMessage}`,
    ].join('\n');

    const whatsappUrl = buildWhatsAppLink(formattedText);

    setSubmitted({
      name: trimmedName,
      contact: trimmedContact,
      service: selectedService,
      message: trimmedMessage,
      formattedText,
      whatsappUrl,
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setName('');
    setContact('');
    setMessage('');
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="bg-[#EAE1D8] py-12 md:py-20 relative overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <h2 className="font-headline text-[28px] md:text-[40px] leading-[1.2] tracking-[-0.015em] font-bold text-[#1C1B1B] text-balance">
            Got a business? Let&apos;s talk.
          </h2>
          <p className="font-body text-[17px] md:text-[18px] leading-[1.6] text-[#4B4640] max-w-prose text-pretty">
            Even if you&apos;re just starting out and figuring things out, drop
            us a message. We&apos;ll have a friendly chat about what makes sense
            for your business.
          </p>

          {/* WhatsApp CTA */}
          <div className="rounded-[24px] bg-[#2B2927] text-[#F5F0EC] p-6 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-[20px] leading-[1.4] font-semibold text-[#F5F0EC]">
                Prefer WhatsApp?
              </h3>
              <p className="font-body text-[14px] leading-[1.5] text-[#F5F0EC]/90">
                Send us a quick voice note or message anytime on{' '}
                <span className="font-mono tabular-nums">
                  {WHATSAPP_DISPLAY}
                </span>
                .
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#FDF8F7] text-[#1C1B1B] px-6 py-3.5 font-label text-[15px] font-semibold transition-transform duration-150 ease-out hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDF8F7]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F5F0EC]/30 bg-transparent text-[#F5F0EC] px-4 py-3.5 font-label text-[14px] font-semibold transition-colors duration-150 hover:bg-[#F5F0EC]/10 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDF8F7] cursor-pointer"
              >
                {copiedPhone ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Copy Number</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div
              role="status"
              className="rounded-[24px] bg-white border border-[#CDC5BD] p-8 flex flex-col gap-6"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-[#161513] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-[22px] font-bold text-[#1C1B1B]">
                    Your message is ready to send
                  </h3>
                  <p className="font-body text-[15px] text-[#4B4640]">
                    Thanks, {submitted.name}. Open WhatsApp below to send your
                    inquiry directly to our team, or copy your summary.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#F7F3F2] border border-[#CDC5BD] p-4 flex flex-col gap-2 text-[14px] text-[#1C1B1B]">
                <div className="flex flex-wrap items-center gap-2 text-[#4B4640]">
                  <span className="font-semibold text-[#1C1B1B]">
                    {submitted.service}
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{submitted.contact}</span>
                </div>
                <p className="font-body text-[15px] text-[#1C1B1B] whitespace-pre-line">
                  {submitted.message}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={submitted.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#161513] text-white px-6 py-3 font-label text-[15px] font-semibold transition-transform duration-150 ease-out hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#161513] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Open WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopyInquiry(submitted.formattedText)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EAE1D8] text-[#1C1B1B] border border-[#CDC5BD] px-5 py-3 font-label text-[15px] font-semibold transition-colors duration-150 hover:bg-[#E6E1DF] whitespace-nowrap cursor-pointer"
                >
                  {copiedMessage ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Message Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center px-3 py-2 font-label text-[14px] font-semibold text-[#4B4640] hover:text-[#1C1B1B] underline underline-offset-4 whitespace-nowrap cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[24px] bg-white border border-[#CDC5BD] p-6 sm:p-8 flex flex-col gap-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5 w-full">
                  <span className="font-label text-[15px] font-semibold text-[#1C1B1B]">
                    Your name
                  </span>
                  <input
                    ref={nameInputRef}
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder="e.g. Thabo Mokoena"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-2xl bg-[#F7F3F2] border px-4 py-3 font-body text-[16px] text-[#1C1B1B] placeholder:text-[#4B4640]/70 focus:outline-none focus:ring-1 ${
                      errors.name
                        ? 'border-[#BA1A1A] focus:border-[#BA1A1A] focus:ring-[#BA1A1A]'
                        : 'border-[#CDC5BD] focus:border-[#161513] focus:ring-[#161513]'
                    }`}
                  />
                  {errors.name && (
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#BA1A1A]">
                      <AlertCircle
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.name}</span>
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5 w-full">
                  <span className="font-label text-[15px] font-semibold text-[#1C1B1B]">
                    Email or phone
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      className="w-5 h-5 text-[#4B4640] absolute left-3.5 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      name="contact"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (errors.contact) {
                          setErrors((prev) => ({
                            ...prev,
                            contact: undefined,
                          }));
                        }
                      }}
                      placeholder="you@business.co.za"
                      aria-invalid={Boolean(errors.contact)}
                      className={`w-full rounded-2xl bg-[#F7F3F2] border pl-10 pr-4 py-3 font-body text-[16px] text-[#1C1B1B] placeholder:text-[#4B4640]/70 focus:outline-none focus:ring-1 ${
                        errors.contact
                          ? 'border-[#BA1A1A] focus:border-[#BA1A1A] focus:ring-[#BA1A1A]'
                          : 'border-[#CDC5BD] focus:border-[#161513] focus:ring-[#161513]'
                      }`}
                    />
                  </div>
                  {errors.contact && (
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#BA1A1A]">
                      <AlertCircle
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.contact}</span>
                    </span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-1.5 w-full">
                <span className="font-label text-[15px] font-semibold text-[#1C1B1B]">
                  What can we help you with?
                </span>
                <select
                  id="service-select"
                  name="service"
                  value={selectedService}
                  onChange={(e) =>
                    onChangeService(e.target.value as ServiceOptionValue)
                  }
                  className="w-full rounded-2xl bg-[#F7F3F2] border border-[#CDC5BD] px-4 py-3 font-body text-[16px] text-[#1C1B1B] focus:border-[#161513] focus:ring-1 focus:ring-[#161513] focus:outline-none"
                >
                  {INQUIRY_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5 w-full">
                <span className="font-label text-[15px] font-semibold text-[#1C1B1B]">
                  Tell us a little about your business
                </span>
                <textarea
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="What does your business do, and what would you like help with?"
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full rounded-2xl bg-[#F7F3F2] border px-4 py-3 font-body text-[16px] text-[#1C1B1B] placeholder:text-[#4B4640]/70 focus:outline-none focus:ring-1 ${
                    errors.message
                      ? 'border-[#BA1A1A] focus:border-[#BA1A1A] focus:ring-[#BA1A1A]'
                      : 'border-[#CDC5BD] focus:border-[#161513] focus:ring-[#161513]'
                  }`}
                />
                {errors.message && (
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#BA1A1A]">
                    <AlertCircle
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{errors.message}</span>
                  </span>
                )}
              </label>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#161513] text-white px-6 py-3 font-label text-[15px] font-semibold transition-transform duration-150 ease-out hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#161513] focus-visible:ring-offset-2 cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="font-body text-[14px] text-[#4B4640]">
                  We usually reply the same day.
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
