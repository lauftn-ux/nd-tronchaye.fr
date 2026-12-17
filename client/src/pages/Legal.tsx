import type { ReactNode } from "react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT, RECTOR } from "@/lib/site-data";

// Pages légales. Le texte fait foi en français ; une phrase d'avertissement s'affiche en anglais et en allemand.
// Mise à jour : penser à changer LAST_UPDATE.
const LAST_UPDATE = "17 décembre 2026";

const FRENCH_ONLY: Record<string, string> = {
  en: "This page is provided in French, which is the reference language.",
  de: "Diese Seite liegt auf Französisch vor, das die maßgebliche Sprache ist.",
};

function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  return (
    <div className="plain-page legal-page">
      <Helmet><title>{`${title} · Notre-Dame de la Tronchaye`}</title></Helmet>
      <div className="eyebrow leading" style={{ marginBottom: 16 }}>{t("site.brand.name")}</div>
      <h1>{title}</h1>
      {FRENCH_ONLY[language] && <p className="lede" lang={language}>{FRENCH_ONLY[language]}</p>}
      <div className="legal-body" lang="fr">
        {children}
        <p className="legal-update">Dernière mise à jour : {LAST_UPDATE}.</p>
      </div>
    </div>
  );
}

const mail = <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>;
const phone = <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>;
const address = `${CONTACT.addressLine1}, ${CONTACT.addressLine2}, ${CONTACT.country}`;

export function LegalNotice() {
  const { t } = useTranslation();
  return (
    <LegalPage title={t("site.footer.legal")}>
      <h2>Éditeur du site</h2>
      <p>
        Le site nd-tronchaye.fr est le site officiel du sanctuaire Notre-Dame de la Tronchaye,
        paroisse de Rochefort-en-Terre, diocèse de Vannes.<br />
        Adresse : {address}<br />
        Téléphone : {phone}<br />
        Courriel : {mail}
      </p>

      <h2>Directeur de la publication</h2>
      <p>{RECTOR}, recteur du sanctuaire.</p>

      <h2>Hébergement</h2>
      <p>
        Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis.<br />
        Site : <a href="https://vercel.com" target="_blank" rel="noreferrer">vercel.com</a>
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes, photographies et éléments graphiques de ce site appartiennent au sanctuaire
        ou à leurs auteurs. Toute reproduction, même partielle, demande une autorisation préalable,
        à solliciter à l'adresse {mail}.
      </p>

      <h2>Liens vers d'autres sites</h2>
      <p>
        Le site peut renvoyer vers d'autres sites (carte OpenStreetMap, diocèse, etc.).
        Le sanctuaire n'est pas responsable de leur contenu.
      </p>

      <h2>Données personnelles</h2>
      <p>
        La façon dont vos données sont utilisées est expliquée dans
        la <Link href="/confidentialite">politique de confidentialité</Link>.
      </p>
    </LegalPage>
  );
}

export function Privacy() {
  const { t } = useTranslation();
  return (
    <LegalPage title={t("site.footer.privacy")}>
      <h2>Qui est responsable de vos données ?</h2>
      <p>
        Le sanctuaire Notre-Dame de la Tronchaye, représenté par son recteur, {RECTOR}.
        Pour toute question : {mail} ou {phone}.
      </p>

      <h2>Quelles données sont recueillies, et pourquoi ?</h2>
      <p>
        Le site ne recueille des données que lorsque vous remplissez le formulaire de contact :
        prénom, nom, adresse courriel, téléphone (facultatif), motif et message.
        Elles servent uniquement à répondre à votre demande (renseignement, sacrement, intention
        de prière, messe, visite, etc.). Elles ne sont ni vendues, ni prêtées, ni utilisées
        à des fins commerciales.
      </p>
      <p>Base légale : votre consentement, que vous donnez en cochant la case prévue dans le formulaire.</p>

      <h2>Qui y a accès ?</h2>
      <p>
        Le recteur et les personnes du secrétariat chargées de vous répondre. Pour fonctionner,
        le site s'appuie sur des prestataires techniques : Vercel (hébergement du site),
        Supabase (stockage des messages) et SendGrid (transmission des messages par courriel).
        Certains sont établis aux États-Unis ; ces transferts sont encadrés par les garanties
        prévues par le règlement européen (RGPD).
      </p>

      <h2>Combien de temps sont-elles conservées ?</h2>
      <p>
        Le temps de traiter votre demande, puis au plus trois ans après notre dernier échange.
        Elles sont ensuite supprimées.
      </p>

      <h2>Cookies et mesure d'audience</h2>
      <p>
        Le site ne dépose aucun cookie publicitaire et ne mesure pas l'audience des visiteurs.
        Les polices de caractères sont chargées depuis les serveurs de Google Fonts et la carte
        de la page Contact depuis OpenStreetMap : comme pour toute page web, ces services
        reçoivent l'adresse IP de votre appareil pour afficher le contenu.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous pouvez à tout moment consulter, corriger ou faire supprimer vos données, ou vous
        opposer à leur utilisation, en écrivant à {mail}. Si vous estimez que vos droits ne sont
        pas respectés, vous pouvez saisir la CNIL
        (<a href="https://www.cnil.fr" target="_blank" rel="noreferrer">cnil.fr</a>).
      </p>
    </LegalPage>
  );
}
