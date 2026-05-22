import { PersonQuote } from "@/types/content";

const people: PersonQuote[] = [
  {
    name: "Lotte",
    relation: "Vriendin",
    image: "/images/lottekuiper.jpg",
    quote:
      "Lotte ziet mij als een lieve en goede luisteraar die analytisch denkt en serieus bezig is met werk. Tegelijk vindt zij dat ik op school soms een directere aanpak mag hebben.",
    reflection:
      "Ik herken me in het beeld van analytisch en luisterend. Tegelijk snap ik dat ik soms directer mag zijn in hoe ik dingen op school aanpak.",
    tags: ["Luisteraar", "Analytisch", "Serieus"],
  },
  {
    name: "Pieter",
    relation: "Vriend",
    image: "/images/pietervdk.jpg",
    quote:
      "Pieter vindt dat ik hard werk en slim ben, maar ziet ook dat ik beter voor mezelf kan zorgen door meer te sporten en gezonder te eten.",
    reflection:
      "Hard werken komt als kracht terug, maar balans en zelfzorg vragen ook aandacht. Dat is iets waar ik bewust mee bezig ben.",
    tags: ["Hardwerkend", "Slim", "Zelfzorg"],
  },
  {
    name: "Jorick",
    relation: "Vriend van vroeger",
    image: "/images/jorick.jpeg",
    quote:
      "Jorick kent mij al vanaf de middelbare school en ziet vooral dat ik nu veel serieuzer en beter bezig ben met studie en werk dan vroeger.",
    reflection:
      "Het zegt me iets dat iemand die mij al zo lang kent echt ontwikkeling ziet. Dat bevestigt dat de stappen die ik heb gezet zichtbaar zijn.",
    tags: ["Ontwikkeling", "Serieuzer", "Groei"],
  },
  {
    name: "Moeder",
    relation: "Moeder",
    image: "/images/moeders.jpg",
    quote:
      "Mijn moeder is trots op hoe ik het doe op werk, school en sociaal vlak, maar vindt ook dat ik soms meer van mezelf mag laten horen en vaker moet kijken naar wat ik zelf wil.",
    reflection:
      "Hier zijn trots en groeipunten tegelijk zichtbaar. Dat voelt eerlijk en herkenbaar.",
    tags: ["Trots", "Inzet", "Duidelijkheid"],
  },
];

export const peopleContent = {
  title: "Hoe anderen mij zien",
  intro:
    "Voor dit onderdeel laat ik vier mensen uit verschillende hoeken iets zeggen over hoe zij mij zien. Samen geven hun reacties een eerlijker en completer beeld dan wanneer ik alleen over mezelf zou vertellen.",
  people,
  reflection: [
    "De rode lijn in deze reacties is dat anderen mij zien als iemand die hard werkt, analytisch denkt, goed kan luisteren en zich duidelijk heeft ontwikkeld.",
    "Tegelijk laten de reacties ook zien dat ik nog kan groeien in directheid, grenzen aangeven, duidelijker uitspreken wat ik zelf wil en beter zorgen voor balans.",
    "Voor een afstudeerbedrijf betekent dit: ik werk serieus, denk kritisch, leer snel en luister goed. Ik ben iemand die bereid is om zich verder te ontwikkelen en die eerlijk kijkt naar waar dat nog nodig is.",
  ],
};
