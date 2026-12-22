import {getLocale, getTranslations} from 'next-intl/server';
import {Mail} from 'lucide-react';
import {cvDocumentsForLocale, cvRequestHref} from '../data/cvRequests';

// CVs on request: one block per category, showing only the document written in
// the language of the site (/fr → French CVs, /en → English CVs). Each button
// opens a pre-filled e-mail in that language; nothing is downloaded.
export default async function CvRequests() {
  const locale = await getLocale();
  const t = await getTranslations('contact.cv');

  return (
    <div className="cv-requests" id="cv">
      <h2 className="cv-requests-title">{t('title')}</h2>

      {cvDocumentsForLocale(locale).map((doc) => {
        const {category} = doc;
        const id = `cv-${category}-${doc.language}`;
        const body = t('mail.body', {
          category: t(`categories.${category}.mailName`),
          language: t(`languages.${doc.language}`),
        });
        return (
          <section className="cv-request-group" key={id} aria-labelledby={`cv-${category}`}>
            <h3 id={`cv-${category}`}>{t(`categories.${category}.title`)}</h3>
            <p className="cv-request-desc">{t(`categories.${category}.description`)}</p>
            <div className="cv-doc">
              <p className="cv-doc-name" id={id}>{doc.name}</p>
              <a className="cv-request-button" href={cvRequestHref(doc.subject, body)} aria-describedby={id}>
                {doc.button} <Mail size={15} aria-hidden="true"/>
              </a>
            </div>
          </section>
        );
      })}

      <p className="cv-requests-note">{t('note')}</p>
    </div>
  );
}
