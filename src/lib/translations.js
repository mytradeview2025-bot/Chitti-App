/**
 * Translation system for the app
 *
 * Usage in any page:
 * 1. Import: import { useLanguage } from "@/lib/useLanguage";
 * 2. In component: const { t } = useLanguage();
 * 3. Use: {t("keyName")} instead of hardcoded text
 *
 * Example: <h1>{t("membersTitle")}</h1>
 */

export const translations = {
  // Common
  back: { te: "వెనుకకు", en: "Back" },
  loading: { te: "లోడ్ అవుతోంది...", en: "Loading..." },
  error: { te: "డేటా లోడ్ చేయడంలో విఫలమైంది.", en: "Failed to load data." },
  retry: { te: "మళ్ళీ ప్రయత్నించండి", en: "Try Again" },

  // Home Page
  appTitle: { te: "పేషి ఆర్టిసన్స్ చిట్టి", en: "Peshi Artisans Chitti" },
  appSubtitle: { te: "Peshi Artisans Chitti", en: "Peshi Artisans Chitti" },
  chittiDetails: { te: "20 నెలల చిట్టి", en: "20 Months Chitti" },
  chittiSubtitle: {
    te: "20 Months Chitti Details",
    en: "20 Months Chitti Details",
  },

  // Menu Items
  membersList: { te: "సభ్యుల జాబితా", en: "Members List" },
  members: { te: "సభ్యులు", en: "Members" },
  membersTitle: { te: "సభ్యుల జాబితా", en: "Members List" },
  agreement: { te: "ఒప్పందాలు", en: "Agreement" },
  boardMembers: { te: "బోర్డు సభ్యులు", en: "Board Members" },
  latestNews: { te: "తాజా వార్తలు", en: "Latest News" },
  monthView: { te: "నెల వీక్షణ", en: "Month View" },
  loanDetails: { te: "లోన్ వివరాలు", en: "Loan Details" },
  events: { te: "ఈవెంట్స్", en: "Events" },
  abstract: { te: "సారాంశం", en: "Abstract" },

  // Members Page
  membersTitle: { te: "సభ్యుల ���ాబితా", en: "Members List" },
  totalMembers: { te: "మొత్తం సభ్యులు", en: "Total Members" },
  totalShares: { te: "మొత్తం షేర్లు", en: "Total Shares" },
  shareAmount: { te: "షేర్ మొత్తం", en: "Share Amount" },

  // News Page
  newsTitle: { te: "తాజా వార్తలు", en: "Latest News" },
  markAllRead: { te: "అన్నీ చదివినట్లు గుర్తించు", en: "Mark All as Read" },

  // Month View Page
  monthViewTitle: { te: "నెలవారీ వివరాలు", en: "Monthly Details" },
  share: { te: "షేర్", en: "Share" },
  loanCollection: { te: "అప్పు వసూలు", en: "Loan Collection" },
  total: { te: "మొత్తం", en: "Total" },
  paid: { te: "చెల్లింపు", en: "Paid" },
  principal: { te: "అసలు", en: "Principal" },
  interest: { te: "వడ్డీ", en: "Interest" },
  paidMonths: { te: "కట్టిన నెలలు", en: "Paid Months" },
  remainingMonths: { te: "మిగిలిన నెలలు", en: "Remaining Months" },
  totalCollection: { te: "మొత్తం వసూలు", en: "Total Collection" },

  // Loan Details Page
  loanTitle: { te: "లోన్ తీసుకున్న వారి వివరాలు", en: "Loan Details" },
  month: { te: "నెల", en: "Month" },
  totalLoan: { te: "మొత్తం అప్పు", en: "Total Loan" },
  loan: { te: "అప్పు", en: "Loan" },

  // Events Page
  eventsTitle: { te: "రాబోయే ఈవెంట్స్", en: "Upcoming Events" },

  // Abstract Page
  abstractTitle: { te: "మొత్తం సారాంశం", en: "Total Abstract" },
  abstractAs: { te: "Abstract as on", en: "Abstract as on" },

  // Chitti Details Page
  chittiTitle: { te: "చిట్టి వివరాలు", en: "Chitti Details" },
  totalMonths: { te: "మొత్తం నెలలు", en: "Total Months" },

  // Board Members Page
  boardTitle: { te: "బోర్డు సభ్యులు", en: "Board Members" },
  designation: { te: "హోదా", en: "Designation" },

  // Agreement Page
  agreementTitle: { te: "ఒప్పందాలు", en: "Agreements" },

  // Privacy Page
  privacyTitle: { te: "గోప్యతా విధానం", en: "Privacy Policy" },

  // Terms Page
  termsTitle: { te: "నిబంధనలు & షరతులు", en: "Terms & Conditions" },

  // Security Page
  securityTitle: { te: "భద్రత", en: "Security" },

  // Help Page
  helpTitle: { te: "సహాయం & మద్దతు", en: "Help & Support" },
  faq: { te: "తరచుగా అడిగే ప్రశ్నలు", en: "Frequently Asked Questions" },
  needMoreHelp: { te: "ఇంకా సహాయం కావాలా?", en: "Need More Help?" },
  contactSupport: { te: "మద్దతును సంప్రదించండి", en: "Contact Support" },

  // Download Page
  downloadTitle: { te: "యాప్ డౌన్‌లోడ్ చేసుకోండి", en: "Get the App" },
  getApp: { te: "Get the App", en: "Get the App" },

  // Contact Page
  contactTitle: { te: "మమ్మల్ని సంప్రదించండి", en: "Contact Us" },

  // About Page
  aboutTitle: { te: "పేషి ఆర్టిసన్స్ చిట్టి", en: "Peshi Artisans Chitti" },
  ourMission: { te: "మా లక్ష్యం", en: "Our Mission" },
  ourValues: { te: "మా విలువలు", en: "Our Values" },
  members: { te: "సభ్యులు", en: "Members" },
  months: { te: "నెలలు", en: "Months" },
  started: { te: "ప్రారంభం", en: "Started" },
  ourStory: { te: "మా కథ", en: "Our Story" },

  // Footer
  footerText: { te: "పేషి ఆర్టిసన్స్ చిట్టి", en: "Peshi Artisans Chitti" },

  // Quick Links
  aboutUs: { te: "మా గురించి", en: "About Us" },
  contactUs: { te: "సంప్రదించండి", en: "Contact Us" },
  help: { te: "సహాయం", en: "Help" },
  privacy: { te: "గోప్యత", en: "Privacy" },
  terms: { te: "నిబంధనలు", en: "Terms" },
  security: { te: "భద్రత", en: "Security" },
  downloadApp: { te: "యాప్ డౌన్‌లోడ్", en: "Download App" },
  madeBy: { te: "తయారుచేసింది", en: "Made By" },
};
