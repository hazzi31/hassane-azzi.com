import {getLocale, getTranslations} from 'next-intl/server';
import {Mail} from 'lucide-react';
import {cvCategories, cvDocuments, cvRequestHref} from '../data/cvRequests';

// CVs on request: two categories × two languages. Each button opens a
// pre-filled e-mail (written in the interface language); nothing is downloaded.
export default async function CvRequests() {
  const locale = await getLocale();
  const t = await getTranslations('contact.cv');

  return (
    <div className="cv-requests" id="cv">
      <h2 className="cv-requests-title">{t('title')}</h2>

      {cvCategories.map((category) => (
        <section className="cv-request-group" key={category} aria-labelledby={`cv-${category}`}>
          <h3 id={`cv-${category}`}>{t(`categories.${category}.title`)}</h3>
          <p className="cv-request-desc">{t(`categories.${category}.description`)}</p>
          <ul className="cv-doc-list">
            {cvDocuments
              .filter((doc) => doc.category === category)
              .map((doc) => {
                const id = `cv-${category}-${doc.language}`;
                const body = t('mail.body', {
                  category: t(`categories.${category}.mailName`),
                  language: t(`languages.${doc.language}`),
                });
                return (
                  <li className="cv-doc" key={id}>
                    <p className="cv-doc-text">
                      <span className="cv-doc-lang">{doc.language === 'en' ? 'English' : 'Français'}</span>
                      <span className="cv-doc-name" id={id} lang={doc.language === locale ? undefined : doc.language}>
                        {doc.name}
                      </span>
                    </p>
                    <a
                      className="cv-request-button"
                      href={cvRequestHref(doc.subject, body)}
                      lang={doc.language === locale ? undefined : doc.language}
                      aria-describedby={id}
                    >
                      {doc.button} <Mail size={15} aria-hidden="true"/>
                    </a>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}

      <p className="cv-requests-note">{t('note')}</p>
    </div>
  );
}
