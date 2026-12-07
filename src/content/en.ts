import type { Faq, Section, Step } from "./types";
import type { Dict } from "./nl";

const steps: Step[] = [
  { title: "You leave your details", text: "An address and a way to reach you is all we need for now." },
  { title: "We call you within two working days", text: "We ask a few questions about the property, the tenants and your timing." },
  { title: "You receive a reasoned offer", text: "Once we have the rent roll and contracts, you get a written offer within five working days." },
  { title: "The notary handles the transfer", text: "If you agree, we plan the transfer together, often within four weeks. You choose the date." },
];

const faqItems: Faq[] = [
  {
    q: "Does my tenant need to know I’m selling?",
    a: "Yes, and we agree how to handle that with you beforehand. In a sale, the lease passes to the new owner. Rent, term and the tenant’s rights stay the same.",
  },
  {
    q: "What does it cost me?",
    a: "An indication and an offer cost nothing and commit you to nothing. If you sell, you only pay the usual seller costs at the notary, such as releasing a mortgage.",
  },
  {
    q: "How do you set the price?",
    a: "From the rental income, the state of maintenance, the remaining term of the leases and comparable sales nearby. The offer shows how the price was built up.",
  },
  {
    q: "What information do you need?",
    a: "For a first indication, just the address. For an offer we ask for the rent roll, the leases and a recent overview of maintenance and costs.",
  },
  {
    q: "How fast can the sale complete?",
    a: "With the paperwork in order, often within four weeks of your agreement. You choose the transfer date.",
  },
  {
    q: "Do I have to renovate first?",
    a: "No. We buy as-is, including deferred maintenance. We account for it in the price.",
  },
  {
    q: "Do you buy if there is still a mortgage?",
    a: "Yes. The notary repays the mortgage from the purchase price and pays you the remainder.",
  },
  {
    q: "Which regions do you buy in?",
    a: "All over the Netherlands, in cities and smaller towns. Not in a big city? Let us know anyway.",
  },
  {
    q: "What happens to my data?",
    a: "We only use it to contact you about your property and keep it for at most twelve months after our last contact. See the privacy statement for details.",
  },
];

const privacySections: Section[] = [
  {
    title: "Who is responsible?",
    paragraphs: [
      "Huurbaken GmbH, Musterstraße 12, 40213 Düsseldorf, Germany, is responsible for processing your personal data. You can reach us at hello@huurbaken.example.",
    ],
  },
  {
    title: "What data do we collect?",
    paragraphs: ["When you fill in the form, we process:"],
    items: [
      "your name, email address and, optionally, phone number;",
      "the postcode and house number of the property, and the type of property;",
      "the note you choose to add;",
      "your language choice and the time of the request.",
    ],
  },
  {
    title: "Why, and on what basis?",
    paragraphs: [
      "We use your data to call or email you about a possible purchase of your property. The basis is your consent, which you give by ticking the box on the form. You can withdraw it at any time.",
    ],
  },
  {
    title: "Who do we share it with?",
    paragraphs: [
      "Only with providers who help us receive and answer the form, such as our email and hosting provider. They process data on our instructions only. We do not sell your data.",
    ],
  },
  {
    title: "How long do we keep it?",
    paragraphs: [
      "At most twelve months after our last contact. If a purchase goes ahead, we keep the documents for as long as the law requires.",
    ],
  },
  {
    title: "Your rights",
    paragraphs: [
      "You may access, correct or delete your data, restrict or object to its processing, and take it with you. Email hello@huurbaken.example to do so. If we can’t resolve a concern together, you may complain to your data protection authority.",
    ],
  },
  {
    title: "Cookies",
    paragraphs: [
      "This website uses no tracking or marketing cookies. One functional cookie (NEXT_LOCALE) remembers your language choice. It needs no consent.",
    ],
  },
  {
    title: "Test environment",
    paragraphs: [
      "Huurbaken is a fictional company and this website is a demonstration. Please use test data only in the form.",
    ],
  },
];

export const en: Dict = {
  meta: { siteName: "Huurbaken", tagline: "We buy your rented property", ogLocale: "en_GB" },
  a11y: { skip: "Skip to content", language: "Language", primaryNav: "Main menu", footerNav: "Footer", home: "Huurbaken, go to the homepage" },
  nav: {
    howItWorks: "How it works",
    about: "About us",
    faq: "FAQ",
    contact: "Contact",
    cta: "Request an offer",
    menuOpen: "Menu",
    menuClose: "Close menu",
  },
  pages: {
    home: {
      title: "We buy your rented home or building",
      description:
        "Huurbaken buys rented homes and buildings directly from owners. No agent fees, and your tenant stays put. Leave your details for a no-obligation indication.",
    },
    howItWorks: {
      title: "How it works",
      description: "From first call to notary: the four steps Huurbaken takes to buy your rented property, and what we need from you.",
    },
    about: { title: "About us", description: "Huurbaken is a German property investor that buys rented homes and buildings in the Netherlands and holds them for the long term." },
    faq: { title: "FAQ", description: "Answers about selling a rented property: tenants, costs, price, mortgage and timing." },
    contact: { title: "Contact", description: "Get in touch with Huurbaken or leave your details. A dedicated contact calls you within two working days." },
    privacy: { title: "Privacy statement", description: "How Huurbaken handles your personal data: what, why, how long, and your rights." },
    imprint: { title: "Imprint", description: "Company details of Huurbaken GmbH (fictional company, demonstration)." },
  },
  hero: {
    title: "We buy your rented home or building. Tenant included.",
    lead: "Leave your details and a dedicated contact calls you within two working days with a no-obligation indication.",
    points: ["No agent fees", "No viewings", "Your tenant simply stays"],
    badge: "Reply within two working days",
    formTitle: "Request a no-obligation indication",
    formIntro: "Takes about a minute.",
    skylineLabel: "A row of Dutch canal houses with a beacon light on one roof",
  },
  buys: {
    title: "What we buy",
    intro: "The property is rented, whether it’s a single home or a whole block. That’s what we’re set up for.",
    items: [
      { title: "Rented homes", text: "Family houses, apartments and studios with a lease in place." },
      { title: "Residential buildings", text: "Complexes and blocks with several tenants, even if maintenance has fallen behind." },
      { title: "Mixed-use property", text: "A shop with flats above, or a building with both homes and offices." },
    ],
  },
  how: { title: "How it works", intro: "Four steps, and you decide at each one whether we carry on.", steps, more: "See the whole process" },
  compare: {
    title: "Selling to Huurbaken or through an agent",
    caption: "Comparison of selling to Huurbaken and selling through an agent",
    intro: "For a rented property, the regular market often works less smoothly. Here’s the difference.",
    columns: { label: "Topic", us: "Huurbaken", them: "Through an agent" },
    rows: [
      { label: "Cost to you", us: "No commission or marketing costs", them: "Commission plus photography and advertising costs" },
      { label: "Viewings", us: "One appointment with you, your tenants aren’t disturbed", them: "Multiple viewings, including at your tenants’ homes" },
      { label: "Time to an offer", us: "Within five working days of receiving the documents", them: "Weeks to months on the market" },
      { label: "Certainty", us: "A written offer with reasoning", them: "A buyer can walk away or renegotiate the price" },
      { label: "Your tenant", us: "The lease stays unchanged", them: "Depends on the buyer" },
    ],
  },
  faqSection: { title: "Frequently asked questions", more: "All questions and answers" },
  cta: {
    title: "Want to know what your rented property is worth to us?",
    text: "An indication costs nothing and commits you to nothing.",
    button: "Leave your details",
  },
  footer: {
    about: "Huurbaken buys rented homes and buildings directly from owners.",
    contactTitle: "Contact",
    pagesTitle: "Pages",
    legalTitle: "Legal",
    demo: "Huurbaken is a fictional company. This website is a demonstration and all data is test data.",
    rights: "© 2026 Huurbaken GmbH",
  },
  form: {
    labels: {
      name: "Name",
      email: "Email address",
      phone: "Phone",
      postcode: "Property postcode",
      houseNumber: "House number",
      propertyType: "Property type",
      message: "Note",
    },
    hints: { phone: "Optional", postcode: "For example 1011 AB", houseNumber: "For example 12 or 12A", message: "Optional. For example the number of tenants or your preferred timing." },
    propertyTypes: { home: "Home", building: "Residential building or complex", mixed: "Mixed-use property", other: "Other" },
    consent: { before: "I consent to Huurbaken contacting me about my property. Read the ", link: "privacy statement", after: "." },
    submit: "Send my details",
    sending: "Sending…",
    errorSummary: "Please check the highlighted fields:",
    errors: {
      required: "Fill in this field.",
      email: "Enter a valid email address, for example name@example.com.",
      phone: "Enter a valid phone number, or leave the field empty.",
      postcode: "Enter a Dutch postcode, for example 1011 AB.",
      houseNumber: "Enter a house number, for example 12 or 12A.",
      consent: "Give your consent so we can send your request.",
      tooLong: "This entry is too long.",
    },
    problems: {
      generic: "Sending failed. Please try again or call us.",
      rateLimited: "You’ve tried to send too many times. Wait a few minutes and try again.",
      tooFast: "That was very quick. Check your details and send again.",
      delivery: "We couldn’t pass on your request just now. Try again in a few minutes or call us.",
      network: "No connection. Check your internet and try again.",
    },
    success: {
      title: "Thank you, we’ve received your details.",
      text: "A contact person will call or email you within two working days.",
      reference: "Reference",
      another: "Add another property",
    },
    testNote: "Demonstration: use test data. Nothing is actually processed.",
  },
  howPage: {
    title: "How it works",
    lead: "From first call to notary. You know what happens at every step, and you can stop at any time.",
    steps: [
      { title: "You leave your details", text: "Fill in the form with the property’s address and how to reach you. An indication doesn’t ask for more." },
      { title: "We call you within two working days", text: "Your dedicated contact asks about the property’s condition, the number of tenants and when you’d like to sell. The call takes about twenty minutes." },
      { title: "You receive a reasoned offer", text: "Once we have the rent roll, leases and maintenance overview, you receive a written offer within five working days. It shows how the price was built up." },
      { title: "The notary handles the transfer", text: "If you agree, we choose a notary and a date together. Often everything is done within four weeks. The notary repays any mortgage and pays you out." },
    ],
    needTitle: "What we need from you",
    needIntro: "For a first indication, the address is enough. For the offer we’ll later ask for:",
    needItems: [
      "an overview of tenants with rent and lease end dates;",
      "copies of the leases;",
      "a recent overview of maintenance, costs and any planned works;",
      "the ownership details, so the notary can prepare the transfer.",
    ],
    tenantTitle: "And the tenant?",
    tenantText: [
      "In a sale, the lease passes to the new owner. The tenant keeps the same rent, the same term and the same rights.",
      "After the transfer we introduce ourselves in person, so the tenant knows who to turn to.",
    ],
    ctaTitle: "Ready for step one?",
  },
  aboutPage: {
    title: "About Huurbaken",
    lead: "We buy rented homes and buildings in the Netherlands and hold them for the long term.",
    nameTitle: "Where the name comes from",
    nameText: [
      "A baken is the pole that marks a safe route through the Dutch tidal flats. Follow it and you know where you can sail and where you can’t.",
      "That’s how we see our role. Owners of rented property are often stuck in a market that wasn’t built for them. We show which route there is, what it costs and when you arrive.",
    ],
    whoTitle: "Who we are",
    whoText: [
      "Huurbaken GmbH is a German property investor based in Düsseldorf. We buy to hold, not to flip. That’s why we pay attention to the tenant, the maintenance and the neighbourhood.",
      "Huurbaken is a fictional company. This website was made as a demonstration.",
    ],
    principlesTitle: "How we work",
    principles: [
      { title: "Clear up front", text: "You see how the offer was built and what happens at the notary before you sign anything." },
      { title: "Tenants first", text: "A tenant notices the sale as little as possible. The lease stays in force and there is one point of contact." },
      { title: "One contact person", text: "You talk to the same person from first call to transfer." },
    ],
  },
  faqPage: {
    title: "Frequently asked questions",
    lead: "Can’t find your question? Call or email us, or leave your details.",
    items: faqItems,
    ctaTitle: "Still have a question?",
  },
  contactPage: {
    title: "Get in touch",
    lead: "Leave your details and a dedicated contact calls you within two working days. Prefer to call or write yourself? That works too.",
    formTitle: "Your details",
    detailsTitle: "Direct contact",
    phoneLabel: "Phone",
    emailLabel: "Email",
    addressLabel: "Office",
    hoursLabel: "Available",
    phone: "+49 211 000 0000",
    email: "hello@huurbaken.example",
    address: ["Huurbaken GmbH", "Musterstraße 12", "40213 Düsseldorf, Germany"],
    hours: "Monday to Friday, 09:00 to 17:30 (CET)",
    note: "All contact details are fictional.",
  },
  privacyPage: {
    title: "Privacy statement",
    updated: "Last updated 6 December 2026",
    intro: "We only ask for the data we need to call you about your property.",
    sections: privacySections,
  },
  imprintPage: {
    title: "Imprint",
    lead: "Company details as required for a German imprint (Impressum). All details are fictional.",
    rows: [
      { label: "Company", value: "Huurbaken GmbH" },
      { label: "Address", value: "Musterstraße 12, 40213 Düsseldorf, Germany" },
      { label: "Managing director", value: "Erika Mustermann" },
      { label: "Commercial register", value: "Amtsgericht Düsseldorf, HRB 00000" },
      { label: "VAT ID", value: "DE000000000" },
      { label: "Email", value: "hello@huurbaken.example" },
      { label: "Phone", value: "+49 211 000 0000" },
    ],
    disclaimerTitle: "Demonstration",
    disclaimer:
      "Huurbaken is a fictional company. This website was made for a development challenge and makes no real offers. All data is test material.",
  },
  notFound: { title: "This page doesn’t exist", text: "The page has moved or the address is wrong.", home: "Go to the homepage" },
};
