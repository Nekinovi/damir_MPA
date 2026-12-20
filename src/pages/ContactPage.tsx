import { UI, t } from '../data/catalog';
import { buildHash } from '../lib/router';
import { Lang } from '../types';
import { ContactSection } from '../components/ContactSection';

interface ContactPageProps {
  lang: Lang;
}

export function ContactPage({ lang }: ContactPageProps) {
  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-[1160px] mx-auto px-6">
        <nav aria-label="Breadcrumb" className="text-xs text-[#656058] mb-2 flex items-center gap-2">
          <a href={buildHash({ name: 'home' })} className="hover:text-[#262523]">
            {lang === 'bs' ? 'Početna' : 'Home'}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#262523]">{t(UI.nav.contact, lang)}</span>
        </nav>
      </div>
      <ContactSection lang={lang} />
    </div>
  );
}
