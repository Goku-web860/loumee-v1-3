export const sourceLedger = [
  {
    title: "Imphal East District Horticulture & Soil Conservation",
    url: "https://imphaleast.nic.in/horticulture/",
    usedFor: "MIDH, PMKSY services, farmer support contacts",
    checked: "2026-05-27"
  },
  {
    title: "Senapati District Horticulture & Soil Conservation",
    url: "https://senapati.nic.in/horticulture-soil-conservation/",
    usedFor: "MIDH, PMKSY, PMFBY and Senapati office details",
    checked: "2026-05-27"
  },
  {
    title: "Manipur Horticulture & Soil Conservation Administrative Report 2025-26",
    url: "https://assembly.mn.gov.in/user/pages/files/administrative-reports/AA%20Report%20Horticulture%20%26%20Soil%20Conservation%202025%2026.pdf",
    usedFor: "state development fund, seed distribution, orchards, farm references",
    checked: "2026-05-27"
  },
  {
    title: "KVK Senapati vegetable sowing table for hilly area",
    url: "https://www.kvksenapati.org/assets/files/c82f67b69d1ae12c80529c065f40136f.pdf",
    usedFor: "hilly-area vegetable sowing months",
    checked: "2026-05-27"
  },
  {
    title: "TensorFlow Datasets PlantVillage catalog",
    url: "https://www.tensorflow.org/datasets/catalog/plant_village",
    usedFor: "model readiness notice and public disease-image dataset reference",
    checked: "2026-05-27"
  },
  {
    title: "Open-Meteo public weather API",
    url: "https://open-meteo.com/",
    usedFor: "live weather advisory when internet is available",
    checked: "2026-05-27"
  }
];

export const districts = [
  { name: "Imphal East", zone: "Valley", lat: 24.803, lon: 93.944 },
  { name: "Imphal West", zone: "Valley", lat: 24.782, lon: 93.885 },
  { name: "Thoubal", zone: "Valley", lat: 24.638, lon: 94.010 },
  { name: "Bishnupur", zone: "Valley", lat: 24.629, lon: 93.762 },
  { name: "Kakching", zone: "Valley", lat: 24.498, lon: 93.981 },
  { name: "Senapati", zone: "Hill", lat: 25.267, lon: 94.024 },
  { name: "Ukhrul", zone: "Hill", lat: 25.095, lon: 94.361 },
  { name: "Tamenglong", zone: "Hill", lat: 24.982, lon: 93.499 },
  { name: "Churachandpur", zone: "Hill", lat: 24.333, lon: 93.674 },
  { name: "Chandel", zone: "Hill", lat: 24.321, lon: 94.000 },
  { name: "Kangpokpi", zone: "Hill", lat: 24.975, lon: 93.989 },
  { name: "Jiribam", zone: "Valley", lat: 24.800, lon: 93.117 },
  { name: "Noney", zone: "Hill", lat: 24.851, lon: 93.656 },
  { name: "Pherzawl", zone: "Hill", lat: 24.267, lon: 93.188 },
  { name: "Tengnoupal", zone: "Hill", lat: 24.335, lon: 94.151 },
  { name: "Kamjong", zone: "Hill", lat: 24.858, lon: 94.493 }
];

export const cropCalendar = [
  {
    crop: "Chilli",
    cropMni: "মরোক",
    cropBn: "মরিচ",
    zones: ["Hill", "Valley"],
    months: [1, 2, 3, 4, 5, 7, 8],
    season: "Rabi nursery or pre-monsoon/kharif transplanting",
    notes: "Use nursery beds, avoid waterlogging, and check for leaf curl vector pressure."
  },
  {
    crop: "Tomato",
    cropMni: "খামেন আশিনবা",
    cropBn: "টমেটো",
    zones: ["Hill", "Valley"],
    months: [3, 4, 5, 9, 10],
    season: "Spring hills or rabi valley planting",
    notes: "Stake plants, keep foliage dry, and avoid fields with recent solanaceous crop disease."
  },
  {
    crop: "Cabbage",
    cropMni: "কবি",
    cropBn: "বাঁধাকপি",
    zones: ["Hill", "Valley"],
    months: [8, 9, 10, 11],
    season: "Cool-season nursery and transplanting",
    notes: "Needs steady moisture and well-drained soil; scout for black rot and caterpillars."
  },
  {
    crop: "Cauliflower",
    cropMni: "ফুল কবি",
    cropBn: "ফুলকপি",
    zones: ["Hill", "Valley"],
    months: [8, 9, 10, 11],
    season: "Cool-season crop",
    notes: "Match variety to season; buttoning can occur if seedlings are stressed."
  },
  {
    crop: "Radish",
    cropMni: "মূলা",
    cropBn: "মুলা",
    zones: ["Hill", "Valley"],
    months: [9, 10, 11, 12, 1, 2],
    season: "Rabi and cool months",
    notes: "Direct sow in loose beds; keep even moisture for smooth roots."
  },
  {
    crop: "Carrot",
    cropMni: "গাজর",
    cropBn: "গাজর",
    zones: ["Hill", "Valley"],
    months: [9, 10, 11, 12, 1],
    season: "Cool dry months",
    notes: "Requires fine seedbed and thinning; avoid fresh manure in root zone."
  },
  {
    crop: "Coriander",
    cropMni: "ফদিগোম",
    cropBn: "ধনিয়া",
    zones: ["Hill", "Valley"],
    months: [3, 4, 5, 6, 7, 8, 10, 11, 12, 1, 2],
    season: "Mild months; hills have wider window",
    notes: "Broadcast thinly, keep beds moist until germination."
  },
  {
    crop: "Okra",
    cropMni: "ভেনদি",
    cropBn: "ঢেঁড়স",
    zones: ["Valley"],
    months: [3, 4, 5, 6],
    season: "Warm pre-monsoon to kharif",
    notes: "Avoid low wet spots; monitor yellow vein mosaic symptoms."
  },
  {
    crop: "Cucumber",
    cropMni: "থাবাল",
    cropBn: "শসা",
    zones: ["Hill", "Valley"],
    months: [3, 4, 5, 6],
    season: "Warm season",
    notes: "Use raised beds before heavy rain; provide trellis where possible."
  },
  {
    crop: "Potato",
    cropMni: "আলু",
    cropBn: "আলু",
    zones: ["Hill", "Valley"],
    months: [10, 11, 12, 1, 2],
    season: "Rabi and hill seed-potato season",
    notes: "Use certified seed tubers where available; avoid fields with late blight history."
  }
];

export const diseaseRules = [
  {
    crop: "Tomato",
    disease: "Late blight",
    type: "Oomycete disease",
    symptoms: ["water-soaked spots", "brown lesions", "white growth", "rapid wilting", "fruit rot"],
    urgency: "High",
    action: "Remove infected debris, improve airflow, avoid overhead irrigation, and contact the local horticulture or KVK office for a registered fungicide schedule.",
    source: "PlantVillage class reference + public extension disease descriptions"
  },
  {
    crop: "Tomato",
    disease: "Early blight",
    type: "Fungal disease",
    symptoms: ["target rings", "lower leaves yellow", "brown spots", "defoliation"],
    urgency: "Medium",
    action: "Prune lower infected leaves, mulch to reduce soil splash, rotate away from tomato/potato/chilli crops, and verify spray advice locally.",
    source: "PlantVillage class reference + extension disease descriptions"
  },
  {
    crop: "Chilli",
    disease: "Leaf curl complex",
    type: "Virus/vector problem",
    symptoms: ["leaf curling", "stunted plant", "yellowing", "small leaves", "whitefly"],
    urgency: "High",
    action: "Rogue severely infected plants, manage whitefly vectors, remove weed hosts, and use resistant varieties when available.",
    source: "ICAR vegetable disease management references"
  },
  {
    crop: "Cabbage",
    disease: "Black rot",
    type: "Bacterial disease",
    symptoms: ["v-shaped yellow lesions", "black veins", "leaf edge yellow", "wilting"],
    urgency: "High",
    action: "Use clean seed/seedlings, avoid working wet plants, remove crop residue, and rotate with non-crucifer crops.",
    source: "ICAR vegetable disease management references"
  },
  {
    crop: "Cauliflower",
    disease: "Black rot",
    type: "Bacterial disease",
    symptoms: ["v-shaped yellow lesions", "black veins", "leaf edge yellow", "wilting"],
    urgency: "High",
    action: "Use clean nursery stock, keep tools clean, destroy infected crop residue, and avoid overhead watering.",
    source: "ICAR vegetable disease management references"
  },
  {
    crop: "Okra",
    disease: "Yellow vein mosaic",
    type: "Viral disease",
    symptoms: ["yellow veins", "mosaic pattern", "stunted plant", "small fruit", "whitefly"],
    urgency: "High",
    action: "Remove infected plants early, control whitefly, use tolerant varieties, and avoid staggered okra planting nearby.",
    source: "ICAR vegetable disease management references"
  },
  {
    crop: "Potato",
    disease: "Late blight",
    type: "Oomycete disease",
    symptoms: ["water-soaked spots", "brown lesions", "white growth", "tuber rot", "rapid wilting"],
    urgency: "High",
    action: "Destroy infected haulms safely, avoid overhead irrigation, improve drainage, and seek local advisory before fungicide use.",
    source: "PlantVillage class reference + extension disease descriptions"
  },
  {
    crop: "Cucumber",
    disease: "Downy mildew",
    type: "Oomycete disease",
    symptoms: ["angular yellow spots", "gray underside growth", "leaf drying", "humid weather"],
    urgency: "Medium",
    action: "Increase spacing, avoid leaf wetness, remove infected leaves, and confirm treatment through KVK or horticulture office.",
    source: "public extension disease descriptions"
  },
  {
    crop: "Brinjal",
    disease: "Bacterial wilt",
    type: "Bacterial disease",
    symptoms: ["sudden wilting", "green leaves wilt", "brown vascular tissue", "plant collapse"],
    urgency: "High",
    action: "Remove affected plants, rotate with non-solanaceous crops, improve drainage, and test soil history before replanting.",
    source: "public extension disease descriptions"
  }
];

export const schemes = [
  {
    name: "Mission for Integrated Development of Horticulture (MIDH)",
    department: "Department of Horticulture & Soil Conservation, Manipur / district offices",
    benefits: "Poly-house, shade net, UV film, rural market support, horticulture mechanisation, water harvesting, planting material, fruit and vegetable seeds, organic inputs and fertilisers where approved.",
    howToApply: "Visit the District Horticulture & Soil Conservation Office or local Horticulture Inspector. Carry Aadhaar or identity proof, land/lease details where applicable, bank account details, passport photo, farmer certificate if available, and crop/project proposal if applying for asset support.",
    where: "District Horticulture & Soil Conservation Office. Imphal East page lists helplines +91-9774231646 and +91-7629980172; Senapati office is at Old Mini Secretariat, 2nd Floor near ZEO office, Senapati-795106.",
    source: "Imphal East and Senapati district official pages"
  },
  {
    name: "Pradhan Mantri Krishi Sinchayi Yojana (PMKSY)",
    department: "Horticulture & Soil Conservation / Agriculture implementation offices",
    benefits: "Drip irrigation, sprinkler irrigation, pump set, and water harvesting structures, subject to current guidelines and district allocation.",
    howToApply: "Contact the district agriculture or horticulture office before purchase or installation. Ask for current subsidy component, approved vendors, inspection process, bank documents, land record requirement, and photographs/geotagging requirement.",
    where: "District Horticulture & Soil Conservation Office or Agriculture Office in the farmer's district.",
    source: "Imphal East and Senapati district official pages"
  },
  {
    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    department: "Agriculture / Horticulture and notified insurance channels",
    benefits: "Crop insurance for notified crops and seasons. Availability depends on state notification, cut-off dates, and crop list.",
    howToApply: "Check the current notified crop and cut-off date with the district agriculture office, bank, CSC, or PMFBY portal. Keep land/crop details, bank passbook, identity proof, and sowing declaration ready.",
    where: "District Agriculture Office, bank/CSC, or official PMFBY enrolment channel after state notification.",
    source: "Senapati district official page lists Crop Insurance scheme (PMFBY)"
  },
  {
    name: "Distribution of seeds as alternative means of livelihood",
    department: "Department of Horticulture & Soil Conservation, Manipur",
    benefits: "Seeds for farmers, including support linked to self-sufficiency, double cropping, affected farmers, and subsidised certified potato tuber seed as budgeted in 2025-26.",
    howToApply: "Ask the district horticulture office about current seed distribution notice, beneficiary list, farmer group route, village-level verification, required identity, and whether contribution/subsidy applies.",
    where: "District Horticulture & Soil Conservation Office or notified seed distribution camp.",
    source: "Manipur Horticulture & Soil Conservation Administrative Report 2025-26"
  },
  {
    name: "Establishment of orchards in hill areas",
    department: "Department of Horticulture & Soil Conservation, Manipur",
    benefits: "Model orchard support in hill areas, with state assistance and farmer contribution described in the 2025-26 report.",
    howToApply: "Approach the hill district horticulture office with land details, farmer/group identity, proposed orchard crop, and willingness for training and contribution. Confirm the latest beneficiary selection process.",
    where: "Hill district Horticulture & Soil Conservation Office.",
    source: "Manipur Horticulture & Soil Conservation Administrative Report 2025-26"
  }
];

export const translations = {
  en: {
    app: "Loumee.V1.3",
    language: "Language",
    dashboard: "Dashboard",
    diagnose: "Disease triage",
    advisory: "Climate advisory",
    schemes: "Gov schemes",
    voice: "Voice",
    sources: "Sources",
    location: "Location",
    crop: "Crop",
    symptoms: "Symptoms",
    notes: "Farmer notes",
    run: "Check",
    clear: "Clear",
    speak: "Voice command",
    listening: "Listening...",
    noFake: "No fake diagnosis: results are rule-based advisories from the local database, not a lab test.",
    modelNotice: "Image AI model is not installed. Photo upload is stored for farmer review only; the app will not invent a computer-vision result.",
    suitableNow: "Suitable vegetables now",
    weather: "Weather",
    benefits: "Benefits",
    how: "How to get benefit",
    where: "Where to go"
  },
  mni: {
    app: "লৌমী.V1.3",
    language: "লোন",
    dashboard: "মপুংফাবা",
    diagnose: "লাইনা খংদোকপা",
    advisory: "নোংচুপ মতমগী পাউতাক",
    schemes: "সরকারগী স্কীম",
    voice: "খোন্জেল",
    sources: "মফম",
    location: "মফম",
    crop: "লাই",
    symptoms: "লক্ষন",
    notes: "লৌমীগী নোট",
    run: "য়েংউ",
    clear: "মুত্থৎলু",
    speak: "খোন্জেল কমান্দ",
    listening: "তাংলি...",
    noFake: "অরানবা diagnosis তৌদে: মসিগী ফল rule-based advisory ওই, lab test নত্তে.",
    modelNotice: "Image AI model install তৌদ্রি. Photo farmer review খক্তগী; app অরানবা computer-vision result পীদে.",
    suitableNow: "হৌজিক থাবা য়াবা সবজি",
    weather: "নোংচুপ",
    benefits: "কান্নবা",
    how: "কান্নবা ফংনবা করম্না",
    where: "কদায়দা চৎকদগে"
  },
  mniMayek: {
    app: "ꯂꯧꯃꯤ.V1.3",
    language: "ꯂꯣꯟ",
    dashboard: "ꯃꯄꯨꯡꯐꯥꯕ",
    diagnose: "ꯂꯥꯏꯅ ꯈꯪꯗꯣꯛꯄ",
    advisory: "ꯅꯣꯡꯆꯨꯞ ꯃꯇꯝꯒꯤ ꯄꯥꯎꯇꯥꯛ",
    schemes: "ꯁꯔꯀꯥꯔꯒꯤ ꯁ꯭ꯀꯤꯝ",
    voice: "ꯈꯣꯟꯖꯦꯜ",
    sources: "ꯃꯐꯝ",
    location: "ꯃꯐꯝ",
    crop: "ꯂꯥꯏ",
    symptoms: "ꯂꯛꯁꯟ",
    notes: "ꯂꯧꯃꯤꯒꯤ ꯅꯣꯠ",
    run: "ꯌꯦꯡꯎ",
    clear: "ꯃꯨꯠꯊꯠꯂꯨ",
    speak: "ꯈꯣꯟꯖꯦꯜ ꯀꯃꯥꯟꯗ",
    listening: "ꯇꯥꯡꯂꯤ...",
    noFake: "ꯑꯔꯥꯟꯕ diagnosis ꯇꯧꯗꯦ: ꯃꯁꯤ rule-based advisory ꯑꯣꯏ, lab test ꯅꯠꯇꯦ.",
    modelNotice: "Image AI model install ꯇꯧꯗ꯭ꯔꯤ. Photo farmer review ꯈꯛꯇꯒꯤ; app ꯑꯔꯥꯟꯕ computer-vision result ꯄꯤꯗꯦ.",
    suitableNow: "ꯍꯧꯖꯤꯛ ꯊꯥꯕ ꯌꯥꯕ vegetable",
    weather: "ꯅꯣꯡꯆꯨꯞ",
    benefits: "ꯀꯥꯟꯅꯕ",
    how: "ꯀꯥꯟꯅꯕ ꯐꯪꯅꯕ ꯀꯔꯝꯅ",
    where: "ꯀꯗꯥꯏꯗ ꯆꯠꯀꯗꯒꯦ"
  },
  bn: {
    app: "লৌমী.V1.3",
    language: "ভাষা",
    dashboard: "ড্যাশবোর্ড",
    diagnose: "রোগ যাচাই",
    advisory: "জলবায়ু পরামর্শ",
    schemes: "সরকারি প্রকল্প",
    voice: "ভয়েস",
    sources: "উৎস",
    location: "স্থান",
    crop: "ফসল",
    symptoms: "লক্ষণ",
    notes: "কৃষকের নোট",
    run: "যাচাই",
    clear: "মুছুন",
    speak: "ভয়েস কমান্ড",
    listening: "শোনা হচ্ছে...",
    noFake: "ভুয়া রোগ নির্ণয় নয়: ফলাফল স্থানীয় ডাটাবেসভিত্তিক পরামর্শ, ল্যাব টেস্ট নয়।",
    modelNotice: "ইমেজ AI মডেল ইনস্টল নেই। ছবি শুধু কৃষকের পর্যালোচনার জন্য; অ্যাপ ভুয়া কম্পিউটার-ভিশন ফল দেবে না।",
    suitableNow: "এখন উপযুক্ত সবজি",
    weather: "আবহাওয়া",
    benefits: "সুবিধা",
    how: "কীভাবে সুবিধা পাবেন",
    where: "কোথায় যাবেন"
  }
};
