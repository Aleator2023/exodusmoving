import { useEffect, useId, useState } from 'react';
import { Navigate, useParams } from 'react-router';

import { findCityPage } from '../../data/cityPages';
import { cityPhotos } from '../../data/cityPhotos';
import { languagePrefix } from '../../data/seo';
import { whatsappLink } from '../../data/whatsapp';

import './CityPage.css';

const pageTranslations = {
  he: {
    label: 'אזורי שירות',
    quote: 'לקבלת הצעת מחיר ב-WhatsApp',
    call: 'התקשרו: 050-762-97-39',
    home: 'לעמוד הבית',
    services: 'לכל השירותים',
    prices: 'למחירון',
    readMore: 'לקריאת הסיפור המלא',
    readLess: 'הסתרת הסיפור',
  },
  ru: {
    label: 'Зоны обслуживания',
    quote: 'Получить предложение в WhatsApp',
    call: 'Позвонить: 050-762-97-39',
    home: 'На главную',
    services: 'Все услуги',
    prices: 'Цены',
    readMore: 'Читать полностью',
    readLess: 'Свернуть',
  },
  en: {
    label: 'Service areas',
    quote: 'Get a quote on WhatsApp',
    call: 'Call: 050-762-97-39',
    home: 'Home',
    services: 'All services',
    prices: 'Prices',
    readMore: 'Read the full story',
    readLess: 'Show less',
  },
};

function ContactButtons({ language, ui }) {
  return (
    <div className="city-page__actions">
      <a
        className="city-page__button"
        href={whatsappLink(language)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {ui.quote}
      </a>

      <a
        className="city-page__button city-page__button--outline"
        href="tel:+972507629739"
      >
        {ui.call}
      </a>
    </div>
  );
}

// '**bold** text' -> <strong>bold</strong> text
function withBold(text) {
  return text
    .split(/\*\*(.+?)\*\*/)
    .map((part, index) =>
      index % 2 === 1 ? <strong key={part}>{part}</strong> : part,
    );
}

function JobPhoto({ src, caption }) {
  if (!src) return null;

  return (
    <figure className="city-job__photo">
      <img src={src} alt={caption} loading="lazy" decoding="async" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

// A job report in this city (newest first in `jobs`): a short preview,
// the rest opens with the "read more" button. The full text is always
// in the page (only visually collapsed), so search engines can read it.
function LatestJob({ job, photos, ui }) {
  const [isOpen, setIsOpen] = useState(false);
  const storyId = useId();

  return (
    <section className="city-job" aria-labelledby={`${storyId}-title`}>
      <p className="city-page__label">{job.label}</p>
      <h2 className="city-job__title" id={`${storyId}-title`}>
        {job.title}
      </h2>
      <p className="city-job__date">{job.date}</p>
      <p className="city-job__summary">{withBold(job.summary)}</p>

      <div
        className={`city-job__story${isOpen ? ' city-job__story--open' : ''}`}
        id={storyId}
      >
        {job.sections.map((section, index) => (
          <div className="city-job__section" key={section.title ?? index}>
            {section.title && (
              <h3 className="city-job__section-title">{section.title}</h3>
            )}

            {section.paragraphs.map((paragraph) => (
              <p className="city-page__text" key={paragraph}>
                {withBold(paragraph)}
              </p>
            ))}

            {section.photo && (
              <JobPhoto
                src={photos[section.photo.key]}
                caption={section.photo.caption}
              />
            )}

            {section.photos && (
              <div
                className={`city-job__gallery${
                  section.photosLayout === 'landscape'
                    ? ' city-job__gallery--landscape'
                    : ''
                }`}
              >
                {section.photos.map((photo) => (
                  <JobPhoto
                    key={photo.key}
                    src={photos[photo.key]}
                    caption={photo.caption}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <button
        type="button"
        className="city-page__button city-job__toggle"
        aria-expanded={isOpen}
        aria-controls={storyId}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? ui.readLess : ui.readMore}
      </button>
    </section>
  );
}

export default function CityPage({ language = 'he' }) {
  const { slug } = useParams();
  const page = findCityPage(slug);
  const homeBase = `${languagePrefix(language)}/`;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  // The page exists only in some languages
  if (!page || !page.languages.includes(language)) {
    return <Navigate to={homeBase} replace />;
  }

  const ui = pageTranslations[language] ?? pageTranslations.he;
  const content = page[language];
  const direction = language === 'he' ? 'rtl' : 'ltr';

  return (
    <article
      className="city-page"
      dir={direction}
      aria-labelledby="city-page-title"
    >
      <div className="container city-page__container">
        <header className="city-page__hero">
          <p className="city-page__label">{ui.label}</p>

          <h1 className="city-page__title" id="city-page-title">
            {content.title}
          </h1>

          <p className="city-page__intro">{content.intro}</p>

          <ContactButtons language={language} ui={ui} />
        </header>

        <div className="city-page__body">
          {content.article.map((paragraph) => (
            <p className="city-page__text" key={paragraph}>
              {withBold(paragraph)}
            </p>
          ))}
        </div>

        {content.jobs?.map((job) => (
          <LatestJob
            key={job.title}
            job={job}
            photos={cityPhotos[page.slug] ?? {}}
            ui={ui}
          />
        ))}

        <aside className="city-page__cta">
          <h2 className="city-page__cta-title">{content.ctaTitle}</h2>
          <p className="city-page__cta-text">{content.ctaText}</p>
          <ContactButtons language={language} ui={ui} />
        </aside>

        <nav className="city-page__links" aria-label={ui.home}>
          <a href={homeBase}>{ui.home}</a>
          <a href={`${homeBase}#services`}>{ui.services}</a>
          <a href={`${homeBase}#prices`}>{ui.prices}</a>
        </nav>
      </div>
    </article>
  );
}
