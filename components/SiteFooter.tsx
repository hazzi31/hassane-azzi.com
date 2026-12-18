import Link from 'next/link';
import {getTranslations} from 'next-intl/server';

export default async function SiteFooter({locale}: {locale: string}) {
  const t = await getTranslations();

  return (
    <footer>
      <div><b>HA<span>.</span></b> {t('footer.copyright')}</div>
      <div className="footer-links">
        <Link href={`/${locale}/certifications`}>{t('nav.certifications')}</Link>
        <a href="https://github.com/hazzi31" target="_blank" rel="noreferrer">GitHub</a>
        <a
          href="https://www.linkedin.com/in/hassane-azzi-312a8024/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
        <a href="mailto:azzi.hassane@gmail.com">Email</a>
        <Link href={`/${locale}/privacy`}>{t('footer.privacy')}</Link>
      </div>
    </footer>
  );
}
