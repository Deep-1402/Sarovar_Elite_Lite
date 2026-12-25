'use client';

import { useState, type FormEvent } from 'react';
import {
  Car,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import SocialIcon from '@/components/shared/SocialIcon';
import siteConfig from '@/data/site.json';
import pagesContent from '@/data/pages.json';
import { buildWhatsAppLink } from '@/lib/buildWhatsAppLink';
import { useWhatsAppPicker } from '@/contexts/WhatsAppContext';
import SectionLabel from '@/components/shared/SectionLabel';
import PhoneNumbersList from '@/components/shared/PhoneNumbersList';
import WhatsAppLink from '@/components/shared/WhatsAppLink';
import NearbyLocations from '@/components/shared/NearbyLocations';
import MapEmbed from '@/components/contact/MapEmbed';
import type { PagesContent, SiteConfig } from '@/types';

const typedSite = siteConfig as SiteConfig;
const typedPages = pagesContent as PagesContent;

export default function ContactPageClient() {
  const { contactPage } = typedPages;
  const { isEnabled, whatsappPhones, openWhatsApp } = useWhatsAppPicker();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(contactPage.formTopics[0] ?? '');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const canSendWhatsApp = isEnabled && whatsappPhones.length > 0;
  const activeSocials = (typedSite.socials ?? []).filter(
    (s) => typeof s.url === 'string' && s.url.trim().length > 0,
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSendWhatsApp) return;

    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (!name.trim()) nextErrors.name = contactPage.formValidation.nameRequired;
    if (!email.trim()) {
      nextErrors.email = contactPage.formValidation.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = contactPage.formValidation.emailInvalid;
    }
    if (!message.trim()) nextErrors.message = contactPage.formValidation.messageRequired;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const composed = [
      `Hello ${typedSite.name}!`,
      `Topic: ${topic}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      phone.trim() ? `Mobile: ${phone.trim()}` : null,
      `Message: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    if (whatsappPhones.length === 1) {
      const url = buildWhatsAppLink(composed, whatsappPhones[0].whatsappDigits);
      if (url) window.open(url, '_blank', 'noopener,noreferrer');
      setSubmitted(true);
    } else {
      openWhatsApp(composed, {
        title: typedSite.header.whatsappModalTitle,
        onSelect: () => setSubmitted(true),
      });
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div>
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-b pb-8" style={{ borderColor: 'var(--border-subtle)' }}>
            <SectionLabel
              index={typedSite.estdYear}
              label={contactPage.eyebrow}
              accentColor="var(--accent-cognac)"
            />
            <h1
              className="mt-4 font-display text-4xl font-semibold sm:text-5xl lg:text-6xl"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {contactPage.heading}
            </h1>
            <p
              className="mt-3 max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {contactPage.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Property Direct Contact Card */}
            <div
              className="space-y-6 rounded-3xl p-6 sm:p-8 lg:col-span-5"
              style={{
                backgroundColor: 'var(--surface-pearl)',
                border: '1px solid var(--border-warm)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div className="flex items-start gap-3.5">
                <MapPin
                  size={20}
                  className="mt-0.5 shrink-0"
                  style={{ color: 'var(--accent-cognac)' }}
                  aria-hidden="true"
                />
                <div>
                  <h2
                    className="font-mono text-xs font-semibold uppercase tracking-[0.18em]"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {contactPage.addressLabel}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                    {typedSite.address}
                  </p>
                </div>
              </div>

              <div className="border-t pt-5" style={{ borderColor: 'var(--border-subtle)' }}>
                <h2
                  className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {contactPage.phoneLabel}
                </h2>
                <PhoneNumbersList />

                {typedSite.email && (
                  <a
                    href={`mailto:${typedSite.email}`}
                    className="mt-2 inline-flex items-center gap-2 text-sm hover:underline"
                    style={{ color: 'var(--brand-prussian)' }}
                  >
                    <Mail size={15} aria-hidden="true" />
                    <span>{typedSite.email}</span>
                  </a>
                )}
              </div>

              <div className="space-y-3 border-t pt-5" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="flex items-start gap-3">
                  <Clock size={18} className="mt-0.5 shrink-0" style={{ color: 'var(--accent-brass)' }} aria-hidden="true" />
                  <div className="text-sm">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                      {contactPage.hoursLabel}
                    </p>
                    <p className="mt-1 font-medium" style={{ color: 'var(--brand-prussian)' }}>
                      {contactPage.hoursValue}
                    </p>
                    {(typedSite.checkInTime || typedSite.checkOutTime) && (
                      <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                        {typedSite.checkInTime ? `Check-in: ${typedSite.checkInTime}` : ''}
                        {typedSite.checkInTime && typedSite.checkOutTime ? ' · ' : ''}
                        {typedSite.checkOutTime ? `Check-out: ${typedSite.checkOutTime}` : ''}
                      </p>
                    )}
                  </div>
                </div>

                {typedSite.parkingNote && (
                  <div className="flex items-start gap-3">
                    <Car size={18} className="mt-0.5 shrink-0" style={{ color: 'var(--accent-olive)' }} aria-hidden="true" />
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                        {contactPage.parkingLabel}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                        {typedSite.parkingNote}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <WhatsAppLink
                  message={contactPage.whatsappMessage}
                  modalTitle={typedSite.header.whatsappModalTitle}
                  className="btn-prussian inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                  style={{
                    backgroundColor: 'var(--brand-prussian)',
                    color: 'var(--surface-alabaster)',
                  }}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>{contactPage.whatsappButtonText}</span>
                </WhatsAppLink>

                {typedSite.googleMapsUrl && (
                  <a
                    href={typedSite.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-prussian inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold"
                    style={{
                      borderColor: 'var(--border-warm)',
                      color: 'var(--brand-prussian)',
                    }}
                  >
                    <span>{contactPage.directionsText}</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}

                {activeSocials.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {activeSocials.map((social) => (
                      <a
                        key={social.platform}
                        href={social.url!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium"
                        style={{
                          backgroundColor: 'var(--surface-limestone)',
                          color: 'var(--brand-prussian)',
                        }}
                      >
                        <SocialIcon platform={social.platform} className="h-3.5 w-3.5" />
                        <span>{social.label ?? social.platform}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Enquiry Form Builder */}
            <div
              className="rounded-3xl p-6 sm:p-8 lg:col-span-7"
              style={{
                backgroundColor: 'var(--surface-pearl)',
                border: '1px solid var(--border-warm)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <h2
                className="font-display text-2xl font-semibold sm:text-3xl"
                style={{ color: 'var(--brand-prussian)' }}
              >
                {contactPage.formHeading}
              </h2>

              {!canSendWhatsApp ? (
                <div
                  className="mt-6 rounded-2xl p-6"
                  style={{
                    backgroundColor: 'var(--surface-limestone)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <p className="text-sm font-medium" style={{ color: 'var(--brand-prussian)' }}>
                    {contactPage.formUnavailableText}
                  </p>
                  <div className="mt-4">
                    <PhoneNumbersList />
                  </div>
                </div>
              ) : submitted ? (
                <div
                  className="mt-6 rounded-2xl p-6 text-center sm:p-8"
                  style={{
                    backgroundColor: 'var(--surface-sage-tint)',
                    border: '1px solid rgba(74, 93, 35, 0.25)',
                  }}
                >
                  <CheckCircle2
                    size={36}
                    className="mx-auto"
                    style={{ color: 'var(--accent-olive)' }}
                    aria-hidden="true"
                  />
                  <h3
                    className="mt-3 font-display text-2xl font-semibold"
                    style={{ color: 'var(--brand-prussian)' }}
                  >
                    {contactPage.formSuccessTitle}
                  </h3>
                  <p className="mt-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {contactPage.formSuccessBody}
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="btn-prussian mt-5 inline-flex min-h-[44px] cursor-pointer items-center rounded-full px-5 py-2 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--brand-prussian)',
                      color: 'var(--surface-alabaster)',
                    }}
                  >
                    {contactPage.formSuccessReset}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {contactPage.formNameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder={contactPage.formNamePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="mt-1.5 min-h-[46px] w-full rounded-xl border px-3.5 py-2.5 text-base outline-none focus:border-[var(--brand-prussian)] sm:text-sm"
                        style={{
                          backgroundColor: 'var(--surface-alabaster)',
                          borderColor: errors.name ? '#B91C1C' : 'var(--border-warm)',
                        }}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1 text-xs text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {contactPage.formEmailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder={contactPage.formEmailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="mt-1.5 min-h-[46px] w-full rounded-xl border px-3.5 py-2.5 text-base outline-none focus:border-[var(--brand-prussian)] sm:text-sm"
                        style={{
                          backgroundColor: 'var(--surface-alabaster)',
                          borderColor: errors.email ? '#B91C1C' : 'var(--border-warm)',
                        }}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1 text-xs text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {contactPage.formPhoneLabel}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={contactPage.formPhonePlaceholder}
                        className="mt-1.5 min-h-[46px] w-full rounded-xl border px-3.5 py-2.5 text-base outline-none focus:border-[var(--brand-prussian)] sm:text-sm"
                        style={{
                          backgroundColor: 'var(--surface-alabaster)',
                          borderColor: 'var(--border-warm)',
                        }}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {contactPage.formTopicLabel}
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-1.5 min-h-[46px] w-full rounded-xl border px-3.5 py-2.5 text-base outline-none focus:border-[var(--brand-prussian)] sm:text-sm"
                        style={{
                          backgroundColor: 'var(--surface-alabaster)',
                          borderColor: 'var(--border-warm)',
                        }}
                      >
                        {contactPage.formTopics.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {contactPage.formMessageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder={contactPage.formMessagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-base outline-none focus:border-[var(--brand-prussian)] sm:text-sm"
                      style={{
                        backgroundColor: 'var(--surface-alabaster)',
                        borderColor: errors.message ? '#B91C1C' : 'var(--border-warm)',
                      }}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1 text-xs text-red-700">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn-prussian inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold sm:w-auto"
                    style={{
                      backgroundColor: 'var(--brand-prussian)',
                      color: 'var(--surface-alabaster)',
                    }}
                  >
                    <Send size={15} aria-hidden="true" />
                    <span>{contactPage.formSubmitText}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Interactive Map Section */}
          <div className="mt-12">
            <h2
              className="mb-4 font-display text-2xl font-semibold sm:text-3xl"
              style={{ color: 'var(--brand-prussian)' }}
            >
              {contactPage.mapHeading}
            </h2>
            <MapEmbed heightClass="h-[380px] sm:h-[460px]" />
          </div>
        </div>
      </section>

      <NearbyLocations />
    </div>
  );
}
