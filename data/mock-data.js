// ============================================================
// PREDICTIVE URBAN GROWTH MODELING ENGINE — MOCK DATA LAYER
// Comprehensive simulated dataset for 8 Indian Metro Cities
// ============================================================

const CITIES = {
  mumbai: {
    id: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    center: [19.076, 72.8777],
    zoom: 11,
    population: 20411000,
    avgIncomeIndex: 92,
    thumbnail: '🏙️'
  },
  pune: {
    id: 'pune',
    name: 'Pune',
    state: 'Maharashtra',
    center: [18.5204, 73.8567],
    zoom: 12,
    population: 7400000,
    avgIncomeIndex: 78,
    thumbnail: '🏗️'
  },
  bangalore: {
    id: 'bangalore',
    name: 'Bangalore',
    state: 'Karnataka',
    center: [12.9716, 77.5946],
    zoom: 11,
    population: 12800000,
    avgIncomeIndex: 88,
    thumbnail: '💻'
  },
  hyderabad: {
    id: 'hyderabad',
    name: 'Hyderabad',
    state: 'Telangana',
    center: [17.385, 78.4867],
    zoom: 11,
    population: 10500000,
    avgIncomeIndex: 80,
    thumbnail: '🏰'
  },
  delhi_ncr: {
    id: 'delhi_ncr',
    name: 'Delhi NCR',
    state: 'Delhi/Haryana/UP',
    center: [28.6139, 77.209],
    zoom: 10,
    population: 32900000,
    avgIncomeIndex: 85,
    thumbnail: '🕌'
  },
  chennai: {
    id: 'chennai',
    name: 'Chennai',
    state: 'Tamil Nadu',
    center: [13.0827, 80.2707],
    zoom: 11,
    population: 11500000,
    avgIncomeIndex: 75,
    thumbnail: '🛕'
  },
  kolkata: {
    id: 'kolkata',
    name: 'Kolkata',
    state: 'West Bengal',
    center: [22.5726, 88.3639],
    zoom: 11,
    population: 15100000,
    avgIncomeIndex: 65,
    thumbnail: '🌉'
  },
  ahmedabad: {
    id: 'ahmedabad',
    name: 'Ahmedabad',
    state: 'Gujarat',
    center: [23.0225, 72.5714],
    zoom: 11,
    population: 8600000,
    avgIncomeIndex: 72,
    thumbnail: '🏛️'
  }
};

// Quarter labels for historical data (12 quarters)
const QUARTERS = [
  'Q1-2024', 'Q2-2024', 'Q3-2024', 'Q4-2024',
  'Q1-2025', 'Q2-2025', 'Q3-2025', 'Q4-2025',
  'Q1-2026', 'Q2-2026', 'Q3-2026', 'Q4-2026'
];

// ============================================================
// MICRO-MARKET ZONES
// ============================================================

const ZONES = {
  // ----- MUMBAI -----
  mumbai: [
    {
      id: 'mum_thane',
      name: 'Thane West',
      city: 'mumbai',
      lat: 19.2183,
      lng: 72.9781,
      type: 'suburban',
      maturity: 'emerging',
      populationDensity: 15200,
      employmentHubProximity: 8.5,
      educationInstitutions: 12,
      hospitalDensity: 6,
      retailMallProximity: 2.1,
      incomeGrowthIndex: 7.2
    },
    {
      id: 'mum_panvel',
      name: 'Panvel / Navi Mumbai',
      city: 'mumbai',
      lat: 18.9894,
      lng: 73.1175,
      type: 'emerging_suburb',
      maturity: 'high_growth',
      populationDensity: 8400,
      employmentHubProximity: 15,
      educationInstitutions: 8,
      hospitalDensity: 4,
      retailMallProximity: 3.5,
      incomeGrowthIndex: 9.1
    },
    {
      id: 'mum_andheri',
      name: 'Andheri East',
      city: 'mumbai',
      lat: 19.1136,
      lng: 72.8697,
      type: 'commercial_hub',
      maturity: 'mature',
      populationDensity: 32100,
      employmentHubProximity: 1.2,
      educationInstitutions: 18,
      hospitalDensity: 11,
      retailMallProximity: 0.5,
      incomeGrowthIndex: 5.8
    },
    {
      id: 'mum_worli',
      name: 'Worli / Lower Parel',
      city: 'mumbai',
      lat: 19.0176,
      lng: 72.8262,
      type: 'premium',
      maturity: 'mature',
      populationDensity: 28000,
      employmentHubProximity: 0.8,
      educationInstitutions: 10,
      hospitalDensity: 9,
      retailMallProximity: 0.3,
      incomeGrowthIndex: 4.2
    },
    {
      id: 'mum_malad',
      name: 'Malad / Goregaon',
      city: 'mumbai',
      lat: 19.1864,
      lng: 72.8489,
      type: 'suburban',
      maturity: 'growing',
      populationDensity: 24500,
      employmentHubProximity: 5.0,
      educationInstitutions: 14,
      hospitalDensity: 7,
      retailMallProximity: 1.0,
      incomeGrowthIndex: 6.5
    },
    {
      id: 'mum_vasai',
      name: 'Vasai-Virar',
      city: 'mumbai',
      lat: 19.3919,
      lng: 72.8397,
      type: 'affordable',
      maturity: 'emerging',
      populationDensity: 9200,
      employmentHubProximity: 22,
      educationInstitutions: 6,
      hospitalDensity: 3,
      retailMallProximity: 4.5,
      incomeGrowthIndex: 8.3
    },
    {
      id: 'mum_kharghar',
      name: 'Kharghar',
      city: 'mumbai',
      lat: 19.0474,
      lng: 73.0688,
      type: 'planned_township',
      maturity: 'high_growth',
      populationDensity: 11200,
      employmentHubProximity: 10,
      educationInstitutions: 9,
      hospitalDensity: 5,
      retailMallProximity: 2.0,
      incomeGrowthIndex: 8.8
    }
  ],

  // ----- PUNE -----
  pune: [
    {
      id: 'pun_hinjewadi',
      name: 'Hinjewadi',
      city: 'pune',
      lat: 18.5912,
      lng: 73.7389,
      type: 'it_hub',
      maturity: 'high_growth',
      populationDensity: 7800,
      employmentHubProximity: 0.5,
      educationInstitutions: 5,
      hospitalDensity: 3,
      retailMallProximity: 2.0,
      incomeGrowthIndex: 9.5
    },
    {
      id: 'pun_wakad',
      name: 'Wakad',
      city: 'pune',
      lat: 18.5981,
      lng: 73.7637,
      type: 'residential',
      maturity: 'growing',
      populationDensity: 12400,
      employmentHubProximity: 3.0,
      educationInstitutions: 8,
      hospitalDensity: 5,
      retailMallProximity: 1.5,
      incomeGrowthIndex: 8.2
    },
    {
      id: 'pun_kharadi',
      name: 'Kharadi',
      city: 'pune',
      lat: 18.5536,
      lng: 73.9401,
      type: 'it_hub',
      maturity: 'growing',
      populationDensity: 9600,
      employmentHubProximity: 1.0,
      educationInstitutions: 7,
      hospitalDensity: 4,
      retailMallProximity: 1.8,
      incomeGrowthIndex: 8.9
    },
    {
      id: 'pun_baner',
      name: 'Baner / Balewadi',
      city: 'pune',
      lat: 18.5596,
      lng: 73.7871,
      type: 'premium_residential',
      maturity: 'mature',
      populationDensity: 14200,
      employmentHubProximity: 4.0,
      educationInstitutions: 11,
      hospitalDensity: 6,
      retailMallProximity: 0.8,
      incomeGrowthIndex: 6.8
    },
    {
      id: 'pun_wagholi',
      name: 'Wagholi',
      city: 'pune',
      lat: 18.5809,
      lng: 73.9787,
      type: 'affordable',
      maturity: 'emerging',
      populationDensity: 5200,
      employmentHubProximity: 8.0,
      educationInstitutions: 4,
      hospitalDensity: 2,
      retailMallProximity: 4.0,
      incomeGrowthIndex: 9.8
    },
    {
      id: 'pun_hadapsar',
      name: 'Hadapsar / Magarpatta',
      city: 'pune',
      lat: 18.5089,
      lng: 73.9260,
      type: 'it_hub',
      maturity: 'mature',
      populationDensity: 16800,
      employmentHubProximity: 0.3,
      educationInstitutions: 10,
      hospitalDensity: 7,
      retailMallProximity: 0.5,
      incomeGrowthIndex: 5.5
    }
  ],

  // ----- BANGALORE -----
  bangalore: [
    {
      id: 'blr_whitefield',
      name: 'Whitefield',
      city: 'bangalore',
      lat: 12.9698,
      lng: 77.7500,
      type: 'it_hub',
      maturity: 'mature',
      populationDensity: 14500,
      employmentHubProximity: 0.5,
      educationInstitutions: 12,
      hospitalDensity: 8,
      retailMallProximity: 1.0,
      incomeGrowthIndex: 7.2
    },
    {
      id: 'blr_sarjapur',
      name: 'Sarjapur Road',
      city: 'bangalore',
      lat: 12.8590,
      lng: 77.7840,
      type: 'emerging_it',
      maturity: 'high_growth',
      populationDensity: 8200,
      employmentHubProximity: 3.0,
      educationInstitutions: 7,
      hospitalDensity: 4,
      retailMallProximity: 2.5,
      incomeGrowthIndex: 10.1
    },
    {
      id: 'blr_electronic_city',
      name: 'Electronic City',
      city: 'bangalore',
      lat: 12.8456,
      lng: 77.6603,
      type: 'it_hub',
      maturity: 'mature',
      populationDensity: 11800,
      employmentHubProximity: 0.2,
      educationInstitutions: 9,
      hospitalDensity: 5,
      retailMallProximity: 1.5,
      incomeGrowthIndex: 6.8
    },
    {
      id: 'blr_hebbal',
      name: 'Hebbal / Yelahanka',
      city: 'bangalore',
      lat: 13.0358,
      lng: 77.5970,
      type: 'suburban',
      maturity: 'growing',
      populationDensity: 10600,
      employmentHubProximity: 6.0,
      educationInstitutions: 8,
      hospitalDensity: 6,
      retailMallProximity: 2.0,
      incomeGrowthIndex: 8.5
    },
    {
      id: 'blr_devanahalli',
      name: 'Devanahalli / Airport Road',
      city: 'bangalore',
      lat: 13.2487,
      lng: 77.7066,
      type: 'emerging_suburb',
      maturity: 'emerging',
      populationDensity: 4200,
      employmentHubProximity: 18.0,
      educationInstitutions: 3,
      hospitalDensity: 2,
      retailMallProximity: 5.0,
      incomeGrowthIndex: 11.2
    },
    {
      id: 'blr_kr_puram',
      name: 'KR Puram / Mahadevapura',
      city: 'bangalore',
      lat: 13.0098,
      lng: 77.6970,
      type: 'it_adjacent',
      maturity: 'growing',
      populationDensity: 13200,
      employmentHubProximity: 2.0,
      educationInstitutions: 6,
      hospitalDensity: 5,
      retailMallProximity: 1.8,
      incomeGrowthIndex: 8.0
    },
    {
      id: 'blr_thanisandra',
      name: 'Thanisandra / Hennur',
      city: 'bangalore',
      lat: 13.0600,
      lng: 77.6350,
      type: 'residential',
      maturity: 'growing',
      populationDensity: 9800,
      employmentHubProximity: 5.0,
      educationInstitutions: 5,
      hospitalDensity: 4,
      retailMallProximity: 2.2,
      incomeGrowthIndex: 9.0
    }
  ],

  // ----- HYDERABAD -----
  hyderabad: [
    {
      id: 'hyd_gachibowli',
      name: 'Gachibowli / Financial Dist.',
      city: 'hyderabad',
      lat: 17.4401,
      lng: 78.3489,
      type: 'it_hub',
      maturity: 'mature',
      populationDensity: 12200,
      employmentHubProximity: 0.3,
      educationInstitutions: 14,
      hospitalDensity: 8,
      retailMallProximity: 1.0,
      incomeGrowthIndex: 7.8
    },
    {
      id: 'hyd_kokapet',
      name: 'Kokapet / Narsingi',
      city: 'hyderabad',
      lat: 17.4064,
      lng: 78.3316,
      type: 'premium_emerging',
      maturity: 'high_growth',
      populationDensity: 5400,
      employmentHubProximity: 4.0,
      educationInstitutions: 5,
      hospitalDensity: 3,
      retailMallProximity: 3.0,
      incomeGrowthIndex: 12.5
    },
    {
      id: 'hyd_kompally',
      name: 'Kompally / Medchal',
      city: 'hyderabad',
      lat: 17.5400,
      lng: 78.4850,
      type: 'affordable',
      maturity: 'emerging',
      populationDensity: 6800,
      employmentHubProximity: 12.0,
      educationInstitutions: 4,
      hospitalDensity: 3,
      retailMallProximity: 4.0,
      incomeGrowthIndex: 9.5
    },
    {
      id: 'hyd_shamshabad',
      name: 'Shamshabad / Airport Zone',
      city: 'hyderabad',
      lat: 17.2403,
      lng: 78.4294,
      type: 'airport_zone',
      maturity: 'emerging',
      populationDensity: 3200,
      employmentHubProximity: 20.0,
      educationInstitutions: 2,
      hospitalDensity: 2,
      retailMallProximity: 6.0,
      incomeGrowthIndex: 10.8
    },
    {
      id: 'hyd_miyapur',
      name: 'Miyapur / Chandanagar',
      city: 'hyderabad',
      lat: 17.4969,
      lng: 78.3583,
      type: 'suburban',
      maturity: 'growing',
      populationDensity: 14100,
      employmentHubProximity: 6.0,
      educationInstitutions: 7,
      hospitalDensity: 5,
      retailMallProximity: 1.5,
      incomeGrowthIndex: 7.5
    },
    {
      id: 'hyd_bachupally',
      name: 'Bachupally / Nizampet',
      city: 'hyderabad',
      lat: 17.5100,
      lng: 78.3870,
      type: 'residential',
      maturity: 'growing',
      populationDensity: 10200,
      employmentHubProximity: 7.0,
      educationInstitutions: 6,
      hospitalDensity: 4,
      retailMallProximity: 2.5,
      incomeGrowthIndex: 8.8
    }
  ],

  // ----- DELHI NCR -----
  delhi_ncr: [
    {
      id: 'del_noida_exp',
      name: 'Noida Expressway',
      city: 'delhi_ncr',
      lat: 28.5355,
      lng: 77.3910,
      type: 'emerging_corridor',
      maturity: 'high_growth',
      populationDensity: 9800,
      employmentHubProximity: 5.0,
      educationInstitutions: 10,
      hospitalDensity: 6,
      retailMallProximity: 2.0,
      incomeGrowthIndex: 9.2
    },
    {
      id: 'del_dwarka_exp',
      name: 'Dwarka Expressway',
      city: 'delhi_ncr',
      lat: 28.5883,
      lng: 77.0350,
      type: 'new_corridor',
      maturity: 'high_growth',
      populationDensity: 5600,
      employmentHubProximity: 12.0,
      educationInstitutions: 4,
      hospitalDensity: 3,
      retailMallProximity: 3.0,
      incomeGrowthIndex: 11.0
    },
    {
      id: 'del_gurgaon_sec',
      name: 'Gurgaon Sec 65-85',
      city: 'delhi_ncr',
      lat: 28.4089,
      lng: 77.0540,
      type: 'premium_commercial',
      maturity: 'mature',
      populationDensity: 16200,
      employmentHubProximity: 2.0,
      educationInstitutions: 12,
      hospitalDensity: 9,
      retailMallProximity: 0.5,
      incomeGrowthIndex: 6.2
    },
    {
      id: 'del_greater_noida',
      name: 'Greater Noida West',
      city: 'delhi_ncr',
      lat: 28.4744,
      lng: 77.5030,
      type: 'affordable',
      maturity: 'emerging',
      populationDensity: 6400,
      employmentHubProximity: 15.0,
      educationInstitutions: 5,
      hospitalDensity: 3,
      retailMallProximity: 4.0,
      incomeGrowthIndex: 8.5
    },
    {
      id: 'del_jewar',
      name: 'Jewar Airport Zone',
      city: 'delhi_ncr',
      lat: 28.1305,
      lng: 77.5533,
      type: 'greenfield',
      maturity: 'emerging',
      populationDensity: 2200,
      employmentHubProximity: 35.0,
      educationInstitutions: 2,
      hospitalDensity: 1,
      retailMallProximity: 8.0,
      incomeGrowthIndex: 14.5
    },
    {
      id: 'del_sohna',
      name: 'Sohna Road',
      city: 'delhi_ncr',
      lat: 28.3245,
      lng: 77.0680,
      type: 'emerging_corridor',
      maturity: 'growing',
      populationDensity: 7200,
      employmentHubProximity: 8.0,
      educationInstitutions: 4,
      hospitalDensity: 3,
      retailMallProximity: 3.5,
      incomeGrowthIndex: 9.0
    },
    {
      id: 'del_new_gurgaon',
      name: 'New Gurgaon (Sec 90-115)',
      city: 'delhi_ncr',
      lat: 28.3800,
      lng: 76.9850,
      type: 'new_development',
      maturity: 'emerging',
      populationDensity: 4800,
      employmentHubProximity: 10.0,
      educationInstitutions: 3,
      hospitalDensity: 2,
      retailMallProximity: 5.0,
      incomeGrowthIndex: 10.5
    }
  ],

  // ----- CHENNAI -----
  chennai: [
    {
      id: 'che_omr',
      name: 'OMR (IT Corridor)',
      city: 'chennai',
      lat: 12.9048,
      lng: 80.2270,
      type: 'it_hub',
      maturity: 'mature',
      populationDensity: 11400,
      employmentHubProximity: 0.5,
      educationInstitutions: 10,
      hospitalDensity: 6,
      retailMallProximity: 1.5,
      incomeGrowthIndex: 7.5
    },
    {
      id: 'che_porur',
      name: 'Porur / Mount Poonamallee',
      city: 'chennai',
      lat: 13.0382,
      lng: 80.1582,
      type: 'emerging_suburban',
      maturity: 'growing',
      populationDensity: 13600,
      employmentHubProximity: 5.0,
      educationInstitutions: 7,
      hospitalDensity: 5,
      retailMallProximity: 2.0,
      incomeGrowthIndex: 8.0
    },
    {
      id: 'che_kelambakkam',
      name: 'Kelambakkam / Siruseri',
      city: 'chennai',
      lat: 12.7870,
      lng: 80.2190,
      type: 'it_emerging',
      maturity: 'high_growth',
      populationDensity: 5800,
      employmentHubProximity: 3.0,
      educationInstitutions: 4,
      hospitalDensity: 2,
      retailMallProximity: 4.0,
      incomeGrowthIndex: 10.5
    },
    {
      id: 'che_medavakkam',
      name: 'Medavakkam / Sholinganallur',
      city: 'chennai',
      lat: 12.9200,
      lng: 80.1900,
      type: 'residential',
      maturity: 'growing',
      populationDensity: 15200,
      employmentHubProximity: 4.0,
      educationInstitutions: 8,
      hospitalDensity: 5,
      retailMallProximity: 1.5,
      incomeGrowthIndex: 7.8
    },
    {
      id: 'che_guduvanchery',
      name: 'Guduvanchery / GST Road',
      city: 'chennai',
      lat: 12.8440,
      lng: 80.0510,
      type: 'affordable',
      maturity: 'emerging',
      populationDensity: 4600,
      employmentHubProximity: 12.0,
      educationInstitutions: 3,
      hospitalDensity: 2,
      retailMallProximity: 5.5,
      incomeGrowthIndex: 9.5
    }
  ],

  // ----- KOLKATA -----
  kolkata: [
    {
      id: 'kol_newtown',
      name: 'New Town / Rajarhat',
      city: 'kolkata',
      lat: 22.5800,
      lng: 88.4810,
      type: 'planned_township',
      maturity: 'high_growth',
      populationDensity: 8400,
      employmentHubProximity: 2.0,
      educationInstitutions: 8,
      hospitalDensity: 5,
      retailMallProximity: 1.5,
      incomeGrowthIndex: 9.0
    },
    {
      id: 'kol_em_bypass',
      name: 'EM Bypass South',
      city: 'kolkata',
      lat: 22.5100,
      lng: 88.4000,
      type: 'suburban',
      maturity: 'growing',
      populationDensity: 14800,
      employmentHubProximity: 5.0,
      educationInstitutions: 6,
      hospitalDensity: 6,
      retailMallProximity: 2.0,
      incomeGrowthIndex: 7.2
    },
    {
      id: 'kol_joka',
      name: 'Joka / Diamond Harbour Rd',
      city: 'kolkata',
      lat: 22.4540,
      lng: 88.3130,
      type: 'affordable',
      maturity: 'emerging',
      populationDensity: 6200,
      employmentHubProximity: 14.0,
      educationInstitutions: 4,
      hospitalDensity: 3,
      retailMallProximity: 4.5,
      incomeGrowthIndex: 8.8
    },
    {
      id: 'kol_howrah',
      name: 'Howrah / Shibpur',
      city: 'kolkata',
      lat: 22.5750,
      lng: 88.3120,
      type: 'redevelopment',
      maturity: 'growing',
      populationDensity: 22400,
      employmentHubProximity: 3.0,
      educationInstitutions: 7,
      hospitalDensity: 7,
      retailMallProximity: 1.5,
      incomeGrowthIndex: 6.5
    },
    {
      id: 'kol_barasat',
      name: 'Barasat / Airport Zone',
      city: 'kolkata',
      lat: 22.7200,
      lng: 88.4800,
      type: 'emerging_suburb',
      maturity: 'emerging',
      populationDensity: 5100,
      employmentHubProximity: 16.0,
      educationInstitutions: 3,
      hospitalDensity: 2,
      retailMallProximity: 5.0,
      incomeGrowthIndex: 8.5
    }
  ],

  // ----- AHMEDABAD -----
  ahmedabad: [
    {
      id: 'ahm_sg_highway',
      name: 'SG Highway',
      city: 'ahmedabad',
      lat: 23.0469,
      lng: 72.5100,
      type: 'commercial_corridor',
      maturity: 'mature',
      populationDensity: 12800,
      employmentHubProximity: 1.5,
      educationInstitutions: 10,
      hospitalDensity: 7,
      retailMallProximity: 0.5,
      incomeGrowthIndex: 6.8
    },
    {
      id: 'ahm_gift_city',
      name: 'GIFT City / Gandhinagar',
      city: 'ahmedabad',
      lat: 23.1569,
      lng: 72.6673,
      type: 'special_economic_zone',
      maturity: 'high_growth',
      populationDensity: 3800,
      employmentHubProximity: 0.2,
      educationInstitutions: 5,
      hospitalDensity: 3,
      retailMallProximity: 3.5,
      incomeGrowthIndex: 13.5
    },
    {
      id: 'ahm_south_bopal',
      name: 'South Bopal / Ghuma',
      city: 'ahmedabad',
      lat: 23.0000,
      lng: 72.4700,
      type: 'premium_residential',
      maturity: 'growing',
      populationDensity: 7600,
      employmentHubProximity: 6.0,
      educationInstitutions: 6,
      hospitalDensity: 4,
      retailMallProximity: 2.0,
      incomeGrowthIndex: 8.5
    },
    {
      id: 'ahm_shela',
      name: 'Shela / Sanand',
      city: 'ahmedabad',
      lat: 22.9700,
      lng: 72.4500,
      type: 'affordable',
      maturity: 'emerging',
      populationDensity: 4200,
      employmentHubProximity: 10.0,
      educationInstitutions: 3,
      hospitalDensity: 2,
      retailMallProximity: 4.5,
      incomeGrowthIndex: 10.2
    },
    {
      id: 'ahm_naroda',
      name: 'Naroda / GIDC',
      city: 'ahmedabad',
      lat: 23.0900,
      lng: 72.6550,
      type: 'industrial_adjacent',
      maturity: 'growing',
      populationDensity: 11400,
      employmentHubProximity: 4.0,
      educationInstitutions: 5,
      hospitalDensity: 4,
      retailMallProximity: 3.0,
      incomeGrowthIndex: 7.0
    }
  ]
};

// ============================================================
// MUNICIPAL DECLARATIONS / INFRASTRUCTURE PROJECTS
// ============================================================

function generateSeededRandom(seed) {
  let s = seed;
  return function() {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const INFRASTRUCTURE_PROJECTS = [
  // ----- MUMBAI -----
  { id: 'INF-MUM-001', city: 'mumbai', zone: 'mum_thane', name: 'Thane Metro Line 4 Extension', type: 'metro', status: 'under_construction', budget: 8500, budgetUnit: 'Cr', startDate: '2023-Q2', expectedCompletion: '2027-Q4', completionPct: 42, lat: 19.2183, lng: 72.9781, impactRadiusKm: 5.0, governmentBody: 'MMRDA', tenderId: 'MMRDA/METRO/2023/041', anticipatedPriceImpact: 18 },
  { id: 'INF-MUM-002', city: 'mumbai', zone: 'mum_panvel', name: 'Navi Mumbai International Airport (NMIA)', type: 'airport', status: 'under_construction', budget: 16700, budgetUnit: 'Cr', startDate: '2019-Q1', expectedCompletion: '2027-Q2', completionPct: 78, lat: 18.9894, lng: 73.1175, impactRadiusKm: 15.0, governmentBody: 'CIDCO', tenderId: 'CIDCO/AIR/2019/001', anticipatedPriceImpact: 35 },
  { id: 'INF-MUM-003', city: 'mumbai', zone: 'mum_andheri', name: 'Andheri-Dahisar Metro Line 7 Phase 2', type: 'metro', status: 'approved', budget: 6200, budgetUnit: 'Cr', startDate: '2025-Q3', expectedCompletion: '2029-Q2', completionPct: 8, lat: 19.1136, lng: 72.8697, impactRadiusKm: 4.0, governmentBody: 'MMRDA', tenderId: 'MMRDA/METRO/2025/012', anticipatedPriceImpact: 12 },
  { id: 'INF-MUM-004', city: 'mumbai', zone: 'mum_worli', name: 'Worli-Sewri Connector Road', type: 'road', status: 'under_construction', budget: 1800, budgetUnit: 'Cr', startDate: '2024-Q1', expectedCompletion: '2026-Q4', completionPct: 65, lat: 19.0176, lng: 72.8262, impactRadiusKm: 3.0, governmentBody: 'BMC', tenderId: 'BMC/RD/2024/088', anticipatedPriceImpact: 8 },
  { id: 'INF-MUM-005', city: 'mumbai', zone: 'mum_vasai', name: 'Vasai-Virar Water Supply Project', type: 'utility', status: 'under_construction', budget: 2400, budgetUnit: 'Cr', startDate: '2024-Q2', expectedCompletion: '2027-Q1', completionPct: 35, lat: 19.3919, lng: 72.8397, impactRadiusKm: 8.0, governmentBody: 'VVMC', tenderId: 'VVMC/WS/2024/005', anticipatedPriceImpact: 10 },
  { id: 'INF-MUM-006', city: 'mumbai', zone: 'mum_kharghar', name: 'Kharghar-Uran Railway Corridor', type: 'railway', status: 'approved', budget: 3200, budgetUnit: 'Cr', startDate: '2025-Q4', expectedCompletion: '2029-Q1', completionPct: 3, lat: 19.0474, lng: 73.0688, impactRadiusKm: 6.0, governmentBody: 'Indian Railways', tenderId: 'IR/KONKAN/2025/RC03', anticipatedPriceImpact: 15 },
  { id: 'INF-MUM-007', city: 'mumbai', zone: 'mum_malad', name: 'Goregaon-Mulund Link Road', type: 'road', status: 'under_construction', budget: 4200, budgetUnit: 'Cr', startDate: '2023-Q4', expectedCompletion: '2027-Q3', completionPct: 55, lat: 19.1864, lng: 72.8489, impactRadiusKm: 5.0, governmentBody: 'MMRDA', tenderId: 'MMRDA/RD/2023/067', anticipatedPriceImpact: 14 },
  { id: 'INF-MUM-008', city: 'mumbai', zone: 'mum_panvel', name: 'Panvel Smart City CLU Reclassification', type: 'clu_change', status: 'notified', budget: 0, budgetUnit: 'Cr', startDate: '2025-Q2', expectedCompletion: '2025-Q4', completionPct: 60, lat: 19.0000, lng: 73.1300, impactRadiusKm: 3.0, governmentBody: 'CIDCO', tenderId: 'CIDCO/CLU/2025/011', anticipatedPriceImpact: 22 },
  { id: 'INF-MUM-009', city: 'mumbai', zone: 'mum_thane', name: 'Thane Creek Sewage Treatment Plant', type: 'sewage', status: 'under_construction', budget: 950, budgetUnit: 'Cr', startDate: '2024-Q3', expectedCompletion: '2026-Q3', completionPct: 48, lat: 19.2000, lng: 72.9900, impactRadiusKm: 4.0, governmentBody: 'TMC', tenderId: 'TMC/STP/2024/003', anticipatedPriceImpact: 5 },
  { id: 'INF-MUM-010', city: 'mumbai', zone: 'mum_panvel', name: 'NAINA Smart City Township', type: 'smart_city', status: 'under_construction', budget: 12000, budgetUnit: 'Cr', startDate: '2022-Q1', expectedCompletion: '2030-Q4', completionPct: 25, lat: 18.9500, lng: 73.1000, impactRadiusKm: 12.0, governmentBody: 'CIDCO', tenderId: 'CIDCO/SC/2022/001', anticipatedPriceImpact: 40 },

  // ----- PUNE -----
  { id: 'INF-PUN-001', city: 'pune', zone: 'pun_hinjewadi', name: 'Hinjewadi-Shivajinagar Metro Line', type: 'metro', status: 'under_construction', budget: 8300, budgetUnit: 'Cr', startDate: '2022-Q4', expectedCompletion: '2027-Q2', completionPct: 52, lat: 18.5912, lng: 73.7389, impactRadiusKm: 5.0, governmentBody: 'PMRDA', tenderId: 'PMRDA/METRO/2022/005', anticipatedPriceImpact: 20 },
  { id: 'INF-PUN-002', city: 'pune', zone: 'pun_wagholi', name: 'Wagholi Ring Road Section', type: 'road', status: 'under_construction', budget: 2200, budgetUnit: 'Cr', startDate: '2024-Q1', expectedCompletion: '2027-Q1', completionPct: 38, lat: 18.5809, lng: 73.9787, impactRadiusKm: 4.0, governmentBody: 'PMRDA', tenderId: 'PMRDA/RR/2024/018', anticipatedPriceImpact: 16 },
  { id: 'INF-PUN-003', city: 'pune', zone: 'pun_kharadi', name: 'Kharadi IT Park Expansion (CLU)', type: 'clu_change', status: 'notified', budget: 0, budgetUnit: 'Cr', startDate: '2025-Q3', expectedCompletion: '2026-Q1', completionPct: 40, lat: 18.5536, lng: 73.9401, impactRadiusKm: 2.5, governmentBody: 'PMC', tenderId: 'PMC/CLU/2025/032', anticipatedPriceImpact: 18 },
  { id: 'INF-PUN-004', city: 'pune', zone: 'pun_baner', name: 'Baner-Sus Road Flyover', type: 'flyover', status: 'approved', budget: 850, budgetUnit: 'Cr', startDate: '2026-Q1', expectedCompletion: '2028-Q2', completionPct: 0, lat: 18.5596, lng: 73.7871, impactRadiusKm: 3.0, governmentBody: 'PMC', tenderId: 'PMC/FLY/2026/001', anticipatedPriceImpact: 8 },
  { id: 'INF-PUN-005', city: 'pune', zone: 'pun_hadapsar', name: 'Hadapsar-Saswad BRT Extension', type: 'bus_rapid', status: 'under_construction', budget: 1400, budgetUnit: 'Cr', startDate: '2024-Q3', expectedCompletion: '2026-Q4', completionPct: 45, lat: 18.5089, lng: 73.9260, impactRadiusKm: 4.0, governmentBody: 'PMPML', tenderId: 'PMPML/BRT/2024/009', anticipatedPriceImpact: 10 },
  { id: 'INF-PUN-006', city: 'pune', zone: 'pun_wakad', name: 'Wakad Sewage Treatment & Recycling', type: 'sewage', status: 'under_construction', budget: 680, budgetUnit: 'Cr', startDate: '2024-Q4', expectedCompletion: '2026-Q3', completionPct: 30, lat: 18.5981, lng: 73.7637, impactRadiusKm: 3.0, governmentBody: 'PCMC', tenderId: 'PCMC/STP/2024/017', anticipatedPriceImpact: 5 },
  { id: 'INF-PUN-007', city: 'pune', zone: 'pun_hinjewadi', name: 'Hinjewadi Phase 3 IT SEZ Expansion', type: 'smart_city', status: 'approved', budget: 5500, budgetUnit: 'Cr', startDate: '2026-Q2', expectedCompletion: '2030-Q1', completionPct: 0, lat: 18.6000, lng: 73.7200, impactRadiusKm: 4.0, governmentBody: 'MIDC', tenderId: 'MIDC/SEZ/2026/004', anticipatedPriceImpact: 25 },

  // ----- BANGALORE -----
  { id: 'INF-BLR-001', city: 'bangalore', zone: 'blr_whitefield', name: 'Namma Metro Purple Line Extension to Whitefield', type: 'metro', status: 'under_construction', budget: 4350, budgetUnit: 'Cr', startDate: '2021-Q1', expectedCompletion: '2026-Q3', completionPct: 88, lat: 12.9698, lng: 77.7500, impactRadiusKm: 4.0, governmentBody: 'BMRCL', tenderId: 'BMRCL/PL/2021/001', anticipatedPriceImpact: 22 },
  { id: 'INF-BLR-002', city: 'bangalore', zone: 'blr_sarjapur', name: 'Peripheral Ring Road (PRR) - South Segment', type: 'road', status: 'under_construction', budget: 7800, budgetUnit: 'Cr', startDate: '2023-Q3', expectedCompletion: '2028-Q2', completionPct: 28, lat: 12.8590, lng: 77.7840, impactRadiusKm: 6.0, governmentBody: 'BDA', tenderId: 'BDA/PRR/2023/003', anticipatedPriceImpact: 25 },
  { id: 'INF-BLR-003', city: 'bangalore', zone: 'blr_devanahalli', name: 'Devanahalli Business Park & Aerospace SEZ', type: 'smart_city', status: 'under_construction', budget: 9200, budgetUnit: 'Cr', startDate: '2022-Q2', expectedCompletion: '2028-Q4', completionPct: 35, lat: 13.2487, lng: 77.7066, impactRadiusKm: 8.0, governmentBody: 'KIADB', tenderId: 'KIADB/SEZ/2022/007', anticipatedPriceImpact: 30 },
  { id: 'INF-BLR-004', city: 'bangalore', zone: 'blr_hebbal', name: 'Hebbal Flyover Grade Separator', type: 'flyover', status: 'approved', budget: 2100, budgetUnit: 'Cr', startDate: '2025-Q4', expectedCompletion: '2028-Q1', completionPct: 5, lat: 13.0358, lng: 77.5970, impactRadiusKm: 3.0, governmentBody: 'BBMP', tenderId: 'BBMP/FLY/2025/042', anticipatedPriceImpact: 10 },
  { id: 'INF-BLR-005', city: 'bangalore', zone: 'blr_electronic_city', name: 'Electronic City Elevated Expressway Phase 2', type: 'road', status: 'under_construction', budget: 3600, budgetUnit: 'Cr', startDate: '2024-Q1', expectedCompletion: '2027-Q3', completionPct: 40, lat: 12.8456, lng: 77.6603, impactRadiusKm: 5.0, governmentBody: 'NHAI', tenderId: 'NHAI/BLR/2024/EEE02', anticipatedPriceImpact: 15 },
  { id: 'INF-BLR-006', city: 'bangalore', zone: 'blr_kr_puram', name: 'KR Puram-Marathahalli Underpass', type: 'road', status: 'under_construction', budget: 1200, budgetUnit: 'Cr', startDate: '2024-Q3', expectedCompletion: '2026-Q4', completionPct: 50, lat: 13.0098, lng: 77.6970, impactRadiusKm: 3.0, governmentBody: 'BBMP', tenderId: 'BBMP/UP/2024/011', anticipatedPriceImpact: 8 },
  { id: 'INF-BLR-007', city: 'bangalore', zone: 'blr_thanisandra', name: 'Thanisandra Main Road Widening + Drain', type: 'road', status: 'approved', budget: 780, budgetUnit: 'Cr', startDate: '2026-Q1', expectedCompletion: '2027-Q4', completionPct: 0, lat: 13.0600, lng: 77.6350, impactRadiusKm: 2.0, governmentBody: 'BBMP', tenderId: 'BBMP/RW/2026/003', anticipatedPriceImpact: 6 },
  { id: 'INF-BLR-008', city: 'bangalore', zone: 'blr_sarjapur', name: 'Sarjapur Road Metro Line Extension (Phase 3)', type: 'metro', status: 'approved', budget: 5500, budgetUnit: 'Cr', startDate: '2026-Q3', expectedCompletion: '2031-Q1', completionPct: 0, lat: 12.8700, lng: 77.7700, impactRadiusKm: 5.0, governmentBody: 'BMRCL', tenderId: 'BMRCL/PH3/2026/SR', anticipatedPriceImpact: 28 },

  // ----- HYDERABAD -----
  { id: 'INF-HYD-001', city: 'hyderabad', zone: 'hyd_kokapet', name: 'Kokapet IT/ITES SEZ Phase 2', type: 'smart_city', status: 'under_construction', budget: 6800, budgetUnit: 'Cr', startDate: '2023-Q2', expectedCompletion: '2027-Q4', completionPct: 45, lat: 17.4064, lng: 78.3316, impactRadiusKm: 4.0, governmentBody: 'TSIIC', tenderId: 'TSIIC/SEZ/2023/KKP02', anticipatedPriceImpact: 28 },
  { id: 'INF-HYD-002', city: 'hyderabad', zone: 'hyd_shamshabad', name: 'Pharma City Hyderabad', type: 'smart_city', status: 'under_construction', budget: 11200, budgetUnit: 'Cr', startDate: '2021-Q3', expectedCompletion: '2028-Q2', completionPct: 38, lat: 17.2403, lng: 78.4294, impactRadiusKm: 10.0, governmentBody: 'TSIIC', tenderId: 'TSIIC/PC/2021/001', anticipatedPriceImpact: 32 },
  { id: 'INF-HYD-003', city: 'hyderabad', zone: 'hyd_kompally', name: 'Regional Ring Road (N-E Segment)', type: 'road', status: 'under_construction', budget: 4200, budgetUnit: 'Cr', startDate: '2024-Q1', expectedCompletion: '2028-Q1', completionPct: 22, lat: 17.5400, lng: 78.4850, impactRadiusKm: 8.0, governmentBody: 'NHAI', tenderId: 'NHAI/HYD/RRR/2024/NE', anticipatedPriceImpact: 20 },
  { id: 'INF-HYD-004', city: 'hyderabad', zone: 'hyd_gachibowli', name: 'Gachibowli-Raidurg Metro Extension', type: 'metro', status: 'under_construction', budget: 3800, budgetUnit: 'Cr', startDate: '2023-Q4', expectedCompletion: '2027-Q1', completionPct: 55, lat: 17.4401, lng: 78.3489, impactRadiusKm: 3.5, governmentBody: 'HMRL', tenderId: 'HMRL/EXT/2023/GR', anticipatedPriceImpact: 15 },
  { id: 'INF-HYD-005', city: 'hyderabad', zone: 'hyd_miyapur', name: 'Miyapur-Patancheru IT Corridor Road', type: 'road', status: 'approved', budget: 1600, budgetUnit: 'Cr', startDate: '2025-Q4', expectedCompletion: '2028-Q2', completionPct: 0, lat: 17.4969, lng: 78.3583, impactRadiusKm: 4.0, governmentBody: 'GHMC', tenderId: 'GHMC/RD/2025/MPC', anticipatedPriceImpact: 12 },
  { id: 'INF-HYD-006', city: 'hyderabad', zone: 'hyd_bachupally', name: 'Bachupally Integrated Township CLU', type: 'clu_change', status: 'notified', budget: 0, budgetUnit: 'Cr', startDate: '2025-Q3', expectedCompletion: '2026-Q1', completionPct: 50, lat: 17.5100, lng: 78.3870, impactRadiusKm: 3.0, governmentBody: 'HMDA', tenderId: 'HMDA/CLU/2025/BCP', anticipatedPriceImpact: 15 },

  // ----- DELHI NCR -----
  { id: 'INF-DEL-001', city: 'delhi_ncr', zone: 'del_jewar', name: 'Jewar International Airport (Noida Airport)', type: 'airport', status: 'under_construction', budget: 29560, budgetUnit: 'Cr', startDate: '2021-Q4', expectedCompletion: '2027-Q3', completionPct: 65, lat: 28.1305, lng: 77.5533, impactRadiusKm: 20.0, governmentBody: 'YEIDA/NIAL', tenderId: 'NIAL/AIR/2021/001', anticipatedPriceImpact: 45 },
  { id: 'INF-DEL-002', city: 'delhi_ncr', zone: 'del_dwarka_exp', name: 'Dwarka Expressway Completion', type: 'road', status: 'under_construction', budget: 9400, budgetUnit: 'Cr', startDate: '2019-Q3', expectedCompletion: '2026-Q2', completionPct: 92, lat: 28.5883, lng: 77.0350, impactRadiusKm: 8.0, governmentBody: 'NHAI', tenderId: 'NHAI/DWE/2019/001', anticipatedPriceImpact: 30 },
  { id: 'INF-DEL-003', city: 'delhi_ncr', zone: 'del_noida_exp', name: 'Noida Metro Aqua Line Extension', type: 'metro', status: 'under_construction', budget: 5200, budgetUnit: 'Cr', startDate: '2024-Q1', expectedCompletion: '2028-Q1', completionPct: 30, lat: 28.5355, lng: 77.3910, impactRadiusKm: 5.0, governmentBody: 'NMRC', tenderId: 'NMRC/AQL/2024/EXT', anticipatedPriceImpact: 18 },
  { id: 'INF-DEL-004', city: 'delhi_ncr', zone: 'del_greater_noida', name: 'Greater Noida West Sewage & Water Grid', type: 'utility', status: 'under_construction', budget: 1800, budgetUnit: 'Cr', startDate: '2024-Q3', expectedCompletion: '2027-Q1', completionPct: 25, lat: 28.4744, lng: 77.5030, impactRadiusKm: 6.0, governmentBody: 'GNIDA', tenderId: 'GNIDA/UTL/2024/007', anticipatedPriceImpact: 10 },
  { id: 'INF-DEL-005', city: 'delhi_ncr', zone: 'del_sohna', name: 'Sohna Elevated Road Phase 2', type: 'road', status: 'approved', budget: 2800, budgetUnit: 'Cr', startDate: '2026-Q1', expectedCompletion: '2029-Q1', completionPct: 0, lat: 28.3245, lng: 77.0680, impactRadiusKm: 5.0, governmentBody: 'NHAI', tenderId: 'NHAI/SER/2026/PH2', anticipatedPriceImpact: 14 },
  { id: 'INF-DEL-006', city: 'delhi_ncr', zone: 'del_new_gurgaon', name: 'New Gurgaon Master Plan CLU Update', type: 'clu_change', status: 'notified', budget: 0, budgetUnit: 'Cr', startDate: '2025-Q4', expectedCompletion: '2026-Q2', completionPct: 70, lat: 28.3800, lng: 76.9850, impactRadiusKm: 5.0, governmentBody: 'DTCP Haryana', tenderId: 'DTCP/CLU/2025/NG', anticipatedPriceImpact: 20 },
  { id: 'INF-DEL-007', city: 'delhi_ncr', zone: 'del_jewar', name: 'Jewar Industrial Hub & Logistics Park', type: 'smart_city', status: 'approved', budget: 8500, budgetUnit: 'Cr', startDate: '2026-Q3', expectedCompletion: '2031-Q2', completionPct: 0, lat: 28.1500, lng: 77.5700, impactRadiusKm: 10.0, governmentBody: 'YEIDA', tenderId: 'YEIDA/ILP/2026/001', anticipatedPriceImpact: 35 },
  { id: 'INF-DEL-008', city: 'delhi_ncr', zone: 'del_gurgaon_sec', name: 'Golf Course Extension Road Widening', type: 'road', status: 'under_construction', budget: 1200, budgetUnit: 'Cr', startDate: '2025-Q1', expectedCompletion: '2027-Q1', completionPct: 20, lat: 28.4089, lng: 77.0540, impactRadiusKm: 3.0, governmentBody: 'GMDA', tenderId: 'GMDA/RD/2025/GCE', anticipatedPriceImpact: 8 },

  // ----- CHENNAI -----
  { id: 'INF-CHE-001', city: 'chennai', zone: 'che_kelambakkam', name: 'Chennai Metro Phase 2 - OMR Extension', type: 'metro', status: 'under_construction', budget: 5800, budgetUnit: 'Cr', startDate: '2023-Q1', expectedCompletion: '2028-Q2', completionPct: 32, lat: 12.7870, lng: 80.2190, impactRadiusKm: 5.0, governmentBody: 'CMRL', tenderId: 'CMRL/PH2/OMR/2023', anticipatedPriceImpact: 22 },
  { id: 'INF-CHE-002', city: 'chennai', zone: 'che_porur', name: 'Porur-Kundrathur Bypass Road', type: 'road', status: 'under_construction', budget: 1800, budgetUnit: 'Cr', startDate: '2024-Q2', expectedCompletion: '2027-Q1', completionPct: 35, lat: 13.0382, lng: 80.1582, impactRadiusKm: 4.0, governmentBody: 'NHAI', tenderId: 'NHAI/CHE/2024/PKB', anticipatedPriceImpact: 12 },
  { id: 'INF-CHE-003', city: 'chennai', zone: 'che_omr', name: 'OMR IT Expressway Elevated Corridor', type: 'road', status: 'approved', budget: 4500, budgetUnit: 'Cr', startDate: '2026-Q1', expectedCompletion: '2029-Q2', completionPct: 0, lat: 12.9048, lng: 80.2270, impactRadiusKm: 6.0, governmentBody: 'NHAI', tenderId: 'NHAI/CHE/2026/OMRE', anticipatedPriceImpact: 18 },
  { id: 'INF-CHE-004', city: 'chennai', zone: 'che_guduvanchery', name: 'Guduvanchery Smart City Development', type: 'smart_city', status: 'approved', budget: 3200, budgetUnit: 'Cr', startDate: '2026-Q2', expectedCompletion: '2030-Q1', completionPct: 0, lat: 12.8440, lng: 80.0510, impactRadiusKm: 5.0, governmentBody: 'CMDA', tenderId: 'CMDA/SC/2026/GDV', anticipatedPriceImpact: 25 },
  { id: 'INF-CHE-005', city: 'chennai', zone: 'che_medavakkam', name: 'Medavakkam Lake Restoration & Green Belt', type: 'utility', status: 'under_construction', budget: 450, budgetUnit: 'Cr', startDate: '2025-Q1', expectedCompletion: '2026-Q4', completionPct: 40, lat: 12.9200, lng: 80.1900, impactRadiusKm: 2.0, governmentBody: 'GCC', tenderId: 'GCC/ENV/2025/MLR', anticipatedPriceImpact: 6 },

  // ----- KOLKATA -----
  { id: 'INF-KOL-001', city: 'kolkata', zone: 'kol_newtown', name: 'New Town Metro Extension (Orange Line)', type: 'metro', status: 'under_construction', budget: 4800, budgetUnit: 'Cr', startDate: '2022-Q3', expectedCompletion: '2027-Q1', completionPct: 58, lat: 22.5800, lng: 88.4810, impactRadiusKm: 4.0, governmentBody: 'KMRC', tenderId: 'KMRC/OL/2022/NT', anticipatedPriceImpact: 20 },
  { id: 'INF-KOL-002', city: 'kolkata', zone: 'kol_joka', name: 'Joka-Esplanade Metro (Purple Line)', type: 'metro', status: 'under_construction', budget: 5600, budgetUnit: 'Cr', startDate: '2020-Q1', expectedCompletion: '2026-Q4', completionPct: 72, lat: 22.4540, lng: 88.3130, impactRadiusKm: 5.0, governmentBody: 'RVNL', tenderId: 'RVNL/KOL/JE/2020', anticipatedPriceImpact: 18 },
  { id: 'INF-KOL-003', city: 'kolkata', zone: 'kol_howrah', name: 'Howrah Riverfront Redevelopment', type: 'smart_city', status: 'approved', budget: 3500, budgetUnit: 'Cr', startDate: '2026-Q1', expectedCompletion: '2030-Q1', completionPct: 0, lat: 22.5750, lng: 88.3120, impactRadiusKm: 3.0, governmentBody: 'HRBC', tenderId: 'HRBC/RF/2026/001', anticipatedPriceImpact: 22 },
  { id: 'INF-KOL-004', city: 'kolkata', zone: 'kol_barasat', name: 'Airport-Barasat Expressway', type: 'road', status: 'approved', budget: 2800, budgetUnit: 'Cr', startDate: '2026-Q2', expectedCompletion: '2029-Q1', completionPct: 0, lat: 22.7200, lng: 88.4800, impactRadiusKm: 6.0, governmentBody: 'NHAI', tenderId: 'NHAI/KOL/ABE/2026', anticipatedPriceImpact: 16 },
  { id: 'INF-KOL-005', city: 'kolkata', zone: 'kol_em_bypass', name: 'EM Bypass Grade Separator Network', type: 'flyover', status: 'under_construction', budget: 1900, budgetUnit: 'Cr', startDate: '2024-Q2', expectedCompletion: '2027-Q2', completionPct: 35, lat: 22.5100, lng: 88.4000, impactRadiusKm: 4.0, governmentBody: 'HIDCO', tenderId: 'HIDCO/GS/2024/EMB', anticipatedPriceImpact: 10 },

  // ----- AHMEDABAD -----
  { id: 'INF-AHM-001', city: 'ahmedabad', zone: 'ahm_gift_city', name: 'GIFT City Phase 2 & Metro Connectivity', type: 'smart_city', status: 'under_construction', budget: 15000, budgetUnit: 'Cr', startDate: '2022-Q1', expectedCompletion: '2028-Q4', completionPct: 40, lat: 23.1569, lng: 72.6673, impactRadiusKm: 6.0, governmentBody: 'GIFT CL', tenderId: 'GIFTCL/PH2/2022/001', anticipatedPriceImpact: 35 },
  { id: 'INF-AHM-002', city: 'ahmedabad', zone: 'ahm_sg_highway', name: 'Ahmedabad Metro Phase 1 (E-W Corridor)', type: 'metro', status: 'under_construction', budget: 6800, budgetUnit: 'Cr', startDate: '2022-Q3', expectedCompletion: '2027-Q2', completionPct: 60, lat: 23.0469, lng: 72.5100, impactRadiusKm: 4.0, governmentBody: 'MEGA', tenderId: 'MEGA/PH1/2022/EW', anticipatedPriceImpact: 18 },
  { id: 'INF-AHM-003', city: 'ahmedabad', zone: 'ahm_shela', name: 'Shela-Sanand Industrial Development CLU', type: 'clu_change', status: 'notified', budget: 0, budgetUnit: 'Cr', startDate: '2025-Q4', expectedCompletion: '2026-Q2', completionPct: 55, lat: 22.9700, lng: 72.4500, impactRadiusKm: 4.0, governmentBody: 'AUDA', tenderId: 'AUDA/CLU/2025/SS', anticipatedPriceImpact: 18 },
  { id: 'INF-AHM-004', city: 'ahmedabad', zone: 'ahm_south_bopal', name: 'South Bopal Lake Beautification & Connectivity', type: 'utility', status: 'under_construction', budget: 350, budgetUnit: 'Cr', startDate: '2025-Q2', expectedCompletion: '2026-Q4', completionPct: 25, lat: 23.0000, lng: 72.4700, impactRadiusKm: 2.0, governmentBody: 'AMC', tenderId: 'AMC/ENV/2025/SBL', anticipatedPriceImpact: 5 },
  { id: 'INF-AHM-005', city: 'ahmedabad', zone: 'ahm_naroda', name: 'Naroda-Kathwada Ring Road Section', type: 'road', status: 'under_construction', budget: 2200, budgetUnit: 'Cr', startDate: '2024-Q1', expectedCompletion: '2027-Q1', completionPct: 42, lat: 23.0900, lng: 72.6550, impactRadiusKm: 5.0, governmentBody: 'NHAI', tenderId: 'NHAI/AHM/NKR/2024', anticipatedPriceImpact: 12 }
];

// ============================================================
// LISTING / MARKET INTELLIGENCE DATA
// ============================================================

function generateListingData(zone) {
  const rng = generateSeededRandom(hashCode(zone.id));
  const isHighGrowth = zone.maturity === 'high_growth';
  const isEmerging = zone.maturity === 'emerging';
  const isMature = zone.maturity === 'mature';

  const baseListings = isMature ? 280 + rng() * 120 : isHighGrowth ? 150 + rng() * 100 : isEmerging ? 60 + rng() * 80 : 120 + rng() * 80;
  const growthRate = isHighGrowth ? 0.06 + rng() * 0.04 : isEmerging ? 0.08 + rng() * 0.05 : isMature ? 0.01 + rng() * 0.02 : 0.03 + rng() * 0.03;

  return QUARTERS.map((q, i) => {
    const seasonal = 1 + 0.08 * Math.sin((i / 4) * Math.PI * 2);
    const listings = Math.round(baseListings * Math.pow(1 + growthRate, i) * seasonal);
    const newLaunches = Math.round(listings * (0.08 + rng() * 0.12) * seasonal);
    const avgListingAge = Math.round(isMature ? 45 + rng() * 30 : isHighGrowth ? 20 + rng() * 15 : 60 + rng() * 40);
    const searchVolumeIndex = Math.round((50 + rng() * 30) * Math.pow(1 + growthRate * 1.5, i));
    const enquiryConversion = 2.5 + rng() * 3.5 + (isHighGrowth ? 1.5 : 0);

    return {
      quarter: q,
      activeListings: listings,
      newProjectLaunches: newLaunches,
      avgListingAgeDays: avgListingAge,
      builderTier1Pct: isMature ? 45 + rng() * 20 : 15 + rng() * 25,
      builderTier2Pct: 30 + rng() * 20,
      searchVolumeIndex: Math.min(searchVolumeIndex, 150),
      enquiryConversionPct: Math.round(enquiryConversion * 10) / 10
    };
  });
}

// ============================================================
// PRICING MATRIX DATA
// ============================================================

function generatePricingData(zone, cityId) {
  const rng = generateSeededRandom(hashCode(zone.id + '_price'));

  const cityBasePrices = {
    mumbai: 12000, pune: 6500, bangalore: 7500, hyderabad: 6000,
    delhi_ncr: 7000, chennai: 5500, kolkata: 4500, ahmedabad: 4500
  };

  const typeMultipliers = {
    premium: 2.5, premium_residential: 2.0, premium_emerging: 1.8,
    commercial_hub: 2.2, premium_commercial: 2.4, it_hub: 1.6,
    it_adjacent: 1.3, emerging_it: 1.2, commercial_corridor: 1.5,
    planned_township: 1.3, residential: 1.1, suburban: 1.0,
    emerging_suburb: 0.85, emerging_corridor: 1.1, new_corridor: 0.95,
    new_development: 0.9, affordable: 0.65, greenfield: 0.5,
    airport_zone: 0.6, redevelopment: 0.9, industrial_adjacent: 0.75,
    special_economic_zone: 1.4, it_emerging: 0.9
  };

  const multiplier = typeMultipliers[zone.type] || 1.0;
  const baseRTM = Math.round(cityBasePrices[cityId] * multiplier * (0.9 + rng() * 0.2));

  const isHighGrowth = zone.maturity === 'high_growth';
  const isEmerging = zone.maturity === 'emerging';
  const appreciationRate = isHighGrowth ? 0.025 + rng() * 0.02 : isEmerging ? 0.03 + rng() * 0.025 : 0.01 + rng() * 0.015;

  return QUARTERS.map((q, i) => {
    const rtmPrice = Math.round(baseRTM * Math.pow(1 + appreciationRate, i));
    const ucDiscount = 0.15 + rng() * 0.1;
    const ucPrice = Math.round(rtmPrice * (1 - ucDiscount + i * 0.005));
    const resalePrice = Math.round(rtmPrice * (1.02 + rng() * 0.08));
    const floorPremium = 1.5 + rng() * 1.5;
    const negotiationMargin = 3 + rng() * 5;

    return {
      quarter: q,
      rtmPricePerSqft: rtmPrice,
      ucPricePerSqft: ucPrice,
      resalePricePerSqft: resalePrice,
      floorPremiumPctPerFloor: Math.round(floorPremium * 10) / 10,
      parkingPremium: Math.round(200000 + rng() * 500000),
      negotiationMarginPct: Math.round(negotiationMargin * 10) / 10,
      qoqAppreciation: i > 0 ? Math.round(appreciationRate * 100 * 10) / 10 + (rng() - 0.5) * 1.5 : 0
    };
  });
}

// ============================================================
// RENTAL INTELLIGENCE DATA
// ============================================================

function generateRentalData(zone, cityId) {
  const rng = generateSeededRandom(hashCode(zone.id + '_rental'));

  const cityBaseRentPerSqft = {
    mumbai: 35, pune: 18, bangalore: 22, hyderabad: 16,
    delhi_ncr: 20, chennai: 15, kolkata: 12, ahmedabad: 12
  };

  const typeMultipliers = {
    premium: 2.0, premium_residential: 1.8, commercial_hub: 1.9,
    premium_commercial: 2.1, it_hub: 1.5, planned_township: 1.2,
    residential: 1.0, suburban: 0.9, affordable: 0.6, emerging_suburb: 0.7,
    premium_emerging: 1.4, it_adjacent: 1.2, emerging_it: 0.9,
    commercial_corridor: 1.3, emerging_corridor: 0.85, new_corridor: 0.75,
    new_development: 0.7, greenfield: 0.45, airport_zone: 0.5,
    redevelopment: 0.85, industrial_adjacent: 0.65,
    special_economic_zone: 1.3, it_emerging: 0.8
  };

  const multiplier = typeMultipliers[zone.type] || 1.0;
  const baseRent = cityBaseRentPerSqft[cityId] * multiplier * (0.9 + rng() * 0.2);

  const isMature = zone.maturity === 'mature';

  return QUARTERS.map((q, i) => {
    const rentGrowth = 0.008 + rng() * 0.012;
    const monthlyRentPerSqft = Math.round(baseRent * Math.pow(1 + rentGrowth, i) * 100) / 100;
    const vacancyRate = isMature ? 3 + rng() * 5 : 8 + rng() * 12;
    const corporateLeasePct = zone.type.includes('it') || zone.type.includes('commercial') ? 40 + rng() * 30 : 10 + rng() * 20;
    const avgLeaseDuration = isMature ? 18 + rng() * 18 : 11 + rng() * 12;
    const depositMultiple = 6 + rng() * 6;

    return {
      quarter: q,
      monthlyRentPerSqft,
      vacancyRatePct: Math.round(vacancyRate * 10) / 10,
      corporateLeasePct: Math.round(corporateLeasePct),
      individualLeasePct: Math.round(100 - corporateLeasePct),
      avgLeaseDurationMonths: Math.round(avgLeaseDuration),
      depositMultiple: Math.round(depositMultiple * 10) / 10,
      occupancyRatePct: Math.round((100 - vacancyRate) * 10) / 10
    };
  });
}

// ============================================================
// HISTORICAL CORRELATION DATA
// ============================================================

const HISTORICAL_CORRELATIONS = [
  { projectType: 'metro', avgPriceImpactPct: 22, avgTimeToImpactMonths: 18, sampleSize: 15 },
  { projectType: 'airport', avgPriceImpactPct: 38, avgTimeToImpactMonths: 36, sampleSize: 4 },
  { projectType: 'road', avgPriceImpactPct: 12, avgTimeToImpactMonths: 12, sampleSize: 28 },
  { projectType: 'flyover', avgPriceImpactPct: 8, avgTimeToImpactMonths: 6, sampleSize: 18 },
  { projectType: 'smart_city', avgPriceImpactPct: 30, avgTimeToImpactMonths: 30, sampleSize: 8 },
  { projectType: 'clu_change', avgPriceImpactPct: 18, avgTimeToImpactMonths: 6, sampleSize: 12 },
  { projectType: 'utility', avgPriceImpactPct: 6, avgTimeToImpactMonths: 12, sampleSize: 20 },
  { projectType: 'sewage', avgPriceImpactPct: 5, avgTimeToImpactMonths: 8, sampleSize: 14 },
  { projectType: 'railway', avgPriceImpactPct: 15, avgTimeToImpactMonths: 24, sampleSize: 10 },
  { projectType: 'bus_rapid', avgPriceImpactPct: 10, avgTimeToImpactMonths: 12, sampleSize: 6 }
];

// ============================================================
// UTILITY
// ============================================================

function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return Math.abs(hash) + 1;
}

// ============================================================
// COMPILED DATA ACCESSOR
// ============================================================

function getAllZonesFlat() {
  const all = [];
  for (const cityId of Object.keys(ZONES)) {
    for (const zone of ZONES[cityId]) {
      all.push(zone);
    }
  }
  return all;
}

function getZoneData(zoneId) {
  for (const cityId of Object.keys(ZONES)) {
    const zone = ZONES[cityId].find(z => z.id === zoneId);
    if (zone) {
      return {
        zone,
        cityId,
        city: CITIES[cityId],
        listings: generateListingData(zone),
        pricing: generatePricingData(zone, cityId),
        rental: generateRentalData(zone, cityId),
        infrastructure: INFRASTRUCTURE_PROJECTS.filter(p => p.zone === zoneId)
      };
    }
  }
  return null;
}

function getCityData(cityId) {
  const zones = ZONES[cityId] || [];
  return zones.map(zone => ({
    zone,
    cityId,
    city: CITIES[cityId],
    listings: generateListingData(zone),
    pricing: generatePricingData(zone, cityId),
    rental: generateRentalData(zone, cityId),
    infrastructure: INFRASTRUCTURE_PROJECTS.filter(p => p.zone === zone.id)
  }));
}

function getInfrastructureByCity(cityId) {
  return INFRASTRUCTURE_PROJECTS.filter(p => p.city === cityId);
}

// Export
window.MockData = {
  CITIES,
  ZONES,
  QUARTERS,
  INFRASTRUCTURE_PROJECTS,
  HISTORICAL_CORRELATIONS,
  getAllZonesFlat,
  getZoneData,
  getCityData,
  getInfrastructureByCity,
  generateListingData,
  generatePricingData,
  generateRentalData,
  hashCode
};
