import type { Faq, Section, Step } from "./types";

const steps: Step[] = [
  { title: "U laat uw gegevens achter", text: "Adres en contactgegevens volstaan. Meer hebt u nu niet nodig." },
  { title: "Wij bellen u binnen twee werkdagen", text: "We stellen een paar vragen over het pand, de huurders en uw planning." },
  { title: "U ontvangt een onderbouwd bod", text: "Na ontvangst van de huurlijst en contracten krijgt u binnen vijf werkdagen een schriftelijk bod." },
  { title: "De notaris regelt de overdracht", text: "Akkoord? Dan plannen we samen de overdracht, vaak binnen vier weken. U kiest de datum." },
];

const faqItems: Faq[] = [
  {
    q: "Moet mijn huurder weten dat ik verkoop?",
    a: "Ja, en dat bespreken we vooraf met u. Bij een verkoop gaat het huurcontract over op de nieuwe eigenaar. Huurprijs, looptijd en rechten van de huurder blijven gelijk.",
  },
  {
    q: "Wat kost het mij?",
    a: "Een indicatie en een bod kosten u niets en verplichten tot niets. Bij een verkoop betaalt u alleen de gebruikelijke verkopersposten bij de notaris, zoals het doorhalen van een hypotheek.",
  },
  {
    q: "Hoe bepalen jullie de prijs?",
    a: "Op basis van de huuropbrengst, de staat van onderhoud, de looptijd van de huurcontracten en vergelijkbare verkopen in de buurt. In het bod ziet u hoe de prijs is opgebouwd.",
  },
  {
    q: "Welke gegevens hebben jullie nodig?",
    a: "Voor een eerste indicatie alleen het adres. Voor een bod vragen we de huurlijst, de huurcontracten en een recent overzicht van onderhoud en kosten.",
  },
  {
    q: "Hoe snel kan de verkoop rond zijn?",
    a: "Als de stukken op orde zijn vaak binnen vier weken na akkoord. U bepaalt zelf de datum van overdracht.",
  },
  {
    q: "Moet ik mijn pand eerst opknappen?",
    a: "Nee. Wij kopen in de huidige staat, ook als er achterstallig onderhoud is. Dat verwerken we in de prijs.",
  },
  {
    q: "Kopen jullie ook als er nog een hypotheek op zit?",
    a: "Ja. De notaris lost de hypotheek af uit de koopsom en betaalt u het resterende bedrag uit.",
  },
  {
    q: "In welke regio kopen jullie?",
    a: "In heel Nederland, in steden en in kleinere plaatsen. Staat uw pand niet in een grote stad? Laat het ons gerust weten.",
  },
  {
    q: "Wat gebeurt er met mijn gegevens?",
    a: "We gebruiken ze alleen om contact met u op te nemen over uw pand en bewaren ze maximaal twaalf maanden na het laatste contact. Lees de privacyverklaring voor details.",
  },
];

const privacySections: Section[] = [
  {
    title: "Wie is verantwoordelijk?",
    paragraphs: [
      "Huurbaken GmbH, Musterstraße 12, 40213 Düsseldorf, Duitsland, is verantwoordelijk voor de verwerking van uw persoonsgegevens. U bereikt ons via hello@huurbaken.example.",
    ],
  },
  {
    title: "Welke gegevens verzamelen wij?",
    paragraphs: ["Wanneer u het formulier invult, verwerken wij:"],
    items: [
      "uw naam, e-mailadres en eventueel telefoonnummer;",
      "postcode en huisnummer van het pand en het soort pand;",
      "de opmerking die u zelf toevoegt;",
      "uw taalkeuze en het tijdstip van de aanvraag.",
    ],
  },
  {
    title: "Waarom en op welke grondslag?",
    paragraphs: [
      "We gebruiken uw gegevens om u te bellen of te mailen over de mogelijke aankoop van uw pand. De grondslag is uw toestemming, die u geeft door het vakje bij het formulier aan te vinken. U kunt die toestemming op elk moment intrekken.",
    ],
  },
  {
    title: "Met wie delen wij gegevens?",
    paragraphs: [
      "Alleen met partijen die ons helpen het formulier te ontvangen en te beantwoorden, zoals onze e-mail- en hostingprovider. Zij verwerken gegevens uitsluitend in onze opdracht. Wij verkopen uw gegevens niet.",
    ],
  },
  {
    title: "Hoe lang bewaren wij gegevens?",
    paragraphs: [
      "Maximaal twaalf maanden na het laatste contact. Komt er een koop tot stand, dan bewaren wij de stukken zo lang als de wet vereist.",
    ],
  },
  {
    title: "Uw rechten",
    paragraphs: [
      "U mag uw gegevens inzien, laten corrigeren, laten verwijderen, de verwerking beperken, bezwaar maken en uw gegevens meenemen. Stuur daarvoor een e-mail naar hello@huurbaken.example. Komen we er samen niet uit, dan kunt u een klacht indienen bij de Autoriteit Persoonsgegevens.",
    ],
  },
  {
    title: "Cookies",
    paragraphs: [
      "Deze website gebruikt geen tracking- of marketingcookies. Alleen een functionele cookie (NEXT_LOCALE) onthoudt uw taalkeuze. Daarvoor is geen toestemming nodig.",
    ],
  },
  {
    title: "Testomgeving",
    paragraphs: [
      "Huurbaken is een fictief bedrijf en deze website is een demonstratie. Gebruik uitsluitend testgegevens in het formulier.",
    ],
  },
];

export const nl = {
  meta: { siteName: "Huurbaken", tagline: "Wij kopen uw verhuurde pand", ogLocale: "nl_NL" },
  a11y: { skip: "Ga naar de inhoud", language: "Taal", primaryNav: "Hoofdmenu", footerNav: "Voettekst", home: "Huurbaken, naar de homepage" },
  nav: {
    howItWorks: "Zo werkt het",
    about: "Over ons",
    faq: "Veelgestelde vragen",
    contact: "Contact",
    cta: "Vraag een bod aan",
    menuOpen: "Menu",
    menuClose: "Sluit menu",
  },
  pages: {
    home: {
      title: "Wij kopen uw verhuurde woning of pand",
      description:
        "Huurbaken koopt verhuurde woningen en panden rechtstreeks van eigenaren. Geen makelaarskosten, huurder blijft wonen. Laat uw gegevens achter voor een vrijblijvende indicatie.",
    },
    howItWorks: {
      title: "Zo werkt het",
      description: "Van eerste gesprek tot notaris: de vier stappen waarmee Huurbaken uw verhuurde pand koopt, en wat wij van u nodig hebben.",
    },
    about: { title: "Over ons", description: "Huurbaken is een Duitse vastgoedinvesteerder die verhuurde woningen en panden in Nederland koopt en langjarig aanhoudt." },
    faq: { title: "Veelgestelde vragen", description: "Antwoorden over de verkoop van een verhuurd pand: huurders, kosten, prijs, hypotheek en doorlooptijd." },
    contact: { title: "Contact", description: "Neem contact op met Huurbaken of laat uw gegevens achter. Een vaste contactpersoon belt u binnen twee werkdagen." },
    privacy: { title: "Privacyverklaring", description: "Hoe Huurbaken omgaat met uw persoonsgegevens: welke gegevens, waarom, hoe lang en uw rechten." },
    imprint: { title: "Colofon", description: "Bedrijfsgegevens van Huurbaken GmbH (fictief bedrijf, demonstratie)." },
  },
  hero: {
    title: "Wij kopen uw verhuurde woning of pand. Huurder inbegrepen.",
    lead: "Laat uw gegevens achter en een vaste contactpersoon belt u binnen twee werkdagen met een vrijblijvende indicatie.",
    points: ["Geen makelaarskosten", "Geen bezichtigingen", "Uw huurder blijft gewoon wonen"],
    badge: "Reactie binnen twee werkdagen",
    formTitle: "Vraag een vrijblijvende indicatie aan",
    formIntro: "Duurt ongeveer een minuut.",
    skylineLabel: "Een rij Nederlandse grachtenpanden met een bakenlicht op één dak",
  },
  buys: {
    title: "Wat wij kopen",
    intro: "Het pand is verhuurd, of het nu één woning is of een heel blok. Daar zijn wij op ingericht.",
    items: [
      { title: "Verhuurde woningen", text: "Eengezinswoningen, appartementen en studio’s met een lopende huurovereenkomst." },
      { title: "Woongebouwen", text: "Complexen en blokken met meerdere huurders, ook als het onderhoud achterloopt." },
      { title: "Gemengd vastgoed", text: "Een winkel met woningen erboven, of een pand met woon- en kantoorruimte." },
    ],
  },
  how: { title: "Zo werkt het", intro: "Vier stappen, en u bepaalt bij elke stap of we doorgaan.", steps, more: "Bekijk het hele proces" },
  compare: {
    title: "Verkopen aan Huurbaken of via een makelaar",
    caption: "Vergelijking van verkopen aan Huurbaken en verkopen via een makelaar",
    intro: "Voor een verhuurd pand werkt de gewone markt vaak minder soepel. Dit is het verschil.",
    columns: { label: "Onderwerp", us: "Huurbaken", them: "Via een makelaar" },
    rows: [
      { label: "Kosten voor u", us: "Geen courtage of marketingkosten", them: "Courtage en kosten voor foto’s en advertenties" },
      { label: "Bezichtigingen", us: "Eén afspraak met u, uw huurders worden niet lastiggevallen", them: "Meerdere bezichtigingen, ook bij uw huurders" },
      { label: "Tijd tot een bod", us: "Binnen vijf werkdagen na ontvangst van de stukken", them: "Weken tot maanden op de markt" },
      { label: "Zekerheid", us: "Een schriftelijk bod met onderbouwing", them: "Een koper kan afhaken of de prijs heronderhandelen" },
      { label: "Uw huurder", us: "Het huurcontract blijft ongewijzigd", them: "Hangt af van de koper" },
    ],
  },
  faqSection: { title: "Veelgestelde vragen", more: "Alle vragen en antwoorden" },
  cta: {
    title: "Weten wat uw verhuurde pand voor ons waard is?",
    text: "Een indicatie kost niets en verplicht tot niets.",
    button: "Laat uw gegevens achter",
  },
  footer: {
    about: "Huurbaken koopt verhuurde woningen en panden rechtstreeks van eigenaren.",
    contactTitle: "Contact",
    pagesTitle: "Pagina’s",
    legalTitle: "Juridisch",
    demo: "Huurbaken is een fictief bedrijf. Deze website is een demonstratie en alle gegevens zijn testgegevens.",
    rights: "© 2026 Huurbaken GmbH",
  },
  form: {
    labels: {
      name: "Naam",
      email: "E-mailadres",
      phone: "Telefoon",
      postcode: "Postcode van het pand",
      houseNumber: "Huisnummer",
      propertyType: "Soort pand",
      message: "Opmerking",
    },
    hints: { phone: "Optioneel", postcode: "Bijvoorbeeld 1011 AB", houseNumber: "Bijvoorbeeld 12 of 12A", message: "Optioneel. Bijvoorbeeld het aantal huurders of uw gewenste planning." },
    propertyTypes: { home: "Woning", building: "Woongebouw of complex", mixed: "Gemengd pand", other: "Anders" },
    consent: { before: "Ik geef toestemming dat Huurbaken contact met mij opneemt over mijn pand. Lees de ", link: "privacyverklaring", after: "." },
    submit: "Verstuur mijn gegevens",
    sending: "Bezig met versturen…",
    errorSummary: "Controleer de gemarkeerde velden:",
    errors: {
      required: "Vul dit veld in.",
      email: "Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.nl.",
      phone: "Vul een geldig telefoonnummer in, of laat het veld leeg.",
      postcode: "Vul een Nederlandse postcode in, bijvoorbeeld 1011 AB.",
      houseNumber: "Vul een huisnummer in, bijvoorbeeld 12 of 12A.",
      consent: "Geef toestemming om uw aanvraag te kunnen versturen.",
      tooLong: "Deze invoer is te lang.",
    },
    problems: {
      generic: "Versturen is niet gelukt. Probeer het opnieuw of bel ons.",
      rateLimited: "U hebt te vaak geprobeerd te versturen. Wacht een paar minuten en probeer het opnieuw.",
      tooFast: "Dat ging erg snel. Controleer uw gegevens en verstuur opnieuw.",
      delivery: "Wij konden uw aanvraag nu niet doorgeven. Probeer het over enkele minuten opnieuw of bel ons.",
      network: "Geen verbinding. Controleer uw internet en probeer het opnieuw.",
    },
    success: {
      title: "Bedankt, we hebben uw gegevens ontvangen.",
      text: "Een contactpersoon belt of mailt u binnen twee werkdagen.",
      reference: "Referentie",
      another: "Nog een pand opgeven",
    },
    testNote: "Demonstratie: gebruik testgegevens. Er wordt niets echt verwerkt.",
  },
  howPage: {
    title: "Zo werkt het",
    lead: "Van eerste telefoontje tot notaris. U weet bij elke stap wat er gebeurt, en u kunt altijd stoppen.",
    steps: [
      { title: "U laat uw gegevens achter", text: "Vul het formulier in met het adres van het pand en hoe wij u bereiken. Een indicatie vraagt niet meer van u." },
      { title: "Wij bellen u binnen twee werkdagen", text: "Uw vaste contactpersoon vraagt naar de staat van het pand, het aantal huurders en wanneer u wilt verkopen. Dat gesprek duurt ongeveer twintig minuten." },
      { title: "U ontvangt een onderbouwd bod", text: "Zodra wij de huurlijst, huurcontracten en het onderhoudsoverzicht hebben, ontvangt u binnen vijf werkdagen een schriftelijk bod. Daarin staat hoe de prijs is opgebouwd." },
      { title: "De notaris regelt de overdracht", text: "Gaat u akkoord, dan kiezen we samen een notaris en een datum. Vaak is alles binnen vier weken rond. De notaris lost een eventuele hypotheek af en betaalt u uit." },
    ],
    needTitle: "Wat wij van u nodig hebben",
    needIntro: "Voor een eerste indicatie volstaat het adres. Voor het bod vragen we later:",
    needItems: [
      "een overzicht van de huurders met huurprijs en einddatum van het contract;",
      "kopieën van de huurcontracten;",
      "een recent overzicht van onderhoud, kosten en eventuele geplande werkzaamheden;",
      "de eigendomsgegevens, zodat de notaris de levering kan voorbereiden.",
    ],
    tenantTitle: "En de huurder?",
    tenantText: [
      "Bij een verkoop gaat het huurcontract over op de nieuwe eigenaar. De huurder houdt dezelfde huurprijs, dezelfde looptijd en dezelfde rechten.",
      "Wij stellen ons na de overdracht persoonlijk voor, zodat de huurder weet bij wie hij terechtkan.",
    ],
    ctaTitle: "Klaar voor stap één?",
  },
  aboutPage: {
    title: "Over Huurbaken",
    lead: "Wij kopen verhuurde woningen en panden in Nederland en houden ze langjarig aan.",
    nameTitle: "Waar de naam vandaan komt",
    nameText: [
      "Een baken is de paal die in het Nederlandse waddengebied een veilige vaarroute markeert. Wie het baken volgt, weet waar hij kan varen en waar niet.",
      "Zo zien wij onze rol. Eigenaren van een verhuurd pand zitten vaak vast in een markt die daar niet voor gebouwd is. Wij laten zien welke route er is, wat het kost en wanneer u aankomt.",
    ],
    whoTitle: "Wie wij zijn",
    whoText: [
      "Huurbaken GmbH is een Duitse vastgoedinvesteerder met kantoor in Düsseldorf. Wij kopen om te houden, niet om door te verkopen. Daarom letten wij op de huurder, het onderhoud en de buurt.",
      "Huurbaken is een fictief bedrijf. Deze website is gemaakt als demonstratie.",
    ],
    principlesTitle: "Hoe wij werken",
    principles: [
      { title: "Duidelijk vooraf", text: "U ziet hoe het bod is opgebouwd en wat er bij de notaris gebeurt, voordat u iets tekent." },
      { title: "Huurders eerst", text: "Een huurder merkt de verkoop zo min mogelijk. Het contract blijft gelden en er is één aanspreekpunt." },
      { title: "Eén contactpersoon", text: "U praat van eerste telefoontje tot overdracht met dezelfde persoon." },
    ],
  },
  faqPage: {
    title: "Veelgestelde vragen",
    lead: "Staat uw vraag er niet bij? Bel of mail ons, of laat uw gegevens achter.",
    items: faqItems,
    ctaTitle: "Nog een vraag?",
  },
  contactPage: {
    title: "Neem contact op",
    lead: "Laat uw gegevens achter en een vaste contactpersoon belt u binnen twee werkdagen. Liever zelf bellen of mailen? Dat kan ook.",
    formTitle: "Uw gegevens",
    detailsTitle: "Rechtstreeks contact",
    phoneLabel: "Telefoon",
    emailLabel: "E-mail",
    addressLabel: "Kantoor",
    hoursLabel: "Bereikbaar",
    phone: "+49 211 000 0000",
    email: "hello@huurbaken.example",
    address: ["Huurbaken GmbH", "Musterstraße 12", "40213 Düsseldorf, Duitsland"],
    hours: "Maandag tot en met vrijdag, 09:00 tot 17:30 (CET)",
    note: "Alle contactgegevens zijn fictief.",
  },
  privacyPage: {
    title: "Privacyverklaring",
    updated: "Laatst bijgewerkt op 6 december 2026",
    intro: "Wij vragen alleen om gegevens die we nodig hebben om u te kunnen bellen over uw pand.",
    sections: privacySections,
  },
  imprintPage: {
    title: "Colofon",
    lead: "Bedrijfsgegevens volgens de Duitse eisen voor een impressum. Alle gegevens zijn fictief.",
    rows: [
      { label: "Bedrijf", value: "Huurbaken GmbH" },
      { label: "Adres", value: "Musterstraße 12, 40213 Düsseldorf, Duitsland" },
      { label: "Directie", value: "Erika Mustermann" },
      { label: "Handelsregister", value: "Amtsgericht Düsseldorf, HRB 00000" },
      { label: "BTW-nummer", value: "DE000000000" },
      { label: "E-mail", value: "hello@huurbaken.example" },
      { label: "Telefoon", value: "+49 211 000 0000" },
    ],
    disclaimerTitle: "Demonstratie",
    disclaimer:
      "Huurbaken is een fictief bedrijf. Deze website is gemaakt voor een ontwikkelopdracht en doet geen echte aanbiedingen. Alle gegevens zijn testmateriaal.",
  },
  notFound: { title: "Deze pagina bestaat niet", text: "De pagina is verplaatst of het adres klopt niet.", home: "Naar de homepage" },
};

export type Dict = typeof nl;
