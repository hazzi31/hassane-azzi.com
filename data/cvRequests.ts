// CVs available on request (contact page, #cv).
//
// The site holds no CV file and no download link: each button only opens a
// pre-filled e-mail. The PDFs stay in a private folder outside this public
// repository and are sent by hand once a request has been accepted.

export const CV_REQUEST_EMAIL = 'azzi.hassane@gmail.com';

export const cvCategories = ['industry', 'academic'] as const;
export type CvCategory = (typeof cvCategories)[number];

export type CvLanguage = 'en' | 'fr';

export type CvDocument = {
  category: CvCategory;
  /** Language of the document. */
  language: CvLanguage;
  /** Document name, shown as is in both interface languages. */
  name: string;
  /** Request button, in the language of the document. */
  button: string;
  /** E-mail subject (English for all four documents). */
  subject: string;
};

export const cvDocuments: CvDocument[] = [
  {
    category: 'industry',
    language: 'en',
    name: 'CV – Industry / Engineering – English',
    button: 'Request access',
    subject: 'CV – Industry / Engineering – English',
  },
  {
    category: 'industry',
    language: 'fr',
    name: 'CV – Industrie / Ingénierie – Français',
    button: "Demander l'accès",
    subject: 'CV – Industry / Engineering – French',
  },
  {
    category: 'academic',
    language: 'en',
    name: 'CV – Academic / Research – English',
    button: 'Request access',
    subject: 'CV – Academic / Research – English',
  },
  {
    category: 'academic',
    language: 'fr',
    name: 'CV – Académique / Recherche – Français',
    button: "Demander l'accès",
    subject: 'CV – Academic / Research – French',
  },
];

/** mailto: link with an encoded subject and body (CRLF line breaks, RFC 6068). */
export function cvRequestHref(subject: string, body: string): string {
  const params = [
    `subject=${encodeURIComponent(subject)}`,
    `body=${encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))}`,
  ].join('&');
  return `mailto:${CV_REQUEST_EMAIL}?${params}`;
}
