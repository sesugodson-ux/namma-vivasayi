export const FARMER_ID = 'f1';

export const FARMERS = {
  f1: {
    id: 'f1',
    name: 'Murugan Selvam',
    age: '42',
    village: 'Lalgudi, Tiruchirappalli',
    district: 'Tiruchirappalli',
    districtTa: 'திருச்சிராப்பள்ளி',
    pattaNumber: 'TRY/LRS/2291/04',
    farmerCode: 'UZ-TRY-1001',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=85',
    land: 4.2,
    since: 2019,
    completedOrders: 184,
    rating: 4.9,
  },
  f2: {
    id: 'f2',
    name: 'Lakshmi Ammal',
    age: '47',
    village: 'Aranthangi, Pudukkottai',
    district: 'Pudukkottai',
    districtTa: 'புதுக்கோட்டை',
    pattaNumber: 'PDK/ART/1108/09',
    farmerCode: 'UZ-PDK-2042',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=85',
    land: 2.8,
    since: 2021,
    completedOrders: 96,
    rating: 4.8,
  },
  f3: {
    id: 'f3',
    name: 'Karthikeyan R',
    age: '39',
    village: 'Orathanadu, Thanjavur',
    district: 'Thanjavur',
    districtTa: 'தஞ்சாவூர்',
    pattaNumber: 'TNJ/ORT/5412/02',
    farmerCode: 'UZ-TNJ-3087',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=85',
    land: 7,
    since: 2017,
    completedOrders: 321,
    rating: 4.9,
  },
  f4: {
    id: 'f4',
    name: 'Valliammai P',
    age: '44',
    village: 'Kodumudi, Erode',
    district: 'Erode',
    districtTa: 'ஈரோடு',
    pattaNumber: 'ERD/KDM/8834/11',
    farmerCode: 'UZ-ERD-4105',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=85',
    land: 3.5,
    since: 2020,
    completedOrders: 147,
    rating: 4.7,
  },
};

export const DISTRICTS = ['Tiruchirappalli', 'Pudukkottai', 'Thanjavur', 'Madurai', 'Salem', 'Erode'];

export const DISTRICT_TAMIL = {
  Tiruchirappalli: 'திருச்சிராப்பள்ளி',
  Pudukkottai: 'புதுக்கோட்டை',
  Thanjavur: 'தஞ்சாவூர்',
  Madurai: 'மதுரை',
  Salem: 'சேலம்',
  Erode: 'ஈரோடு',
};

export const IMAGE_FALLBACK =
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85';

export const CROP_IMAGE_PRESETS = [
  {
    key: 'rice',
    label: 'Rice / Grain',
    labelTa: 'அரிசி / தானியம்',
    url: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=1200&q=90',
  },
  {
    key: 'onion',
    label: 'Onions / Garlic',
    labelTa: 'வெங்காயம் / பூண்டு',
    url: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=1200&q=90',
  },
  {
    key: 'banana',
    label: 'Banana / Fruit',
    labelTa: 'வாழைப்பழம் / பழம்',
    url: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=1200&q=90',
  },
  {
    key: 'tomato',
    label: 'Tomato / Veg',
    labelTa: 'தக்காளி / காய்கறி',
    url: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=1200&q=90',
  },
  {
    key: 'turmeric',
    label: 'Turmeric / Spice',
    labelTa: 'மஞ்சள் / மசாலா',
    url: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=1200&q=90',
  },
  {
    key: 'greens',
    label: 'Fresh Greens / Harvest',
    labelTa: 'கீரை / புதிய விளைச்சல்',
    url: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=90',
  },
];

export function resolveCropImage(name = '', customImage = '') {
  if (customImage?.trim()) return customImage.trim();
  const q = name.toLowerCase();
  if (q.includes('rice') || q.includes('paddy') || q.includes('ponni') || q.includes('அரிசி')) {
    return CROP_IMAGE_PRESETS[0].url;
  }
  if (q.includes('onion') || q.includes('வெங்காயம்')) {
    return CROP_IMAGE_PRESETS[1].url;
  }
  if (q.includes('banana') || q.includes('வாழை')) {
    return CROP_IMAGE_PRESETS[2].url;
  }
  if (q.includes('tomato') || q.includes('தக்காளி')) {
    return CROP_IMAGE_PRESETS[3].url;
  }
  if (q.includes('turmeric') || q.includes('மஞ்சள்') || q.includes('spice')) {
    return CROP_IMAGE_PRESETS[4].url;
  }
  if (q.includes('groundnut') || q.includes('peanut') || q.includes('நிலக்கடலை')) {
    return 'https://images.unsplash.com/photo-1567892737950-30c4db37cd89?auto=format&fit=crop&w=1200&q=90';
  }
  if (q.includes('coconut') || q.includes('தேங்காய்')) {
    return 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?auto=format&fit=crop&w=1200&q=90';
  }
  return CROP_IMAGE_PRESETS[5].url;
}

export const CROPS = [
  {
    id: 'c1',
    name: 'Ponni Rice',
    nameTa: 'பொன்னி அரிசி',
    image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=1200&q=90',
    farmerId: 'f3',
    farmerName: 'Karthikeyan R',
    district: 'Thanjavur',
    price: 62,
    stock: 850,
    dateSown: '2026-07-10',
    procurementDate: '2026-11-18',
    harvest: '2026-11-18',
    fertilizersUsed: 'Panchagavya & Vermicompost',
    desc: 'Sun-dried, stone-polished Ponni raw rice from Cauvery delta fields.',
    descTa: 'காவிரி டெல்டா வயல்களில் விளைந்த, வெயிலில் உலர்த்தப்பட்ட பொன்னி பச்சரிசி.',
  },
  {
    id: 'c2',
    name: 'Small Onions',
    nameTa: 'சின்ன வெங்காயம்',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=1200&q=90',
    farmerId: 'f1',
    farmerName: 'Murugan Selvam',
    district: 'Tiruchirappalli',
    price: 74,
    stock: 320,
    dateSown: '2026-08-22',
    procurementDate: '2026-11-24',
    harvest: '2026-11-24',
    fertilizersUsed: 'Farmyard Manure & Neem Cake',
    desc: 'Fresh sambar onions, hand-sorted and cured for 5 days.',
    descTa: 'புதிதாக அறுவடை செய்து, கையால் தேர்ந்தெடுத்து ஐந்து நாட்கள் பதப்படுத்திய சாம்பார் வெங்காயம்.',
  },
  {
    id: 'c3',
    name: 'Banana (Poovan)',
    nameTa: 'பூவன் வாழைப்பழம்',
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=1200&q=90',
    farmerId: 'f1',
    farmerName: 'Murugan Selvam',
    district: 'Tiruchirappalli',
    price: 48,
    stock: 540,
    dateSown: '2026-01-14',
    procurementDate: '2026-11-27',
    harvest: '2026-11-27',
    fertilizersUsed: 'Organic Compost & Potash',
    desc: 'Naturally ripened Poovan bananas from Lalgudi belt.',
    descTa: 'லால்குடி பகுதியில் இயற்கையாகப் பழுத்த பூவன் வாழைப்பழங்கள்.',
  },
  {
    id: 'c4',
    name: 'Groundnut',
    nameTa: 'நிலக்கடலை',
    image: 'https://images.unsplash.com/photo-1567892737950-30c4db37cd89?auto=format&fit=crop&w=1200&q=90',
    farmerId: 'f2',
    farmerName: 'Lakshmi Ammal',
    district: 'Pudukkottai',
    price: 96,
    stock: 210,
    dateSown: '2026-07-18',
    procurementDate: '2026-11-12',
    harvest: '2026-11-12',
    fertilizersUsed: 'Gypsum & Bio-fertilizer',
    desc: 'Bold-kernel groundnut, ideal for cold-pressed oil and snacks.',
    descTa: 'செக்கு எண்ணெய் மற்றும் சிற்றுண்டிகளுக்கு ஏற்ற பெரிய பருப்பு நிலக்கடலை.',
  },
  {
    id: 'c5',
    name: 'Turmeric (Erode)',
    nameTa: 'ஈரோடு மஞ்சள்',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=1200&q=90',
    farmerId: 'f4',
    farmerName: 'Valliammai P',
    district: 'Erode',
    price: 130,
    stock: 140,
    dateSown: '2026-02-08',
    procurementDate: '2026-10-30',
    harvest: '2026-10-30',
    fertilizersUsed: 'Cow Dung Compost & Azospirillum',
    desc: 'High-curcumin finger turmeric, boiled and sun-dried.',
    descTa: 'அதிக குர்குமின் கொண்ட விரலி மஞ்சள், வேகவைத்து வெயிலில் உலர்த்தப்பட்டது.',
  },
  {
    id: 'c6',
    name: 'Tomato (Naatu)',
    nameTa: 'நாட்டு தக்காளி',
    image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=1200&q=90',
    farmerId: 'f2',
    farmerName: 'Lakshmi Ammal',
    district: 'Pudukkottai',
    price: 32,
    stock: 400,
    dateSown: '2026-09-05',
    procurementDate: '2026-11-29',
    harvest: '2026-11-29',
    fertilizersUsed: 'Vermicompost & Seaweed Extract',
    desc: 'Country tomatoes, vine-ripened, picked this morning.',
    descTa: 'கொடியிலேயே பழுத்த நாட்டு தக்காளிகள் இன்று காலை அறுவடை செய்யப்பட்டன.',
  },
  {
    id: 'c7',
    name: 'Fresh Coconuts',
    nameTa: 'இளநீர் தேங்காய்',
    image: 'https://images.unsplash.com/photo-1553909489-cd47e0ef937f?auto=format&fit=crop&w=1200&q=90',
    farmerId: 'f3',
    farmerName: 'Karthikeyan R',
    district: 'Thanjavur',
    price: 38,
    stock: 260,
    dateSown: '2021-06-15',
    procurementDate: '2026-11-28',
    harvest: '2026-11-28',
    fertilizersUsed: 'Coir Pith Compost & Neem Cake',
    desc: 'Fresh coconuts harvested from local family farms.',
    descTa: 'உள்ளூர் குடும்ப விவசாய நிலங்களில் அறுவடை செய்யப்பட்ட புதிய தேங்காய்கள்.',
  },
];

export const ORDERS = [
  {
    id: 'ORD-1042',
    cropId: 'c2',
    qty: 10,
    total: 740,
    status: 'ready',
    farmerId: 'f1',
    customerName: 'Anitha K',
    customerAddress: '14 Anna Nagar, Chennai',
    date: '2026-11-28',
  },
  {
    id: 'ORD-1045',
    cropId: 'c3',
    qty: 6,
    total: 288,
    status: 'placed',
    farmerId: 'f1',
    customerName: 'Rahim S',
    customerAddress: '45 RS Puram, Coimbatore',
    date: '2026-11-30',
  },
  {
    id: 'ORD-1046',
    cropId: 'c2',
    qty: 5,
    total: 370,
    status: 'confirmed',
    farmerId: 'f1',
    customerName: 'Divya M',
    customerAddress: '9 KK Nagar, Madurai',
    date: '2026-11-30',
  },
  {
    id: 'ORD-1031',
    cropId: 'c1',
    qty: 25,
    total: 1550,
    status: 'delivered',
    farmerId: 'f3',
    customerId: 'demo-customer',
    customerEmail: 'customer@nammavivasayi.in',
    customerName: 'Demo Customer',
    customerAddress: '12 Market Road, Chennai, Tamil Nadu, 600001',
    date: '2026-11-20',
  },
];
