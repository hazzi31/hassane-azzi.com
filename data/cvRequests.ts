// CVs available on request (contact page, #cv).
//
// All four documents are listed here; each locale of the site shows only the
// two documents written in its own language (see cvDocumentsForLocale).
//
// The site holds no CV file and no download link: each button only opens a
// pre-filled e-mail. The PDFs stay in a private folder outside this public
// repository and are sent by hand once a request has been accepted.

export const CV_REQUEST_EMAIL = 'azzi.hassane@gmail.com';

export const cvCategories = ['industry', 'academic'] as const;
export type CvCategory = (typeof cvCategories)[number];

export const cvLanguages = ['en', 'fr'] as const;
export type CvLanguage = (typeof cvLanguages)[number];

export function isCvLanguage(value: string): value is CvLanguage {
  return (cvLanguages as readonly string[]).includes(value);
}

export type CvDocument = {
  category: CvCategory;
  /** Language of the document. */
  language: CvLanguage;
  /** Document name, shown on the page of the matching locale. */
  name: string;
  /** Request button, in the language of the document. */
  button: string;
  /** E-mail subject, in the language of the document. */
  subject: string;
};

export const cvDocuments: CvDocument[] = [
  {
    category: 'industry',
    language: 'en',
    name: 'CV – Industry / Engineering – English',
    button: 'Request access',
    subject: 'CV Request – Industry / Engineering',
  },
  {
    category: 'industry',
    language: 'fr',
    name: 'CV – Industrie / Ingénierie – Français',
    button: "Demander l'accès",
    subject: 'Demande de CV – Industrie / Ingénierie',
  },
  {
    category: 'academic',
    language: 'en',
    name: 'CV – Academic / Research – English',
    button: 'Request access',
    subject: 'CV Request – Academic / Research',
  },
  {
    category: 'academic',
    language: 'fr',
    name: 'CV – Académique / Recherche – Français',
    button: "Demander l'accès",
    subject: 'Demande de CV – Académique / Recherche',
  },
];

/**
 * The documents shown for a site locale: one per category, in the locale's
 * language, in category order. Unknown locales fall back to English.
 */
export function cvDocumentsForLocale(locale: string): CvDocument[] {
  const language: CvLanguage = isCvLanguage(locale) ? locale : 'en';
  return cvCategories.flatMap((category) =>
    cvDocuments.filter((doc) => doc.category === category && doc.language === language),
  );
}

/** mailto: link with an encoded subject and body (CRLF line breaks, RFC 6068). */
export function cvRequestHref(subject: string, body: string): string {
  const params = [
    `subject=${encodeURIComponent(subject)}`,
    `body=${encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))}`,
  ].join('&');
  return `mailto:${CV_REQUEST_EMAIL}?${params}`;
}
