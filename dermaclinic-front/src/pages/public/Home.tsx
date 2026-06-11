import { useEffect, useState } from 'react';
import { getPublicSections } from '../../services/homepageService';
import NavBar from '../../components/shared/NavBar';
import AppointmentModal from '../../components/shared/AppointmentModal';
import type { HomepageSection, HomepageItem, MultiLang, Lang } from '../../types';

const LANG: Lang = 'es'; // In a full i18n setup, read from context or cookie

function t(mlText: Partial<MultiLang> | null | undefined): string {
    if (!mlText) return '';
    return mlText[LANG] ?? mlText['es'] ?? Object.values(mlText)[0] ?? '';
}

// ---------------------------------------------------------------------------
// Section renderers
// ---------------------------------------------------------------------------

interface SectionProps {
    section: HomepageSection;
    onBook?: () => void;
}

function HeroSection({ section, onBook }: SectionProps) {
    return (
        <section className="hero-section">
            <div className="hero-section__bg">
                <img src={section.imageUrl ?? ''} alt={t(section.imageAlt)} />
            </div>
            <div className="hero-section__overlay" />
            <div className="hero-section__content">
                {t(section.eyebrow) && (
                    <p className="hero-section__eyebrow">{t(section.eyebrow)}</p>
                )}
                <h1 className="hero-section__title">{t(section.title)}</h1>
                <p className="hero-section__body">{t(section.body)}</p>
                <div className="hero-section__actions">
                    <button className="btn btn--primary" onClick={onBook}>
                        {t(section.primaryLabel) || 'Book Appointment'}
                    </button>
                    {section.secondaryUrl && (
                        <a className="btn btn--white" href={section.secondaryUrl}>
                            {t(section.secondaryLabel) || 'Learn More'}
                        </a>
                    )}
                </div>
            </div>
        </section>
    );
}

function WelcomeSection({ section }: SectionProps) {
    const stats: HomepageItem[] =
        section.items?.filter((i) => i.itemType === 'Stat') ?? [];

    return (
        <section id="welcome" className="welcome-section">
            <div className="welcome-section__inner">
                <div>
                    {t(section.eyebrow) && (
                        <p className="eyebrow" style={{ marginBottom: 'var(--space-xs)' }}>
                            {t(section.eyebrow)}
                        </p>
                    )}
                    <h2 style={{ marginBottom: 'var(--space-sm)' }}>{t(section.title)}</h2>
                    <p>{t(section.body)}</p>
                    {t(section.secondaryBody) && (
                        <p style={{ marginTop: 'var(--space-sm)', color: 'rgba(44,44,44,0.7)' }}>
                            {t(section.secondaryBody)}
                        </p>
                    )}
                </div>
                {stats.length > 0 && (
                    <div className="welcome-section__stats">
                        {stats.map((s) => (
                            <div key={s.id} className="stat-item">
                                <div className="stat-item__value">{t(s.title)}</div>
                                <div className="stat-item__label">{t(s.label)}</div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

function CardsSection({ section }: SectionProps) {
    const cards: HomepageItem[] =
        section.items?.filter((i) => i.itemType === 'Card') ?? [];

    return (
        <section id="services" className="cards-section">
            <div className="cards-section__inner">
                <div className="cards-section__header">
                    {t(section.eyebrow) && (
                        <p className="cards-section__eyebrow">{t(section.eyebrow)}</p>
                    )}
                    <h2>{t(section.title)}</h2>
                    {t(section.body) && (
                        <p style={{ marginTop: 'var(--space-xs)', color: 'rgba(44,44,44,0.7)' }}>
                            {t(section.body)}
                        </p>
                    )}
                </div>
                <div className="cards-grid">
                    {cards.map((card) => (
                        <article key={card.id} className="service-card">
                            {card.imageUrl && (
                                <img
                                    className="service-card__img"
                                    src={card.imageUrl}
                                    alt={t(card.imageAlt)}
                                />
                            )}
                            <div className="service-card__body">
                                <h3 className="service-card__title">{t(card.title)}</h3>
                                <p className="service-card__text">{t(card.body)}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

// Map sectionType → renderer component
const SECTION_RENDERERS: Partial<Record<HomepageSection['sectionType'], React.FC<SectionProps>>> = {
    Hero: HeroSection,
    Welcome: WelcomeSection,
    Cards: CardsSection,
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function Home() {
    const [sections, setSections] = useState<HomepageSection[]>([]);
    const [modalOpen, setModalOpen] = useState<boolean>(false);

    useEffect(() => {
        getPublicSections().then(setSections).catch(console.error);
    }, []);

    return (
        <>
            <NavBar onBookAppointment={() => setModalOpen(true)} />

            {sections.map((s) => {
                const Renderer = SECTION_RENDERERS[s.sectionType];
                return Renderer ? (
                    <Renderer key={s.id} section={s} onBook={() => setModalOpen(true)} />
                ) : null;
            })}

            {modalOpen && <AppointmentModal onClose={() => setModalOpen(false)} />}
        </>
    );
}