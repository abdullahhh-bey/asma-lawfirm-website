export type PracticeFaq = { q: string; a: string };
export type PracticeSection = { heading: string; body: string[] };

export type PracticePage = {
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  intro: string;
  sections: PracticeSection[];
  faqs: PracticeFaq[];
};

export const practicePages: Record<string, PracticePage> = {
  "family-law": {
    seoTitle: "Family Lawyer in Pakistan | Court Marriage, Khula & Divorce",
    seoDescription:
      "Family lawyer in Pakistan for court marriage, khula, talaq, dower, maintenance, UK divorce registration, and women protection. Asma Law Associates, Faisalabad.",
    keywords: [
      "court marriage lawyer Pakistan",
      "khula lawyer Pakistan",
      "divorce lawyer Faisalabad",
      "family court lawyer Pakistan",
    ],
    intro:
      "Asma Law Associates is a family law firm in Pakistan handling court marriage, khula, talaq, dower, dowry, maintenance, and protection against domestic violence for Sunni, Shia, and Christian clients, including overseas Pakistanis.",
    sections: [
      {
        heading: "Court marriage lawyer in Pakistan",
        body: [
          "Court marriage in Pakistan is a lawful Nikah for consenting adults, followed by registration so the marriage is recognised by NADRA and the Union Council. The usual papers are CNICs of both parties, two adult witnesses with CNICs, a Nikah Khawan, free-will affidavits, and photographs. If either party is divorced or widowed, the divorce papers or death certificate are also required.",
          "Every court marriage includes a Nikah. The difference is the legal setting and immediate registration of the Nikah Nama. Overseas Pakistanis can often complete an online court marriage through counsel, with documents sent in advance and consent recorded on a video call, subject to the facts of the case.",
          "Clients commonly ask whether court marriage is legal, whether it is registered with NADRA, the minimum age, required documents, whether a woman may marry without parental permission, how long the process takes, and what a free-will affidavit is. We answer those questions against the applicable provincial law before any ceremony is arranged.",
        ],
      },
      {
        heading: "Khula, talaq, and divorce effective certificate",
        body: [
          "Khula is a mode of dissolution available to a wife. If the husband does not agree, the Family Court can still decide the case. After the decree, the Union Council process and NADRA divorce effective certificate are needed so the divorce is recorded. Proof of divorce is the divorce deed or the Family Court decree, supported by the Union Council and NADRA record.",
          "A husband who is abroad and learns of an ex-parte khula decree should take advice at once. Men can apply to set aside an ex-parte decree through the proper procedure. A husband who wishes to pronounce talaq must send notice and complete Union Council registration. Overseas husbands can instruct counsel in Pakistan, including through the embassy route where documents must be attested.",
          "If a UK divorce must be recognised in Pakistan, the UK certificate, apostille, translation, and the correct Pakistani forum all matter. NADRA or the Union Council may need more than the foreign certificate alone. We advise on recognition, registration, and the personal-law steps that follow.",
        ],
      },
      {
        heading: "Maintenance, dower, and women protection",
        body: [
          "Family Court cases commonly include recovery of maintenance, dower, dowry articles, and protection for women against harassment and domestic violence. The Punjab Protection of Women against Violence Act, 2016 and the Punjab Women Protection Authority Act, 2017 are part of the legal framework we use when a woman needs protection, residence, or recovery of property withheld from her.",
          "Marriage certificates needed abroad can be retrieved, attested, and apostilled through the Ministry of Foreign Affairs. We also assist where only a photocopy is available and an embassy has asked for the original apostilled Nikah Nama.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is court marriage legal in Pakistan and registered with NADRA?",
        a: "Yes. A properly solemnised court marriage is a legal Nikah. After registration of the Nikah Nama, the marriage can be recorded with the Union Council and NADRA.",
      },
      {
        q: "Can a wife obtain khula if the husband does not agree?",
        a: "Yes. Khula does not depend on the husband’s consent. The Family Court can dissolve the marriage, after which the divorce effective certificate and NADRA update should be completed.",
      },
      {
        q: "What should a husband do after an ex-parte khula decree?",
        a: "He should obtain the court file and take advice immediately. An ex-parte decree can be challenged through the procedure for setting aside, but delay weakens the case.",
      },
      {
        q: "How is a UK divorce registered in Pakistan?",
        a: "The UK divorce certificate usually needs apostille, translation where required, and registration or recognition through the competent Pakistani authority. The exact office depends on the documents and the parties’ personal law.",
      },
    ],
  },
  "property-law": {
    seoTitle: "Property Lawyer in Pakistan | Inheritance, Transfer & Partition",
    seoDescription:
      "Property lawyer in Pakistan for inheritance, partition, gift, stay orders, power of attorney, succession certificate, and overseas Pakistani property disputes.",
    keywords: [
      "property lawyer Pakistan",
      "inheritance lawyer Pakistan",
      "succession certificate Pakistan",
      "power of attorney Pakistan overseas",
    ],
    intro:
      "Our property lawyers in Pakistan handle transfer, gift, inheritance, partition, stay orders, computerized fard, mutation, and overseas power of attorney for clients in Faisalabad, Lahore, and abroad.",
    sections: [
      {
        heading: "Inherited property and co-sharer rights",
        body: [
          "When a parent dies, legal heirs become co-owners according to Islamic and Pakistani law. One heir cannot sell or occupy the whole property without the others. A son may sell only his own undivided share. A daughter can claim her share through a suit for declaration, partition, and possession.",
          "If a sibling transfers inherited property in secret, occupies the house, or refuses to share rent, the usual remedies are a declaration suit, cancellation of mutation, partition, mesne profits, and a stay injunction. Overseas Pakistanis can appoint a special attorney and proceed without travelling for every hearing.",
          "Orphaned minors and grandchildren can inherit. A guardian manages a minor’s share until majority. Section 4 of the Muslim Family Laws Ordinance protects the share of orphaned grandchildren in defined cases. Adopted children do not automatically inherit like biological heirs; a gift or will can still provide for them within the legal limits.",
        ],
      },
      {
        heading: "Property transfer, gift, and power of attorney",
        body: [
          "Property can move by sale, gift (hiba), inheritance, family settlement, mortgage, or lease. A valid gift needs offer, acceptance, and possession, and the deed should be registered. An owner may gift property to a spouse or one child, subject to the law on gifts and later inheritance claims.",
          "Transfer cost and time depend on stamp duty, registration, mutation, and the land record. Overseas owners can transfer a share through a Special Power of Attorney executed abroad and attested by the Pakistani Embassy.",
          "A Power of Attorney lets a trusted person act in court or in a property dealing. Registration and drafting must match the exact authority intended, especially for inherited property after the death of both parents.",
        ],
      },
      {
        heading: "Succession certificate, will, and developer disputes",
        body: [
          "A succession certificate is used to collect movable assets such as bank balances, lockers, shares, and vehicles. The petition is filed before the civil court, heirs and assets are listed, and a public notice is issued. A Letter of Administration is used where the estate must be administered more widely. After the certificate, mutation can be sought for immovable property.",
          "A will can direct how property is managed after death, within the one-third limit unless heirs consent. We also advise on probate. If a developer fails to complete a project or pay the promised rental return, remedies may include refund, damages, specific performance, a civil suit, or a consumer complaint under the Contract Act 1872 and the Specific Relief Act 1877.",
          "Lost property papers can often be replaced with certified registry copies, fard, or jamabandi from the revenue record. We also retrieve certified copies of old court files when a previous lawyer is unavailable.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a son sell inherited property without the other heirs?",
        a: "No. He can deal only with his own share. A sale of the whole property without the other heirs can be challenged, and a stay can be sought.",
      },
      {
        q: "How do I get a succession certificate in Pakistan?",
        a: "File a petition before the civil court with the death certificate, FRC, CNICs of heirs, and asset details. After notice and verification, the court issues the certificate.",
      },
      {
        q: "Can an overseas Pakistani protect grabbed property from abroad?",
        a: "Yes. A Special Power of Attorney attested by the Pakistani Embassy allows counsel in Pakistan to file for possession, declaration, and injunction.",
      },
      {
        q: "What can I do if a developer does not complete the project?",
        a: "Depending on the agreement, you may claim refund, unpaid rental returns, damages, or enforcement of possession through a civil suit or consumer forum.",
      },
    ],
  },
  "banking-law": {
    seoTitle: "Banking Lawyer in Pakistan | Recovery Suits, Stay & Auction",
    seoDescription:
      "Banking lawyer in Pakistan for banking suits, stay against auction, running finance, mortgage redemption, and loan default defence in Punjab banking courts.",
    keywords: [
      "banking lawyer Pakistan",
      "banking court lawyer Punjab",
      "stay against auction Pakistan",
      "loan default lawyer Pakistan",
    ],
    intro:
      "Asma Law Associates represents borrowers and businesses in banking courts of Punjab for recovery suits, stay against auction, running finance, mortgage, redemption, and settlement of personal, car, and house loans.",
    sections: [
      {
        heading: "Banking suits under the Financial Institutions Ordinance",
        body: [
          "A banking suit is filed in a banking court under the Financial Institutions (Recovery of Finances) Ordinance, 2001. Banks use these suits to recover loans, enforce mortgages, and seek auction of secured property. Borrowers use the same forum to seek leave to defend, rendition of accounts, and protection against unlawful recovery.",
          "The usual path is filing of the claim, notice to the defendant, interim stay or injunction where justified, production of accounts, and then decree, recovery, or auction. Early advice matters because limitation, surety, and the finance documents decide the defence.",
        ],
      },
      {
        heading: "Loan default, markup, and stay against auction",
        body: [
          "Clients often come after a default notice, when markup has grown and recovery staff are pressing for possession. We review the sanction letter, markup, insurance deductions, and security documents before advising on repayment, restructuring, or contest.",
          "We handle stay against auction, redemption of mortgaged property, running finance disputes, credit card and vehicle finance, and short settlement talks with the bank. The aim is a lawful defence and a practical repayment path, not delay for its own sake.",
        ],
      },
    ],
    faqs: [
      {
        q: "What should I do if a bank files a recovery suit?",
        a: "Do not ignore the notice. Engage counsel at once, collect the finance documents, and file for leave to defend within the time allowed by the banking court.",
      },
      {
        q: "Can I stop a bank auction of mortgaged property?",
        a: "A stay can be sought where the auction, notice, or account is legally defective, or where a settlement or redemption is underway. Each case turns on the documents.",
      },
    ],
  },
  "cyber-crimes": {
    seoTitle: "Cyber Crime Lawyer in Pakistan | FIA, NCCIA & Online Fraud",
    seoDescription:
      "Cyber crime lawyer in Pakistan for FIA and NCCIA complaints, online blackmail, identity theft, financial fraud, and Section 160 notices in Faisalabad and Lahore.",
    keywords: [
      "cyber crime lawyer Pakistan",
      "FIA cyber crime lawyer",
      "NCCIA lawyer Pakistan",
      "online blackmail lawyer Pakistan",
    ],
    intro:
      "We act for victims and for people under inquiry in cyber crime, FIA, and NCCIA matters, including online harassment, blackmail, identity theft, fake accounts, and financial fraud.",
    sections: [
      {
        heading: "FIA and NCCIA cyber crime complaints",
        body: [
          "Cyber crime in Pakistan includes internet fraud, hacking, online scams, identity theft, cyberbullying, stalking, defamation, and blackmail through Facebook or WhatsApp. The FIA Cyber Crime Wing registers complaints and investigates. NCCIA now also investigates digital financial fraud, including illegal call-centre and Ponzi schemes.",
          "Victims need a prompt complaint, preservation of chats and payment records, and representation through inquiry and trial. People named in an inquiry need the same care, especially employees who joined a business without knowing it was fraudulent.",
        ],
      },
      {
        heading: "NCCIA notice under section 160 and financial fraud",
        body: [
          "A notice under section 160 should not be ignored. Read it, collect the related documents, and consult a lawyer before appearing. Cyber crime punishments can include fine and imprisonment, depending on the offence.",
          "NCCIA also inquires into foreign remittance fraud and Foreign Exchange Regulation Act matters. If you receive a financial-fraud notice, do not admit facts you dispute. Appear with counsel and take proof of genuine transactions.",
        ],
      },
    ],
    faqs: [
      {
        q: "What should I do if I receive an NCCIA or FIA notice?",
        a: "Do not ignore it. Keep a copy, gather chats, bank records, and identity documents, and take legal advice before you appear.",
      },
      {
        q: "Can you help with online blackmail or a fake social media account?",
        a: "Yes. We prepare the complaint, preserve digital evidence, and represent clients before the FIA Cyber Crime Circle in Faisalabad and Lahore.",
      },
    ],
  },
  "age-name-change-nadra": {
    seoTitle: "NADRA Lawyer in Pakistan | Name Change, Birth & Death Record",
    seoDescription:
      "NADRA lawyer in Pakistan for name change, date of birth correction, birth and death certificates, unmarried certificate, and Union Council records.",
    keywords: [
      "NADRA name change lawyer",
      "birth certificate Pakistan",
      "death certificate Pakistan",
      "unmarried certificate Pakistan",
    ],
    intro:
      "We assist with NADRA and Union Council records: name and age correction, birth and death registration, B-Form, unmarried certificate, and late registration for clients in Pakistan and abroad.",
    sections: [
      {
        heading: "Name change and date of birth correction",
        body: [
          "A NADRA name change usually needs an affidavit, a newspaper advertisement, and an application with CNIC or B-Form and supporting papers. After approval, NADRA issues an updated CNIC. The same correction may later be needed on the passport and educational record.",
          "Date of birth correction is stricter and is allowed where there is a genuine error. Evidence can include the birth certificate, matric certificate, hospital record, and FRC. Some cases also need Union Council or magistrate approval. Accurate records matter for visas, banks, succession, and school admission.",
        ],
      },
      {
        heading: "Birth, death, and unmarried certificates",
        body: [
          "We obtain computerized birth certificates, B-Forms, and late birth or death registration through NADRA and Union Councils. If a death was never registered, or the record is old, we advise whether NADRA, the Union Council, or a court declaration is the right route. This often arises in succession cases for overseas families.",
          "An unmarried or single-status certificate is used for marriage or immigration abroad. We prepare, verify, and attest the papers. A person who is married in Pakistan cannot lawfully present themselves as unmarried for a UK or other visa.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I change my name on NADRA record?",
        a: "Prepare an affidavit, publish the required newspaper notice, and apply to NADRA with CNIC or B-Form and supporting documents.",
      },
      {
        q: "Can you obtain an old death certificate from Pakistan?",
        a: "Yes. We check Union Council and NADRA records and, if the death was never registered, advise on late registration or a court declaration.",
      },
      {
        q: "How is an unmarried certificate obtained in Pakistan?",
        a: "The applicant provides identity and family documents. The certificate is issued after verification and can then be notarised or attested for overseas use.",
      },
    ],
  },
  "custody-guardianship": {
    seoTitle: "Child Custody Lawyer in Pakistan | Guardianship & Adoption",
    seoDescription:
      "Child custody lawyer in Pakistan for visitation, guardianship certificate, adoption through guardianship, grandparents’ rights, and permission to take a minor abroad.",
    keywords: [
      "child custody lawyer Pakistan",
      "guardianship certificate Pakistan",
      "visitation rights Pakistan",
      "adoption lawyer Pakistan",
    ],
    intro:
      "Our custody and guardianship practice covers visitation, permanent custody, guardianship certificates, grandparents’ rights, adoption through guardianship, and court permission to take a minor abroad.",
    sections: [
      {
        heading: "Custody and visitation after divorce",
        body: [
          "After divorce, the Guardian Court decides custody and visitation on the welfare of the minor. There is no automatic rule for mother or father. Temporary custody is commonly sought under section 12 of the Guardians and Wards Act, 1890, and permanent custody under section 25.",
          "If one parent blocks meetings, the other parent can apply for visitation. Courts can order a schedule, supervised meetings, or gradual reintroduction, including where a child is reluctant. A father who pays maintenance can still enforce visitation if the mother refuses access. Grandparents may also seek visitation, especially where they have raised the child or the parents have died.",
          "Travel with a minor, especially abroad, usually needs the other parent’s consent or a court order. We also act in recovery of a minor where the child has been removed.",
        ],
      },
      {
        heading: "Guardianship certificate in Pakistan",
        body: [
          "A guardianship certificate is issued by the Guardian Court, not by NADRA. NADRA may later update the B-Form or FRC after the court order. The certificate is used for school, passport, immigration, property of a minor, and travel abroad.",
          "The petition is filed where the minor lives. Documents usually include the child’s B-Form, CNICs, divorce decree or death certificate, proof of relationship, and passports if travel is planned. The court may require surety, especially where the minor’s property is involved. An affidavit of guardianship does not replace a court certificate.",
          "Divorced parents, step-parents, and grandparents can apply. The court decides on the welfare of the child.",
        ],
      },
      {
        heading: "Adoption and overseas guardianship",
        body: [
          "Pakistan does not follow Western adoption that severs the child’s legal tie to biological parents. Care of a child is arranged through guardianship under the Guardians and Wards Act. Overseas families, including applicants for the USA or UK, usually need a guardianship certificate first, then court permission to take the minor abroad, then the visa process of the receiving country.",
          "Documents commonly include Form-B, birth certificate, CNIC or NICOP, proof of relationship, and affidavits. The court may ask for surety to protect the child.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where do I file for child visitation in Pakistan?",
        a: "File in the Guardian Court or Family Court of the district where the child lives. The court sets visitation on the welfare of the minor.",
      },
      {
        q: "Does NADRA issue a guardianship certificate?",
        a: "No. The Guardian Court issues the certificate. NADRA records can be updated after the court order.",
      },
      {
        q: "How does adoption work in Pakistan?",
        a: "Through a guardianship petition in the Guardian Court. For travel abroad, a separate court permission is usually required.",
      },
    ],
  },
  "immigration-law": {
    seoTitle: "Immigration Lawyer in Pakistan | Visa, Apostille & Overseas Documents",
    seoDescription:
      "Immigration and overseas documentation lawyer in Pakistan for visas, apostille, embassy attestation, unmarried certificates, and UK divorce recognition.",
    keywords: [
      "immigration lawyer Pakistan",
      "apostille Pakistan",
      "overseas Pakistani lawyer",
      "document attestation Pakistan",
    ],
    intro:
      "We support immigration and overseas files: visas, work permits, citizenship papers, apostille, embassy attestation, and Pakistani recognition of foreign marriage and divorce documents.",
    sections: [
      {
        heading: "Apostille, notarization, and embassy attestation",
        body: [
          "Overseas Pakistanis often need birth, marriage, divorce, degree, police character, or court documents apostilled for use abroad. Pakistan is part of the Hague Apostille Convention. Educational papers usually need HEC attestation before apostille. Notarization and apostille are different steps.",
          "Documents can be notarised in Pakistan or, for clients abroad, through a local notary or the Pakistani Embassy. We also retrieve original marriage contracts, arrange Ministry of Foreign Affairs apostille, and send papers by secure courier when an embassy asks for a local lawyer.",
        ],
      },
      {
        heading: "Overseas family and civil documents",
        body: [
          "Immigration files often depend on a correct unmarried certificate, NADRA record, or recognition of a foreign divorce. We coordinate those Pakistani records with the visa or nationality requirement, without presenting a married person as unmarried.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can overseas Pakistanis get an apostille without travelling to Pakistan?",
        a: "Often yes. Counsel in Pakistan can retrieve, attest, and apostille the document and courier it, depending on the issuing authority’s rules.",
      },
      {
        q: "Is notarization the same as apostille?",
        a: "No. Notarization confirms a signature or copy. Apostille is the Ministry authentication used for documents going to Hague Convention countries.",
      },
    ],
  },
  "weapon-law": {
    seoTitle: "Arms Licence Lawyer in Pakistan | Weapon Licence & Succession",
    seoDescription:
      "Weapon law services in Pakistan for arms licence applications, verification, renewal, and succession of a licence after the holder’s death.",
    keywords: [
      "arms licence lawyer Pakistan",
      "weapon licence Pakistan",
      "arms licence succession",
    ],
    intro:
      "We assist with computerized arms licences, verification, permits, renewals, and transfer of a weapon licence after the licence holder’s death, including the related succession papers.",
    sections: [
      {
        heading: "Arms licence and related criminal defence",
        body: [
          "Weapon licence work includes application, verification, permit, and renewal. After the holder dies, heirs may need a succession certificate and the licence transferred. Where a licence issue becomes a criminal or bail matter, we coordinate the defence with the licensing record.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a weapon licence be transferred after the holder dies?",
        a: "Heirs usually need the succession papers and the licensing authority’s transfer process. We prepare both sides of the file.",
      },
    ],
  },
  "bail-law": {
    seoTitle: "Bail Lawyer in Pakistan | Pre-Arrest, Post-Arrest & Protective Bail",
    seoDescription:
      "Bail lawyer in Pakistan for pre-arrest bail, post-arrest bail, protective bail for overseas Pakistanis, surety, 489-F, and High Court bail.",
    keywords: [
      "bail lawyer Pakistan",
      "pre arrest bail Pakistan",
      "protective bail overseas Pakistani",
      "489-F lawyer Pakistan",
    ],
    intro:
      "We file pre-arrest bail, post-arrest bail, and protective bail before Magistrate, Session, and High Courts, including 489-F, 406 PPC, banking bail, and Anti-Terrorism Court matters.",
    sections: [
      {
        heading: "How to get bail in Pakistan",
        body: [
          "Bail may be sought before arrest, after arrest, or as protective bail. The court looks at the offence, the evidence, the risk of absconding, and the accused’s record. A lawyer files the petition and arranges surety bonds.",
          "Overseas Pakistanis can often obtain protective bail through counsel so they can return and appear without immediate arrest. Protective bail is commonly granted by the High Court for a short period. An attorney under a power of attorney can pursue bail, FIR quashment, and record correction from Pakistan while the client remains abroad.",
        ],
      },
      {
        heading: "Criminal record, PCL, and police character certificate",
        body: [
          "A pending case or old FIR can still appear on a police character certificate. After acquittal or quashment, the record can be corrected with the police, and if they refuse, through the High Court. Overseas clients can appoint counsel to check and clear the record.",
          "If a name is on the Passport Control List, Exit Control List, or a blacklist, the remedy may be a representation to the department or a High Court petition. Passport blocks linked to overstay, loan default, deportation, or a court case each need a different strategy.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can an overseas Pakistani get protective bail?",
        a: "Yes. Counsel can file in the High Court so the client can return and appear before the investigating agency or trial court.",
      },
      {
        q: "Can a criminal record be cleared without coming to Pakistan?",
        a: "In many cases an appointed attorney can pursue quashment, acquittal proof, and police record correction. Some hearings may still need an affidavit or virtual appearance.",
      },
    ],
  },
  "criminal-law": {
    seoTitle: "Criminal Lawyer in Pakistan | FIR, Trial, Appeal & High Court Writ",
    seoDescription:
      "Criminal lawyer in Pakistan for FIR, trial, appeal, quashment, proclaimed offender, High Court writ, and recovery of old case records.",
    keywords: [
      "criminal lawyer Pakistan",
      "FIR quash lawyer Pakistan",
      "High Court lawyer Lahore",
      "proclaimed offender Pakistan",
    ],
    intro:
      "Our criminal practice covers trial, appeal, FIR quashment, proclaimed offender matters, and High Court remedies, with discreet handling of sensitive cases.",
    sections: [
      {
        heading: "Trial, appeal, and quashment",
        body: [
          "We represent clients in criminal trials, appeals, and petitions to quash an FIR or criminal proceedings. A false FIR, an unlawful arrest, or a conviction can be challenged in the proper forum, including the High Court.",
          "If a person is declared a proclaimed offender, the first step is to appear through counsel, seek recall of the proclamation, and then address bail and the trial. Overseas clients can start this through a power of attorney.",
        ],
      },
      {
        heading: "High Court writs, appeals, and revisions",
        body: [
          "Asma Law Associates appears in constitutional petitions under Article 199, habeas corpus, mandamus, prohibition, civil and criminal appeals, intra-court appeals, civil revisions, and references. These remedies are used when a government department, including passport or police authorities, fails to act, or when a lower court order must be challenged.",
        ],
      },
      {
        heading: "Old case records and certified copies",
        body: [
          "If an old case file or judgment is needed for a visa, a new case, or a character certificate, we retrieve certified copies from the court. We also help where a previous lawyer is unavailable or the party is abroad in the UK, USA, UAE, or elsewhere.",
        ],
      },
    ],
    faqs: [
      {
        q: "How can an FIR be quashed in Pakistan?",
        a: "A quashment petition is filed in the High Court where the FIR is without lawful basis or the dispute has been lawfully compounded. The facts of the FIR decide the remedy.",
      },
      {
        q: "Can I get certified copies of an old court case from abroad?",
        a: "Yes. Counsel in Pakistan can apply for certified copies and send them for attestation or apostille if they are needed overseas.",
      },
    ],
  },
  "intellectual-property": {
    seoTitle: "Intellectual Property Lawyer in Pakistan | Trademark & Copyright",
    seoDescription:
      "Intellectual property lawyer in Pakistan for trademark, copyright, patent, domain name, licensing, and industrial design protection.",
    keywords: [
      "trademark lawyer Pakistan",
      "copyright lawyer Pakistan",
      "intellectual property lawyer Pakistan",
    ],
    intro:
      "We advise on trademarks, copyrights, patents, domain names, licensing, trade secrets, and industrial designs in Pakistan and for clients dealing with overseas filings.",
    sections: [
      {
        heading: "Trademark, copyright, and design protection",
        body: [
          "Company and brand owners instruct us on registration, licensing, and disputes involving trademarks, copyrights, patents, domain names, and industrial designs. Clear ownership papers matter before a product, logo, or software is used in trade.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you register a trademark in Pakistan?",
        a: "Yes. We advise on search, filing, and later opposition or licensing, depending on the mark and the goods or services.",
      },
    ],
  },
  "company-law": {
    seoTitle: "Company Lawyer in Pakistan | Registration, Contracts & Trusts",
    seoDescription:
      "Company lawyer in Pakistan for company registration, commercial contracts, NGO and trust registration, wills, and deed writing.",
    keywords: [
      "company lawyer Pakistan",
      "company registration Pakistan",
      "trust registration Pakistan",
      "will drafting lawyer Pakistan",
    ],
    intro:
      "We handle company formation, commercial contracts, deed writing, notarization, and NGO or trust registration, including estate planning through a will or trust.",
    sections: [
      {
        heading: "Company, contract, and estate documents",
        body: [
          "Our company work includes formation, registration, commercial agreements, and corporate disputes. We also draft sale deeds, lease deeds, affidavits, and powers of attorney.",
          "A person who wants property managed after death, including for charity, can register a will and, where suitable, a trust. The will must stay within the legal limits on bequest unless the heirs consent.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I make a will so my property is managed after my death?",
        a: "Yes. A will can be drafted and executed in your lifetime. For a Muslim estate, a bequest is generally limited to one-third unless the heirs agree otherwise.",
      },
    ],
  },
  "drugs-matter-law": {
    seoTitle: "Drug Case Lawyer in Pakistan | Narcotics Bail & Trial",
    seoDescription:
      "Narcotics defence lawyer in Pakistan for drug court bail, trial, and appeal, including cases linked to travel bans and criminal record.",
    keywords: [
      "drug case lawyer Pakistan",
      "narcotics bail Pakistan",
      "drug court lawyer Punjab",
    ],
    intro:
      "We defend narcotics cases before drug courts, including bail, trial, and appeal, and advise where a drug allegation also affects travel or a police record.",
    sections: [
      {
        heading: "Bail and trial in narcotics cases",
        body: [
          "Drug cases move quickly and often involve search, recovery, and forensic papers. Early bail advice and a careful reading of the recovery memo are essential. We appear in drug courts and in related High Court bail or appeal.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can bail be granted in a narcotics case?",
        a: "It depends on the quantity, the role alleged, and the record. Counsel should review the FIR and recovery papers before the first hearing.",
      },
    ],
  },
  "railway-law": {
    seoTitle: "Railway Lawyer in Pakistan | Service, Compensation & Contracts",
    seoDescription:
      "Railway lawyer in Pakistan for Pakistan Railways service matters, compensation claims, and contract disputes. Asma Law Associates, first Legal Advisor of Pakistan Railways.",
    keywords: [
      "railway lawyer Pakistan",
      "Pakistan Railways legal advisor",
      "railway service lawyer",
    ],
    intro:
      "Asma Law Associates has a long association with railway legal work. Advocate Asma Tanveer Randhawa is known as the first Legal Advisor of Pakistan Railways. We handle railway service matters, compensation claims, and contractual disputes.",
    sections: [
      {
        heading: "Railway service and contract matters",
        body: [
          "Railway work includes service disputes, compensation claims, and contracts. The firm’s experience in drafting and executing agreements is part of that practice, alongside representation before the competent courts and forums.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you handle Pakistan Railways service cases?",
        a: "Yes. We advise and represent clients in railway service, compensation, and contract matters.",
      },
    ],
  },
};
