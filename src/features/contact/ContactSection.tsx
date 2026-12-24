import { useState } from "react";
import { SectionContainer } from "../../components/ui/SectionContainer";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { SITE_CONFIG } from "../../config/site";
import { useLanguage } from "../../hooks/useLanguage";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const { language, t } = useLanguage();
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const cvFile = SITE_CONFIG.cvFiles[language];

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(SITE_CONFIG.formspreeEndpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <SectionContainer id="contact" className="bg-surface-elevated text-center">
      <div className="max-w-4xl mx-auto">
        <SectionHeader eyebrow={t.contact.eyebrow} title={t.contact.title} />

        {/* Contact Form Card */}
        <form
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto space-y-6 p-6 sm:p-8 rounded-2xl bg-surface-card border border-subtle shadow-sm"
        >
          <div className="relative">
            <input
              type="text"
              name="name"
              required
              placeholder={t.contact.placeholders.name}
              className="peer w-full border-b border-strong focus:outline-none py-2.5 text-sm tracking-wide bg-transparent text-primary placeholder:text-secondary"
            />
            <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-accent transition-all duration-300 peer-focus:w-full" />
          </div>

          <div className="relative">
            <input
              type="email"
              name="email"
              required
              placeholder={t.contact.placeholders.email}
              className="peer w-full border-b border-strong focus:outline-none py-2.5 text-sm tracking-wide bg-transparent text-primary placeholder:text-secondary"
            />
            <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-accent transition-all duration-300 peer-focus:w-full" />
          </div>

          <div className="relative">
            <textarea
              name="message"
              required
              rows={4}
              placeholder={t.contact.placeholders.message}
              className="peer w-full border-b border-strong focus:outline-none py-2.5 text-sm tracking-wide resize-none bg-transparent text-primary placeholder:text-secondary"
            />
            <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-accent transition-all duration-300 peer-focus:w-full" />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full py-3.5 rounded-xl bg-accent text-white font-abel uppercase tracking-[0.2em] text-sm hover:bg-accent-hover disabled:opacity-60 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          >
            {status === "submitting" ? t.contact.sending : t.contact.send}
          </button>

          {status === "success" && (
            <p
              role="status"
              className="text-sm font-abel text-emerald-600 dark:text-emerald-400 animate-fade-in"
            >
              {t.contact.successMessage}
            </p>
          )}
          {status === "error" && (
            <p
              role="alert"
              className="text-sm font-abel text-accent animate-fade-in"
            >
              {t.contact.errorMessage}
            </p>
          )}
        </form>

        {/* Download CV CTA */}
        <div className="mt-8">
          <a
            href={cvFile}
            download
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-accent text-accent hover:bg-accent hover:text-white font-abel uppercase tracking-[0.18em] text-xs sm:text-sm transition-all duration-300"
          >
            <i className="bx bx-download text-lg" aria-hidden="true" />
            <span>{t.contact.downloadCv}</span>
          </a>
        </div>

        {/* Contact Info Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
          <a
            href={SITE_CONFIG.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center p-5 rounded-2xl bg-surface-card border border-subtle hover:border-accent/60 hover:-translate-y-1 transition-all duration-300"
          >
            <i
              className="bx bxl-whatsapp text-2xl mb-2 text-primary group-hover:text-accent transition-colors"
              aria-hidden="true"
            />
            <span className="text-secondary group-hover:text-primary transition-colors">
              {SITE_CONFIG.contact.phoneDisplay}
            </span>
          </a>

          <a
            href={SITE_CONFIG.contact.emailHref}
            className="group flex flex-col items-center p-5 rounded-2xl bg-surface-card border border-subtle hover:border-accent/60 hover:-translate-y-1 transition-all duration-300"
          >
            <i
              className="bx bxs-envelope text-2xl mb-2 text-primary group-hover:text-accent transition-colors"
              aria-hidden="true"
            />
            <span className="text-secondary group-hover:text-primary transition-colors">
              {SITE_CONFIG.contact.email}
            </span>
          </a>

          <div className="flex flex-col items-center p-5 rounded-2xl bg-surface-card border border-subtle">
            <i
              className="bx bxs-map text-2xl mb-2 text-primary"
              aria-hidden="true"
            />
            <span className="text-secondary">{t.contact.location}</span>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-14">
          <p className="text-xs sm:text-sm font-abel uppercase text-secondary tracking-[0.25em] mb-5">
            {t.contact.socialHeading}
          </p>
          <div className="flex justify-center gap-5">
            {SITE_CONFIG.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="w-12 h-12 rounded-full bg-surface-card border border-subtle text-secondary hover:text-white hover:bg-accent hover:border-accent hover:-translate-y-1 flex items-center justify-center text-2xl transition-all duration-300 shadow-sm"
              >
                <i className={`bx ${social.icon}`} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
