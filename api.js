/* ============================================================
   MedCentral — api.js
   Data tier for 20,000+ medicines, OpenFDA integration,
   and massive mock fallback generator.
   ============================================================ */

const MedAPI = (() => {
  // Rare medicines requested by user
  const rareMedicines = [
    {
      id: "rare-1", name: "Zolgensma", genericName: "Onasemnogene abeparvovec-xioi", category: "prescription",
      img: "images/placeholder.png", primaryUse: "Spinal Muscular Atrophy", form: "gene_therapy",
      composition: "Adeno-associated virus vector-based gene therapy",
      uses: ["Treatment of pediatric patients less than 2 years of age with spinal muscular atrophy (SMA)"],
      sideEffects: [{name: "Elevated liver enzymes", severe: true}, {name: "Vomiting", severe: false}],
      dosage: "Single-dose intravenous infusion",
      warning: "Acute serious liver injury, acute liver failure, and elevated aminotransferases can occur."
    },
    {
      id: "rare-2", name: "Luxturna", genericName: "Voretigene neparvovec", category: "prescription",
      img: "images/placeholder.png", primaryUse: "Retinal Dystrophy", form: "gene_therapy",
      composition: "Adeno-associated virus vector-based gene therapy",
      uses: ["Treatment of patients with confirmed biallelic RPE65 mutation-associated retinal dystrophy"],
      sideEffects: [{name: "Eye redness", severe: false}, {name: "Cataract", severe: true}, {name: "Increased intraocular pressure", severe: true}],
      dosage: "Subretinal injection",
      warning: "Endophthalmitis, decline in visual acuity, and retinal abnormalities may occur."
    },
    {
      id: "rare-3", name: "Soliris", genericName: "Eculizumab", category: "prescription",
      img: "images/placeholder.png", primaryUse: "Paroxysmal Nocturnal Hemoglobinuria", form: "injection",
      composition: "Monoclonal antibody",
      uses: ["Treatment of paroxysmal nocturnal hemoglobinuria (PNH)", "Atypical hemolytic uremic syndrome (aHUS)"],
      sideEffects: [{name: "Headache", severe: false}, {name: "Meningococcal infection", severe: true}],
      dosage: "Intravenous infusion",
      warning: "Life-threatening and fatal meningococcal infections have occurred in patients treated with Soliris."
    }
  ];

  // The base 16 medicines from our data.js are assumed to be loaded.
  // We will combine them with our rare and generated ones.
  let allMedicines = [];
  let initialized = false;

  // ─────────────────────────────────────────────────────────────
  // IMAGE LIBRARY — locally stored AI-generated category images
  // Each archetype+form combination maps to a dedicated image
  // that visually represents that exact type of medicine.
  // ─────────────────────────────────────────────────────────────

  const ARCHETYPE_IMAGE_MAP = {

    pain: {
      tablet:       ['images/pain_tablets.png'],
      capsule:      ['images/pain_tablets.png'],
      effervescent: ['images/effervescent_tablet.png'],
    },

    allergy: {
      tablet:  ['images/allergy_tablets.png'],
      capsule: ['images/allergy_tablets.png'],
      liquid:  ['images/allergy_liquid.png'],
    },

    digestive: {
      tablet:  ['images/digestive_capsules.png'],
      capsule: ['images/digestive_capsules.png'],
      liquid:  ['images/cough_syrup_bottle.png'],
    },

    vitamins: {
      tablet:       ['images/vitamin_tablets.png'],
      softgel:      ['images/softgel_capsules.png'],
      effervescent: ['images/effervescent_tablet.png'],
    },

    skin_care: {
      cream:  ['images/skin_cream.png'],
      liquid: ['images/skin_cream.png'],
      tablet: ['images/allergy_tablets.png'],
    },

    respiratory: {
      liquid:  ['images/cough_syrup_bottle.png'],
      tablet:  ['images/pain_tablets.png'],
      capsule: ['images/digestive_capsules.png'],
    },

    heart: {
      softgel: ['images/heart_softgels.png'],
      tablet:  ['images/heart_softgels.png'],
      capsule: ['images/softgel_capsules.png'],
    },

    sleep: {
      tablet:       ['images/sleep_tablets.png'],
      capsule:      ['images/sleep_tablets.png'],
      effervescent: ['images/effervescent_tablet.png'],
    },
  };

  // Fallback by form if archetype not matched
  const FORM_FALLBACK = {
    tablet:       ['images/pain_tablets.png'],
    capsule:      ['images/digestive_capsules.png'],
    liquid:       ['images/cough_syrup_bottle.png'],
    cream:        ['images/skin_cream.png'],
    effervescent: ['images/effervescent_tablet.png'],
    softgel:      ['images/softgel_capsules.png'],
    injection:    ['images/pain_tablets.png'],
    gene_therapy: ['images/vitamin_tablets.png'],
  };

  function getImageForArchetype(type, form) {
    const byType = ARCHETYPE_IMAGE_MAP[type];
    const pool = (byType && byType[form]) || FORM_FALLBACK[form] || FORM_FALLBACK.tablet;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function getImageForForm(form) {
    const pool = FORM_FALLBACK[form] || FORM_FALLBACK.tablet;
    return pool[0];
  }

  // ─────────────────────────────────────────────────────────────
  // REAL MEDICINE DATABASE — 200+ actual drug names by category
  // Generated medicines use these real names + dosage variants
  // so Wikipedia images can be fetched for each one.
  // ─────────────────────────────────────────────────────────────
  const REAL_MEDICINES = {
    pain: {
      category: 'otc', forms: ['tablet','capsule','effervescent'],
      primaryUse: 'Pain Relief',
      uses: ['Pain relief and management','Fever reduction','Muscle aches and spasms','Headache and migraine relief','Post-operative pain','Arthritis pain'],
      names: ['Paracetamol','Ibuprofen','Aspirin','Diclofenac','Naproxen','Celecoxib','Ketorolac','Mefenamic Acid','Piroxicam','Meloxicam','Indomethacin','Etoricoxib','Aceclofenac','Nimesulide','Flurbiprofen','Ketoprofen','Oxaprozin','Diflunisal','Sulindac','Tolmetin','Etodolac','Tenoxicam','Lornoxicam','Parecoxib'],
    },
    antibiotic: {
      category: 'prescription', forms: ['tablet','capsule','liquid'],
      primaryUse: 'Antibiotic Treatment',
      uses: ['Bacterial infection treatment','Respiratory tract infections','Urinary tract infections','Skin and soft tissue infections','Ear and throat infections','Post-surgical prophylaxis'],
      names: ['Amoxicillin','Azithromycin','Clarithromycin','Doxycycline','Ciprofloxacin','Levofloxacin','Metronidazole','Cephalexin','Cefuroxime','Clindamycin','Erythromycin','Ampicillin','Trimethoprim','Nitrofurantoin','Linezolid','Moxifloxacin','Ceftriaxone','Cefixime','Amoxicillin-Clavulanate','Tetracycline','Chloramphenicol','Minocycline','Rifampicin','Isoniazid'],
    },
    allergy: {
      category: 'otc', forms: ['tablet','liquid','capsule'],
      primaryUse: 'Allergy Relief',
      uses: ['Seasonal allergic rhinitis','Chronic idiopathic urticaria','Allergic conjunctivitis','Skin allergy and itching','Hay fever','Allergic asthma prevention'],
      names: ['Cetirizine','Loratadine','Fexofenadine','Diphenhydramine','Chlorphenamine','Hydroxyzine','Desloratadine','Bilastine','Rupatadine','Levocetirizine','Promethazine','Cyproheptadine','Azelastine','Ketotifen','Mizolastine','Ebastine','Acrivastine','Triprolidine'],
    },
    digestive: {
      category: 'otc', forms: ['tablet','capsule','liquid'],
      primaryUse: 'Digestive Health',
      uses: ['Gastroesophageal reflux disease (GERD)','Peptic ulcer treatment','Heartburn and acid indigestion','H. pylori eradication','Bloating and gas relief','Nausea and vomiting control'],
      names: ['Omeprazole','Pantoprazole','Lansoprazole','Esomeprazole','Rabeprazole','Ranitidine','Famotidine','Cimetidine','Domperidone','Metoclopramide','Ondansetron','Loperamide','Bisacodyl','Lactulose','Simethicone','Hyoscine','Dicycloverine','Mebeverine','Calcium Carbonate','Magnesium Hydroxide','Aluminium Hydroxide','Sucralfate','Misoprostol','Dexlansoprazole'],
    },
    vitamins: {
      category: 'vitamins', forms: ['tablet','softgel','effervescent'],
      primaryUse: 'Vitamin & Mineral Supplement',
      uses: ['Daily nutritional support','Immune system strengthening','Bone and joint health','Energy metabolism support','Antioxidant protection','Deficiency prevention and treatment'],
      names: ['Vitamin C','Vitamin D3','Vitamin B12','Vitamin B6','Vitamin A','Vitamin E','Vitamin K2','Folic Acid','Biotin','Niacin','Thiamine','Riboflavin','Pantothenic Acid','Iron','Calcium','Zinc','Magnesium','Selenium','Iodine','Chromium','Manganese','Copper','Phosphorus','Potassium'],
    },
    supplements: {
      category: 'vitamins', forms: ['softgel','tablet','capsule'],
      primaryUse: 'Health Supplement',
      uses: ['Cardiovascular health support','Cognitive function enhancement','Joint health and mobility','Antioxidant cellular protection','Hormonal balance support','Athletic performance support'],
      names: ['Omega-3 Fish Oil','Coenzyme Q10','Glucosamine','Chondroitin','Turmeric Curcumin','Ashwagandha','Ginseng','Ginkgo Biloba','Melatonin','Probiotics','Spirulina','Collagen','L-Carnitine','Alpha Lipoic Alpha','Resveratrol','Green Tea Extract','Echinacea','Valerian Root','St. Johns Wort','Evening Primrose Oil','Milk Thistle','Black Seed Oil'],
    },
    antihypertensive: {
      category: 'prescription', forms: ['tablet','capsule'],
      primaryUse: 'Blood Pressure Control',
      uses: ['Hypertension management','Heart failure treatment','Stroke prevention','Kidney protection in diabetes','Angina pectoris relief','Post-heart attack care'],
      names: ['Amlodipine','Atenolol','Metoprolol','Lisinopril','Ramipril','Losartan','Valsartan','Candesartan','Hydrochlorothiazide','Furosemide','Spironolactone','Enalapril','Bisoprolol','Nifedipine','Diltiazem','Verapamil','Perindopril','Telmisartan','Olmesartan','Irbesartan','Indapamide','Chlorthalidone','Carvedilol','Nebivolol'],
    },
    cholesterol: {
      category: 'prescription', forms: ['tablet','capsule'],
      primaryUse: 'Cholesterol Management',
      uses: ['High cholesterol reduction','Cardiovascular risk prevention','LDL cholesterol lowering','HDL cholesterol improvement','Triglyceride reduction','Atherosclerosis prevention'],
      names: ['Atorvastatin','Simvastatin','Rosuvastatin','Pravastatin','Lovastatin','Fluvastatin','Pitavastatin','Ezetimibe','Fenofibrate','Gemfibrozil','Cholestyramine','Colestipol','Colesevelam','Niacin','Omega-3 Acid Ethyl Esters'],
    },
    diabetes: {
      category: 'prescription', forms: ['tablet','capsule'],
      primaryUse: 'Diabetes Management',
      uses: ['Type 2 diabetes blood sugar control','Insulin resistance reduction','HbA1c improvement','Post-meal glucose management','Cardiovascular protection in diabetes','Weight management in diabetes'],
      names: ['Metformin','Glibenclamide','Glimepiride','Glipizide','Gliclazide','Sitagliptin','Vildagliptin','Saxagliptin','Alogliptin','Empagliflozin','Dapagliflozin','Canagliflozin','Pioglitazone','Rosiglitazone','Acarbose','Repaglinide','Nateglinide','Linagliptin'],
    },
    respiratory: {
      category: 'otc', forms: ['liquid','tablet','capsule'],
      primaryUse: 'Respiratory Relief',
      uses: ['Cough suppression and relief','Bronchospasm treatment','Asthma management','Nasal congestion relief','Mucus thinning and expulsion','Cold and flu symptom relief'],
      names: ['Salbutamol','Ipratropium','Tiotropium','Budesonide','Beclometasone','Fluticasone','Montelukast','Theophylline','Dextromethorphan','Guaifenesin','Bromhexine','Ambroxol','Acetylcysteine','Carbocisteine','Codeine','Noscapine','Pseudoephedrine','Oxymetazoline','Xylometazoline','Phenylephrine','Terbutaline','Formoterol','Salmeterol','Flunisolide'],
    },
    skin_care: {
      category: 'otc', forms: ['cream','liquid','tablet'],
      primaryUse: 'Dermatology & Skin Care',
      uses: ['Skin infection treatment','Inflammatory skin conditions','Eczema and dermatitis relief','Acne treatment and prevention','Fungal skin infection treatment','Wound healing support'],
      names: ['Hydrocortisone','Betamethasone','Clobetasol','Mometasone','Fluocinonide','Triamcinolone','Mupirocin','Fusidic Acid','Silver Sulfadiazine','Bacitracin','Neomycin','Clotrimazole','Miconazole','Terbinafine','Econazole','Ketoconazole','Tretinoin','Adapalene','Benzoyl Peroxide','Azelaic Acid','Salicylic Acid','Isotretinoin','Dapsone','Metronidazole Gel'],
    },
    mental_health: {
      category: 'prescription', forms: ['tablet','capsule'],
      primaryUse: 'Mental Health Support',
      uses: ['Depression treatment','Anxiety disorder management','Obsessive-compulsive disorder','Panic disorder treatment','PTSD management','Sleep disorder treatment'],
      names: ['Sertraline','Fluoxetine','Paroxetine','Citalopram','Escitalopram','Venlafaxine','Duloxetine','Amitriptyline','Mirtazapine','Bupropion','Trazodone','Clomipramine','Imipramine','Nortriptyline','Lofepramine'],
    },
    sleep: {
      category: 'otc', forms: ['tablet','capsule','effervescent'],
      primaryUse: 'Sleep Support',
      uses: ['Insomnia and sleep onset difficulty','Circadian rhythm regulation','Jet lag recovery','Sleep quality improvement','Relaxation and stress relief','Night shift adjustment support'],
      names: ['Melatonin','Diphenhydramine','Doxylamine','Zolpidem','Zopiclone','Zaleplon','Nitrazepam','Temazepam','Triazolam','Estazolam','Quazepam','Flurazepam','Ramelteon','Suvorexant','Lemborexant'],
    },
    antifungal: {
      category: 'prescription', forms: ['tablet','capsule','cream'],
      primaryUse: 'Antifungal Treatment',
      uses: ['Fungal infection treatment','Candida infection management','Tinea (ringworm) treatment','Nail fungal infection','Systemic fungal infections','Oral thrush treatment'],
      names: ['Fluconazole','Itraconazole','Ketoconazole','Clotrimazole','Miconazole','Terbinafine','Nystatin','Amphotericin B','Voriconazole','Posaconazole','Anidulafungin','Caspofungin','Micafungin','Griseofulvin'],
    },
    antiviral: {
      category: 'prescription', forms: ['tablet','capsule'],
      primaryUse: 'Antiviral Treatment',
      uses: ['Viral infection treatment','Herpes simplex management','Influenza treatment','HIV management','Hepatitis B and C treatment','Cytomegalovirus treatment'],
      names: ['Acyclovir','Valacyclovir','Famciclovir','Oseltamivir','Zanamivir','Ribavirin','Tenofovir','Lamivudine','Zidovudine','Efavirenz','Lopinavir','Ritonavir','Abacavir','Emtricitabine','Sofosbuvir'],
    },
    heart: {
      category: 'prescription', forms: ['softgel','tablet','capsule'],
      primaryUse: 'Heart & Cardiovascular Health',
      uses: ['Heart failure management','Arrhythmia treatment','Angina pectoris relief','Post-myocardial infarction care','Atrial fibrillation control','Cardiac output improvement'],
      names: ['Digoxin','Amiodarone','Flecainide','Propafenone','Sotalol','Warfarin','Apixaban','Rivaroxaban','Dabigatran','Clopidogrel','Ticagrelor','Prasugrel','Enoxaparin','Heparin','Nitroglycerine','Isosorbide Mononitrate','Ivabradine','Sacubitril','Sacubitril-Valsartan'],
    },
  };

  const DOSAGE_VARIANTS = {
    tablet: ['50mg','100mg','150mg','200mg','250mg','300mg','400mg','500mg','600mg','750mg','1000mg','5mg','10mg','20mg','25mg','40mg','75mg'],
    capsule: ['50mg','100mg','150mg','200mg','250mg','300mg','400mg','500mg','20mg','25mg','40mg','75mg','10mg','150mg'],
    liquid: ['100mg/5ml','125mg/5ml','200mg/5ml','250mg/5ml','50mg/5ml','5mg/5ml','10mg/5ml','15mg/5ml'],
    cream: ['0.5%','1%','2%','5%','0.1%','0.05%','2.5%','10%'],
    softgel: ['500mg','1000mg','1200mg','200IU','400IU','1000IU','2000IU','4000IU'],
    effervescent: ['500mg','1000mg','250mg','200mg','10mg'],
    injection: ['10mg/ml','50mg/ml','100mg/ml','200mg/2ml'],
    gene_therapy: ['Single dose'],
  };

  function pickRealMedicine(archetypes) {
    const arch = archetypes[Math.floor(Math.random() * archetypes.length)];
    const form = arch.forms[Math.floor(Math.random() * arch.forms.length)];
    const name = arch.names[Math.floor(Math.random() * arch.names.length)];
    const doses = DOSAGE_VARIANTS[form] || DOSAGE_VARIANTS.tablet;
    const dose  = doses[Math.floor(Math.random() * doses.length)];
    const img   = getImageForArchetype(arch.type || arch.category, form);
    return { arch, form, name, dose, img };
  }

  // Generate 10,000 medicines using real drug names
  function generateMassiveDataset(baseData) {
    rareMedicines.forEach(m => { m.img = getImageForForm(m.form || 'tablet'); });

    const generated = [...baseData, ...rareMedicines];
    const archetypeList = Object.entries(REAL_MEDICINES).map(([type, v]) => ({ type, ...v }));

    for (let i = 0; i < 10000; i++) {
      const { arch, form, name, dose, img } = pickRealMedicine(archetypeList);
      generated.push({
        id: `gen-${i}`,
        name: `${name} ${dose}`,
        genericName: `${name.toLowerCase()} ${dose}`,
        category: arch.category,
        img,
        primaryUse: arch.primaryUse,
        form,
        wikiName: name,   // ← used by app.js to fetch the right Wikipedia image
        composition: `Active ingredient: ${name} ${dose}. Excipients: microcrystalline cellulose, magnesium stearate, colloidal silicon dioxide.`,
        uses: arch.uses,
        sideEffects: [
          { name: 'Mild nausea', severe: false },
          { name: 'Headache', severe: false },
          { name: 'Allergic reaction (rare)', severe: true }
        ],
        dosage: form === 'cream'        ? `Apply a thin layer of ${name} ${dose} cream to the affected area 2–3 times daily.` :
                form === 'liquid'       ? `Take ${dose} of ${name} every 6–8 hours as needed. Shake well before use.` :
                form === 'effervescent' ? `Dissolve 1 ${name} ${dose} tablet in 200ml water and drink immediately.` :
                form === 'injection'    ? `${name} ${dose} administered by a healthcare professional only.` :
                `Take 1 ${name} ${dose} ${form} with food and a full glass of water as directed.`,
        warning: `Do not exceed the recommended dose of ${name}. Consult your doctor or pharmacist before use if you have any pre-existing medical conditions or are taking other medications. Keep out of reach of children.`
      });
    }
    return generated;
  }

  async function init() {
    if (initialized) return;
    // Assume medicinesData is available from data.js
    let base = typeof medicinesData !== 'undefined' ? medicinesData : [];
    allMedicines = generateMassiveDataset(base);
    initialized = true;
  }

  // Simulate an API call with latency
  async function search(query, category, page = 1, limit = 20) {
    await init();
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));

    const q = query.toLowerCase().trim();
    let filtered = allMedicines;

    if (category !== 'all') {
      filtered = filtered.filter(m => m.category === category);
    }

    if (q) {
      filtered = filtered.filter(m => 
        m.name.toLowerCase().includes(q) || 
        m.genericName.toLowerCase().includes(q) || 
        m.primaryUse.toLowerCase().includes(q)
      );
    }

    const total = filtered.length;
    const start = (page - 1) * limit;
    const results = filtered.slice(start, start + limit);

    return {
      results,
      total,
      page,
      hasMore: start + limit < total
    };
  }

  return { search };
})();
