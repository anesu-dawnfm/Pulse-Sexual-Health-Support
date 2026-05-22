export const srhData = {
  hiv: [
    {
      id: "prep",
      name: "PrEP (Pre-Exposure Prophylaxis)",
      icon: "ShieldAlert",
      emoji: "🛡️",
      summary: "A daily pill taken by HIV-negative people to prevent getting HIV from sex or drug use.",
      effectiveness: "99%",
      howItWorks: "Taking it daily builds a protective barrier inside your body's immune cells. If you're exposed to HIV, PrEP stops the virus from multiplying and establishing a permanent infection.",
      sideEffects: "A few students might get mild nausea, stomach upset, or headaches in the first week. These symptoms usually go away as your body adjusts.",
      cost: "100% Free for students at all campus clinics and youth partners.",
      availability: "Immediate. Available at campus health centers and for discrete parcel pickup."
    },
    {
      id: "pep",
      name: "PEP (Post-Exposure Prophylaxis)",
      icon: "Clock",
      emoji: "⏰",
      summary: "Emergency medicine taken AFTER potential HIV exposure to prevent infection. Must start within 72 hours.",
      effectiveness: "90%+",
      howItWorks: "A 28-day course of pills that stops HIV from multiplying after it has entered your body. Think of it like a morning-after pill, but for HIV.",
      sideEffects: "Nausea, fatigue, and occasional stomach discomfort during the 28 days.",
      cost: "Free. Classed as an emergency service for all tertiary students.",
      availability: "Urgent. Go to your campus clinic or nearest hospital immediately (within 72 hours max)."
    },
    {
      id: "dapivirine-ring",
      name: "Dapivirine Vaginal Ring",
      icon: "Disc",
      emoji: "⭕",
      summary: "A flexible silicone ring placed inside the vagina that slowly releases HIV-preventing medicine.",
      effectiveness: "75% - 90%",
      howItWorks: "Sits comfortably inside the vagina and releases an antiretroviral drug (Dapivirine) locally over 1 month. You replace it yourself once a month.",
      sideEffects: "Slight increase in vaginal discharge or mild irritation when first used.",
      cost: "Free at participating campus clinic studies and youth wellness centers.",
      availability: "Moderately Available. Ask your peer educator for distribution points."
    },
    {
      id: "cab-la",
      name: "CAB-LA (Long-Acting Injectable)",
      icon: "Syringe",
      emoji: "💉",
      summary: "An injectable form of PrEP given once every 2 months instead of taking daily pills.",
      effectiveness: "99%+",
      howItWorks: "An injection in the glute muscle that slowly releases Cabotegravir medicine over two months, maintaining highly effective HIV protection without daily pill-taking.",
      sideEffects: "Mild pain, swelling, or redness at the injection site for a day or two.",
      cost: "Free under current national pilot distributions for young adults.",
      availability: "Available at main tertiary teaching hospitals and selected campus clinics."
    },
    {
      id: "lenacapavir",
      name: "Lenacapavir Injectable",
      icon: "Sparkles",
      emoji: "✨",
      summary: "The newest, ultra-long-acting injectable PrEP given only TWICE a year (every 6 months).",
      effectiveness: "99.9%",
      howItWorks: "A bi-annual subcutaneous injection that blocks the protein shell of HIV, preventing the virus from replicating. Extremely easy to adhere to.",
      sideEffects: "Temporary small bump at the injection site that fades over time.",
      cost: "Free through specialized youth-health transition channels.",
      availability: "Rolling out. Currently being introduced across major university hubs."
    },
    {
      id: "vmmc",
      name: "VMMC (Male Circumcision)",
      icon: "Scissors",
      emoji: "🧼",
      summary: "A simple, one-time surgical or non-surgical procedure for males that reduces female-to-male HIV transmission.",
      effectiveness: "60% (Permanent protection)",
      howItWorks: "Removes the foreskin of the penis, which contains cells highly susceptible to HIV. It also improves general hygiene and lowers risk for other STIs.",
      sideEffects: "Temporary soreness during the 4-6 week healing phase, during which sexual activity must be paused.",
      cost: "100% Free, including healing support kit.",
      availability: "Highly Available. Campus clinics schedule regular fast-track student days."
    }
  ],
  pregnancy: [
    {
      id: "oral-pills",
      name: "Oral Contraceptive Pills",
      icon: "Columns",
      emoji: "💊",
      summary: "A daily pill taken to prevent pregnancy. Available in daily or emergency formats.",
      effectiveness: "91% (Typical use) / 99% (Perfect use)",
      howItWorks: "Releases hormones that stop your ovaries from releasing eggs, and thickens cervical mucus so sperm cannot reach an egg.",
      sideEffects: "Mild nausea, spotting between periods, breast tenderness. Usually clears up in 2-3 months.",
      cost: "Free. Standard packs are distributed discretely on request.",
      availability: "Highly Available. In stock in all anonymous lockers and pickup points."
    },
    {
      id: "patch",
      name: "Contraceptive Patch",
      icon: "Layers",
      emoji: "🩹",
      summary: "A small sticky patch worn on your skin (arm, back, or stomach) changed once a week.",
      effectiveness: "91% (Typical use) / 99% (Perfect use)",
      howItWorks: "Releases estrogen and progestin hormones directly through your skin into your bloodstream to stop egg release.",
      sideEffects: "Skin irritation under the patch, mild headaches, or mood changes in early stages.",
      cost: "Free or low-cost copay depending on campus health scheme.",
      availability: "Moderately Available. Can be ordered via the app for locker collection."
    },
    {
      id: "vaginal-ring",
      name: "Hormonal Vaginal Ring",
      icon: "Disc",
      emoji: "⭕",
      summary: "A small, flexible plastic ring placed inside the vagina that you change once a month.",
      effectiveness: "91% (Typical use) / 99% (Perfect use)",
      howItWorks: "Left in place for 3 weeks, then removed for 1 week. It releases hormones to stop pregnancy in the same way pills do.",
      sideEffects: "Increased vaginal discharge, mild breast discomfort during the first few cycles.",
      cost: "Free at student health wellness pop-ups.",
      availability: "Available on order. Fits in standard confidential campus delivery packs."
    },
    {
      id: "injectables",
      name: "Injectable Depo/Sayana Press",
      icon: "Syringe",
      emoji: "💉",
      summary: "A hormone injection given every 3 months. Sayana Press can even be self-injected.",
      effectiveness: "94% (Typical use) / 99% (Perfect use)",
      howItWorks: "A regular dose of progestin hormone that stops ovulation. With Sayana Press, peer educators can train you to self-inject at home.",
      sideEffects: "Changes to your period (lighter, irregular, or stopping completely), temporary weight changes.",
      cost: "Free at campus clinics and peer outreach days.",
      availability: "Highly Available. Highly requested due to its discreet 3-month nature."
    },
    {
      id: "iuds",
      name: "IUD (Intrauterine Device)",
      icon: "Anchor",
      emoji: "⚓",
      summary: "A tiny T-shaped device placed inside your womb by a nurse. Lasts 3 to 10 years.",
      effectiveness: "99.2% - 99.8% (Set-and-forget)",
      howItWorks: "Copper IUDs naturally repel sperm. Hormonal IUDs thin the womb lining and block sperm. Can be removed at any time when you want to get pregnant.",
      sideEffects: "Heavier periods or mild cramping in the first 3 months (for copper IUDs). Hormonal IUDs often make periods lighter.",
      cost: "Free. Long-term investment covered fully by youth services.",
      availability: "Requires simple clinic appointment. Done in 15 minutes by friendly campus nurses."
    },
    {
      id: "condoms",
      name: "Male & Female Condoms",
      icon: "Shield",
      emoji: "🛡️",
      summary: "Barrier protection worn during sex. The ONLY method that prevents BOTH pregnancy and STIs/HIV.",
      effectiveness: "85% (Typical use) / 98% (Perfect use)",
      howItWorks: "Creates a physical barrier that blocks semen and bodily fluids from exchanging during intercourse.",
      sideEffects: "None, unless you have a latex allergy (in which case polyurethane condoms are available).",
      cost: "100% Free. Always available in bulk.",
      availability: "Instant. Distributed in discreet, unbranded bags at all campus lockers and peer hubs."
    },
    {
      id: "natural-family-planning",
      name: "Fertility Awareness (Natural)",
      icon: "Calendar",
      emoji: "📅",
      summary: "Tracking your menstrual cycle to know your fertile window and avoiding unprotected sex on those days.",
      effectiveness: "76% - 88% (Requires high consistency)",
      howItWorks: "Monitoring temperature, cervical mucus, and days on a calendar to identify when ovulation occurs, avoiding sperm contact on high-risk days.",
      sideEffects: "None. No chemicals or devices.",
      cost: "Free.",
      availability: "Requires training. Access our interactive calendar guides or consult peer mentors."
    }
  ]
};

export const campusVoices = [
  {
    quote: "Being able to request self-test kits without standing in a long clinic queue has changed everything for me. It's fast, private, and I picked it up right from the locker.",
    author: "Tariro, 21",
    university: "UZ (University of Zimbabwe)",
    avatarColor: "from-purple-500 to-indigo-500"
  },
  {
    quote: "The Sayana Press injectable lets me manage my contraception on my own schedule. The peer educator trained me, and now I don't worry about forgetting a pill daily.",
    author: "Ruvimbo, 22",
    university: "MSU (Midlands State University)",
    avatarColor: "from-pink-500 to-rose-500"
  },
  {
    quote: "I was nervous about asking for PrEP, but the app listed a youth-friendly clinic right near our campus where the staff didn't judge me. 10/10 experience.",
    author: "Farai, 20",
    university: "NUST (National Univ of Science & Tech)",
    avatarColor: "from-blue-500 to-cyan-500"
  },
  {
    quote: "The locker pickup option at CUT is genius. It looks just like getting a regular parcel, so my roommates have no idea what I'm collecting. Super discreet!",
    author: "Chipo, 19",
    university: "CUT (Chinhoyi University of Technology)",
    avatarColor: "from-emerald-500 to-teal-500"
  }
];
