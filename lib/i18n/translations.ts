// Complete English + Malayalam translation dictionary for I Help You Online Kendram.
// Keep the key structure flat-ish and topic-grouped so that adding new strings is easy.
// All Malayalam values are authored to match how a Kerala native speaker
// would naturally read them — formal but warm, suitable for older readers.

export type Language = 'en' | 'ml';

export const languageMeta: Record<Language, { label: string; short: string; nativeName: string; flag: string }> = {
  en: { label: 'English', short: 'EN', nativeName: 'English', flag: '🇬🇧' },
  ml: { label: 'Malayalam', short: 'മല', nativeName: 'മലയാളം', flag: '🇮🇳' },
};

export const translations = {
  // ============= COMMON / SHARED =============
  common: {
    callNow: { en: 'Call Now', ml: 'വിളിക്കൂ' },
    callUs: { en: 'Call Us', ml: 'ഞങ്ങളെ വിളിക്കൂ' },
    callUsAnytime: { en: 'Call us anytime', ml: 'എപ്പോൾ വേണമെങ്കിലും വിളിക്കാം' },
    whatsapp: { en: 'WhatsApp', ml: 'വാട്സ്ആപ്പ്' },
    whatsappUs: { en: 'WhatsApp Us', ml: 'വാട്സ്ആപ്പിൽ സന്ദേശം' },
    applyOnline: { en: 'Apply Online', ml: 'ഓൺലൈനായി അപേക്ഷിക്കാം' },
    applyNow: { en: 'Apply Now', ml: 'ഇപ്പോൾ അപേക്ഷിക്കാം' },
    learnMore: { en: 'Learn More', ml: 'കൂടുതൽ അറിയാം' },
    viewAll: { en: 'View All', ml: 'എല്ലാം കാണാം' },
    submit: { en: 'Submit', ml: 'സമർപ്പിക്കാം' },
    submitting: { en: 'Submitting...', ml: 'സമർപ്പിക്കുന്നു...' },
    loading: { en: 'Loading...', ml: 'ലോഡ് ചെയ്യുന്നു...' },
    openNow: { en: 'Open Now', ml: 'ഇപ്പോൾ തുറന്നിരിക്കുന്നു' },
    closed: { en: 'Closed', ml: 'അടച്ചിരിക്കുന്നു' },
    new: { en: 'New', ml: 'പുതിയത്' },
    trusted: { en: 'Trusted', ml: 'വിശ്വസ്തമായ' },
    free: { en: 'Free', ml: 'സൗജന്യം' },
    yes: { en: 'Yes', ml: 'അതെ' },
    no: { en: 'No', ml: 'ഇല്ല' },
    optional: { en: 'Optional', ml: 'ഐച്ഛികം' },
    required: { en: 'Required', ml: 'നിർബന്ധം' },
    next: { en: 'Next', ml: 'അടുത്തത്' },
    back: { en: 'Back', ml: 'പിന്നോട്ട്' },
    close: { en: 'Close', ml: 'അടയ്ക്കാം' },
    send: { en: 'Send', ml: 'അയയ്ക്കാം' },
    name: { en: 'Name', ml: 'പേര്' },
    phone: { en: 'Phone', ml: 'ഫോൺ' },
    email: { en: 'Email', ml: 'ഇമെയിൽ' },
    address: { en: 'Address', ml: 'വിലാസം' },
    date: { en: 'Date', ml: 'തീയതി' },
    time: { en: 'Time', ml: 'സമയം' },
    status: { en: 'Status', ml: 'നില' },
    location: { en: 'Location', ml: 'സ്ഥലം' },
    workingHours: { en: 'Mon – Sat · 9 AM – 6 PM', ml: 'തിങ്കൾ – ശനി · രാവിലെ 9 – വൈകി 6' },
    workingHoursLabel: { en: 'Working Hours', ml: 'പ്രവൃത്തി സമയം' },
    workingHoursShort: { en: 'Mon–Sat · 9 AM – 6 PM', ml: 'തിങ്കൾ–ശനി · 9AM – 6PM' },
    addressFull: {
      en: 'Behind Panikers Hospital, Bypass Road, Kodungallur, Thrissur, Kerala 680664',
      ml: 'പണിക്കേഴ്സ് ഹോസ്പിറ്റലിന് പിന്നിൽ, ബൈപാസ് റോഡ്, കൊടുങ്ങല്ലൂർ, തൃശ്ശൂർ, കേരളം 680664',
    },
    kodungallur: { en: 'Kodungallur, Thrissur', ml: 'കൊടുങ്ങല്ലൂർ, തൃശ്ശൂർ' },
    kodungallurLong: { en: 'Kodungallur, Thrissur, Kerala', ml: 'കൊടുങ്ങല്ലൂർ, തൃശ്ശൂർ, കേരളം' },
    backToHome: { en: 'Back to Home', ml: 'ഹോം പേജിലേക്ക്' },
  },

  // ============= HEADER =============
  header: {
    home: { en: 'Home', ml: 'ഹോം' },
    about: { en: 'About', ml: 'ഞങ്ങളെപ്പറ്റി' },
    services: { en: 'Services', ml: 'സേവനങ്ങൾ' },
    applyOnline: { en: 'Apply Online', ml: 'ഓൺലൈൻ അപേക്ഷ' },
    tours: { en: 'Tours', ml: 'ടൂറുകൾ' },
    track: { en: 'Track', ml: 'ട്രാക്ക്' },
    contact: { en: 'Contact', ml: 'ബന്ധപ്പെടാം' },
    toggleMenu: { en: 'Toggle menu', ml: 'മെനു തുറക്കാം' },
    switchLanguage: { en: 'Switch language', ml: 'ഭാഷ മാറ്റാം' },
  },

  // ============= HERO =============
  hero: {
    trustBadge: { en: '5,000+ families', ml: '5,000+ കുടുംബങ്ങൾ' },
    trustBadgeRest: { en: 'trust us since 2018', ml: '2018 മുതൽ ഞങ്ങളെ വിശ്വസിക്കുന്നു' },
    title1: { en: 'Your', ml: 'നിങ്ങളുടെ' },
    titleHighlight: { en: 'trusted helper', ml: 'വിശ്വസ്ത സഹായി' },
    title2: { en: 'for insurance, travel & government work.', ml: 'ഇൻഷുറൻസ്, യാത്ര, സർക്കാർ കാര്യങ്ങൾക്ക്.' },
    description: {
      en: 'We handle all your paperwork — insurance renewal, passport, RTO services, flight booking, and more. Visit our shop in Kodungallur or apply online from home.',
      ml: 'നിങ്ങളുടെ എല്ലാ പേപ്പർ വർക്കും ഞങ്ങൾ ചെയ്തുതരാം — ഇൻഷുറൻസ് പുതുക്കൽ, പാസ്പോർട്ട്, RTO സേവനങ്ങൾ, ഫ്ലൈറ്റ് ബുക്കിംഗ് തുടങ്ങിയവ. കൊടുങ്ങല്ലൂരിലെ ഞങ്ങളുടെ കടയിൽ വരൂ, അല്ലെങ്കിൽ വീട്ടിലിരുന്ന് ഓൺലൈനായി അപേക്ഷിക്കൂ.',
    },
    applyOnlineNow: { en: 'Apply Online Now', ml: 'ഇപ്പോൾ അപേക്ഷിക്കാം' },
    shopStatus: { en: 'Shop Status', ml: 'കടയുടെ നില' },
    googleRating: { en: 'Google Rating', ml: 'ഗൂഗിൾ റേറ്റിംഗ്' },
    popularServices: { en: 'Popular Services', ml: 'ജനപ്രിയ സേവനങ്ങൾ' },
    insurance: { en: 'Insurance', ml: 'ഇൻഷുറൻസ്' },
    insuranceDesc: { en: 'Car, bike, health', ml: 'വാഹനം, ബൈക്ക്, ആരോഗ്യം' },
    travelTickets: { en: 'Travel & Tickets', ml: 'യാത്രയും ടിക്കറ്റും' },
    travelTicketsDesc: { en: 'Flight, bus, tour', ml: 'വിമാനം, ബസ്, ടൂർ' },
    governmentWork: { en: 'Government Work', ml: 'സർക്കാർ കാര്യങ്ങൾ' },
    governmentWorkDesc: { en: 'Passport, Aadhaar, RTO', ml: 'പാസ്പോർട്ട്, ആധാർ, RTO' },
    billPayments: { en: 'Bill Payments', ml: 'ബിൽ പേയ്മെൻ്റ്' },
    billPaymentsDesc: { en: 'Electricity, mobile, more', ml: 'വൈദ്യുതി, മൊബൈൽ, മറ്റുള്ളവ' },
    years: { en: '8+ years', ml: '8+ വർഷങ്ങൾ' },
    noHidden: { en: 'No hidden charges', ml: 'മറഞ്ഞിരിക്കുന്ന ചാർജുകൾ ഇല്ല' },
    freeDelivery: { en: 'Apply from home', ml: 'വീട്ടിൽ നിന്ന് അപേക്ഷിക്കാം' },
    whatsappSupport: { en: 'WhatsApp support', ml: 'വാട്സ്ആപ്പ് സപ്പോർട്ട്' },
    realTimeTracking: { en: 'Real-time tracking', ml: 'തത്സമയ ട്രാക്കിംഗ്' },
  },

  // ============= SERVICES =============
  services: {
    eyebrow: { en: 'What we offer', ml: 'ഞങ്ങൾ ചെയ്യുന്നത്' },
    title1: { en: 'All services', ml: 'എല്ലാ സേവനങ്ങളും' },
    titleHighlight: { en: 'under one roof', ml: 'ഒരൊറ്റ കടയിൽ' },
    description: {
      en: 'From insurance and travel to passport and RTO services — we make it easy. Apply online or visit our shop.',
      ml: 'ഇൻഷുറൻസ്, യാത്ര, പാസ്പോർട്ട്, RTO സേവനങ്ങൾ വരെ — ഞങ്ങൾ എളുപ്പമാക്കാം. ഓൺലൈനായി അപേക്ഷിക്കാം അല്ലെങ്കിൽ കടയിൽ വരാം.',
    },
    browseAll: { en: 'Browse All Services', ml: 'എല്ലാ സേവനങ്ങളും കാണാം' },
    viewAllN: { en: 'View all {count} services', ml: '{count} സേവനങ്ങൾ കാണാം' },
    moreCount: { en: '+{count} more', ml: '+{count} കൂടുതൽ' },
    category: {
      insurance: { en: 'Insurance', ml: 'ഇൻഷുറൻസ്' },
      travel: { en: 'Travel & Tickets', ml: 'യാത്രയും ടിക്കറ്റും' },
      government: { en: 'Government Services', ml: 'സർക്കാർ സേവനങ്ങൾ' },
      financial: { en: 'Bills & Payments', ml: 'ബില്ലുകളും പേയ്മെൻ്റും' },
    },
  },

  // ============= ONLINE FLOW (4 STEPS) =============
  flow: {
    eyebrow: { en: 'How it works', ml: 'എങ്ങനെ പ്രവർത്തിക്കുന്നു' },
    title1: { en: 'Get it done in', ml: 'നിങ്ങളുടെ കാര്യം നടത്താം' },
    titleHighlight: { en: '4 easy steps', ml: '4 എളുപ്പ ഘട്ടങ്ങളിൽ' },
    description: {
      en: 'No need to visit our shop — apply from home and we will handle everything for you.',
      ml: 'കടയിലേക്ക് വരേണ്ടതില്ല — വീട്ടിലിരുന്ന് അപേക്ഷിക്കൂ, ബാക്കിയെല്ലാം ഞങ്ങൾ ചെയ്യാം.',
    },
    step1Title: { en: 'Choose Service', ml: 'സേവനം തിരഞ്ഞെടുക്കാം' },
    step1Desc: { en: 'Pick what you need from our list and fill a simple form.', ml: 'ലിസ്റ്റിൽ നിന്ന് വേണ്ടത് തിരഞ്ഞെടുത്ത് ഒരു ലളിതമായ ഫോം പൂരിപ്പിക്കാം.' },
    step1Detail: { en: 'Browse 50+ services', ml: '50+ സേവനങ്ങൾ കാണാം' },
    step2Title: { en: 'Submit Request', ml: 'അപേക്ഷ സമർപ്പിക്കാം' },
    step2Desc: { en: 'We get your request instantly and confirm on WhatsApp within minutes.', ml: 'നിങ്ങളുടെ അപേക്ഷ ഞങ്ങൾക്ക് ഉടനെ ലഭിക്കും, മിനിറ്റുകൾക്കകം വാട്സ്ആപ്പിൽ സ്ഥിരീകരണം നൽകും.' },
    step2Detail: { en: 'Instant confirmation', ml: 'ഉടനെ സ്ഥിരീകരണം' },
    step3Title: { en: 'Track Progress', ml: 'പുരോഗതി ട്രാക്ക് ചെയ്യാം' },
    step3Desc: { en: 'Follow each step in real time with your unique tracking ID.', ml: 'നിങ്ങളുടെ ട്രാക്കിംഗ് ഐഡി ഉപയോഗിച്ച് ഓരോ ഘട്ടവും തത്സമയം പിന്തുടരാം.' },
    step3Detail: { en: 'Live updates', ml: 'തത്സമയ അപ്ഡേറ്റുകൾ' },
    step4Title: { en: 'Ready for Pickup', ml: 'പിക്കപ്പിന് തയ്യാർ' },
    step4Desc: { en: 'Collect from our shop in Kodungallur once it is ready — we will notify you.', ml: 'തയ്യാറായാൽ കൊടുങ്ങല്ലൂരിലെ ഞങ്ങളുടെ കടയിൽ നിന്ന് വാങ്ങാം — ഞങ്ങൾ അറിയിക്കും.' },
    step4Detail: { en: 'We notify you', ml: 'ഞങ്ങൾ അറിയിക്കും' },
    startApp: { en: 'Start Your Application', ml: 'അപേക്ഷ ആരംഭിക്കാം' },
    trackExisting: { en: 'Track Existing Request', ml: 'നിലവിലുള്ള അപേക്ഷ ട്രാക്ക് ചെയ്യാം' },
    respondTime: { en: 'We respond within 30 minutes during business hours', ml: 'ജോലി സമയത്ത് 30 മിനിറ്റിനകം ഞങ്ങൾ പ്രതികരിക്കും' },
  },

  // ============= WHY US =============
  whyUs: {
    eyebrow: { en: 'Why choose us', ml: 'എന്തുകൊണ്ട് ഞങ്ങളെ തിരഞ്ഞെടുക്കണം' },
    title1: { en: 'Why', ml: 'എന്തുകൊണ്ടാണ്' },
    titleHighlight: { en: 'families trust us', ml: 'കുടുംബങ്ങൾ ഞങ്ങളെ വിശ്വസിക്കുന്നു' },
    title2: { en: 'for years', ml: 'വർഷങ്ങളായി' },
    description: { en: 'We are not just another service center. Here is what makes us different.', ml: 'ഞങ്ങൾ വെറുമൊരു സർവീസ് സെൻ്റർ അല്ല. എന്താണ് ഞങ്ങളെ വ്യത്യസ്തമാക്കുന്നതെന്ന് അറിയാം.' },
    r1Title: { en: 'Licensed & Trusted', ml: 'ലൈസൻസുള്ളതും വിശ്വസനീയവുമായ' },
    r1Desc: { en: 'Authorized agent for major insurance companies and government services. Fully licensed and certified.', ml: 'പ്രമുഖ ഇൻഷുറൻസ് കമ്പനികളുടെയും സർക്കാർ സേവനങ്ങളുടെയും അംഗീകൃത ഏജൻ്റ്. പൂർണ്ണ ലൈസൻസുള്ളതും സർട്ടിഫൈഡുമാണ്.' },
    r2Title: { en: 'Quick Service', ml: 'വേഗത്തിലുള്ള സേവനം' },
    r2Desc: { en: 'Same-day processing for most services. We respect your time and work fast.', ml: 'മിക്ക സേവനങ്ങളും അന്നുതന്നെ പ്രോസസ് ചെയ്യും. നിങ്ങളുടെ സമയത്തെ ഞങ്ങൾ ബഹുമാനിക്കുകയും വേഗത്തിൽ പ്രവർത്തിക്കുകയും ചെയ്യും.' },
    r3Title: { en: 'Honest Prices', ml: 'നേരായ വില' },
    r3Desc: { en: 'No hidden charges or surprise fees. We tell you the exact price before starting.', ml: 'മറഞ്ഞിരിക്കുന്ന ചാർജുകളോ അപ്രതീക്ഷിത ഫീസോ ഇല്ല. തുടങ്ങുന്നതിന് മുമ്പ് കൃത്യമായ വില പറയാം.' },
    r4Title: { en: 'Always Available', ml: 'എപ്പോഴും ലഭ്യം' },
    r4Desc: { en: 'Call us or WhatsApp anytime during business hours. We are here to help you.', ml: 'ജോലി സമയത്ത് എപ്പോൾ വേണമെങ്കിലും വിളിക്കാം അല്ലെങ്കിൽ വാട്സ്ആപ്പ് ചെയ്യാം. നിങ്ങളെ സഹായിക്കാൻ ഞങ്ങളിവിടെയുണ്ട്.' },
    r5Title: { en: '8 Years of Trust', ml: '8 വർഷത്തെ വിശ്വാസം' },
    r5Desc: { en: 'Serving the families of Kodungallur since 2018 with a 4.9-star Google rating.', ml: '2018 മുതൽ കൊടുങ്ങല്ലൂരിലെ കുടുംബങ്ങൾക്ക് സേവനം നൽകുന്നു, 4.9 സ്റ്റാർ ഗൂഗിൾ റേറ്റിംഗ്.' },
    r6Title: { en: 'Easy Tracking', ml: 'എളുപ്പത്തിലുള്ള ട്രാക്കിംഗ്' },
    r6Desc: { en: 'Get a tracking ID for every request. Check your status anytime online.', ml: 'ഓരോ അപേക്ഷയ്ക്കും ഒരു ട്രാക്കിംഗ് ഐഡി ലഭിക്കും. എപ്പോൾ വേണമെങ്കിലും ഓൺലൈനിൽ നില പരിശോധിക്കാം.' },
  },

  // ============= TESTIMONIALS =============
  testimonials: {
    eyebrow: { en: 'Customer reviews', ml: 'ഉപഭോക്തൃ അവലോകനങ്ങൾ' },
    title1: { en: 'What our', ml: 'ഞങ്ങളുടെ' },
    titleHighlight: { en: 'customers say', ml: 'ഉപഭോക്താക്കൾ പറയുന്നത്' },
    description: { en: 'Real reviews from real families we have served. Hear it directly from them.', ml: 'ഞങ്ങൾ സേവിച്ച യഥാർത്ഥ കുടുംബങ്ങളിൽ നിന്നുള്ള യഥാർത്ഥ അവലോകനങ്ങൾ.' },
    outOf: { en: '4.9 out of 5', ml: '5-ൽ 4.9' },
    basedOn: { en: 'Based on 720+ Google reviews', ml: '720+ ഗൂഗിൾ അവലോകനങ്ങളെ അടിസ്ഥാനമാക്കി' },
  },

  // ============= TRUST BAR =============
  trust: {
    licensed: { en: 'Licensed Agent', ml: 'ലൈസൻസുള്ള ഏജൻ്റ്' },
    rating: { en: '4.9★ Google Rating', ml: '4.9★ ഗൂഗിൾ റേറ്റിംഗ്' },
    families: { en: '5,000+ Families Served', ml: '5,000+ കുടുംബങ്ങൾ സേവനം നേടി' },
    secure: { en: 'Secure & Confidential', ml: 'സുരക്ഷിതവും രഹസ്യാത്മകവും' },
  },

  // ============= ENQUIRY FORM / CONTACT =============
  enquiry: {
    eyebrow: { en: 'Get in touch', ml: 'ബന്ധപ്പെടാം' },
    title1: { en: 'Have a question?', ml: 'എന്തെങ്കിലും സംശയം?' },
    titleHighlight: { en: 'We are here to help', ml: 'ഞങ്ങൾ സഹായിക്കാം' },
    description: { en: 'Fill out the form and we will call you back within 30 minutes. Or call us directly — we are happy to chat.', ml: 'ഫോം പൂരിപ്പിക്കൂ, 30 മിനിറ്റിനകം ഞങ്ങൾ തിരികെ വിളിക്കും. അല്ലെങ്കിൽ നേരിട്ട് വിളിക്കാം — സംസാരിക്കാൻ ഞങ്ങൾക്ക് സന്തോഷം.' },
    yourName: { en: 'Your Name', ml: 'നിങ്ങളുടെ പേര്' },
    namePlaceholder: { en: 'Enter your full name', ml: 'പൂർണ്ണ പേര് നൽകൂ' },
    phoneNumber: { en: 'Phone Number', ml: 'ഫോൺ നമ്പർ' },
    phonePlaceholder: { en: '+91 70123 17336', ml: '+91 70123 17336' },
    whatService: { en: 'What service do you need?', ml: 'നിങ്ങൾക്ക് ഏത് സേവനമാണ് വേണ്ടത്?' },
    selectService: { en: 'Select a service...', ml: 'ഒരു സേവനം തിരഞ്ഞെടുക്കാം...' },
    message: { en: 'Message (optional)', ml: 'സന്ദേശം (ഐച്ഛികം)' },
    messagePlaceholder: { en: 'Tell us a bit more about what you need...', ml: 'നിങ്ങൾക്ക് വേണ്ടത് കുറച്ച് കൂടി പറയൂ...' },
    sendEnquiry: { en: 'Send Enquiry', ml: 'അന്വേഷണം അയയ്ക്കാം' },
    sending: { en: 'Sending...', ml: 'അയയ്ക്കുന്നു...' },
    success: { en: "Got it! We will call you back within 30 minutes.", ml: 'ലഭിച്ചു! 30 മിനിറ്റിനകം ഞങ്ങൾ തിരികെ വിളിക്കും.' },
    error: { en: 'Something went wrong. Please call us directly.', ml: 'എന്തോ പിശക് സംഭവിച്ചു. ദയവായി നേരിട്ട് വിളിക്കൂ.' },
    callOrEmail: { en: 'Or reach us directly', ml: 'അല്ലെങ്കിൽ നേരിട്ട് ബന്ധപ്പെടാം' },
    visitShop: { en: 'Visit our shop', ml: 'ഞങ്ങളുടെ കടയിലേക്ക് വരൂ' },
  },

  // ============= FOOTER =============
  footer: {
    needHelpNow: { en: 'Need help right now?', ml: 'ഇപ്പോൾ സഹായം വേണോ?' },
    needHelpDesc: { en: 'Call us or send a WhatsApp message — we will help you immediately.', ml: 'വിളിക്കാം അല്ലെങ്കിൽ വാട്സ്ആപ്പ് സന്ദേശം അയയ്ക്കാം — ഉടനെ സഹായിക്കാം.' },
    aboutDesc: { en: 'Your trusted neighborhood service center in Kodungallur for insurance, travel, government documents, and more. Serving families since 2018.', ml: 'കൊടുങ്ങല്ലൂരിലെ നിങ്ങളുടെ വിശ്വസ്ത സർവീസ് സെൻ്റർ — ഇൻഷുറൻസ്, യാത്ര, സർക്കാർ രേഖകൾ തുടങ്ങിയവയ്ക്കായി. 2018 മുതൽ കുടുംബങ്ങൾക്ക് സേവനം നൽകുന്നു.' },
    quickLinks: { en: 'Quick Links', ml: 'ദ്രുത ലിങ്കുകൾ' },
    ourServices: { en: 'Our Services', ml: 'ഞങ്ങളുടെ സേവനങ്ങൾ' },
    reachUs: { en: 'Reach Us', ml: 'ഞങ്ങളെ ബന്ധപ്പെടാം' },
    allServices: { en: 'All Services', ml: 'എല്ലാ സേവനങ്ങളും' },
    applyOnline: { en: 'Apply Online', ml: 'ഓൺലൈൻ അപേക്ഷ' },
    numberPlate: { en: 'Fancy Number', ml: 'ഫാൻസി നമ്പർ' },
    tourPackages: { en: 'Tour Packages', ml: 'ടൂർ പാക്കേജുകൾ' },
    trackRequest: { en: 'Track Request', ml: 'അപേക്ഷ ട്രാക്ക് ചെയ്യാം' },
    contactUs: { en: 'Contact Us', ml: 'ബന്ധപ്പെടാം' },
    autoInsurance: { en: 'Auto Insurance', ml: 'വാഹന ഇൻഷുറൻസ്' },
    healthInsurance: { en: 'Health Insurance', ml: 'ആരോഗ്യ ഇൻഷുറൻസ്' },
    airTicket: { en: 'Air Ticket Booking', ml: 'വിമാന ടിക്കറ്റ് ബുക്കിംഗ്' },
    passport: { en: 'Passport Services', ml: 'പാസ്പോർട്ട് സേവനങ്ങൾ' },
    rto: { en: 'RTO / Fancy Number', ml: 'RTO / ഫാൻസി നമ്പർ' },
    aadhaar: { en: 'Aadhaar Services', ml: 'ആധാർ സേവനങ്ങൾ' },
    bills: { en: 'Bill Payments', ml: 'ബിൽ പേയ്മെൻ്റ്' },
    tours: { en: 'Tour Packages', ml: 'ടൂർ പാക്കേജുകൾ' },
    rights: { en: 'All rights reserved.', ml: 'എല്ലാ അവകാശങ്ങളും സംരക്ഷിച്ചിരിക്കുന്നു.' },
    adminLogin: { en: 'Admin Login', ml: 'അഡ്മിൻ ലോഗിൻ' },
  },

  // ============= AI CHAT WIDGET =============
  chat: {
    title: { en: 'AI Assistant', ml: 'AI സഹായി' },
    subtitle: { en: 'Ask anything about our services', ml: 'ഞങ്ങളുടെ സേവനങ്ങളെപ്പറ്റി എന്തും ചോദിക്കൂ' },
    placeholder: { en: 'Type your question...', ml: 'നിങ്ങളുടെ ചോദ്യം ടൈപ്പ് ചെയ്യൂ...' },
    welcome: {
      en: "Hi! I'm your AI assistant for I Help You Online Kendram. I can help you with insurance, ticket booking, passport, RTO services, and more. What can I help you with today?",
      ml: 'നമസ്കാരം! ഞാൻ I Help You Online Kendram-ൻ്റെ AI സഹായിയാണ്. ഇൻഷുറൻസ്, ടിക്കറ്റ് ബുക്കിംഗ്, പാസ്പോർട്ട്, RTO സേവനങ്ങൾ തുടങ്ങിയവയിൽ സഹായിക്കാം. ഇന്ന് നിങ്ങൾക്ക് എന്ത് സഹായമാണ് വേണ്ടത്?',
    },
    typing: { en: 'Typing...', ml: 'ടൈപ്പ് ചെയ്യുന്നു...' },
    error: { en: 'Sorry, I had a problem. Please try again or call us.', ml: 'ക്ഷമിക്കണം, എന്തോ പ്രശ്നമുണ്ടായി. ദയവായി വീണ്ടും ശ്രമിക്കൂ അല്ലെങ്കിൽ ഞങ്ങളെ വിളിക്കൂ.' },
    openChat: { en: 'Open AI assistant', ml: 'AI സഹായി തുറക്കാം' },
    closeChat: { en: 'Close AI assistant', ml: 'AI സഹായി അടയ്ക്കാം' },
    poweredBy: { en: 'Powered by Claude AI', ml: 'Claude AI നൽകുന്ന സേവനം' },
    suggestionInsurance: { en: 'How do I renew car insurance?', ml: 'വാഹന ഇൻഷുറൻസ് എങ്ങനെ പുതുക്കാം?' },
    suggestionPassport: { en: 'What do I need for a passport?', ml: 'പാസ്പോർട്ടിന് എന്തെല്ലാം വേണം?' },
    suggestionTicket: { en: 'Can you book my flight?', ml: 'എൻ്റെ ഫ്ലൈറ്റ് ബുക്ക് ചെയ്യാമോ?' },
    suggestionTrack: { en: 'How do I track my request?', ml: 'എൻ്റെ അപേക്ഷ എങ്ങനെ ട്രാക്ക് ചെയ്യാം?' },
    quickQuestions: { en: 'Quick questions', ml: 'പെട്ടെന്നുള്ള ചോദ്യങ്ങൾ' },
    onlineNow: { en: 'Online now', ml: 'ഇപ്പോൾ ഓൺലൈൻ' },
  },

  // ============= ONLINE SERVICES PAGE =============
  online: {
    eyebrow: { en: 'Online services', ml: 'ഓൺലൈൻ സേവനങ്ങൾ' },
    title: { en: 'Apply online — we do the rest', ml: 'ഓൺലൈനായി അപേക്ഷിക്കൂ — ബാക്കിയെല്ലാം ഞങ്ങൾ ചെയ്യും' },
    description: { en: 'Fill a quick form, get a tracking ID, and we will handle the paperwork end-to-end.', ml: 'ഒരു വേഗ ഫോം പൂരിപ്പിക്കൂ, ഒരു ട്രാക്കിംഗ് ഐഡി നേടൂ, ബാക്കിയെല്ലാം ഞങ്ങൾ ചെയ്യാം.' },
  },

  // ============= TRACK PAGE =============
  track: {
    title: { en: 'Track your request', ml: 'നിങ്ങളുടെ അപേക്ഷ ട്രാക്ക് ചെയ്യാം' },
    description: { en: 'Enter your tracking ID to see the latest status.', ml: 'ഏറ്റവും പുതിയ നില കാണാൻ നിങ്ങളുടെ ട്രാക്കിംഗ് ഐഡി നൽകൂ.' },
    trackingId: { en: 'Tracking ID', ml: 'ട്രാക്കിംഗ് ഐഡി' },
    trackingPlaceholder: { en: 'e.g. IHY-240901-ABCDE', ml: 'ഉദാ. IHY-240901-ABCDE' },
    trackNow: { en: 'Track Now', ml: 'ഇപ്പോൾ ട്രാക്ക് ചെയ്യാം' },
    notFound: { en: 'Tracking ID not found. Please check and try again.', ml: 'ട്രാക്കിംഗ് ഐഡി കണ്ടെത്തിയില്ല. ദയവായി പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കൂ.' },
  },
} as const;

// Helper to flatten keys for easy `t('hero.title')` access
type TranslationLeaf = { en: string; ml: string };

type FlattenedKeys<T, Prefix extends string = ''> = {
  [K in keyof T]: T[K] extends TranslationLeaf
    ? `${Prefix}${K & string}`
    : T[K] extends object
    ? FlattenedKeys<T[K], `${Prefix}${K & string}.`>
    : never;
}[keyof T];

export type TranslationKey = FlattenedKeys<typeof translations>;

export function getTranslation(key: string, lang: Language): string {
  const parts = key.split('.');
  let node: unknown = translations;
  for (const p of parts) {
    if (node && typeof node === 'object' && p in node) {
      node = (node as Record<string, unknown>)[p];
    } else {
      return key;
    }
  }
  if (node && typeof node === 'object' && 'en' in node && 'ml' in node) {
    return (node as TranslationLeaf)[lang];
  }
  return key;
}
