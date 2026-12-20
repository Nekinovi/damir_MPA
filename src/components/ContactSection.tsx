import { FormEvent, useState } from 'react';
import { Check } from 'lucide-react';
import { UI, t } from '../data/catalog';
import { Lang } from '../types';

interface ContactSectionProps {
  lang: Lang;
  defaultSubject?: string;
}

export function ContactSection({ lang, defaultSubject = '' }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(defaultSubject);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) {
      setError(
        lang === 'bs'
          ? 'Molimo popunite ime, ispravan email i poruku.'
          : 'Please enter your name, a valid email, and a message.'
      );
      return;
    }
    setError('');
    setSubmitted(true);
  }

  return (
    <section id="kontakt" className="py-10 lg:py-16">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs tracking-[0.18em] uppercase text-[#656058]">
              {t(UI.contact.eyebrow, lang)}
            </p>
            <h2 className="font-serif text-[32px] lg:text-[38px] font-normal leading-[1.15] text-[#262523]">
              {t(UI.contact.title, lang)}
            </h2>
            <p className="text-[15px] text-[#656058] max-w-[40ch] leading-relaxed">
              {t(UI.contact.body, lang)}
            </p>
            <div className="pt-4 space-y-1 text-sm text-[#4f4b45]">
              <p>Baščaršija, Sarajevo</p>
              <p>atelje@primjer.ba</p>
              <p className="tabular-nums">+387 61 000 000</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="bg-[#eceae4] p-8 space-y-4">
                <div className="flex items-center gap-2.5 text-[#4e5340]">
                  <Check className="w-5 h-5" />
                  <h3 className="font-serif text-2xl font-normal text-[#262523]">
                    {t(UI.contact.sentTitle, lang)}
                  </h3>
                </div>
                <p className="text-sm text-[#4f4b45] max-w-[52ch] leading-relaxed">
                  {t(UI.contact.sentBody, lang)}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="text-xs tracking-[0.12em] uppercase border border-[#262523] px-5 py-2.5 hover:bg-[#262523] hover:text-[#f7f5f1] transition-colors"
                >
                  {t(UI.contact.another, lang)}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs tracking-[0.12em] uppercase text-[#656058] mb-2"
                    >
                      {t(UI.contact.name, lang)}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-transparent border border-[#ddd9d1] text-sm text-[#262523] focus:border-[#262523] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs tracking-[0.12em] uppercase text-[#656058] mb-2"
                    >
                      {t(UI.contact.email, lang)}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-transparent border border-[#ddd9d1] text-sm text-[#262523] focus:border-[#262523] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs tracking-[0.12em] uppercase text-[#656058] mb-2"
                  >
                    {t(UI.contact.message, lang)}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 bg-transparent border border-[#ddd9d1] text-sm text-[#262523] focus:border-[#262523] focus:outline-none resize-y"
                  />
                </div>
                {error && <p className="text-sm text-[#8b2e24]" role="alert">{error}</p>}
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-[#262523] text-[#f7f5f1] text-xs tracking-[0.14em] uppercase hover:bg-[#4e5340] transition-colors"
                >
                  {t(UI.contact.send, lang)}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
