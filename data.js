/**
 * MedCentral — Structured Medicine Data Source
 * ─────────────────────────────────────────────
 * Single source of truth for all medicine entries.
 * Each item exposes: id, name, genericName, category,
 * img, primaryUse, composition, uses[], sideEffects[],
 * dosage, and warning.
 */

const medicinesData = [
  {
    id: 1,
    name: "Paracetamol",
    genericName: "Acetaminophen 500mg",
    category: "otc",
    img: "images/paracetamol.png",
    primaryUse: "Pain Reliever & Fever Reducer",
    composition: "Acetaminophen 500mg per tablet. Inactive ingredients: maize starch, povidone K30, stearic acid, pregelatinized starch.",
    uses: [
      "Headache and migraine relief",
      "Fever reduction and flu symptoms",
      "Muscle aches and back pain",
      "Toothache and dental pain",
      "Post-vaccination fever management",
      "Arthritis-related mild pain"
    ],
    sideEffects: [
      { name: "Nausea",                  severe: false },
      { name: "Liver damage (overdose)", severe: true  },
      { name: "Skin rash",               severe: false },
      { name: "Severe allergic reaction",severe: true  }
    ],
    dosage: "Adults: 500mg–1000mg every 4–6 hours. Max 4000mg/day. Children >12: 500mg every 6 hrs. Take with water. Available OTC without prescription.",
    warning: "Do NOT exceed 4g/day. Avoid alcohol — increases liver damage risk. Overdose can cause acute liver failure. Keep out of reach of children. Consult doctor if pain persists beyond 3 days."
  },
  {
    id: 2,
    name: "Ibuprofen",
    genericName: "Ibuprofen USP 400mg",
    category: "otc",
    img: "images/ibuprofen.png",
    primaryUse: "Anti-inflammatory & Pain Relief",
    composition: "Ibuprofen 400mg per tablet. Inactive: croscarmellose sodium, hypromellose, magnesium stearate, microcrystalline cellulose.",
    uses: [
      "Mild to moderate pain relief",
      "Arthritis and joint inflammation",
      "Menstrual cramps (dysmenorrhea)",
      "Fever reduction in adults",
      "Dental and headache pain",
      "Sports injury and sprain pain"
    ],
    sideEffects: [
      { name: "GI upset / stomach pain", severe: false },
      { name: "GI bleeding",             severe: true  },
      { name: "Dizziness",               severe: false },
      { name: "Kidney impairment",       severe: true  },
      { name: "Heartburn",               severe: false }
    ],
    dosage: "Adults: 200–400mg every 4–6 hours. Max 1200mg/day OTC. Take with food or milk to reduce stomach upset. Not for children under 6.",
    warning: "Avoid with kidney disease, heart failure, or peptic ulcer. Risk of serious cardiovascular events with long-term use. NOT recommended in the last trimester of pregnancy."
  },
  {
    id: 3,
    name: "Aspirin",
    genericName: "Acetylsalicylic Acid 75mg",
    category: "otc",
    img: "images/aspirin.png",
    primaryUse: "Pain Relief & Blood Thinner",
    composition: "Acetylsalicylic acid 75mg/325mg per tablet. Inactive: corn starch, hypromellose, powdered cellulose, triacetin.",
    uses: [
      "Mild to moderate pain relief",
      "Fever reduction",
      "Heart attack prevention (low dose)",
      "Ischemic stroke prevention",
      "Anti-inflammatory treatment",
      "Blood clot prevention (antiplatelet)"
    ],
    sideEffects: [
      { name: "GI bleeding",               severe: true  },
      { name: "Tinnitus (ringing ears)",   severe: false },
      { name: "Stomach upset",             severe: false },
      { name: "Reye's syndrome (children)",severe: true  }
    ],
    dosage: "Pain/Fever: 325–650mg every 4 hrs. Max 4000mg/day. Heart protection: 75–100mg once daily with food. Do not crush enteric-coated tablets.",
    warning: "Do NOT give to children/teenagers with viral illness — risk of fatal Reye's syndrome. Increases bleeding risk. Avoid in last trimester of pregnancy. Stop 1 week before any surgical procedure."
  },
  {
    id: 4,
    name: "Cetirizine",
    genericName: "Cetirizine HCl 10mg",
    category: "otc",
    img: "images/cetirizine.png",
    primaryUse: "Allergy & Antihistamine",
    composition: "Cetirizine Hydrochloride 10mg per tablet. Inactive: lactose monohydrate, maize starch, povidone, magnesium stearate.",
    uses: [
      "Seasonal allergic rhinitis (hay fever)",
      "Perennial allergic rhinitis",
      "Allergic conjunctivitis (itchy eyes)",
      "Chronic idiopathic urticaria (hives)",
      "Skin allergy and itching relief"
    ],
    sideEffects: [
      { name: "Drowsiness",            severe: false },
      { name: "Dry mouth",             severe: false },
      { name: "Fatigue",               severe: false },
      { name: "Severe allergic reaction", severe: true }
    ],
    dosage: "Adults & Children >6 yrs: 10mg once daily. Children 2–6 yrs: 2.5mg twice daily. Best taken in the evening if drowsiness occurs. With or without food.",
    warning: "May cause drowsiness — avoid driving or operating machinery if affected. Use caution with alcohol. Reduce dose in kidney impairment. Not recommended for children under 2."
  },
  {
    id: 5,
    name: "Loratadine",
    genericName: "Loratadine 10mg",
    category: "otc",
    img: "images/loratadine.png",
    primaryUse: "Non-Drowsy Allergy Relief",
    composition: "Loratadine 10mg per tablet. Inactive: corn starch, lactose monohydrate, magnesium stearate, sodium lauryl sulfate.",
    uses: [
      "Hay fever and seasonal allergies",
      "Runny nose and sneezing",
      "Itchy, watery eyes",
      "Skin rash and chronic hives",
      "Pet dander and dust mite allergies"
    ],
    sideEffects: [
      { name: "Headache",              severe: false },
      { name: "Dry mouth",             severe: false },
      { name: "Fatigue (rare)",        severe: false },
      { name: "Allergic reaction (rare)", severe: true }
    ],
    dosage: "Adults & Children >6 yrs: 10mg once daily. Non-drowsy formula — suitable for daytime use. Take with or without food. Do not exceed 1 tablet per day.",
    warning: "Generally non-sedating but may cause drowsiness in some individuals. Use caution in severe liver disease. Consult a doctor before use during pregnancy or breastfeeding."
  },
  {
    id: 6,
    name: "Omeprazole",
    genericName: "Omeprazole 20mg",
    category: "otc",
    img: "images/omeprazole.png",
    primaryUse: "Acid Reflux & Heartburn Relief",
    composition: "Omeprazole 20mg delayed-release capsules. Enteric-coated granules with microcrystalline cellulose, crospovidone, hydroxypropyl methylcellulose.",
    uses: [
      "Gastroesophageal reflux disease (GERD)",
      "Frequent heartburn and acid indigestion",
      "Stomach and duodenal ulcers",
      "H. pylori eradication (with antibiotics)",
      "Prevention of NSAID-induced gastric ulcers"
    ],
    sideEffects: [
      { name: "Headache",          severe: false },
      { name: "C. diff infection", severe: true  },
      { name: "Nausea",            severe: false },
      { name: "Hypomagnesemia",    severe: true  },
      { name: "B12 deficiency",    severe: false }
    ],
    dosage: "Adults: 20mg once daily 30–60 minutes before first meal. Do NOT crush or chew delayed-release capsules. Typical course: 4–8 weeks.",
    warning: "Long-term use (>1 year) may cause low magnesium levels and increased bone fracture risk. May mask symptoms of gastric cancer — rule out malignancy first. Avoid concurrent use with clopidogrel."
  },
  {
    id: 7,
    name: "Antacid Tablets",
    genericName: "Calcium Carbonate 500mg",
    category: "otc",
    img: "images/antacid.png",
    primaryUse: "Indigestion & Heartburn Relief",
    composition: "Calcium Carbonate 500mg per chewable tablet. Inactive: sucrose, talc, starch, magnesium stearate, natural mint flavoring.",
    uses: [
      "Heartburn and acid indigestion",
      "Stomach upset and bloating",
      "Sour stomach and gas relief",
      "Calcium supplementation",
      "Pregnancy-related heartburn"
    ],
    sideEffects: [
      { name: "Constipation",           severe: false },
      { name: "Belching / gas",         severe: false },
      { name: "Hypercalcemia (overdose)", severe: true }
    ],
    dosage: "Adults: Chew 2–4 tablets as needed after meals and at bedtime. Maximum 12 tablets per day. Do not use for more than 2 weeks without consulting a doctor.",
    warning: "Do not take simultaneously with certain antibiotics — may reduce their absorption. Excessive use can cause high calcium levels (hypercalcemia). Consult a doctor if symptoms persist beyond 2 weeks."
  },
  {
    id: 8,
    name: "Cough Syrup",
    genericName: "Dextromethorphan HBr 15mg/5ml",
    category: "otc",
    img: "images/cough_syrup.png",
    primaryUse: "Cough Suppressant",
    composition: "Dextromethorphan Hydrobromide 15mg per 5ml. Inactive: glycerin, sucrose, cherry flavoring, citric acid, sodium citrate, purified water.",
    uses: [
      "Dry, non-productive cough suppression",
      "Cold and flu cough relief",
      "Cough from upper respiratory infections",
      "Post-nasal drip cough",
      "Nighttime cough for better sleep"
    ],
    sideEffects: [
      { name: "Drowsiness",        severe: false },
      { name: "Dizziness",         severe: false },
      { name: "Nausea",            severe: false },
      { name: "Abuse potential",   severe: true  },
      { name: "Allergic reaction", severe: true  }
    ],
    dosage: "Adults: 10–20ml (15–30mg) every 4–6 hours as needed. Children 6–12 yrs: 5–10ml every 4–6 hours. Do not exceed 6 doses in 24 hours. Shake well before use.",
    warning: "Do NOT use with MAO inhibitors — risk of serotonin syndrome. Not recommended for children under 6. High-dose abuse potential — use only as directed. Consult a doctor if cough persists beyond 7 days."
  },
  {
    id: 9,
    name: "Antiseptic Cream",
    genericName: "Chlorhexidine Gluconate 0.5%",
    category: "otc",
    img: "images/antiseptic.png",
    primaryUse: "Wound Care & Skin Antiseptic",
    composition: "Chlorhexidine Gluconate 0.5% w/w in cream base. Also contains cetyl alcohol, white soft paraffin, polysorbate 60, and purified water.",
    uses: [
      "Minor cuts and wound disinfection",
      "Prevention of skin infection",
      "First aid for burns and abrasions",
      "Insect bites and sting treatment",
      "Post-surgical wound care support"
    ],
    sideEffects: [
      { name: "Mild skin irritation",       severe: false },
      { name: "Redness at site",            severe: false },
      { name: "Allergic contact dermatitis",severe: true  },
      { name: "Staining (fabric/skin)",     severe: false }
    ],
    dosage: "Apply a thin layer to the cleaned affected area 2–3 times daily. For external use only. Do not bandage tightly after application. Clean wound thoroughly before each application.",
    warning: "For EXTERNAL USE ONLY. Do not apply to deep puncture wounds, animal bites, or serious burns. Keep away from eyes and ears — may cause serious damage. Discontinue if severe irritation or rash develops."
  },
  {
    id: 10,
    name: "Vitamin C",
    genericName: "Ascorbic Acid 1000mg",
    category: "vitamins",
    img: "images/vitamin_c.png",
    primaryUse: "Immune Support & Antioxidant",
    composition: "Ascorbic Acid (Vitamin C) 1000mg per effervescent tablet. Sweeteners: sodium saccharin, acesulfame K. Orange flavoring, citric acid, sodium bicarbonate.",
    uses: [
      "Immune system strengthening",
      "Antioxidant free-radical protection",
      "Collagen synthesis and skin health",
      "Enhanced iron absorption from food",
      "Common cold prevention and symptom reduction",
      "Post-exercise recovery support"
    ],
    sideEffects: [
      { name: "GI upset at high dose",         severe: false },
      { name: "Kidney stones (very high dose)", severe: true  },
      { name: "Diarrhea",                       severe: false },
      { name: "Nausea",                         severe: false }
    ],
    dosage: "Adults: Dissolve 1 tablet in 200ml water once daily. Take in the morning. Do not exceed 2000mg/day from all sources without medical advice.",
    warning: "Doses above 2000mg/day may cause GI distress and increase kidney stone risk, especially in those with a history of oxalate stones. Use caution in iron overload conditions (hemochromatosis)."
  },
  {
    id: 11,
    name: "Vitamin D3",
    genericName: "Cholecalciferol 1000 IU",
    category: "vitamins",
    img: "images/vitamin_d3.png",
    primaryUse: "Bone Health & Immune Support",
    composition: "Cholecalciferol (Vitamin D3) 1000 IU (25mcg) per softgel capsule. Carrier oil: soybean oil. Capsule shell: gelatin, glycerin.",
    uses: [
      "Vitamin D deficiency prevention and treatment",
      "Bone and teeth mineralization (with calcium)",
      "Immune system modulation",
      "Mood regulation and seasonal depression",
      "Muscle strength and fall prevention"
    ],
    sideEffects: [
      { name: "Vitamin D toxicity (overdose)", severe: true  },
      { name: "Hypercalcemia",                 severe: true  },
      { name: "Nausea (high dose)",             severe: false },
      { name: "Weakness and fatigue",           severe: false }
    ],
    dosage: "Adults: 1000–2000 IU daily with a fatty meal for optimal absorption. For deficiency: up to 4000 IU/day as directed by physician. Monitor serum 25(OH)D levels every 3–6 months.",
    warning: "Do NOT exceed 4000 IU/day without medical supervision. Vitamin D toxicity causes dangerous hypercalcemia and organ damage. Patients with granulomatous diseases (sarcoidosis) must consult a doctor first."
  },
  {
    id: 12,
    name: "Omega-3 Fish Oil",
    genericName: "EPA 180mg / DHA 120mg",
    category: "vitamins",
    img: "images/omega3.png",
    primaryUse: "Heart & Brain Health",
    composition: "Fish oil concentrate 1000mg providing EPA (eicosapentaenoic acid) 180mg and DHA (docosahexaenoic acid) 120mg. Capsule: gelatin, glycerin.",
    uses: [
      "Cardiovascular health and heart protection",
      "Brain development and cognitive function",
      "Reducing elevated triglyceride levels",
      "Systemic anti-inflammatory support",
      "Joint health and rheumatoid arthritis",
      "Dry eye syndrome and eye health"
    ],
    sideEffects: [
      { name: "Fishy aftertaste / breath",  severe: false },
      { name: "Bleeding risk (high dose)",  severe: true  },
      { name: "GI upset and loose stools",  severe: false },
      { name: "Belching",                   severe: false }
    ],
    dosage: "Adults: 1–3 softgels daily with meals. For high triglycerides: up to 4g/day under medical supervision. Refrigerate after opening. Freeze capsules to reduce fishy aftertaste.",
    warning: "High doses (>3g/day) significantly increase bleeding risk — exercise caution if on blood thinners (warfarin, aspirin). Always inform your surgeon before any procedure. Use pharmaceutical-grade products for quality assurance."
  },
  {
    id: 13,
    name: "Zinc Supplement",
    genericName: "Zinc Gluconate 50mg",
    category: "vitamins",
    img: "images/zinc.png",
    primaryUse: "Immune System & Wound Healing",
    composition: "Zinc (as Zinc Gluconate) 50mg elemental zinc per tablet. Inactive: microcrystalline cellulose, stearic acid, colloidal silicon dioxide.",
    uses: [
      "Immune system defense enhancement",
      "Wound and tissue healing acceleration",
      "Zinc deficiency treatment",
      "Common cold duration reduction",
      "Acne and skin health management",
      "Age-related macular degeneration support"
    ],
    sideEffects: [
      { name: "Nausea on empty stomach",      severe: false },
      { name: "Copper deficiency (long-term)", severe: true  },
      { name: "Metallic taste",               severe: false },
      { name: "Stomach cramps",               severe: false }
    ],
    dosage: "Adults: 25–50mg daily with food to prevent nausea. Long-term: do not exceed 40mg/day from all sources. Cold treatment: 13–23mg zinc lozenge every 2 hours at first sign of cold.",
    warning: "Long-term doses >40mg/day can deplete copper, causing anemia and neurological damage. Do not take simultaneously with tetracycline or quinolone antibiotics — space doses by at least 2 hours."
  },
  {
    id: 14,
    name: "Multivitamin",
    genericName: "Multi-Mineral & Vitamin Complex",
    category: "vitamins",
    img: "images/multivitamin.png",
    primaryUse: "Daily Nutritional Support",
    composition: "Comprehensive blend: Vitamins A 800µg, C 80mg, D3 5µg, E 12mg, K 75µg, B1 1.1mg, B2 1.4mg, B3 16mg, B6 1.4mg, B12 2.5µg, Folic Acid 200µg, Biotin 50µg, Pantothenic Acid 6mg. Minerals: Zinc 10mg, Selenium 55µg, Chromium 40µg.",
    uses: [
      "Filling daily nutritional gaps",
      "Energy metabolism and vitality",
      "Immune system maintenance",
      "Antioxidant cellular protection",
      "Bone, muscle and joint support",
      "Cognitive function and nerve health"
    ],
    sideEffects: [
      { name: "Nausea (on empty stomach)",     severe: false },
      { name: "Yellow urine (riboflavin)",      severe: false },
      { name: "Constipation (iron content)",   severe: false },
      { name: "Vitamin A/D toxicity (excess)", severe: true  }
    ],
    dosage: "Adults: 1 tablet daily with food (preferably breakfast). Swallow whole with a full glass of water. Do not take more than 1 tablet per day.",
    warning: "Contains iron — accidental overdose in children can be FATAL. Keep tightly closed out of reach of children. Fat-soluble vitamins (A, D, E, K) accumulate in the body — do not double dose. May interact with certain prescription medications."
  },
  {
    id: 15,
    name: "Calcium + Vit D",
    genericName: "Calcium Carbonate + Cholecalciferol",
    category: "vitamins",
    img: "images/calcium.png",
    primaryUse: "Bone Strength & Calcium Supplement",
    composition: "Calcium Carbonate 1250mg (providing elemental Calcium 500mg) + Vitamin D3 (Cholecalciferol) 400 IU per film-coated tablet.",
    uses: [
      "Calcium and Vitamin D deficiency treatment",
      "Osteoporosis prevention and management",
      "Bone and teeth strengthening",
      "Post-menopausal bone health maintenance",
      "Fracture risk reduction in elderly",
      "Support during pregnancy and breastfeeding"
    ],
    sideEffects: [
      { name: "Constipation",              severe: false },
      { name: "Gas and bloating",          severe: false },
      { name: "Hypercalcemia (overdose)",  severe: true  },
      { name: "Kidney stones (high dose)", severe: true  }
    ],
    dosage: "Adults: 1–2 tablets daily with meals. Take with food for best calcium absorption. If taking >500mg elemental calcium, split into separate doses. Drink plenty of water throughout the day.",
    warning: "Do NOT exceed 2500mg of elemental calcium per day from all dietary and supplement sources combined. Excessive long-term calcium increases kidney stone risk. Calcium may reduce absorption of thyroid medications — space by 4 hours."
  },
  {
    id: 16,
    name: "Vitamin B Complex",
    genericName: "B1+B2+B3+B5+B6+B12+Biotin+Folic Acid",
    category: "vitamins",
    img: "images/bcomplex.png",
    primaryUse: "Energy & Nerve Health",
    composition: "Thiamine B1 100mg, Riboflavin B2 20mg, Niacin B3 100mg, Pantothenic Acid B5 50mg, Pyridoxine B6 50mg, Cyanocobalamin B12 100mcg, Folic Acid 400mcg, Biotin 300mcg per tablet.",
    uses: [
      "Energy metabolism and fatigue reduction",
      "Nerve function and repair",
      "Red blood cell production support",
      "Skin, hair and nail health",
      "Homocysteine level management",
      "B-vitamin deficiency treatment"
    ],
    sideEffects: [
      { name: "Bright yellow urine (normal)", severe: false },
      { name: "Skin flushing (niacin)",       severe: false },
      { name: "Mild nausea",                  severe: false },
      { name: "Peripheral neuropathy (B6 excess)", severe: true }
    ],
    dosage: "Adults: 1 tablet daily with food, preferably in the morning for best daytime energy support. Water-soluble vitamins — excess is excreted in urine. No specific timing requirements.",
    warning: "High-dose Vitamin B6 (>200mg/day long-term) can cause irreversible peripheral neuropathy (nerve damage). High-dose Niacin may cause significant skin flushing. Consult a doctor if on levodopa therapy — B6 can reduce its effectiveness."
  }
];
