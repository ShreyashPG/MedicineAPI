const medicines = [
  // --- Fever / Pain / Inflammation ---
  { name: "Paracetamol", disease: "Fever, Headache, Body Pain", alternatives: ["Dolo 650", "Crocin", "Calpol", "Pacimol"] },
  { name: "Ibuprofen", disease: "Pain, Inflammation, Arthritis", alternatives: ["Brufen", "Ibugesic", "Combiflam", "Advil"] },
  { name: "Diclofenac", disease: "Pain, Arthritis, Muscle Pain", alternatives: ["Voveran", "Diclogesic", "Zerodol", "Diclofast"] },
  { name: "Aspirin", disease: "Pain, Fever, Blood Thinner", alternatives: ["Disprin", "Ecosprin", "ASA", "Aspro"] },
  { name: "Naproxen", disease: "Menstrual Pain, Arthritis", alternatives: ["Naprosyn", "Napra-D", "Aleve", "Proxen"] },

  // --- Infections ---
  { name: "Amoxicillin", disease: "Bacterial Infections, Throat Infection", alternatives: ["Mox", "Novamox", "Megamox", "Amoxycillin"] },
  { name: "Azithromycin", disease: "Respiratory Infection, Typhoid, Sinusitis", alternatives: ["Zithromax", "Azithral", "Azibact", "Azee"] },
  { name: "Ciprofloxacin", disease: "UTI, Diarrhea, Bacterial Infection", alternatives: ["Cipro", "Cifran", "Ciplox", "Baycip"] },
  { name: "Ofloxacin", disease: "Eye Infection, UTI, Diarrhea", alternatives: ["Oflin", "Oflox", "Oflomac", "Floxin"] },
  { name: "Metronidazole", disease: "Bacterial & Parasitic Infection", alternatives: ["Flagyl", "Metrogyl", "Zole", "Metron"] },
  { name: "Doxycycline", disease: "Typhoid, Acne, Infection", alternatives: ["Doxicip", "Doxy", "Monodox", "Vibramycin"] },
  { name: "Amoxicillin-Clavulanate", disease: "Bacterial Infection, Sinusitis", alternatives: ["Augmentin", "Clavam", "Amoxyclav", "Curam"] },

  // --- Cold / Allergy / Respiratory ---
  { name: "Cetirizine", disease: "Allergy, Cold, Sneezing", alternatives: ["Cetzine", "Okacet", "Zyrtec", "Levocetirizine"] },
  { name: "Montelukast", disease: "Asthma, Allergic Rhinitis", alternatives: ["Montair", "Montina", "Singulair", "Leukast"] },
  { name: "Chlorpheniramine", disease: "Cold, Allergy, Runny Nose", alternatives: ["CPM", "Polaramine", "Chlor-Trimeton", "Histidine"] },
  { name: "Salbutamol", disease: "Asthma, COPD", alternatives: ["Asthalin", "Ventolin", "Albuterol", "Salbair"] },
  { name: "Budesonide", disease: "Asthma, COPD", alternatives: ["Budecort", "Pulmicort", "Budate", "Budenase"] },

  // --- Gastro / Acidity ---
  { name: "Pantoprazole", disease: "Acidity, GERD, Stomach Ulcer", alternatives: ["Protonix", "Pan 40", "Pantocid", "Pantosec"] },
  { name: "Omeprazole", disease: "Acid Reflux, Heartburn", alternatives: ["Omez", "Losec", "Prilosec", "Ocid"] },
  { name: "Ranitidine", disease: "Acidity, GERD, Ulcers", alternatives: ["Zinetac", "Aciloc", "Rantac", "Histac"] },
  { name: "Domperidone", disease: "Vomiting, Nausea", alternatives: ["Domstal", "Motilium", "Dom DT", "Vomistop"] },
  { name: "Ondansetron", disease: "Vomiting, Chemotherapy-Induced Nausea", alternatives: ["Emeset", "Zofran", "Vomikind", "Ondem"] },

  // --- Cholesterol / Heart / BP ---
  { name: "Atorvastatin", disease: "High Cholesterol", alternatives: ["Lipitor", "Storvas", "Tonact", "Atorva"] },
  { name: "Amlodipine", disease: "High Blood Pressure, Chest Pain", alternatives: ["Amlong", "Amlip", "Norvasc", "Amlokind"] },
  { name: "Losartan", disease: "High Blood Pressure, Heart Failure", alternatives: ["Losacar", "Repace", "Cozaar", "Losium"] },
  { name: "Clopidogrel", disease: "Heart Disease, Blood Clots", alternatives: ["Plavix", "Clopitab", "Deplatt", "Clavix"] },
  { name: "Enalapril", disease: "High BP, Heart Failure", alternatives: ["Envas", "Enap", "Vasotec", "Renitec"] },
  { name: "Hydrochlorothiazide", disease: "Hypertension, Edema", alternatives: ["Hydrazide", "HCTZ", "Aquazide", "Microzide"] },
  { name: "Furosemide", disease: "Edema, High BP, Heart Failure", alternatives: ["Lasix", "Diucontin", "Frusemide", "Torsid"] },
  { name: "Metoprolol", disease: "High BP, Heart Disease", alternatives: ["Betaloc", "Metocard", "Lopressor", "Metpure"] },
  { name: "Ramipril", disease: "Hypertension, Heart Failure", alternatives: ["Cardace", "Tritace", "Altace", "Ramace"] },

  // --- Endocrine / Thyroid ---
  { name: "Levothyroxine", disease: "Hypothyroidism", alternatives: ["Eltroxin", "Thyronorm", "Thyrox", "L-thyroxine"] },

  // --- Diabetes (Expanded Section) ---
  { name: "Metformin", disease: "Type 2 Diabetes", alternatives: ["Glycomet", "Glucophage", "Metlong", "Obimet"] },
  { name: "Glimepiride", disease: "Type 2 Diabetes", alternatives: ["Amaryl", "Glimy", "Glimestar", "Glimisave"] },
  { name: "Gliclazide", disease: "Type 2 Diabetes", alternatives: ["Diamicron", "Glycinorm", "Reclide", "Glicazide"] },
  { name: "Sitagliptin", disease: "Type 2 Diabetes (DPP-4 inhibitor)", alternatives: ["Januvia", "Istavel", "Zita", "Teneligliptin"] },
  { name: "Teneligliptin", disease: "Type 2 Diabetes", alternatives: ["Tenepride", "Tenepure", "Tenepla", "Zita-Met"] },
  { name: "Vildagliptin", disease: "Type 2 Diabetes", alternatives: ["Galvus", "Zomelis", "Vildapride", "Vildatab"] },
  { name: "Dapagliflozin", disease: "Type 2 Diabetes (SGLT2 inhibitor)", alternatives: ["Forxiga", "Dapaflo", "Oxra", "Dapaz"] },
  { name: "Empagliflozin", disease: "Type 2 Diabetes (SGLT2 inhibitor)", alternatives: ["Jardiance", "Empa", "Empaglo", "Glyflozin"] },
  { name: "Pioglitazone", disease: "Type 2 Diabetes (Insulin Sensitizer)", alternatives: ["Actos", "PIOZ", "Pioglit", "Glytz"] },
  { name: "Insulin Glargine", disease: "Type 1 & 2 Diabetes", alternatives: ["Lantus", "Basalog", "Glaritus", "Toujeo"] },
  { name: "Insulin Aspart", disease: "Type 1 & 2 Diabetes", alternatives: ["Novorapid", "Fiasp", "Aspartate", "Ryzodeg"] },
  { name: "Insulin Lispro", disease: "Type 1 & 2 Diabetes", alternatives: ["Humalog", "Lispro", "Lupisulin", "Insugen"] },
  { name: "Glipizide", disease: "Type 2 Diabetes", alternatives: ["Minidiab", "Glydia", "Glip", "Glizid"] },
  { name: "Repaglinide", disease: "Type 2 Diabetes (Post-meal control)", alternatives: ["Prandin", "Novonorm", "Repalyn", "Repace"] },
  { name: "Linagliptin", disease: "Type 2 Diabetes (DPP-4 inhibitor)", alternatives: ["Trajenta", "Linapil", "Linalow", "Gliptin-L"] },
  { name: "Canagliflozin", disease: "Type 2 Diabetes", alternatives: ["Invokana", "Canaglo", "Canflo", "Suglet"] },
  { name: "Glibenclamide", disease: "Type 2 Diabetes", alternatives: ["Daonil", "Euglucon", "Glynase", "Glyburide"] },
  { name: "Mecobalamin", disease: "Diabetic Neuropathy (Nerve Pain)", alternatives: ["Nurokind", "Bevon", "Methycobal", "Neurobion Plus"] },
  { name: "Alpha Lipoic Acid", disease: "Diabetic Nerve Protection", alternatives: ["Thioact", "Liofen", "Lipoact", "A-Lipo"] },
  { name: "Pregabalin", disease: "Diabetic Neuropathy, Nerve Pain", alternatives: ["Lyrica", "Maxgalin", "Pregaba", "Nervup"] },
  { name: "Insulin", disease: "Diabetes (Type 1 & 2)", alternatives: ["Actrapid", "Huminsulin", "Mixtard", "Novorapid"] },

  // --- Mental Health / Neuro ---
  { name: "Diazepam", disease: "Anxiety, Muscle Spasms, Insomnia", alternatives: ["Valium", "Calmpose", "Zepose", "Diaz"] },
  { name: "Alprazolam", disease: "Anxiety, Panic Disorder", alternatives: ["Alzolam", "Xanax", "Restyl", "Niravam"] },
  { name: "Sertraline", disease: "Depression, Anxiety, OCD", alternatives: ["Zoloft", "Setral", "Serlift", "Serenata"] },
  { name: "Fluoxetine", disease: "Depression, Panic Disorder, OCD", alternatives: ["Prozac", "Flunil", "Fluxit", "Depres"] },
  { name: "Carbamazepine", disease: "Epilepsy, Seizures, Bipolar Disorder", alternatives: ["Tegretol", "Zeptol", "Carbatol", "Epitol"] },
  { name: "Clonazepam", disease: "Seizures, Panic Disorder", alternatives: ["Lonazep", "Clonotril", "Klonopin", "Clonapax"] },

  // --- Vitamins & Supplements ---
  { name: "Calcium Carbonate", disease: "Calcium Deficiency, Weak Bones", alternatives: ["Shelcal", "Calcirol", "Osteocal", "Calcimax"] },
  { name: "Vitamin D3", disease: "Vitamin Deficiency, Bone Weakness", alternatives: ["D-rise", "Uprise D3", "Calcirol", "D-Sun"] },
  { name: "Iron Folic Acid", disease: "Anemia, Iron Deficiency", alternatives: ["Dexorange", "Livogen", "Fefol", "Feronia"] },
  { name: "Multivitamin", disease: "Vitamin Deficiency, Fatigue", alternatives: ["Supradyn", "Becosules", "Revital", "Zincovit"] },

  // --- Skin / Steroid / Inflammation ---
  { name: "Hydrocortisone", disease: "Allergy, Skin Disease, Inflammation", alternatives: ["Cortef", "Hyocort", "Solucortef", "Locoid"] },
  { name: "Prednisolone", disease: "Inflammation, Autoimmune Disorders", alternatives: ["Omnacortil", "Predmet", "Predone", "Deltasone"] },

  // --- Other Common ---
  { name: "Hydroxychloroquine", disease: "Malaria, Rheumatoid Arthritis, Lupus", alternatives: ["HCQS", "Plaquenil", "Hydroquin", "Chloroquine"] },
  { name: "Carbimazole", disease: "Hyperthyroidism", alternatives: ["Neo-Mercazole", "Thyrocab", "Thyrostat", "Carbistal"] },
];

module.exports = medicines;
