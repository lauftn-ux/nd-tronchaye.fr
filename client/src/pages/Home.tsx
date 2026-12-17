import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import { useLanguage } from "@/context/LanguageContext";
import { useReveal } from "@/hooks/use-reveal";
import { em } from "@/lib/em";
import { multiline, SectionHead } from "@/components/site/Blocks";
import { NoelHeroCard } from "@/components/site/Noel";
import { CONTACT, HOME_SCHEDULE, excerpt, formatEventRange, longRange, pickEvents, pickFeatured, useEvents } from "@/lib/site-data";

function scrollToHash() {
  const hash = window.location.hash;
  if (!hash) return;
  const el = document.querySelector(hash);
  if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
}

export default function Home() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [location] = useLocation();
  const { data: events, isLoading } = useEvents();
  const { list: eventList, upcoming } = pickEvents(events, 4);
  const featured = pickFeatured(events);

  useReveal([events, language]);

  useEffect(() => {
    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, [location]);

  return (
    <>
      <Helmet>
        <title>Sanctuaire Notre-Dame de la Tronchaye — Rochefort-en-Terre</title>
        <meta name="description" content={t("site.hero.lede")} />
      </Helmet>

      <section className="hero" aria-label="Accueil">
        <div className="hero-media">
          <img src="/IMG_9328.webp" alt="" className="hero-img" {...{ fetchpriority: "high" }} />
        </div>
        <div className="content">
          <NoelHeroCard />
          <div className="eyebrow">{t("site.hero.eyebrow")}</div>
          <h1>{multiline(t("site.hero.title"))}</h1>
          <p className="lede">{t("site.hero.lede")}</p>
          <div className="cta-row">
            <Link href="/horaires" className="btn on-dark">{t("site.hero.ctaSchedule")}</Link>
            <a href="#don" className="btn-ghost on-dark">{t("site.hero.ctaDonate")}</a>
          </div>
        </div>
        <div className="hero-meta">
          <div><b>{t("site.hero.meta1.b")}</b>{t("site.hero.meta1.l")}</div>
          <div><b>{t("site.hero.meta2.b")}</b>{t("site.hero.meta2.l")}</div>
          <div><b>{t("site.hero.meta3.b")}</b>{t("site.hero.meta3.l")}</div>
        </div>
        <span className="scroll-cue">{t("site.hero.scroll")}</span>
      </section>

      {featured && (
        <section className="featured" id="a-la-une" aria-labelledby="featured-title">
          <div className="featured-inner">
            <Link href={`/events/${featured.id}`} className="featured-media reveal" aria-label={featured.title}>
              <img src={featured.imageUrl} alt="" loading="lazy" />
            </Link>
            <div className="featured-body reveal">
              <div className="eyebrow leading">{t("site.featured.eyebrow")}</div>
              <h2 id="featured-title">{featured.title}</h2>
              <p className="featured-meta">{longRange(featured, language)} · {featured.time}</p>
              <p className="featured-text">{excerpt(featured.description)}</p>
              <div className="cta-row">
                <Link href={`/events/${featured.id}`} className="btn on-dark">{t("site.featured.details")}</Link>
                <Link href="/contact?motif=information" className="btn-ghost on-dark">{t("site.featured.contact")}</Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="welcome">
        <blockquote className="reveal">{em(t("site.welcome.quote"))}</blockquote>
        <cite className="reveal"><b>{t("site.welcome.citeName")}</b>{t("site.welcome.citeRole")}</cite>
        <div className="welcome-txt reveal">
          <p>{t("home.welcome.paragraph1")}</p>
          <p>{t("home.welcome.paragraph2")}</p>
        </div>
      </section>

      <section className="schedule-band" id="horaires">
        <div className="schedule-inner">
          <div className="side reveal">
            <div className="eyebrow leading">{t("site.scheduleBand.eyebrow")}</div>
            <h2>{em(t("site.scheduleBand.title"))}</h2>
            <p>{t("site.scheduleBand.text")}</p>
            <Link href="/horaires" className="btn-gold">{t("site.scheduleBand.cta")}</Link>
          </div>
          <div className="schedule-list reveal">
            {HOME_SCHEDULE.map((row, i) => (
              <div className="row" key={i}>
                <div className="day">{t(`site.schedule.${row.day}`)}</div>
                <div className="type">{t(`site.schedule.${row.type}`)}</div>
                <div className="time">{row.time}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tri">
        <SectionHead eyebrow={t("site.tri.eyebrow")} title={t("site.tri.title")} text={t("site.tri.text")} />
        <div className="tri-grid">
          <Link href="/horaires" className="tri-card reveal">
            <div className="n">i.</div>
            <h3>{em(t("site.tri.c1.title"))}</h3>
            <p>{t("site.tri.c1.text")}</p>
            <span className="more">{t("site.tri.c1.more")}</span>
          </Link>
          <Link href="/sacrements" className="tri-card reveal">
            <div className="n">ii.</div>
            <h3>{em(t("site.tri.c2.title"))}</h3>
            <p>{t("site.tri.c2.text")}</p>
            <span className="more">{t("site.tri.c2.more")}</span>
          </Link>
          <Link href="/histoire" className="tri-card reveal">
            <div className="n">iii.</div>
            <h3>{em(t("site.tri.c3.title"))}</h3>
            <p>{t("site.tri.c3.text")}</p>
            <span className="more">{t("site.tri.c3.more")}</span>
          </Link>
        </div>
      </section>

      <section className="events" id="events">
        <div className="inner">
          <SectionHead
            eyebrow={upcoming ? t("site.events.eyebrowUpcoming") : t("site.events.eyebrowPast")}
            title={upcoming ? t("site.events.titleUpcoming") : t("site.events.titlePast")}
          />
          <div className="events-list">
            {isLoading && [0, 1, 2].map((i) => <div key={i} className="event-row"><div className="sk" style={{ height: 22, width: 90 }} /><div className="sk" style={{ height: 22, width: "60%" }} /><div /><div /></div>)}
            {!isLoading && eventList.length === 0 && <p className="empty-note">{t("site.events.empty")}</p>}
            {eventList.map((ev) => {
              const d = formatEventRange(ev, language);
              return (
                <Link key={ev.id} href={`/events/${ev.id}`} className="event-row reveal">
                  <div className="date">{d.main}<small>{d.sub}</small></div>
                  <div className="title">{ev.title}<small>{ev.description.length > 110 ? ev.description.slice(0, 110).trimEnd() + "…" : ev.description}</small></div>
                  <div className="hour">{ev.time}</div>
                  <div className="go">{t("site.events.details")}</div>
                </Link>
              );
            })}
          </div>
          <div className="center reveal">
            <Link href="/calendar" className="btn-ghost">{t("site.events.all")}</Link>
          </div>
        </div>
      </section>

      <section className="history-teaser" id="history">
        <div className="photo reveal"><img src="/IMG_9310.webp" alt={t("history.architecture.statue")} loading="lazy" /></div>
        <div className="txt reveal">
          <div className="eyebrow leading">{t("site.historyTeaser.eyebrow")}</div>
          <h2>{em(t("site.historyTeaser.title"))}</h2>
          <p>{t("history.origins.paragraph1")}</p>
          <p>{t("history.origins.paragraph2")}</p>
          <Link href="/histoire" className="more">{t("site.historyTeaser.more")}</Link>
        </div>
      </section>

      <section className="dual-cta" id="don">
        <div className="dual-inner">
          <div className="dual-card reveal">
            <div className="roman">{t("site.dual.donate.roman")}</div>
            <h3>{em(t("site.dual.donate.title"))}</h3>
            <p>{t("site.dual.donate.text")}</p>
            <Link href="/contact?motif=donation" className="btn-gold">{t("site.dual.donate.cta")}</Link>
          </div>
          <div className="dual-card reveal">
            <div className="roman">{t("site.dual.intention.roman")}</div>
            <h3>{em(t("site.dual.intention.title"))}</h3>
            <p>{t("site.dual.intention.text")}</p>
            <Link href="/contact?motif=intention" className="btn-ghost on-dark">{t("site.dual.intention.cta")}</Link>
          </div>
        </div>
      </section>

      <section className="contact-strip" id="contact">
        <div className="contact-inner">
          <div className="contact-cell reveal">
            <div className="k">{t("site.contactStrip.address")}</div>
            <div className="v">{CONTACT.addressLine1}<small>{CONTACT.addressLine2}</small></div>
          </div>
          <div className="contact-cell reveal">
            <div className="k">{t("site.contactStrip.phone")}</div>
            <div className="v"><a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a><small>{t("site.contactStrip.phoneSub")}</small></div>
          </div>
          <div className="contact-cell reveal">
            <div className="k">{t("site.contactStrip.email")}</div>
            <div className="v"><a href={`mailto:${CONTACT.email}`}>sanctuaire<small>@nd-tronchaye.fr</small></a></div>
          </div>
          <div className="contact-cell reveal">
            <div className="k">{t("site.contactStrip.opening")}</div>
            <div className="v">{CONTACT.openingWeek}<small>{t("site.contactStrip.openingSub", { sunday: CONTACT.openingSunday })}</small></div>
          </div>
        </div>
      </section>
    </>
  );
}
