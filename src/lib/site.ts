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
    image: "/images/court-marriage.jpeg",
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
    image: "/images/property.jpeg",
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
    image: "/images/gold-gavel.jpeg",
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
    image: "/images/cyber.jpeg",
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
    image: "/images/nadra.jpeg",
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
    image: "/images/custody.jpeg",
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
    image: "/images/immigration.jpeg",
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
    image: "/images/gold-gavel.jpeg",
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
    image: "/images/bail.jpeg",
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
    image: "/images/criminal.jpeg",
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
    image: "/images/scales-gavel.jpeg",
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
    image: "/images/gavel-book.jpeg",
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
    image: "/images/gold-gavel.jpeg",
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
    image: "/images/gavel-book.jpeg",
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
  {
    quote:
      "I live in the UAE and needed a succession certificate and NADRA corrections for my late father’s records. Advocate Asma handled the file in Pakistan, kept me updated on WhatsApp, and I did not have to travel for every step.",
    name: "Hassan M.",
    meta: "Dubai • NADRA & Overseas Documents",
  },
  {
    quote:
      "Our custody and visitation matter was handled with patience and clear advice. She explained the Guardian Court process, prepared us for each hearing, and always put the child’s welfare first.",
    name: "Nadia S.",
    meta: "Islamabad • Custody & Guardianship",
  },
  {
    quote:
      "I needed protective bail before returning to Pakistan. The team filed promptly, explained the High Court procedure, and stayed available on call until the matter was confirmed.",
    name: "Farhan A.",
    meta: "Karachi • Bail Law",
  },
];

export const faqs = [
  {
    category: "Consultations",
    q: "How can I book an online or urgent legal consultation?",
    a: "Asma Law Associates provides legal consultations 7 days a week, 24 hours a day. You can call +92 300 6622189 directly, message us on WhatsApp for immediate assistance, or submit your case details through our online consultation form.",
  },
  {
    category: "Consultations",
    q: "What should I prepare before the first consultation?",
    a: "Keep your CNIC or passport, a short timeline of the dispute, and any notices, FIRs, court orders, Nikah Nama, property papers, or bank letters. Clear photos or PDFs are enough for the first review.",
  },
  {
    category: "Consultations",
    q: "What happens after I send the consultation form on this website?",
    a: "The request is emailed to the firm. Advocate Asma or the team can then reply by email, call, or WhatsApp. You can also send the same details on WhatsApp immediately after submitting the form.",
  },
  {
    category: "Consultations",
    q: "How quickly can the firm start work on an urgent matter?",
    a: "Urgent bail, stay, recovery, and protection matters are reviewed the same day whenever the papers are complete. Call or WhatsApp +92 300 6622189 if a hearing, arrest risk, or deadline is already close.",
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
  {
    category: "Family law",
    q: "Is court marriage legal in Pakistan?",
    a: "Yes. Court marriage is a lawful Nikah for consenting adults, followed by registration of the Nikah Nama so the marriage can be recorded with the Union Council and NADRA.",
  },
  {
    category: "Family law",
    q: "Can khula, maintenance, and custody be filed together?",
    a: "Yes. Family Court proceedings can include khula with claims for dower, maintenance, dowry articles, and custody or visitation, so the related relief is decided in a coordinated way.",
  },
  {
    category: "Family law",
    q: "Can khula be granted if the husband does not agree?",
    a: "Yes. The Family Court can dissolve the marriage through khula even if the husband objects. After the decree, the divorce effective certificate and NADRA update should be completed.",
  },
  {
    category: "Family law",
    q: "How is a UK divorce recognised in Pakistan?",
    a: "A UK divorce usually needs the certificate, apostille, and any required translation, then registration or recognition through the competent Pakistani authority. The correct office depends on the documents.",
  },
  {
    category: "Child custody",
    q: "Where do I apply for child visitation in Pakistan?",
    a: "Apply in the Guardian Court of the district where the child lives. The court decides visitation and custody on the welfare of the minor.",
  },
  {
    category: "Child custody",
    q: "How is a guardianship certificate obtained?",
    a: "File a petition in the Guardian Court. NADRA does not issue the certificate, though family records can be updated after the court order.",
  },
  {
    category: "Property and inheritance",
    q: "How do I get a succession certificate in Pakistan?",
    a: "File a petition before the civil court with the death certificate, FRC, heirs’ CNICs, and asset details. After public notice and verification, the court issues the certificate.",
  },
  {
    category: "Property and inheritance",
    q: "Can one heir sell inherited property without the others?",
    a: "No. A co-sharer can deal only with his or her own share. Other heirs can seek declaration, cancellation of mutation, partition, and a stay order.",
  },
  {
    category: "NADRA and certificates",
    q: "How can I change my name on NADRA record?",
    a: "Prepare an affidavit, publish the required newspaper notice, and apply to NADRA with CNIC or B-Form and supporting documents.",
  },
  {
    category: "NADRA and certificates",
    q: "Can you obtain an old death certificate from Pakistan?",
    a: "Yes. We check Union Council and NADRA records. If the death was never registered, we advise on late registration or a court declaration.",
  },
  {
    category: "Bail and criminal record",
    q: "Can an overseas Pakistani get protective bail?",
    a: "Yes. Counsel can file for protective bail, often in the High Court, so the client can return and appear without immediate arrest.",
  },
  {
    category: "Bail and criminal record",
    q: "What should I do if my name is on the PCL or ECL?",
    a: "Confirm the listing with the concerned department, then seek removal by representation or, where needed, a High Court petition. Passport blocks linked to a court case, loan, or deportation each need a separate strategy.",
  },
  {
    category: "Cyber crime",
    q: "What should I do after an NCCIA or FIA notice?",
    a: "Do not ignore the notice. Keep the chats, payment records, and identity papers, and take legal advice before you appear.",
  },
  {
    category: "Banking",
    q: "What should I do if a bank files a recovery suit?",
    a: "Engage a banking lawyer at once, collect the finance documents, and file for leave to defend within the time allowed by the banking court.",
  },
  {
    category: "Overseas documents",
    q: "Can overseas Pakistanis get apostille or court copies without travelling?",
    a: "Often yes. Counsel in Pakistan can retrieve certified copies, arrange attestation or apostille, and send the papers abroad, depending on the issuing authority.",
  },
  {
    category: "Overseas documents",
    q: "Can I appoint a lawyer in Pakistan through a Special Power of Attorney?",
    a: "Yes. An overseas client can execute a Special or General Power of Attorney, have it attested, and send it to Pakistan so counsel can pursue the authorised court, NADRA, or property work.",
  },
  {
    category: "Cyber crime",
    q: "Can FIA cyber crime complaints be handled while I am living abroad?",
    a: "Yes. We can review the chats, payment trail, and notices, advise on the FIA complaint, and appear through authorised counsel while you remain overseas, subject to any personal appearance the agency later requires.",
  },
  {
    category: "Overseas documents",
    q: "Do you serve court documents in Pakistan for cases pending abroad?",
    a: "Yes. We arrange service of summons, notices, and related court papers in Pakistan for local and international matters.",
  },
];

const HOME_FAQ_QUESTIONS = [
  "How can I book an online or urgent legal consultation?",
  "What should I prepare before the first consultation?",
  "What happens after I send the consultation form on this website?",
  "Can overseas Pakistanis pursue cases without travelling to Pakistan?",
  "Can khula, maintenance, and custody be filed together?",
  "Are my consultation and case documents kept strictly confidential?",
];

export const homeFaqs = HOME_FAQ_QUESTIONS.map((question) => {
  const match = faqs.find((item) => item.q === question);
  if (!match) {
    throw new Error(`Missing homepage FAQ: ${question}`);
  }
  return match;
});

export const aboutAreas = [
  "Family Law: guardianship, court marriage, adoption, child custody, wills, inheritance, and probate",
  "NADRA services: birth and death registration, powers of attorney locally and internationally",
  "Property and financial disputes: mortgages, redemption, and service disputes",
  "Civil and criminal litigation, drug courts, and extradition",
  "Immigration: visas, green cards, work permits, and citizenship",
  "Contracts: sports, tourism and travel, deed writing, and notarization",
  "Intellectual property: trademarks, copyrights, and patents",
  "Corporate setup, commercial agreements, NGO, and trust registration",
  "High Court writs, appeals, and revisions under Article 199",
  "Apostille, notarization, and process service for overseas clients",
];
