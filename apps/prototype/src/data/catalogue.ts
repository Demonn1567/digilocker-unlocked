import type { Bundle, CatalogueEntry } from "./types";

// Documents a student can fetch. Issuer names are public bodies; record formats are illustrative
// and must be confirmed against each issuer before any real build (see docs/DECISIONS.md D-11).
export const catalogue: CatalogueEntry[] = [
  {
    typeId: "class12",
    title: { en: "Class XII marksheet", hi: "कक्षा 12 की अंकतालिका" },
    category: "education",
    synonyms: ["12th", "class 12", "xii", "twelfth", "hsc", "intermediate", "inter", "2nd puc", "puc", "plus two", "+2", "senior secondary", "12वीं", "बारहवीं", "इंटर", "इंटरमीडिएट"],
    issuers: [
      { id: "kseab", name: "Karnataka School Examination and Assessment Board", short: "KSEAB (2nd PUC)", hint: { en: "Suggested because your address is in Karnataka", hi: "सुझाया गया क्योंकि आपका पता कर्नाटक का है" } },
      { id: "cbse", name: "Central Board of Secondary Education", short: "CBSE", hint: { en: "Your Class X came from CBSE", hi: "आपकी कक्षा 10 सीबीएसई से आई थी" } },
      { id: "bseb", name: "Bihar School Examination Board", short: "BSEB", hint: { en: "Intermediate (I.A./I.Sc./I.Com.)", hi: "इंटरमीडिएट (I.A./I.Sc./I.Com.)" } },
      { id: "cisce", name: "Council for the Indian School Certificate Examinations", short: "CISCE (ISC)", hint: { en: "ISC Class XII", hi: "आईएससी कक्षा 12" } },
    ],
    fields: [
      { key: "year", label: { en: "Year you passed", hi: "उत्तीर्ण होने का वर्ष" }, hint: { en: "Usually 2 years after Class X", hi: "आमतौर पर कक्षा 10 के 2 साल बाद" }, example: "2023", pattern: "^(19|20)\\d{2}$", inputMode: "numeric", maxLength: 4, error: { en: "Enter a 4-digit year, like 2023", hi: "4 अंकों का वर्ष डालें, जैसे 2023" } },
      { key: "roll", label: { en: "Register number", hi: "रजिस्टर नंबर" }, hint: { en: "6 digits, printed top-right of your marksheet", hi: "6 अंक, आपकी अंकतालिका के ऊपर दाईं ओर छपे" }, example: "604417", pattern: "^\\d{6}$", inputMode: "numeric", maxLength: 6, error: { en: "Register numbers have exactly 6 digits. You typed {n}.", hi: "रजिस्टर नंबर में ठीक 6 अंक होते हैं। आपने {n} डाले।" } },
    ],
  },
  {
    typeId: "class10",
    title: { en: "Class X marksheet", hi: "कक्षा 10 की अंकतालिका" },
    category: "education",
    synonyms: ["10th", "class 10", "x", "tenth", "matric", "matriculation", "ssc", "sslc", "secondary", "10वीं", "दसवीं", "मैट्रिक"],
    issuers: [
      { id: "cbse", name: "Central Board of Secondary Education", short: "CBSE", hint: { en: "Most common", hi: "सबसे आम" } },
      { id: "kseab", name: "Karnataka School Examination and Assessment Board", short: "KSEAB (SSLC)", hint: { en: "Karnataka state board", hi: "कर्नाटक राज्य बोर्ड" } },
    ],
    fields: [
      { key: "year", label: { en: "Year you passed", hi: "उत्तीर्ण होने का वर्ष" }, hint: { en: "4 digits", hi: "4 अंक" }, example: "2021", pattern: "^(19|20)\\d{2}$", inputMode: "numeric", maxLength: 4, error: { en: "Enter a 4-digit year, like 2021", hi: "4 अंकों का वर्ष डालें, जैसे 2021" } },
      { key: "roll", label: { en: "Roll number", hi: "रोल नंबर" }, hint: { en: "8 digits on your admit card", hi: "आपके एडमिट कार्ड पर 8 अंक" }, example: "21346608", pattern: "^\\d{8}$", inputMode: "numeric", maxLength: 8, error: { en: "Roll numbers have exactly 8 digits. You typed {n}.", hi: "रोल नंबर में ठीक 8 अंक होते हैं। आपने {n} डाले।" } },
    ],
  },
  {
    typeId: "degree",
    title: { en: "Degree certificate", hi: "डिग्री प्रमाणपत्र" },
    category: "education",
    synonyms: ["degree", "graduation", "provisional", "convocation", "डिग्री", "उपाधि"],
    issuers: [{ id: "tiet", name: "Thapar Institute of Engineering & Technology", short: "Thapar Institute", hint: { en: "Issued after convocation", hi: "दीक्षांत के बाद जारी" } }],
    fields: [],
  },
  {
    typeId: "income",
    title: { en: "Income certificate", hi: "आय प्रमाणपत्र" },
    category: "finance",
    synonyms: ["income", "scholarship", "ews", "आय", "इनकम"],
    issuers: [{ id: "ka-rev", name: "Revenue Department, Government of Karnataka", short: "Karnataka Revenue", hint: { en: "Needed for most scholarships", hi: "ज़्यादातर छात्रवृत्तियों के लिए ज़रूरी" } }],
    fields: [],
  },
  {
    typeId: "rc",
    title: { en: "Vehicle registration (RC)", hi: "वाहन पंजीकरण (आरसी)" },
    category: "vehicle",
    synonyms: ["rc", "registration", "bike papers", "car papers", "आरसी", "गाड़ी के कागज़"],
    issuers: [{ id: "ka-transport", name: "Transport Department, Government of Karnataka", short: "Karnataka Transport", hint: { en: "Uses your vehicle number", hi: "आपके वाहन नंबर से" } }],
    fields: [],
  },
];

// Words people actually type, mapped to documents already in a locker.
export const lockerSynonyms: Record<string, string[]> = {
  aadhaar: ["aadhar", "adhar", "aadhaar", "uid", "uidai", "id proof", "address proof", "आधार"],
  pan: ["pan", "pan card", "tax", "income tax", "पैन"],
  class10: ["10th", "class 10", "tenth", "matric", "ssc", "sslc", "x marksheet", "10वीं", "दसवीं", "मैट्रिक"],
  class12: ["12th", "class 12", "xii", "puc", "inter", "12वीं", "बारहवीं"],
  apaar: ["apaar", "apar", "abc", "abc id", "academic bank", "student id", "one nation one student", "अपार", "एबीसी"],
  semgrade: ["grade card", "result", "sgpa", "cgpa", "semester", "sem", "transcript", "ग्रेड", "सेमेस्टर"],
  dl: ["dl", "licence", "license", "driving", "डीएल", "लाइसेंस", "ड्राइविंग"],
  vaccine: ["vaccine", "vaccination", "covid", "cowin", "टीका", "टीकाकरण"],
  upload: ["upload", "uploaded", "scan", "pdf", "passport", "offer", "अपलोड"],
};

export const bundles: Bundle[] = [
  {
    id: "placement",
    name: { en: "Placement pack", hi: "प्लेसमेंट पैक" },
    description: { en: "What recruiters ask for in background verification", hi: "बैकग्राउंड वेरिफ़िकेशन में रिक्रूटर जो माँगते हैं" },
    typeIds: ["aadhaar", "pan", "class10", "class12", "semgrade"],
    suggestedPurpose: "Placement background verification",
    suggestedExpiry: "7d",
  },
  {
    id: "admission",
    name: { en: "Admission pack", hi: "प्रवेश पैक" },
    description: { en: "For college document verification", hi: "कॉलेज दस्तावेज़ सत्यापन के लिए" },
    typeIds: ["aadhaar", "class10", "class12", "apaar"],
    suggestedPurpose: "Admission verification",
    suggestedExpiry: "7d",
  },
  {
    id: "rental",
    name: { en: "Rental / PG pack", hi: "किराया / पीजी पैक" },
    description: { en: "Identity only, address hidden", hi: "सिर्फ़ पहचान, पता छिपा हुआ" },
    typeIds: ["aadhaar", "pan"],
    suggestedPurpose: "Rental agreement",
    suggestedExpiry: "24h",
  },
];

export const purposePresets: { en: string; hi: string }[] = [
  { en: "Placement background verification", hi: "प्लेसमेंट बैकग्राउंड वेरिफ़िकेशन" },
  { en: "Admission verification", hi: "प्रवेश सत्यापन" },
  { en: "Scholarship", hi: "छात्रवृत्ति" },
  { en: "Internship onboarding", hi: "इंटर्नशिप जॉइनिंग" },
  { en: "Rental agreement", hi: "किराया अनुबंध" },
];
