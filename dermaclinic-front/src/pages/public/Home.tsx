import { useEffect, useState } from "react";
import { getPublicSections } from "../../services/homepageService";
import NavBar from "../../components/shared/NavBar";
import AppointmentModal from "../../components/shared/AppointmentModal";
import { useLang } from "../../context/LanguageContext";
import type { HomepageSection, HomepageItem, MultiLang } from "../../types";

function tl(mlText: Partial<MultiLang> | null | undefined, lang: string): string {
    if (!mlText) return "";
    return (mlText as Record<string, string>)[lang]
        ?? mlText["es"]
        ?? Object.values(mlText)[0]
        ?? "";
}

interface SectionProps {
    section: HomepageSection;
    lang: string;
    onBook?: () => void;
}

function StatsBlock({ items, lang }: { items: HomepageItem[]; lang: string }) {
    const stats = items.filter((i) => i.isPublished && i.itemType === "Stat");
    if (stats.length === 0) return null;
    return (
        <div className="welcome-section__stats">
            {stats.map((s) => (
                <div key={s.id} className="stat-item">
                    <div className="stat-item__value">{tl(s.title, lang)}</div>
                    <div className="stat-item__label">{tl(s.label, lang)}</div>
                </div>
            ))}
        </div>
    );
}

function CardsBlock({ items, lang }: { items: HomepageItem[]; lang: string }) {
    const cards = items.filter((i) => i.isPublished && i.itemType === "Card");
    if (cards.length === 0) return null;
    return (
        <div className="cards-grid">
            {cards.map((card) => (
                <article key={card.id} className="service-card">
                    {card.imageUrl && (
                        <img
                            className="service-card__img"
                            src={card.imageUrl}
                            alt={tl(card.imageAlt, lang)}
                        />
                    )}
                    <div className="service-card__body">
                        <h3 className="service-card__title">{tl(card.title, lang)}</h3>
                        <p className="service-card__text">{tl(card.body, lang)}</p>
                    </div>
                </article>
            ))}
        </div>
    );
}

function HeroSection({ section, lang, onBook }: SectionProps) {
    return (
        <section className="hero-section">
            <div className="hero-section__bg">
                <img src={section.imageUrl ?? ""} alt={tl(section.imageAlt, lang)} />
            </div>
            <div className="hero-section__overlay" />
            <div className="hero-section__content">
                {tl(section.eyebrow, lang) && (
                    <p className="hero-section__eyebrow">{tl(section.eyebrow, lang)}</p>
                )}
                <h1 className="hero-section__title">{tl(section.title, lang)}</h1>
                <p className="hero-section__body">{tl(section.body, lang)}</p>
                <div className="hero-section__actions">
                    <button className="btn btn--primary" onClick={onBook}>
                        {tl(section.primaryLabel, lang) || "Book Appointment"}
                    </button>
                    {section.secondaryUrl && (
                        <a className="btn btn--white" href={section.secondaryUrl}>
                            {tl(section.secondaryLabel, lang) || "Learn More"}
                        </a>
                    )}
                </div>
                {section.items?.length > 0 && (
                    <>
                        <StatsBlock items={section.items} lang={lang} />
                        <CardsBlock items={section.items} lang={lang} />
                    </>
                )}
            </div>
        </section>
    );
}

function WelcomeSection({ section, lang }: SectionProps) {
    const hasStats = section.items?.some((i) => i.isPublished && i.itemType === "Stat");
    const hasCards = section.items?.some((i) => i.isPublished && i.itemType === "Card");

    return (
        <section id="welcome" className="welcome-section">
            <div className={`welcome-section__inner${hasStats ? "" : " welcome-section__inner--full"}`}>
                <div>
                    {tl(section.eyebrow, lang) && (
                        <p className="eyebrow" style={{ marginBottom: "var(--space-xs)" }}>
                            {tl(section.eyebrow, lang)}
                        </p>
                    )}
                    <h2 style={{ marginBottom: "var(--space-sm)" }}>{tl(section.title, lang)}</h2>
                    <p>{tl(section.body, lang)}</p>
                    {tl(section.secondaryBody, lang) && (
                        <p style={{ marginTop: "var(--space-sm)", color: "rgba(44,44,44,0.7)" }}>
                            {tl(section.secondaryBody, lang)}
                        </p>
                    )}
                </div>
                <StatsBlock items={section.items ?? []} lang={lang} />
            </div>
            {hasCards && (
                <div className="welcome-section__cards">
                    <CardsBlock items={section.items ?? []} lang={lang} />
                </div>
            )}
        </section>
    );
}

function CardsSection({ section, lang }: SectionProps) {
    const hasStats = section.items?.some((i) => i.isPublished && i.itemType === "Stat");

    return (
        <section id="services" className="cards-section">
            <div className="cards-section__inner">
                <div className="cards-section__header">
                    {tl(section.eyebrow, lang) && (
                        <p className="cards-section__eyebrow">{tl(section.eyebrow, lang)}</p>
                    )}
                    <h2>{tl(section.title, lang)}</h2>
                    {tl(section.body, lang) && (
                        <p style={{ marginTop: "var(--space-xs)", color: "rgba(44,44,44,0.7)" }}>
                            {tl(section.body, lang)}
                        </p>
                    )}
                </div>
                {hasStats && (
                    <div className="cards-section__stats">
                        <StatsBlock items={section.items ?? []} lang={lang} />
                    </div>
                )}
                <CardsBlock items={section.items ?? []} lang={lang} />
            </div>
        </section>
    );
}

function ContentSection({ section, lang }: SectionProps) {
    const articles = section.items?.filter((i) => i.isPublished && i.itemType !== "Stat" && i.itemType !== "Card") ?? [];
    const hasStats = section.items?.some((i) => i.isPublished && i.itemType === "Stat");
    const hasCards = section.items?.some((i) => i.isPublished && i.itemType === "Card");

    return (
        <section className={`content-section${section.cssVariant ? ` content-section--${section.cssVariant}` : ""}`}>
            <div className="content-section__inner">
                <div className="content-section__header">
                    {tl(section.eyebrow, lang) && (
                        <p className="content-section__eyebrow">{tl(section.eyebrow, lang)}</p>
                    )}
                    {tl(section.title, lang) && (
                        <h2 className="content-section__title">{tl(section.title, lang)}</h2>
                    )}
                    {tl(section.body, lang) && (
                        <div
                            className="content-section__lead"
                            dangerouslySetInnerHTML={{ __html: tl(section.body, lang) }}
                        />
                    )}
                </div>

                {section.imageUrl && (
                    <div className="content-section__hero-img-wrap">
                        <img
                            className="content-section__hero-img"
                            src={section.imageUrl}
                            alt={tl(section.imageAlt, lang)}
                        />
                    </div>
                )}

                {hasStats && (
                    <div className="content-section__stats">
                        <StatsBlock items={section.items ?? []} lang={lang} />
                    </div>
                )}

                {articles.length > 0 && (
                    <div className="content-section__articles">
                        {articles.map((item) => (
                            <article key={item.id} className={`content-article${item.cssVariant ? ` content-article--${item.cssVariant}` : ""}`}>
                                {item.imageUrl && (
                                    <div className="content-article__img-wrap">
                                        <img
                                            className="content-article__img"
                                            src={item.imageUrl}
                                            alt={tl(item.imageAlt, lang)}
                                        />
                                    </div>
                                )}
                                <div className="content-article__body">
                                    {tl(item.label, lang) && (
                                        <span className="content-article__tag">{tl(item.label, lang)}</span>
                                    )}
                                    {tl(item.title, lang) && (
                                        <h3 className="content-article__title">{tl(item.title, lang)}</h3>
                                    )}
                                    {tl(item.body, lang) && (
                                        <div
                                            className="content-article__text"
                                            dangerouslySetInnerHTML={{ __html: tl(item.body, lang) }}
                                        />
                                    )}
                                    {item.ctaUrl && tl(item.ctaLabel, lang) && (
                                        <a
                                            className="content-article__cta"
                                            href={item.ctaUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {tl(item.ctaLabel, lang)}
                                            <i className="bi bi-arrow-right"></i>
                                        </a>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {hasCards && (
                    <div className="content-section__cards">
                        <CardsBlock items={section.items ?? []} lang={lang} />
                    </div>
                )}

                {(tl(section.secondaryBody, lang) || section.primaryUrl || section.secondaryUrl) && (
                    <div className="content-section__footer">
                        {tl(section.secondaryBody, lang) && (
                            <div
                                className="content-section__footer-text"
                                dangerouslySetInnerHTML={{ __html: tl(section.secondaryBody, lang) }}
                            />
                        )}
                        <div className="content-section__footer-actions">
                            {section.primaryUrl && (
                                <a className="btn btn--primary" href={section.primaryUrl}>
                                    {tl(section.primaryLabel, lang)}
                                </a>
                            )}
                            {section.secondaryUrl && (
                                <a className="btn btn--outline" href={section.secondaryUrl}>
                                    {tl(section.secondaryLabel, lang)}
                                </a>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}

type SectionRendererMap = Partial<
    Record<HomepageSection["sectionType"], React.FC<SectionProps>>
>;

const SECTION_RENDERERS: SectionRendererMap = {
    Hero:    HeroSection,
    Welcome: WelcomeSection,
    Cards:   CardsSection,
    Content: ContentSection,
};

export default function Home() {
    const { lang } = useLang();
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
                    <Renderer key={s.id} section={s} lang={lang} onBook={() => setModalOpen(true)} />
                ) : null;
            })}

            {modalOpen && <AppointmentModal onClose={() => setModalOpen(false)} />}
        </>
    );
}