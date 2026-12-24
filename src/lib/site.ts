export const firm = {
  name: "Asma Law Associates",
  tagline: "Advocates & Legal Consultants",
  phone: "+92 300 6622189",
  phoneHref: "tel:+923006622189",
  email: "asma@asmalawyersinpakistan.com",
  whatsapp: "https://wa.me/923006622189?text=Hello%20Asma%20Law%20Associates",
  hours: "7 days a week, 24 hours",
};

export const nav = [
  { href: "/", label: "Home", ur: "ہوم", key: "home" },
  { href: "/about", label: "About Us", ur: "ہمارے بارے میں", key: "about" },
  { href: "/services", label: "Our Services", ur: "خدمات", key: "services" },
  { href: "/team", label: "Our Team", ur: "ٹیم", key: "team" },
  { href: "/clients", label: "Clients", ur: "کلائنٹس", key: "clients" },
  { href: "/faq", label: "FAQ’s", ur: "سوالات", key: "faq" },
  { href: "/contact", label: "Contact", ur: "رابطہ", key: "contact" },
] as const;

export const offices = [
  {
    city: "Faisalabad",
    address: "Asma & Urwa Advocates, Chamber #1, District Courts",
  },
  {
    city: "Karachi",
    address:
      "Asma & M Iqbal Khan Advocates, 431 4th Floor, Odean Center, Regal Chowk, Sadar",
  },
  {
    city: "Lahore",
    address:
      "Asma & Waseem Sindhu Advocates, 9 1st Floor, Cheema Law Associates Building, The Mall",
  },
  {
    city: "Islamabad",
    address:
      "Asma & Ahmad Nawaz Bhatti Advocates, Office 8, F-8 Markaz",
  },
];

export const services = [
  {
    title: "Family Law",
    icon: "family",
    image: "/media/court-marriage.jpeg",
    imageWidth: 1600,
    imageHeight: 899,
    imageAlt: "Court marriage consultation for family law matters",
    summary:
      "Court marriage, divorce (Christian, Shia, and Sunni), child custody, khula, dower, maintenance, and protection against domestic violence.",
    detail:
      "Family matters including court marriage, divorce, custody, khula, dower, dowry, maintenance, harassment and domestic violence protection, succession, probate, and related certificates.",
    points: [
      "Court marriage and family registration",
      "Divorce, khula, dower, and maintenance",
      "Child custody, visitation, and protection matters",
    ],
  },
  {
    title: "Property Law",
    icon: "property",
    image: "/media/property.jpeg",
    imageWidth: 940,
    imageHeight: 788,
    imageAlt: "Property and inheritance legal representation",
    summary:
      "Property disputes, inheritance, stay orders, computerized fard, and overseas power of attorney registrations before Civil and High Courts.",
    detail:
      "Transfer, power of attorney, stay, declaration, injunction, probate, succession, inheritance, joint property, auction, attachment, revenue records, computerized fard, rent and sale agreements, and High Court registration.",
    points: [
      "Inheritance, partition, and possession disputes",
      "Stay orders, injunctions, and revenue record corrections",
      "Overseas powers of attorney and property documentation",
    ],
  },
  {
    title: "Banking Law",
    icon: "banking",
    image: "/media/gold-gavel.jpeg",
    imageWidth: 940,
    imageHeight: 788,
    imageAlt: "Banking and court representation by Asma Law Associates",
    summary:
      "Banking litigation, stay against auction or running finance, mortgage redemption, and relief from recovery proceedings in Punjab banking courts.",
    detail:
      "Banking litigation, stay against running finance, mortgage, lease, personal, car and house loans, redemption, and stay against auction from banking courts of Punjab.",
    points: [
      "Recovery suits and stay against auction",
      "Mortgage redemption and running finance disputes",
      "Loan, lease, and banking court representation",
    ],
  },
  {
    title: "Cyber Crimes",
    icon: "cyber",
    image: "/media/cyber.jpeg",
    imageWidth: 1024,
    imageHeight: 1024,
    imageAlt: "FIA cyber crime legal support",
    summary:
      "FIR registration to trial before FIA courts and Cyber Crime Circles in Faisalabad and Lahore for online harassment, fraud, and defamation.",
    detail:
      "Internet fraud, hacking, online scams, identity theft, blackmail, stalking, and defamation, from FIR registration through FIA courts and the Cyber Crime Circles in Faisalabad and Lahore.",
    points: [
      "Online harassment, blackmail, and defamation",
      "FIA complaints and cyber crime investigation support",
      "Trial representation before FIA courts",
    ],
  },
  {
    title: "Age & Name Change (NADRA)",
    icon: "nadra",
    image: "/media/nadra.jpeg",
    imageWidth: 1125,
    imageHeight: 1406,
    imageAlt: "NADRA birth and death certificate assistance",
    summary:
      "Registration and correction of civil records, birth and death certificates, succession certificates, and union council matters.",
    detail:
      "Birth and death registration, late registration, succession and unmarried certificates, guardianship, divorce effectiveness certificates, and union council matters, including older records.",
    points: [
      "Birth, death, and late registration",
      "Name, age, and civil record corrections",
      "Succession and union council certificates",
    ],
  },
  {
    title: "Custody & Guardianship",
    icon: "custody",
    image: "/media/custody.jpeg",
    imageWidth: 1280,
    imageHeight: 855,
    imageAlt: "Child custody, guardianship, and adoption matters",
    summary:
      "Dedicated representation in child custody, visitation rights, guardianship certificates, adoption, and permission to take minors abroad.",
    detail:
      "Child custody and visitation disputes, guardianship certificates, adoption, permission to take minors abroad, and recovery of minor children.",
    points: [
      "Custody and visitation proceedings",
      "Guardianship certificates and adoption matters",
      "Permission to take minors abroad",
    ],
  },
  {
    title: "Immigration Law",
    icon: "immigration",
    image: "/media/immigration.jpeg",
    imageWidth: 940,
    imageHeight: 660,
    imageAlt: "Immigration, passport, and overseas documentation support",
    summary:
      "Comprehensive legal support for visas, green cards, work permits, naturalization, and citizenship abroad.",
    detail:
      "Visas, green cards, work permits, naturalization, citizenship, and related documentation for clients in Pakistan and overseas.",
    points: [
      "Visa, work permit, and residency files",
      "Naturalization and citizenship documentation",
      "Overseas Pakistani immigration support",
    ],
  },
  {
    title: "Weapon Law",
    icon: "weapon",
    image: "/media/gold-gavel.jpeg",
    imageWidth: 940,
    imageHeight: 788,
    imageAlt: "Weapon licence and related legal representation",
    summary:
      "Representation in weapon license matters, regulatory compliance, criminal defense, and bail applications.",
    detail:
      "Weapon licence matters, regulatory compliance, related criminal defence, and bail applications.",
    points: [
      "Weapon licence applications and renewals",
      "Regulatory compliance advice",
      "Related defence and bail representation",
    ],
  },
  {
    title: "Bail Law",
    icon: "bail",
    image: "/media/bail.jpeg",
    imageWidth: 1556,
    imageHeight: 1034,
    imageAlt: "Bail applications before Magistrate, Session, and High Courts",
    summary:
      "Pre-arrest and after-arrest bail confirmation from Magistrate, Session, and High Courts, including 489-F, 406 PPC, and ATC matters.",
    detail:
      "Pre-arrest and post-arrest bail, confirmation before Magistrate, Session and High Courts, surety bonds, Justice of Peace matters, 489-F, 406 PPC, banking bail, parole, and Anti-Terrorism Court matters.",
    points: [
      "Pre-arrest and post-arrest bail",
      "Confirmation before Magistrate, Session, and High Courts",
      "489-F, 406 PPC, banking bail, and ATC matters",
    ],
  },
  {
    title: "Criminal Law",
    icon: "criminal",
    image: "/media/criminal.jpeg",
    imageWidth: 800,
    imageHeight: 534,
    imageAlt: "Criminal defence and trial representation",
    summary:
      "Representation in criminal trials, drug courts, appeals, and international extradition proceedings.",
    detail:
      "Criminal trials, appeals, drug court matters, and extradition proceedings, with discreet handling of sensitive cases.",
    points: [
      "Trial representation and criminal defence",
      "Appeals before Session and High Courts",
      "Sensitive cases handled with discretion",
    ],
  },
  {
    title: "Intellectual Property",
    icon: "ip",
    image: "/media/scales-gavel.jpeg",
    imageWidth: 1024,
    imageHeight: 1024,
    imageAlt: "Intellectual property protection and legal counsel",
    summary:
      "Protection of trademarks, copyrights, patents, domain names, licensing, trade secrets, and industrial designs in Pakistan and abroad.",
    detail:
      "Trademark, copyright, patent, domain name, licensing, trade secret, and industrial design protection in Pakistan and internationally.",
    points: [
      "Trademark, copyright, and patent filings",
      "Licensing and trade secret protection",
      "Domain name and industrial design matters",
    ],
  },
  {
    title: "Company Law",
    icon: "company",
    image: "/media/gavel-book.jpeg",
    imageWidth: 1042,
    imageHeight: 695,
    imageAlt: "Company formation and commercial legal documentation",
    summary:
      "Formation and registration of companies, commercial contracts, and NGO or trust registration.",
    detail:
      "Company formation, commercial contracts, deed writing, notarization, and NGO or trust registration.",
    points: [
      "Company, NGO, and trust registration",
      "Commercial contracts and deed writing",
      "Notarization and corporate documentation",
    ],
  },
  {
    title: "Drugs Matter Law",
    icon: "drugs",
    image: "/media/gold-gavel.jpeg",
    imageWidth: 940,
    imageHeight: 788,
    imageAlt: "Narcotics defence before drug courts",
    summary:
      "Specialized defense, bail applications, trial advocacy, and appeals in narcotics cases before drug courts.",
    detail:
      "Defence, bail, trial advocacy, and appeals in narcotics cases before drug courts.",
    points: [
      "Bail in narcotics cases",
      "Drug court trial advocacy",
      "Appeals and post-trial remedies",
    ],
  },
  {
    title: "Railway Law",
    icon: "railway",
    image: "/media/gavel-book.jpeg",
    imageWidth: 1042,
    imageHeight: 695,
    imageAlt: "Railway service and compensation matters",
    summary:
      "Dedicated legal support in railway service matters, compensation claims, and contractual disputes.",
    detail:
      "Railway service matters, compensation claims, and contractual disputes, drawing on the firm’s long association with railway legal work.",
    points: [
      "Railway service and employment matters",
      "Compensation claims",
      "Contractual disputes involving railway work",
    ],
  },
] as const;

export const testimonials = [
  {
    quote:
      "I was struggling with a complex inheritance dispute over ancestral property. Advocate Asma Tanveer Randhawa handled my case with precision, deep knowledge of property law, and genuine care. Her strategy was smart, and her courtroom presence was impressive.",
    name: "Saad H.",
    meta: "Lahore • Property & Inheritance",
  },
  {
    quote:
      "Her expertise in Khula, child custody, and maintenance made all the difference. She explained every step and fought for my rights till the end. Thank you for standing by me.",
    name: "Ayesha K.",
    meta: "Faisalabad • Family Law",
  },
  {
    quote:
      "After my mill was declared a loan defaulter, she helped stop recovery proceedings, managed my repayment plan, and protected my assets. If you’re facing banking troubles, she’s the one to call.",
    name: "Imran R.",
    meta: "Khurrianwala • Banking Law",
  },
  {
    quote:
      "میں آن لائن بلیک میلنگ کا شکار ہوا۔ اسماء تنویر ایڈووکیٹ نے ایف آئی اے سائبر کرائم ونگ میں تمام قانونی کارروائی میں بھرپور ساتھ دیا۔ میری رازداری کا مکمل خیال رکھا گیا۔",
    name: "کلائنٹ • سائبر کرائم",
    meta: "FIA Cyber Crime Wing",
    urdu: true,
  },
];

export const faqs = [
  {
    category: "Consultations",
    q: "How can I book an online or urgent legal consultation?",
    a: "Asma Law Associates provides legal consultations 7 days a week, 24 hours a day. You can call +92 300 6622189 directly, message us on WhatsApp for immediate assistance, or submit your case details through our online consultation form.",
  },
  {
    category: "Courts and overseas clients",
    q: "Which cities in Pakistan do your advocates cover?",
    a: "We have active chambers and partner offices in Faisalabad, Karachi, Lahore, and Islamabad, and our legal team represents clients across District Courts, High Courts, and specialized tribunals throughout Pakistan as well as abroad.",
  },
  {
    category: "Courts and overseas clients",
    q: "Can overseas Pakistanis pursue cases without travelling to Pakistan?",
    a: "Yes. We regularly assist overseas Pakistanis in the UAE, UK, Europe, and North America with property disputes, inheritance, family law, NADRA corrections, and Special or General Power of Attorney documentation so matters proceed smoothly without unnecessary travel.",
  },
  {
    category: "Confidentiality",
    q: "Are my consultation and case documents kept strictly confidential?",
    a: "Yes. Every inquiry, document, and legal strategy discussion is protected under strict attorney-client confidentiality, especially in sensitive family, FIA cyber crime, criminal, and corporate matters.",
  },
];

export const aboutAreas = [
  "Family Law: guardianship, court marriage, adoption, child custody, wills, inheritance, and probate",
  "NADRA services: birth and death registration, powers of attorney locally and internationally",
  "Property and financial disputes: mortgages, redemption, and service disputes",
  "Civil and criminal litigation, drug courts, and extradition",
  "Immigration: visas, green cards, work permits, and citizenship",
  "Contracts: sports, tourism and travel, deed writing, and notarization",
  "Intellectual property: trademarks, copyrights, and patents",
  "Corporate setup, commercial agreements, NGO, and trust registration",
];
