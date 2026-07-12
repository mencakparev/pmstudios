interface ServiceItem {
  title: string;
  description: string;
}

interface Pillar {
  title: string;
  description: string;
}

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

interface PrivacySection {
  title: string;
  body: string;
}

export interface Dictionary {
  meta: { title: string; description: string };
  nav: {
    links: { services: string; whyUs: string; process: string; contact: string };
    cta: string;
    skipToContent: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    kicker: string;
    headline: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
  };
  services: {
    kicker: string;
    heading: string;
    items: ServiceItem[];
  };
  whyUs: {
    kicker: string;
    heading: string;
    intro: string;
    pillars: Pillar[];
  };
  process: {
    kicker: string;
    heading: string;
    steps: ProcessStep[];
  };
  contact: {
    kicker: string;
    heading: string;
    body: string;
    emailLabel: string;
    phoneLabel: string;
    form: {
      name: string;
      email: string;
      company: string;
      message: string;
      consent: string;
      consentLink: string;
      submit: string;
      submitting: string;
      success: string;
      error: string;
      errors: { required: string; invalid: string; tooShort: string; tooLong: string };
    };
  };
  footer: {
    tagline: string;
    rights: string;
    privacy: string;
  };
  privacy: {
    kicker: string;
    heading: string;
    updated: string;
    intro: string;
    sections: PrivacySection[];
    back: string;
  };
}

export const en: Dictionary = {
  meta: {
    title: "P&M Studios — Digital Agency",
    description:
      "P&M Studios is a Slovak digital agency building premium websites, digital systems, and automation for ambitious businesses.",
  },
  nav: {
    links: { services: "Services", whyUs: "Why Us", process: "Process", contact: "Contact" },
    cta: "Start a project",
    skipToContent: "Skip to content",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
  hero: {
    kicker: "Digital Agency — Slovakia",
    headline: "Digital foundations, built with precision.",
    body: "We design and build websites, digital systems, and automation for businesses that take growth seriously.",
    primaryCta: "Start a project",
    secondaryCta: "View our services",
  },
  services: {
    kicker: "What we do",
    heading: "Services",
    items: [
      {
        title: "Website Design",
        description:
          "Interfaces engineered around clarity, hierarchy, and how people actually behave online.",
      },
      {
        title: "Website Development",
        description:
          "Fast, resilient sites and platforms built on modern technology — from marketing pages to complex systems.",
      },
      {
        title: "Business Digitalization",
        description:
          "Turning manual, paper-based operations into clean digital systems your team will actually use.",
      },
      {
        title: "Reservation Systems",
        description: "Booking and scheduling built around your business, not a generic template.",
      },
      {
        title: "Business Automation",
        description:
          "Removing repetitive work so your team can focus on what actually grows the business.",
      },
      {
        title: "Custom Digital Solutions",
        description: "When the off-the-shelf answer doesn't exist, we build the one that does.",
      },
    ],
  },
  whyUs: {
    kicker: "Our philosophy",
    heading: "Why P&M Studios",
    intro: "We'd rather build one thing exceptionally well than ten things adequately.",
    pillars: [
      { title: "Clean Design", description: "No clutter, no noise — just clarity." },
      { title: "Performance", description: "Fast by default, not as an afterthought." },
      { title: "User Experience", description: "Every interaction considered, every step intentional." },
      { title: "Business Growth", description: "Design that's judged by results, not just looks." },
      { title: "Modern Technology", description: "Built on tools made for what's next." },
      { title: "Quality Over Quantity", description: "Fewer projects, more craft." },
    ],
  },
  process: {
    kicker: "How we work",
    heading: "Process",
    steps: [
      {
        number: "01",
        title: "Discover",
        description: "We start by understanding your business, your goals, and the people you serve.",
      },
      {
        number: "02",
        title: "Design",
        description: "Concepts take shape — structure, interface, and identity, refined until it feels right.",
      },
      {
        number: "03",
        title: "Develop",
        description: "Design becomes a real, working product — built cleanly and tested thoroughly.",
      },
      {
        number: "04",
        title: "Launch",
        description: "We ship, measure, and stay close as your business grows.",
      },
    ],
  },
  contact: {
    kicker: "Get in touch",
    heading: "Let's build something.",
    body: "Tell us about your project — we usually reply within one business day.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    form: {
      name: "Name",
      email: "Email",
      company: "Company (optional)",
      message: "Message",
      consent: "I agree to the processing of my personal data in accordance with the",
      consentLink: "Privacy Policy",
      submit: "Send message",
      submitting: "Sending…",
      success: "Message sent — thank you. We'll be in touch soon.",
      error: "Something went wrong. Please try again or email us directly.",
      errors: {
        required: "This field is required.",
        invalid: "Please enter a valid email address.",
        tooShort: "Please add a little more detail.",
        tooLong: "That's a bit too long.",
      },
    },
  },
  footer: {
    tagline: "Digital craftsmanship from Slovakia.",
    rights: "All rights reserved.",
    privacy: "Privacy Policy",
  },
  privacy: {
    kicker: "Legal",
    heading: "Privacy Policy",
    updated: "Last updated: July 2026",
    intro:
      "This policy explains what information P&M Studios collects, why, and how it's handled. It's written to be clear rather than exhaustive — if you have questions, reach out any time at info@pmstudios.sk.",
    sections: [
      {
        title: "What we collect",
        body: "When you contact us through this website, we collect the information you provide directly: your name, email address, company name (if given), and the contents of your message.",
      },
      {
        title: "Why we collect it",
        body: "We use this information solely to respond to your inquiry and, if a project moves forward, to communicate with you about it. We do not sell or share your data with third parties for marketing purposes.",
      },
      {
        title: "How it's stored",
        body: "Submitted information is stored securely and retained only as long as necessary to handle your inquiry, unless a longer period is required for an ongoing project or by law.",
      },
      {
        title: "Your rights",
        body: "You may request access to, correction of, or deletion of your personal data at any time by emailing info@pmstudios.sk. We will respond as promptly as possible.",
      },
      {
        title: "Contact",
        body: "For any privacy-related questions or requests, contact us at info@pmstudios.sk.",
      },
    ],
    back: "Back to home",
  },
};

export const sk: Dictionary = {
  meta: {
    title: "P&M Studios — Digitálne štúdio",
    description:
      "P&M Studios je slovenské digitálne štúdio, ktoré vytvára prémiové webové stránky, digitálne systémy a automatizácie pre ambiciózne firmy.",
  },
  nav: {
    links: { services: "Služby", whyUs: "Prečo my", process: "Proces", contact: "Kontakt" },
    cta: "Začať projekt",
    skipToContent: "Preskočiť na obsah",
    menuOpen: "Otvoriť menu",
    menuClose: "Zatvoriť menu",
  },
  hero: {
    kicker: "Digitálne štúdio — Slovensko",
    headline: "Digitálne základy postavené s precíznosťou.",
    body: "Navrhujeme a vytvárame webové stránky, digitálne systémy a automatizácie pre firmy, ktoré to s rastom myslia vážne.",
    primaryCta: "Začať projekt",
    secondaryCta: "Pozrieť služby",
  },
  services: {
    kicker: "Čo robíme",
    heading: "Služby",
    items: [
      {
        title: "Dizajn webu",
        description:
          "Rozhrania navrhnuté s dôrazom na prehľadnosť, hierarchiu a skutočné správanie používateľov.",
      },
      {
        title: "Vývoj webu",
        description:
          "Rýchle a spoľahlivé riešenia postavené na moderných technológiách — od prezentačných stránok po zložité platformy.",
      },
      {
        title: "Digitalizácia biznisu",
        description:
          "Premena papierových a manuálnych procesov na prehľadné digitálne systémy, ktoré váš tím naozaj využije.",
      },
      {
        title: "Rezervačné systémy",
        description: "Rezervácie a plánovanie postavené presne na mieru vášho podnikania, nie podľa univerzálnej šablóny.",
      },
      {
        title: "Automatizácia procesov",
        description:
          "Odstránime opakujúcu sa prácu, aby sa váš tím mohol sústrediť na to, čo firmu skutočne posúva vpred.",
      },
      {
        title: "Riešenia na mieru",
        description: "Keď hotové riešenie neexistuje, vytvoríme to, ktoré funguje presne pre vás.",
      },
    ],
  },
  whyUs: {
    kicker: "Naša filozofia",
    heading: "Prečo P&M Studios",
    intro: "Radšej urobíme jednu vec výnimočne dobre, než desať priemerne.",
    pillars: [
      { title: "Čistý dizajn", description: "Žiadny chaos, žiadny šum — len jasnosť." },
      { title: "Výkon", description: "Rýchlosť ako samozrejmosť, nie ako dodatok." },
      { title: "Používateľský zážitok", description: "Každá interakcia premyslená, každý krok zámerný." },
      { title: "Rast biznisu", description: "Dizajn, ktorý sa hodnotí podľa výsledkov, nie len podľa vzhľadu." },
      { title: "Moderné technológie", description: "Postavené na nástrojoch pripravených na budúcnosť." },
      { title: "Kvalita pred kvantitou", description: "Menej projektov, viac remesla." },
    ],
  },
  process: {
    kicker: "Ako pracujeme",
    heading: "Proces",
    steps: [
      {
        number: "01",
        title: "Prieskum",
        description: "Spoznáme váš biznis, vaše ciele a ľudí, ktorým slúžite.",
      },
      {
        number: "02",
        title: "Dizajn",
        description: "Vznikajú koncepty — štruktúra, rozhranie a identita, ladené do detailu.",
      },
      {
        number: "03",
        title: "Vývoj",
        description: "Dizajn sa mení na reálny, funkčný produkt — čisto postavený a dôkladne otestovaný.",
      },
      {
        number: "04",
        title: "Spustenie",
        description: "Nasadíme, meriame a zostávame pri vás, ako váš biznis rastie.",
      },
    ],
  },
  contact: {
    kicker: "Kontaktujte nás",
    heading: "Poďme niečo vytvoriť.",
    body: "Napíšte nám o svojom projekte — zvyčajne odpovedáme do jedného pracovného dňa.",
    emailLabel: "E-mail",
    phoneLabel: "Telefón",
    form: {
      name: "Meno",
      email: "E-mail",
      company: "Spoločnosť (nepovinné)",
      message: "Správa",
      consent: "Súhlasím so spracovaním mojich osobných údajov v súlade so",
      consentLink: "zásadami ochrany osobných údajov",
      submit: "Odoslať správu",
      submitting: "Odosielanie…",
      success: "Správa odoslaná — ďakujeme. Čoskoro sa vám ozveme.",
      error: "Niečo sa pokazilo. Skúste to prosím znova alebo nám napíšte priamo na e-mail.",
      errors: {
        required: "Toto pole je povinné.",
        invalid: "Zadajte prosím platnú e-mailovú adresu.",
        tooShort: "Pridajte prosím trochu viac podrobností.",
        tooLong: "To je príliš dlhé.",
      },
    },
  },
  footer: {
    tagline: "Digitálne remeslo zo Slovenska.",
    rights: "Všetky práva vyhradené.",
    privacy: "Ochrana osobných údajov",
  },
  privacy: {
    kicker: "Právne informácie",
    heading: "Ochrana osobných údajov",
    updated: "Posledná aktualizácia: júl 2026",
    intro:
      "Tieto zásady vysvetľujú, aké informácie P&M Studios zhromažďuje, prečo a ako sú spracúvané. Snažíme sa byť zrozumiteľní, nie vyčerpávajúci — ak máte otázky, napíšte nám kedykoľvek na info@pmstudios.sk.",
    sections: [
      {
        title: "Aké údaje zhromažďujeme",
        body: "Keď nás kontaktujete cez túto webovú stránku, zhromažďujeme údaje, ktoré nám sami poskytnete: meno, e-mailovú adresu, názov spoločnosti (ak ho uvediete) a obsah vašej správy.",
      },
      {
        title: "Prečo ich zhromažďujeme",
        body: "Tieto údaje používame výlučne na to, aby sme reagovali na váš dopyt, a ak bude projekt pokračovať, na komunikáciu s vami o jeho priebehu. Vaše údaje nepredávame ani neposkytujeme tretím stranám na marketingové účely.",
      },
      {
        title: "Ako sú uchovávané",
        body: "Poskytnuté údaje uchovávame bezpečne a len po dobu nevyhnutnú na vybavenie vášho dopytu, pokiaľ si dlhšiu dobu nevyžaduje prebiehajúci projekt alebo zákon.",
      },
      {
        title: "Vaše práva",
        body: "Kedykoľvek môžete požiadať o prístup k vašim osobným údajom, ich opravu alebo vymazanie, a to e-mailom na info@pmstudios.sk. Na vašu žiadosť odpovieme čo najskôr.",
      },
      {
        title: "Kontakt",
        body: "V prípade akýchkoľvek otázok alebo žiadostí týkajúcich sa ochrany osobných údajov nás kontaktujte na info@pmstudios.sk.",
      },
    ],
    back: "Späť domov",
  },
};

export type Locale = "en" | "sk";

export const dictionaries: Record<Locale, Dictionary> = { en, sk };

export const localeLabels: Record<Locale, string> = { en: "EN", sk: "SK" };
