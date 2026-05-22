import { FeatureCard } from "@/types/content";

const featuredPaths: FeatureCard[] = [
  {
    href: "/ideale-stage",
    eyebrow: "Afstudeerplek",
    title: "Wat voor afstudeerplek ik zoek",
    description:
      "Een klein, ambitieus en flexibel team waar ik veel kan leren en waar eigen initiatief telt.",
  },
  {
    href: "/ik-ken-jou",
    eyebrow: "Mensen over mij",
    title: "Hoe anderen mij zien",
    description:
      "Een eerlijk beeld van mijn sterke punten, mijn ontwikkeling en de dingen waarin ik nog kan groeien.",
  },
  {
    href: "/inspiratie-motto",
    eyebrow: "Inspiratie",
    title: "Wat mijn manier van werken vormt",
    description:
      "De lessen die ik van mijn vader heb meegekregen en hoe die terugkomen in mijn keuzes en werkhouding.",
  },
];

export const homeContent = {
  hero: {
    name: "Bas Offringa",
    tagline:
      "Derdejaars Commerciële Economie met oog voor structuur, scherpte en resultaat.",
    labels: ["Structuur", "Scherpte", "Resultaat", "Groei"],
    image: "/images/ikzelf.jpg",
  },
  heroNote: {
    eyebrow: "Open voor een afstudeerplek",
    title:
      "Ik zoek een plek waar ik kan leren, meedenken en zichtbaar resultaat kan neerzetten.",
    text: "Het liefst in een klein en ambitieus team waar eigen initiatief wordt gewaardeerd en waar ik verder kan groeien in communicatie en samenwerken.",
  },
  intro: [
    "Ik ben een sociale en leergierige student die vooral energie krijgt van werk waar zichtbaar resultaat uit komt. Mijn sterke punten zitten in analyseren, verbanden leggen en dingen uitpluizen tot ik echt begrijp hoe iets werkt.",
    "Ik zoek niet alleen een plek om mee te draaien, maar een omgeving waar ik ook echt iets kan bijdragen. Het liefst in een klein en ambitieus team waar eigen initiatief wordt gewaardeerd.",
    "Ik werk graag zelfstandig, maar wil juist tijdens mijn afstudeerfase verder groeien in communicatie en samenwerken. Deze website laat zien wie ik ben, wat ik zoek en hoe ik mezelf professioneel wil positioneren richting een afstudeerbedrijf.",
  ],
  profileLead: {
    eyebrow: "Wie ik ben in het kort",
    title:
      "Ik houd van overzicht, directe keuzes en werk dat ergens naartoe beweegt.",
    note: "Deze website is geen online cv, maar een compact beeld van hoe ik denk, werk en keuzes maak.",
  },
  featuredPaths,
  focusPoints: [
    "Analytisch en kritisch in de manier waarop ik problemen bekijk.",
    "Sterk in structuur aanbrengen en zelfstandig werken.",
    "Energie uit verbetering, zichtbaarheid en tastbaar resultaat.",
    "Open voor een afstudeerplek in een klein en ambitieus team.",
  ],
  storyIntro:
    "De site is opgebouwd als een kort verhaal. Je ziet wat voor afstudeerplek ik zoek, hoe anderen mij zien en welke waarden en invloeden mijn manier van werken hebben gevormd.",
};
