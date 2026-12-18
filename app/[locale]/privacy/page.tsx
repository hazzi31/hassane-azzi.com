import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {pageMetadata} from '../../../i18n/seo';
import SiteHeader from '../../../components/SiteHeader';
import SiteFooter from '../../../components/SiteFooter';
import {SectionTitle} from '../../../components/sections/SectionHeading';

type PrivacySection = {title: string; paragraphs: string[]; items?: string[]; after?: string[]};

export async function generateMetadata({
  params,
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'privacy'});
  return pageMetadata(locale, '/privacy', t('metaTitle'), t('metaDescription'));
}

// Privacy policy: audience and performance measurement (Vercel), language cookie, rights.
export default async function PrivacyPage({
  params,
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations('privacy');
  const sections = t.raw('sections') as PrivacySection[];

  return (
    <main className="page-main">
      <SiteHeader locale={locale} path="/privacy"/>
      <section className="section page-section legal" id="privacy">
        <div className="section-label">{t('label')}</div>
        <SectionTitle part1={t('titlePart1')} emphasis={t('titleEmphasis')}/>
        <div className="legal-body">
          <p className="legal-updated">{t('updated')}</p>
          <p>{t('intro')}</p>
          {sections.map((s, i) => (
            <section key={s.title} aria-labelledby={`privacy-${i}`}>
              <h2 id={`privacy-${i}`}>{s.title}</h2>
              {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
              {s.items && <ul>{s.items.map((item) => <li key={item}>{item}</li>)}</ul>}
              {s.after?.map((p) => <p key={p}>{p}</p>)}
            </section>
          ))}
        </div>
      </section>
      <SiteFooter locale={locale}/>
    </main>
  );
}
