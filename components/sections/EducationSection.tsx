import {getTranslations} from 'next-intl/server';
import {ArrowUpRight} from 'lucide-react';
import {SectionTitle} from './SectionHeading';

// Official page of the CNAM certificate CS10900A (started October 2026, in progress).
const cnamLink = "https://www.cnam.fr/formation/sciences/mathematiques/certificat-de-specialisation-intelligence-artificielle-et-calcul-scientifique-1";

// Official pages of the master's programme, in the order of education.master.links.
const masterLinks = [
  "https://www.utoulouse.fr/decouvrir-nos-diplomes/master-parcours-recherche-operationnelle-optimisation-ro",
  "https://m2rit-ro.recherche.enac.fr/",
  // "Que sont devenus nos étudiants ?" page (class of 2017). The page has no
  // anchor on names: the text fragment scrolls to and highlights the entry
  // (browsers without text fragments open the page at the top).
  "https://m2rit-ro.recherche.enac.fr/?page_id=121#:~:text=AZZI%20Hassane%20(UPS)",
] as const;

type DetailItem = {label: string; text: string};

// RCP209 card: collapsible full description (education.rcp209.details in
// messages/*.json, .edu-details styles in globals.css). Temporarily hidden;
// set to true to show it again.
const showDetailedDescription = false;

export default async function EducationSection() {
  const t = await getTranslations();
  const rcpMethod = t.raw('education.rcp209.details.method') as DetailItem[];
  const rcpProgress = t.raw('education.rcp209.details.progress') as DetailItem[];
  // "Label : text" (FR) / "Label: text" (EN).
  const sep = t('education.rcp209.details.separator');

  return (
    <section className="section education page-section" id="education">
      <div className="section-label">{t('education.label')}</div>
      <div className="edu-grid">
        <div>
          <SectionTitle part1={t('education.titlePart1')} emphasis={t('education.titleEmphasis')}/>
        </div>
        <div className="edu-card">
          <div className="edu-head">
            <p className="kicker">{t('education.cnam.kicker')}</p>
            <span className="edu-status">{t('education.cnam.status')}</span>
          </div>
          <h3>{t('education.cnam.title')}</h3>
          <p>{t('education.cnam.institution')}</p>
          <p className="edu-meta">
            <time dateTime="2026-10">{t('education.cnam.period')}</time>
            {' · '}{t('education.cnam.mode')}{' · '}{t('education.cnam.code')}
          </p>
          <p className="edu-programme">{t('education.cnam.programme')}</p>
          <div className="tags" role="list" aria-label={t('education.cnam.tagsLabel')}>
            {(t.raw('education.cnam.tags') as string[]).map(tag => <span role="listitem" key={tag}>{tag}</span>)}
          </div>
          <ul className="edu-links" aria-label={t('education.cnam.linksLabel')}>
            <li>
              <a className="project-link" href={cnamLink} target="_blank" rel="noopener noreferrer">
                {t('education.cnam.linkLabel')} <ArrowUpRight size={16} aria-hidden="true"/>
                <span className="sr-only"> ({t('projects.newTab')})</span>
              </a>
            </li>
          </ul>
        </div>
        {/* RCP209 academic project (CNAM certificate). In progress: methodology
            only, no experimental results until they are verified. */}
        <div className="edu-card">
          <div className="edu-head">
            <p className="kicker">{t('education.rcp209.kicker')}</p>
            <span className="edu-status">{t('education.rcp209.status')}</span>
          </div>
          <h3>{t('education.rcp209.title')}</h3>
          <p>
            {t('education.rcp209.institution')}{' · '}
            {/* Official CNAM module title, kept in French in both languages. */}
            <span lang="fr">{t('education.rcp209.module')}</span>
          </p>
          <p className="edu-meta">
            {t('education.rcp209.programme')}{' · '}{t('education.rcp209.domain')}
          </p>
          <p className="edu-programme">{t('education.rcp209.summary')}</p>
          <div className="tags" role="list" aria-label={t('education.rcp209.tagsLabel')}>
            {(t.raw('education.rcp209.tags') as string[]).map(tag => <span role="listitem" key={tag}>{tag}</span>)}
          </div>
          {showDetailedDescription && (
            <details className="edu-details">
              <summary>{t('education.rcp209.details.label')}</summary>
              <div className="edu-details-body">
                <h4>{t('education.rcp209.details.contextTitle')}</h4>
                <p>{t('education.rcp209.details.context')}</p>
                <h4>{t('education.rcp209.details.objectiveTitle')}</h4>
                <p>{t.rich('education.rcp209.details.objective', {code: (chunks) => <code>{chunks}</code>})}</p>
                <h4>{t('education.rcp209.details.dataTitle')}</h4>
                <p>{t('education.rcp209.details.data')}</p>
                <h4>{t('education.rcp209.details.methodTitle')}</h4>
                <ol>
                  {rcpMethod.map((item) => <li key={item.label}><strong>{item.label}</strong>{sep}{item.text}</li>)}
                </ol>
                <h4>{t('education.rcp209.details.validationTitle')}</h4>
                <p>{t('education.rcp209.details.validation')}</p>
                <h4>{t('education.rcp209.details.progressTitle')}</h4>
                <ul>
                  {rcpProgress.map((item) => <li key={item.label}><strong>{item.label}</strong>{sep}{item.text}</li>)}
                </ul>
                <p>{t('education.rcp209.details.progressNote')}</p>
                <h4>{t('education.rcp209.details.toolsTitle')}</h4>
                <p>{t('education.rcp209.details.tools')}</p>
              </div>
            </details>
          )}
        </div>
        <div className="edu-card">
          <p className="kicker">{t('education.master.kicker')}</p>
          <h3>{t('education.master.title')}</h3>
          <p>{t('education.master.institution')}</p>
          <div className="tags">
            <span>Mathematical Programming</span>
            <span>Combinatorial Optimization</span>
            <span>Graphs & Networks</span>
            <span>Air Traffic Management</span>
            <span>Machine Learning</span>
          </div>
          <ul className="edu-links" aria-label={t('education.master.linksLabel')}>
            {(t.raw('education.master.links') as string[]).map((label, i) => (
              <li key={masterLinks[i]}>
                <a
                  className="project-link"
                  href={masterLinks[i]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label} <ArrowUpRight size={16} aria-hidden="true"/>
                  <span className="sr-only"> ({t('projects.newTab')})</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
