import { useEffect, useState, type FormEvent } from 'react';

interface ContactPageProps {
  initialSubject?: string;
  onClearInitialSubject?: () => void;
}

export function ContactPage({ initialSubject, onClearInitialSubject }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialSubject) {
      setMessage((prev) =>
        prev.trim().length === 0 ? `Inquiry regarding: ${initialSubject}\n\n` : prev
      );
      setSubmitted(false);
    }
  }, [initialSubject]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (!trimmedMessage) {
      setErrorMessage('Please tell us a little about your community space or inquiry.');
      return;
    }

    setErrorMessage(null);
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
    onClearInitialSubject?.();
  };

  return (
    <section className="py-12 md:py-16 px-4 md:px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Contact Details Column */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-md text-accent">Get in touch</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Start a conversation
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Whether you represent a school, civic trust, or artisan collective, we would love to hear about your community space.
            </p>
          </div>

          <div className="flex flex-col gap-4 p-6 rounded-md bg-light-surface-container-low border border-light-outline-variant">
            <div className="flex items-start gap-3">
              <span
                className="material-symbols-outlined text-title-lg text-light-primary mt-0.5 shrink-0"
                aria-hidden="true"
              >
                mail
              </span>
              <div>
                <p className="font-label text-label-md text-light-on-surface">Email</p>
                <a
                  href="mailto:hello@malnadstudio.org"
                  className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary hover:underline"
                >
                  hello@malnadstudio.org
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span
                className="material-symbols-outlined text-title-lg text-light-primary mt-0.5 shrink-0"
                aria-hidden="true"
              >
                call
              </span>
              <div>
                <p className="font-label text-label-md text-light-on-surface">Phone</p>
                <a
                  href="tel:+918041238890"
                  className="font-body text-body-md text-light-on-surface-variant tabular-nums hover:text-light-primary hover:underline"
                >
                  +91 80 4123 8890
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span
                className="material-symbols-outlined text-title-lg text-light-primary mt-0.5 shrink-0"
                aria-hidden="true"
              >
                location_on
              </span>
              <div>
                <p className="font-label text-label-md text-light-on-surface">Studios</p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  14th Cross, Malleswaram, Bengaluru 560003
                  <br />
                  Field Office: Kuvempu Road, Shivamogga 577201
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-7">
          <form
            id="contact-form"
            noValidate
            onSubmit={handleSubmit}
            className="p-6 md:p-8 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-6"
          >
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Send us a message
            </h2>

            {/* Name Field */}
            <label className="flex flex-col gap-1.5 w-full">
              <span className="font-label text-label-md text-light-on-surface">Full name</span>
              <input
                type="text"
                name="name"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Ananya Kulkarni"
                className="w-full px-4 py-3 rounded-DEFAULT border border-light-outline bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change ease-state-change"
              />
            </label>

            {/* Email Field */}
            <label className="flex flex-col gap-1.5 w-full">
              <span className="font-label text-label-md text-light-on-surface">Email address</span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                >
                  mail
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="ananya@civictrust.org"
                  inputMode="email"
                  className="w-full pl-10 pr-4 py-3 rounded-DEFAULT border border-light-outline bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change ease-state-change"
                />
              </div>
            </label>

            {/* Message Field */}
            <label className="flex flex-col gap-1.5 w-full">
              <span className="font-label text-label-md text-light-on-surface">Message</span>
              <textarea
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Tell us about your village, school, or partnership idea..."
                className="w-full px-4 py-3 rounded-DEFAULT border border-light-outline bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change ease-state-change"
              />
            </label>

            {errorMessage && (
              <div
                role="alert"
                className="p-4 rounded-DEFAULT bg-light-error-container text-light-on-error-container font-body text-body-md flex items-center gap-2.5"
              >
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  error
                </span>
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
                We respond to all inquiries within two business days.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Send message</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
              </button>
            </div>

            {submitted && (
              <div
                id="form-success"
                role="status"
                className="p-4 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container font-body text-body-md flex items-center gap-2.5"
              >
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <span>
                  Thank you for reaching out. Our Shivamogga studio team will reply shortly.
                </span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
