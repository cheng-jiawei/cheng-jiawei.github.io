'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Lock, Mail, Send, User, UserX } from 'lucide-react';
import { useMessages } from '@/lib/i18n/useMessages';
import { useLocaleStore } from '@/lib/stores/localeStore';
import { submitGuestbookMessage } from '@/lib/interactions';

interface GuestbookProps {
  title?: string;
  apiUrl?: string;
  fallbackEmail?: string;
}

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export default function Guestbook({ title, apiUrl, fallbackEmail }: GuestbookProps) {
  const messages = useMessages();
  const locale = useLocaleStore((state) => state.locale);
  const resolvedTitle = title || messages.home.guestbook;

  const [anonymous, setAnonymous] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot field
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [networkError, setNetworkError] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationError(null);
    setNetworkError(false);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!anonymous && !trimmedName) {
      setValidationError(messages.guestbook.validationName);
      return;
    }

    if (!trimmedMessage) {
      setValidationError(messages.guestbook.validationMessage);
      return;
    }

    if (trimmedEmail && !EMAIL_REGEX.test(trimmedEmail)) {
      setValidationError(messages.guestbook.validationEmail);
      return;
    }

    setSubmitting(true);
    try {
      await submitGuestbookMessage(apiUrl, {
        anonymous,
        name: anonymous ? undefined : trimmedName,
        email: trimmedEmail || undefined,
        message: trimmedMessage,
        locale: locale === 'zh' ? 'zh' : 'en',
        website,
      });
      setSubmitted(true);
      setMessage('');
    } catch {
      setNetworkError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setValidationError(null);
    setNetworkError(false);
  };

  const buildMailtoHref = () => {
    if (!fallbackEmail) return '#';
    const subject = encodeURIComponent(
      locale === 'zh'
        ? `来自个人主页的留言（${anonymous ? '匿名' : name.trim() || '访客'}）`
        : `Message from Homepage (${anonymous ? 'Anonymous' : name.trim() || 'Visitor'})`
    );
    const body = encodeURIComponent(message.trim());
    return `mailto:${fallbackEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <motion.section
      id="guestbook"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.55 }}
    >
      <div className="mb-4">
        <h2 className="text-2xl font-serif font-bold text-primary">{resolvedTitle}</h2>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-neutral-500">
          <Lock className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
          <span>{messages.guestbook.subtitle}</span>
        </p>
      </div>

      <div className="bg-neutral-50 dark:bg-neutral-800 p-5 sm:p-6 rounded-lg shadow-sm border border-neutral-200 dark:border-[rgba(148,163,184,0.24)]">
        {submitted ? (
          <div className="py-4 text-center space-y-3">
            <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto" aria-hidden="true" />
            <div>
              <p className="text-base font-semibold text-primary">{messages.guestbook.successTitle}</p>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-500">
                {messages.guestbook.successBody}
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center px-3.5 py-1.5 rounded-md text-xs font-medium text-accent hover:bg-accent/10 transition-colors duration-200 cursor-pointer"
            >
              {messages.guestbook.sendAnother}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Named vs Anonymous mode switch */}
            <div
              role="group"
              aria-label={messages.home.guestbook}
              className="inline-flex rounded-lg bg-neutral-100 dark:bg-neutral-900 p-1 border border-neutral-200/80 dark:border-neutral-700/60"
            >
              <button
                type="button"
                onClick={() => {
                  setAnonymous(false);
                  setValidationError(null);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 cursor-pointer ${
                  !anonymous
                    ? 'bg-background text-primary shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-500 hover:text-primary'
                }`}
              >
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{messages.guestbook.namedMode}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setAnonymous(true);
                  setValidationError(null);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 cursor-pointer ${
                  anonymous
                    ? 'bg-background text-primary shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-500 hover:text-primary'
                }`}
              >
                <UserX className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{messages.guestbook.anonymousMode}</span>
              </button>
            </div>

            {/* Honeypot input hidden from human visitors */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="guestbook-website">Website</label>
              <input
                id="guestbook-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className={`grid grid-cols-1 ${!anonymous ? 'sm:grid-cols-2' : ''} gap-4`}>
              {!anonymous && (
                <div>
                  <label
                    htmlFor="guestbook-name"
                    className="block text-xs font-medium text-neutral-700 dark:text-neutral-600 mb-1.5"
                  >
                    {messages.guestbook.nameLabel}
                  </label>
                  <input
                    id="guestbook-name"
                    name="name"
                    type="text"
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={messages.guestbook.namePlaceholder}
                    className="w-full rounded-lg border border-neutral-200 dark:border-neutral-700 bg-background px-3 py-2 text-sm text-foreground placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-colors"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="guestbook-email"
                  className="block text-xs font-medium text-neutral-700 dark:text-neutral-600 mb-1.5"
                >
                  {messages.guestbook.emailLabel}
                </label>
                <input
                  id="guestbook-email"
                  name="email"
                  type="email"
                  maxLength={254}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={messages.guestbook.emailPlaceholder}
                  className="w-full rounded-lg border border-neutral-200 dark:border-neutral-700 bg-background px-3 py-2 text-sm text-foreground placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="guestbook-message"
                  className="block text-xs font-medium text-neutral-700 dark:text-neutral-600"
                >
                  {messages.guestbook.messageLabel}
                </label>
                {message.length > 0 && (
                  <span className="text-xs text-neutral-400">{message.length}/2000</span>
                )}
              </div>
              <textarea
                id="guestbook-message"
                name="message"
                rows={4}
                maxLength={2000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={messages.guestbook.messagePlaceholder}
                className="w-full rounded-lg border border-neutral-200 dark:border-neutral-700 bg-background px-3 py-2 text-sm text-foreground placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-colors resize-y"
              />
            </div>

            {validationError && (
              <p role="alert" className="text-xs text-red-600 dark:text-red-400">
                {validationError}
              </p>
            )}

            {networkError && (
              <div
                role="alert"
                className="rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700/40 p-3 text-xs text-amber-800 dark:text-amber-300 space-y-2"
              >
                <p>{messages.guestbook.errorFallback}</p>
                {fallbackEmail && (
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-1.5 font-medium text-accent hover:text-accent-dark underline underline-offset-2"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{messages.guestbook.mailtoFallback}</span>
                  </a>
                )}
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-lg bg-accent hover:bg-accent-dark disabled:opacity-60 text-white px-4 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? messages.guestbook.submitting : messages.guestbook.submit}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </motion.section>
  );
}
