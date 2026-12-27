import { Experience } from '../types';

export const PESHAWAR_EXPERIENCES: Experience[] = [
  // 1. Sethi House Complex
  {
    id: 'exp_sethi_house',
    name: 'Sethi House Complex',
    urduName: 'سیٹھی ہاؤس کمپلیکس',
    category: 'heritage',
    location: {
      area: 'Old City (Andar Shehr)',
      address: 'Sethi Mohallah, Bazaar Kalan, Peshawar Old City',
      lat: 34.0135,
      lng: 71.5802,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'Malik Saad Shaheed Station'
    },
    pricing: {
      averageCostPerPerson: 100,
      childCostPerPerson: 50,
      seniorCostPerPerson: 50,
      entryFeePerPerson: 100,
      tier: 'budget',
      pricingNote: 'Nominal conservation ticket; children under 10 half price'
    },
    timing: {
      openHour: '09:00',
      closeHour: '17:00',
      closedDays: ['Monday'],
      bestTimeToVisit: 'morning',
      typicalDurationMinutes: 60
    },
    accessibility: {
      wheelchairAccessible: false,
      elderlyFriendly: false,
      strollerFriendly: false,
      physicalExertionLevel: 'moderate',
      notes: 'Historical basement (tahkhana) and upper haveli balconies have narrow, steep stone staircases without handrails or elevator access.'
    },
    culturalStory:
      'Built in 1884 by wealthy merchant Karim Bakhsh Sethi, this 12-room haveli reflects Central Asian and Bukharan trade connections. Intricate deodar timber ceilings, stained-glass clerestories, and chimney flues illustrate the refined taste of Peshawar silk and tea traders.',
    insiderTip: 'Step into the cool subterranean cellar (tahkhana) to observe the natural air-duct cooling system engineered before electricity.',
    offers: [
      {
        offerId: 'off_sethi_family',
        title: 'Heritage Family Pass',
        description: '20% off combined entry for groups of 4 or more on weekdays.',
        discountType: 'percentage',
        discountValue: 20,
        minimumSpendingPKR: 300,
        validDays: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        validFromHour: '09:00',
        validToHour: '16:00',
        expirationDate: '2027-12-31',
        applicableGroupSizeMin: 4,
        simulatedOffer: true
      }
    ],
    tags: ['history', 'architecture', 'woodwork', 'central-asia', 'haveli'],
    operationalDataDisclaimer: 'Authentic heritage site. Pricing, hours and offers are simulated model parameters for Rawaan journey planning.'
  },

  // 2. Gor Khatri & Archaeological Cellars
  {
    id: 'exp_gor_khatri',
    name: 'Gor Khatri & Mughal Caravanserai',
    urduName: 'گور گٹھڑی سرائے اور مغل آثار',
    category: 'heritage',
    location: {
      area: 'Old City (Andar Shehr)',
      address: 'Highest point of Peshawar Old City, near Chowk Yadgar',
      lat: 34.0121,
      lng: 71.5839,
      indoorOutdoor: 'mixed',
      nearestBrtStation: 'Malik Saad Shaheed Station'
    },
    pricing: {
      averageCostPerPerson: 80,
      childCostPerPerson: 40,
      seniorCostPerPerson: 40,
      entryFeePerPerson: 80,
      tier: 'budget',
      pricingNote: 'Archaeological site pass'
    },
    timing: {
      openHour: '09:00',
      closeHour: '16:30',
      closedDays: ['Monday'],
      bestTimeToVisit: 'morning',
      typicalDurationMinutes: 75
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Paved central caravanserai courtyard with ramp access to main archaeological pavilion.'
    },
    culturalStory:
      'Mentioned by Babur in the Baburnama (1519) and converted into a royal caravanserai by Jahanara Begum (daughter of Shah Jahan), Gor Khatri spans over 2,000 years of documented urban living, featuring ancient Buddhist monastic levels and the historic Gorakhnath temple.',
    insiderTip: 'Visit the small on-site artisan wing where traditional calligraphers and miniature craftsmen demonstrate ancestral crafts.',
    offers: [],
    tags: ['mughal', 'archaeology', 'caravanserai', 'baburnama', 'panoramic-view'],
    operationalDataDisclaimer: 'Authentic heritage monument. Operational timings and ticketing are simulated for demonstration.'
  },

  // 3. Qissa Khwani Storytellers Tea Alley
  {
    id: 'exp_qissa_khwani',
    name: 'Qissa Khwani Bazaar & Kahwa Chana',
    urduName: 'قصہ خوانی بازار اور روایتی قہوہ خانہ',
    category: 'social',
    location: {
      area: 'Old City (Andar Shehr)',
      address: 'Qissa Khwani Bazaar, Central Old City',
      lat: 34.0089,
      lng: 71.5714,
      indoorOutdoor: 'mixed',
      nearestBrtStation: 'Khyber Bazaar Station'
    },
    pricing: {
      averageCostPerPerson: 150,
      childCostPerPerson: 100,
      seniorCostPerPerson: 120,
      entryFeePerPerson: 0,
      tier: 'budget',
      pricingNote: 'Tea and light snacks cost; public bazaar entry is free'
    },
    timing: {
      openHour: '08:00',
      closeHour: '22:30',
      closedDays: [],
      bestTimeToVisit: 'afternoon',
      typicalDurationMinutes: 50
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Main heritage street is paved with broad pedestrian sidewalks; tea shops have ground-level floor and takht seating.'
    },
    culturalStory:
      'The historic "Bazaar of Storytellers" was the vibrant terminus where Silk Road caravanners, horse traders, and travelers gathered around boiling brass samovars to trade news, gossip, and epic folklore over green tea scented with green cardamom.',
    insiderTip: 'Order pure Peshawari Kahwa with a bowl of roasted almonds and raisins; ask for saffron-infused kahwa on cool days.',
    offers: [
      {
        offerId: 'off_qissa_tea_tray',
        title: 'Caravan Samovar Tray Discount',
        description: 'Flat PKR 150 off total bill when ordering 4 or more cups of special cardamom kahwa with dry fruit.',
        discountType: 'flat',
        discountValue: 150,
        minimumSpendingPKR: 600,
        validDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        validFromHour: '10:00',
        validToHour: '21:00',
        expirationDate: '2027-12-31',
        applicableGroupSizeMin: 3,
        simulatedOffer: true
      }
    ],
    tags: ['tea', 'storytelling', 'silk-road', 'kahwa', 'culture', 'people-watching'],
    operationalDataDisclaimer: 'Iconic public bazaar. Pricing and tea house offers are simulated for realistic planning calculations.'
  },

  // 4. Peshawar Museum (Gandhara Heritage)
  {
    id: 'exp_peshawar_museum',
    name: 'Peshawar Museum (Gandhara Gallery)',
    urduName: 'پشاور عجائب گھر (گندھارا گیلری)',
    category: 'heritage',
    location: {
      area: 'Saddar Cantonment',
      address: 'Sher Shah Suri Road, Cantonment Area',
      lat: 34.0072,
      lng: 71.5621,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'Saddar / Railway Station'
    },
    pricing: {
      averageCostPerPerson: 100,
      childCostPerPerson: 40,
      seniorCostPerPerson: 50,
      entryFeePerPerson: 100,
      tier: 'budget',
      pricingNote: 'Subsidized government entry; free for children under 5'
    },
    timing: {
      openHour: '09:00',
      closeHour: '16:00',
      closedDays: ['Friday'],
      bestTimeToVisit: 'morning',
      typicalDurationMinutes: 80
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Fully step-free ramp entrance, wide indoor galleries with marble floors, elevator, and bench seating throughout.'
    },
    culturalStory:
      'Housed in a majestic red-brick British colonial hall built in 1907 with Indo-Saracenic arches, the museum holds the premier collection of Gandhara Greco-Buddhist art on earth, depicting the life of Siddhartha Gautama carved from Swat schist stone.',
    insiderTip: 'Don’t miss the Kanishka Casket replica and the Kalash ethnological gallery on the upper mezzanine.',
    offers: [
      {
        offerId: 'off_museum_family_entry',
        title: 'Education & Senior Concession',
        description: 'Senior citizens and children receive 50% ticket waiver automatically.',
        discountType: 'percentage',
        discountValue: 25,
        minimumSpendingPKR: 300,
        validDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Saturday', 'Sunday'],
        validFromHour: '09:00',
        validToHour: '15:30',
        expirationDate: '2027-12-31',
        applicableGroupSizeMin: 4,
        simulatedOffer: true
      }
    ],
    tags: ['gandhara', 'buddhism', 'museum', 'indo-saracenic', 'sculpture', 'accessible'],
    operationalDataDisclaimer: 'World-renowned museum. Operating schedule and ticket rates represent simulated operational inputs.'
  },

  // 5. Mahabat Khan Mosque
  {
    id: 'exp_mahabat_khan',
    name: 'Mahabat Khan Mosque',
    urduName: 'مسجد مہابت خان',
    category: 'heritage',
    location: {
      area: 'Old City (Andar Shehr)',
      address: 'Andar Shehr Bazaar, Peshawar Old City',
      lat: 34.0113,
      lng: 71.5752,
      indoorOutdoor: 'mixed',
      nearestBrtStation: 'Khyber Bazaar Station'
    },
    pricing: {
      averageCostPerPerson: 0,
      childCostPerPerson: 0,
      seniorCostPerPerson: 0,
      entryFeePerPerson: 0,
      tier: 'free',
      pricingNote: 'Free holy site; voluntary donation box for restoration'
    },
    timing: {
      openHour: '08:30',
      closeHour: '18:00',
      closedDays: [],
      bestTimeToVisit: 'morning',
      typicalDurationMinutes: 45
    },
    accessibility: {
      wheelchairAccessible: false,
      elderlyFriendly: true,
      strollerFriendly: false,
      physicalExertionLevel: 'low',
      notes: 'Entry steps into ablution courtyard; respectful modest attire required. Wheelchair access is limited at doorway threshold.'
    },
    culturalStory:
      'Commissioned in 1670 by Nawab Mahabat Khan, Mughal Governor of Peshawar under Emperor Aurangzeb. Its towering white minarets, central marble ablution pool, and breathtaking Persian fresco tilework mirror the imperial Mughal architectural legacy of Lahore and Delhi.',
    insiderTip: 'Look up at the prayer chamber ceiling to admire the restored vegetal and floral arabesque frescoes that have survived 350 years.',
    offers: [],
    tags: ['mughal', 'frescoes', 'mosque', 'spirituality', 'free', 'architecture'],
    operationalDataDisclaimer: 'Operating religious heritage site. Simulated visit guidelines and prayer windows.'
  },

  // 6. Namak Mandi Shinwari Karahi
  {
    id: 'exp_namak_mandi_karahi',
    name: 'Namak Mandi Shinwari Karahi',
    urduName: 'نمک منڈی شنواری کڑاہی و تکہ',
    category: 'food',
    location: {
      area: 'Old City (Andar Shehr)',
      address: 'Namak Mandi Square, Old Peshawar',
      lat: 34.0048,
      lng: 71.5746,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'Khyber Bazaar Station'
    },
    pricing: {
      averageCostPerPerson: 1100,
      childCostPerPerson: 600,
      seniorCostPerPerson: 850,
      entryFeePerPerson: 0,
      tier: 'moderate',
      pricingNote: 'Includes fresh lamb Karahi cooked in natural dumba fat, hot tandoori naan, and green salad'
    },
    timing: {
      openHour: '12:00',
      closeHour: '23:30',
      closedDays: [],
      bestTimeToVisit: 'afternoon',
      typicalDurationMinutes: 75
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Ground floor family halls with air-conditioned seating and ramped entrance from main lane.'
    },
    culturalStory:
      'Namak Mandi ("Salt Market") was anciently the rock-salt trading depot. Today it is the global capital of indigenous Pashtun meat craft. Shinwari lamb is salted and cooked solely in its own rendered sheep tail fat (dumba) with fresh tomatoes, ginger, and green chillies without overpowering spices.',
    insiderTip: 'Ask for "kacha tamatar" preparation and pair your karahi with fresh patteer naan baked on the round clay tandoor.',
    offers: [
      {
        offerId: 'off_namak_mandi_family',
        title: 'Shinwari Family Feast Privilege',
        description: '10% discount on orders exceeding PKR 3,500, plus complimentary hot green tea with almonds.',
        discountType: 'percentage',
        discountValue: 10,
        minimumSpendingPKR: 3500,
        validDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Saturday', 'Sunday'],
        validFromHour: '12:00',
        validToHour: '17:00',
        expirationDate: '2027-12-31',
        applicableGroupSizeMin: 4,
        simulatedOffer: true
      }
    ],
    tags: ['shinwari', 'karahi', 'mutton', 'pashtun-cuisine', 'culinary-landmark', 'food'],
    operationalDataDisclaimer: 'Authentic Peshawar gastronomy. Pricing and group discount terms are simulated for planning simulation.'
  },

  // 7. Jalil Kabab House (Chapli Kabab)
  {
    id: 'exp_jalil_kabab',
    name: 'Jalil Kabab House',
    urduName: 'جلیل کباب ہاؤس (چپلی کباب)',
    category: 'food',
    location: {
      area: 'Old City (Andar Shehr)',
      address: 'Khyber Bazaar, near Cinema Road, Peshawar',
      lat: 34.0098,
      lng: 71.5684,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'Khyber Bazaar Station'
    },
    pricing: {
      averageCostPerPerson: 450,
      childCostPerPerson: 250,
      seniorCostPerPerson: 350,
      entryFeePerPerson: 0,
      tier: 'budget',
      pricingNote: 'Special minced beef chapli kabab with bone marrow and tandoori naan'
    },
    timing: {
      openHour: '11:00',
      closeHour: '23:00',
      closedDays: [],
      bestTimeToVisit: 'afternoon',
      typicalDurationMinutes: 50
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Dedicated family dining section on ground floor; accessible entryway.'
    },
    culturalStory:
      'Peshawari Chapli Kabab was crafted for hardy frontiersmen requiring energy and spice. Hand-minced local beef is seasoned with dried pomegranate seeds (anardana), crushed coriander, ginger, sliced tomatoes, and fried on enormous shallow cast-iron griddles in pure marrow tallow.',
    insiderTip: 'Request your kabab "maghaz wala" (topped with melted marrow) for the true historical Peshawar flavor.',
    offers: [
      {
        offerId: 'off_jalil_lunch_deal',
        title: 'Chapli Kabab Lunch Combo',
        description: 'PKR 250 off any family order of 5 or more kababs during afternoon lunch hours.',
        discountType: 'flat',
        discountValue: 250,
        minimumSpendingPKR: 1500,
        validDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        validFromHour: '12:00',
        validToHour: '16:00',
        expirationDate: '2027-12-31',
        applicableGroupSizeMin: 3,
        simulatedOffer: true
      }
    ],
    tags: ['chapli-kabab', 'street-food', 'beef', 'heritage-flavor', 'budget-friendly'],
    operationalDataDisclaimer: 'World-famous food stall. Menu pricing and discount rules are model approximations.'
  },

  // 8. Charsi Tikka & Dumba Feast
  {
    id: 'exp_charsi_tikka',
    name: 'Charsi Tikka (Nisar Charsi)',
    urduName: 'نثار چرسی تکہ و باربی کیو',
    category: 'food',
    location: {
      area: 'Old City (Andar Shehr)',
      address: 'Namak Mandi, Peshawar',
      lat: 34.0042,
      lng: 71.5741,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'Khyber Bazaar Station'
    },
    pricing: {
      averageCostPerPerson: 1000,
      childCostPerPerson: 500,
      seniorCostPerPerson: 800,
      entryFeePerPerson: 0,
      tier: 'moderate',
      pricingNote: 'Charcoal grilled mutton dumba skewers and lamb ribs'
    },
    timing: {
      openHour: '12:30',
      closeHour: '00:00',
      closedDays: [],
      bestTimeToVisit: 'evening',
      typicalDurationMinutes: 70
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Ramp entrance into the family dining hall, wide aisles between booths.'
    },
    culturalStory:
      'Named affectionately after its colorful founder Nisar Khan, this eatery is celebrated across the subcontinent for its unadorned barbecue: prime skewered fat-tailed sheep meat salted and seared over smokeless babool wood charcoal.',
    insiderTip: 'Order half-kg dumba karahi alongside the skewers so you enjoy both dry char-grill and succulent stew textures.',
    offers: [],
    tags: ['bbq', 'dumba-tikka', 'tradition', 'namak-mandi', 'authentic'],
    operationalDataDisclaimer: 'Legendary culinary institution. Simulated operational prices.'
  },

  // 9. Jan’s Deli & Bakery
  {
    id: 'exp_jans_deli',
    name: "Jan's Deli & Cafe",
    urduName: 'جانز ڈیلی اینڈ کیفے (صدر)',
    category: 'social',
    location: {
      area: 'Saddar Cantonment',
      address: 'Islamia Road, Saddar Cantonment, Peshawar',
      lat: 34.0021,
      lng: 71.5512,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'Saddar Station'
    },
    pricing: {
      averageCostPerPerson: 350,
      childCostPerPerson: 250,
      seniorCostPerPerson: 300,
      entryFeePerPerson: 0,
      tier: 'budget',
      pricingNote: 'Artisan tea, fresh almond pastries, savoury club sandwiches'
    },
    timing: {
      openHour: '08:30',
      closeHour: '22:00',
      closedDays: [],
      bestTimeToVisit: 'afternoon',
      typicalDurationMinutes: 45
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Level street entrance, modern air-conditioned cafe with comfortable armchair seating ideal for seniors.'
    },
    culturalStory:
      "Since the mid-20th century, Jan's has served as the dignified afternoon gathering parlor for Peshawar's educators, artists, and families seeking European-style bakery craft infused with Khyber hospitality.",
    insiderTip: 'Try the signature almond tarts and pistachio tea cake with traditional English breakfast or Peshawari cardamom tea.',
    offers: [
      {
        offerId: 'off_jans_tea_break',
        title: 'Afternoon High-Tea Saving',
        description: '15% off total bill for orders placed between 14:30 and 17:30 on weekdays.',
        discountType: 'percentage',
        discountValue: 15,
        minimumSpendingPKR: 1000,
        validDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        validFromHour: '14:30',
        validToHour: '17:30',
        expirationDate: '2027-12-31',
        applicableGroupSizeMin: 2,
        simulatedOffer: true
      }
    ],
    tags: ['cafe', 'bakery', 'saddar', 'quiet', 'family-friendly', 'senior-friendly'],
    operationalDataDisclaimer: 'Historical Cantonment bakery. Rates and timing are simulated for Rawaan.'
  },

  // 10. Shirin Mahal Sweets (Peshawari Halwa)
  {
    id: 'exp_shirin_mahal',
    name: 'Shirin Mahal Heritage Confectioners',
    urduName: 'شیریں محل روایتی مٹھائی',
    category: 'craft',
    location: {
      area: 'Saddar Cantonment',
      address: 'Saddar Road, Cantonment Market',
      lat: 34.0041,
      lng: 71.5548,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'Saddar Station'
    },
    pricing: {
      averageCostPerPerson: 250,
      childCostPerPerson: 200,
      seniorCostPerPerson: 200,
      entryFeePerPerson: 0,
      tier: 'budget',
      pricingNote: 'Box of traditional walnut sohan halwa or habshi halwa'
    },
    timing: {
      openHour: '09:00',
      closeHour: '21:30',
      closedDays: [],
      bestTimeToVisit: 'evening',
      typicalDurationMinutes: 30
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Street-level shop with glass showcase and resting bench.'
    },
    culturalStory:
      'Renowned for authentic Peshawari Sohan Halwa prepared with sprouted wheat grass (samnak), slow-churned desi ghee, and mountain walnuts from Chitral, cooked in heavy brass cauldrons for over 8 hours.',
    insiderTip: 'Ask the master halwai for a warm taste of walnut halwa straight from the bronze tray.',
    offers: [],
    tags: ['sweets', 'sohan-halwa', 'culinary-craft', 'souvenir', 'walnuts'],
    operationalDataDisclaimer: 'Renowned local confectionery. Operational details simulated for app use.'
  },

  // 11. Islamia College Peshawar (1913 Landmark)
  {
    id: 'exp_islamia_college',
    name: 'Islamia College Peshawar (Historic Campus)',
    urduName: 'اسلامیہ کالج پشاور (تاریخی کیمپس)',
    category: 'heritage',
    location: {
      area: 'University Road',
      address: 'Grand Trunk Road / University Road, Peshawar',
      lat: 33.9982,
      lng: 71.4812,
      indoorOutdoor: 'mixed',
      nearestBrtStation: 'University of Peshawar Station'
    },
    pricing: {
      averageCostPerPerson: 0,
      childCostPerPerson: 0,
      seniorCostPerPerson: 0,
      entryFeePerPerson: 0,
      tier: 'free',
      pricingNote: 'Open public heritage walking grounds (visitor pass at reception)'
    },
    timing: {
      openHour: '09:30',
      closeHour: '17:00',
      closedDays: ['Sunday'],
      bestTimeToVisit: 'morning',
      typicalDurationMinutes: 60
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Wide paved tree-lined avenues, gentle ramps into administrative corridors, park benches under pine trees.'
    },
    culturalStory:
      'Founded in 1913 by Sahibzada Abdul Qayyum Khan and Sir George Roos-Keppel, this masterpiece of Victorian-Mughal brickwork features three grand copper-domed pavilions and an iconic clock tower depicted on the 1,000-rupee currency note.',
    insiderTip: 'Walk through the central lawn towards the amphitheater for the classic perspective of the central clock tower and minarets.',
    offers: [],
    tags: ['education', 'clock-tower', 'architecture', 'free', 'serene', 'gardens'],
    operationalDataDisclaimer: 'Historic educational campus. Visitor access rules simulated for tourist orientation.'
  },

  // 12. Jahangirpura Peshawari Chappal Guild
  {
    id: 'exp_chappal_guild',
    name: 'Jahangirpura Peshawari Chappal Guild',
    urduName: 'جہانگیر پورہ روایتی چپل سازی گیلری',
    category: 'craft',
    location: {
      area: 'Old City (Andar Shehr)',
      address: 'Jahangirpura Bazaar, near Chowk Yadgar',
      lat: 34.0118,
      lng: 71.5794,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'Malik Saad Shaheed Station'
    },
    pricing: {
      averageCostPerPerson: 200,
      childCostPerPerson: 100,
      seniorCostPerPerson: 150,
      entryFeePerPerson: 0,
      tier: 'budget',
      pricingNote: 'Free masterclass viewing; optional custom leather sandals purchase'
    },
    timing: {
      openHour: '10:00',
      closeHour: '19:30',
      closedDays: ['Sunday'],
      bestTimeToVisit: 'afternoon',
      typicalDurationMinutes: 45
    },
    accessibility: {
      wheelchairAccessible: false,
      elderlyFriendly: true,
      strollerFriendly: false,
      physicalExertionLevel: 'low',
      notes: 'Located inside covered historical bazaar lane; seating provided inside artisan shops.'
    },
    culturalStory:
      'The traditional semi-pointed, thick-soled Peshawari Chappal (Kaptan / Zardari cut) is hand-stitched from full-grain vegetable-tanned leather and recycled tyre rubber soles. Master ustad craftsmen demonstrate leather skiving and double-needle waxed thread stitching.',
    insiderTip: 'You can watch the artisan hand-emboss custom initials on pure leather key fobs or straps in under 15 minutes.',
    offers: [
      {
        offerId: 'off_chappal_craft_demonstration',
        title: 'Artisan Workshop Keepsake Discount',
        description: 'PKR 200 discount on hand-crafted leather souvenirs for visiting tour groups.',
        discountType: 'flat',
        discountValue: 200,
        minimumSpendingPKR: 800,
        validDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        validFromHour: '11:00',
        validToHour: '18:00',
        expirationDate: '2027-12-31',
        applicableGroupSizeMin: 2,
        simulatedOffer: true
      }
    ],
    tags: ['craft', 'leather', 'peshawari-chappal', 'handmade', 'master-artisan'],
    operationalDataDisclaimer: 'Historical craft quarter. Commercial pricing and demonstration discounts are simulated.'
  },

  // 13. Misgaran Copper & Brass Bazaar
  {
    id: 'exp_misgaran_bazaar',
    name: 'Bazaar-e-Misgaran (Coppersmiths Quarter)',
    urduName: 'بازار مسگراں (روایتی تانبے اور پیتل کے برتن)',
    category: 'craft',
    location: {
      area: 'Old City (Andar Shehr)',
      address: 'Bazaar Misgaran, adjoining Qissa Khwani, Peshawar',
      lat: 34.0102,
      lng: 71.5735,
      indoorOutdoor: 'mixed',
      nearestBrtStation: 'Khyber Bazaar Station'
    },
    pricing: {
      averageCostPerPerson: 0,
      childCostPerPerson: 0,
      seniorCostPerPerson: 0,
      entryFeePerPerson: 0,
      tier: 'free',
      pricingNote: 'Free cultural walk; copper crafts available for purchase'
    },
    timing: {
      openHour: '09:30',
      closeHour: '18:30',
      closedDays: ['Friday'],
      bestTimeToVisit: 'morning',
      typicalDurationMinutes: 40
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Paved heritage trail corridor with gentle slope and shade awnings.'
    },
    culturalStory:
      'The rhythmic tap-tap of hammers on brass and copper plates has echoed in Misgaran Bazaar for centuries. Craftsmen chisel intricate floral foliage into tea samovars, water ewers (aftaba), and trays once destined for Central Asian caravans.',
    insiderTip: 'Look for small hand-engraved copper kahwa cups tin-plated inside (qala’i) for authentic tea serving at home.',
    offers: [],
    tags: ['coppersmith', 'brass', 'craft', 'heritage-alley', 'free', 'traditional'],
    operationalDataDisclaimer: 'Authentic craft street. Simulated operational visit time and activity tags.'
  },

  // 14. Tatara Park Hayatabad
  {
    id: 'exp_tatara_park',
    name: 'Tatara Park & Lake Promenade',
    urduName: 'تاتارا پارک اور جھیل (حیات آباد)',
    category: 'nature',
    location: {
      area: 'Hayatabad',
      address: 'Phase 4, Hayatabad, Peshawar',
      lat: 33.9821,
      lng: 71.4328,
      indoorOutdoor: 'outdoor',
      nearestBrtStation: 'Bab-e-Peshawar Station'
    },
    pricing: {
      averageCostPerPerson: 50,
      childCostPerPerson: 30,
      seniorCostPerPerson: 20,
      entryFeePerPerson: 50,
      tier: 'free',
      pricingNote: 'Clean public municipal park entry; boat rides PKR 100 extra'
    },
    timing: {
      openHour: '07:00',
      closeHour: '21:00',
      closedDays: [],
      bestTimeToVisit: 'evening',
      typicalDurationMinutes: 75
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Paved lakeside promenades, step-free ramps, illuminated gazebos, clean accessible restrooms.'
    },
    culturalStory:
      'Named after the scenic Tatara Peak in the Khyber mountains, this family-centric landscape garden in Hayatabad features manicured rose beds, a central boating lake, and panoramic sunset views towards the frontier hills.',
    insiderTip: 'Rent a family swan pedal boat just before sunset as the illuminated fountains light up.',
    offers: [
      {
        offerId: 'off_tatara_family_bundle',
        title: 'Lakeside Family Boat & Entry Bundle',
        description: 'PKR 100 off boat rental for family groups of 4 or more entering before 17:00.',
        discountType: 'flat',
        discountValue: 100,
        minimumSpendingPKR: 400,
        validDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        validFromHour: '10:00',
        validToHour: '17:00',
        expirationDate: '2027-12-31',
        applicableGroupSizeMin: 4,
        simulatedOffer: true
      }
    ],
    tags: ['park', 'lake', 'nature', 'family', 'hayatabad', 'relaxing', 'accessible'],
    operationalDataDisclaimer: 'Public municipal park. Hours and recreational bundle offers are simulated.'
  },

  // 15. Shahi Bagh (Royal Gardens)
  {
    id: 'exp_shahi_bagh',
    name: 'Shahi Bagh (Royal Mughal Garden)',
    urduName: 'شاہی باغ پشاور',
    category: 'nature',
    location: {
      area: 'Old City (Andar Shehr)',
      address: 'Faqirabad / Old City Border, Peshawar',
      lat: 34.0211,
      lng: 71.5815,
      indoorOutdoor: 'outdoor',
      nearestBrtStation: 'Malik Saad Shaheed Station'
    },
    pricing: {
      averageCostPerPerson: 20,
      childCostPerPerson: 10,
      seniorCostPerPerson: 0,
      entryFeePerPerson: 20,
      tier: 'free',
      pricingNote: 'Nominal municipal upkeep ticket; free for seniors'
    },
    timing: {
      openHour: '06:00',
      closeHour: '20:00',
      closedDays: [],
      bestTimeToVisit: 'morning',
      typicalDurationMinutes: 60
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Flat paved walkways throughout, shaded chinar tree groves with abundant stone benches.'
    },
    culturalStory:
      'Dating to the Mughal era, Shahi Bagh was the royal retreat where governors hosted imperial envoys and held seasonal cultural jashns. Ancient chinar and eucalyptus trees provide majestic green canopy right on the edge of the historic walled city.',
    insiderTip: 'Admire the historic colonial-era Memorial Pavilion situated in the center of the gardens.',
    offers: [],
    tags: ['gardens', 'mughal', 'chinar-trees', 'peaceful', 'walking', 'accessible'],
    operationalDataDisclaimer: 'Public historical park. Ticketing and access rules simulated.'
  },

  // 16. Heritage Trail Pedestrian Walkway
  {
    id: 'exp_heritage_trail',
    name: 'Peshawar Heritage Trail Corridor',
    urduName: 'پشاور ہیریٹیج ٹریل واک وے',
    category: 'heritage',
    location: {
      area: 'Old City (Andar Shehr)',
      address: 'Ghanta Ghar to Gor Khatri Corridor',
      lat: 34.0129,
      lng: 71.5812,
      indoorOutdoor: 'outdoor',
      nearestBrtStation: 'Malik Saad Shaheed Station'
    },
    pricing: {
      averageCostPerPerson: 0,
      childCostPerPerson: 0,
      seniorCostPerPerson: 0,
      entryFeePerPerson: 0,
      tier: 'free',
      pricingNote: 'Free public restored heritage pathway'
    },
    timing: {
      openHour: '08:00',
      closeHour: '22:00',
      closedDays: [],
      bestTimeToVisit: 'afternoon',
      typicalDurationMinutes: 45
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Cobblestone-paved pedestrianized zone with gentle tactile ramps, bollards keeping out motor vehicles.'
    },
    culturalStory:
      'This pedestrian corridor connects Chowk Yadgar, Cunningham Clock Tower, and Gor Khatri. Restored wooden facade balconies, antique lampposts, and terracotta brickwork evoke 19th-century Peshawar street life.',
    insiderTip: 'Stop at the corner spice stalls to smell freshly ground wild mountain cumin and Peshawari garam masala.',
    offers: [],
    tags: ['heritage-trail', 'walking', 'architecture', 'pedestrian-friendly', 'free'],
    operationalDataDisclaimer: 'City municipal heritage project. Simulated tour pacing parameters.'
  },

  // 17. Cunningham Clock Tower (Ghanta Ghar)
  {
    id: 'exp_cunningham_clock_tower',
    name: 'Cunningham Clock Tower (Ghanta Ghar)',
    urduName: 'کُننگھم کلاک ٹاور (گھنٹہ گھر)',
    category: 'heritage',
    location: {
      area: 'Old City (Andar Shehr)',
      address: 'Chowk Yadgar Intersection, Old City',
      lat: 34.0138,
      lng: 71.5781,
      indoorOutdoor: 'outdoor',
      nearestBrtStation: 'Malik Saad Shaheed Station'
    },
    pricing: {
      averageCostPerPerson: 0,
      childCostPerPerson: 0,
      seniorCostPerPerson: 0,
      entryFeePerPerson: 0,
      tier: 'free',
      pricingNote: 'Public civic monument view'
    },
    timing: {
      openHour: '00:00',
      closeHour: '23:59',
      closedDays: [],
      bestTimeToVisit: 'evening',
      typicalDurationMinutes: 20
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Viewing square is paved and flat with roadside viewing areas.'
    },
    culturalStory:
      'Erected in 1900 to commemorate Queen Victoria’s Diamond Jubilee by Sir George Cunningham. The red-brick monument stands at the nexus of trade routes leading toward Kabul, Chitral, and the Punjab plains.',
    insiderTip: 'The clock tower is beautifully lit by warm golden floodlights after sunset, offering splendid photo angles against the bustling bazaar backdrop.',
    offers: [],
    tags: ['clock-tower', 'monument', 'colonial', 'chowk-yadgar', 'free'],
    operationalDataDisclaimer: 'Public civic monument. Continuous public access.'
  },

  // 18. Bab-e-Khyber (Gateway to Khyber)
  {
    id: 'exp_bab_e_khyber',
    name: 'Bab-e-Khyber (Jamrud Gateway)',
    urduName: 'باب خیبر (تاریخی دروازہ جمرود)',
    category: 'heritage',
    location: {
      area: 'Khyber Pass Corridor',
      address: 'Jamrud, Khyber Pass Highway, 15 km West of Peshawar',
      lat: 34.0006,
      lng: 71.3854,
      indoorOutdoor: 'outdoor',
      nearestBrtStation: 'Karkhano Market Station'
    },
    pricing: {
      averageCostPerPerson: 0,
      childCostPerPerson: 0,
      seniorCostPerPerson: 0,
      entryFeePerPerson: 0,
      tier: 'free',
      pricingNote: 'National frontier monument; visitor photo gallery'
    },
    timing: {
      openHour: '08:00',
      closeHour: '18:00',
      closedDays: [],
      bestTimeToVisit: 'afternoon',
      typicalDurationMinutes: 40
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Paved viewing apron alongside the historic Khyber highway with dedicated visitor parking.'
    },
    culturalStory:
      'Erected in 1964, this stone archway stands at the threshold of the legendary Khyber Pass. Through this mountain corridor marched armies and caravans of Cyrus the Great, Alexander the Great, Genghis Khan, Babur, and Ahmad Shah Durrani.',
    insiderTip: 'View the nearby historic Jamrud Fort, built in 1836 by Sikh General Hari Singh Nalwa with rugged stone masonry resembling a stone battleship.',
    offers: [],
    tags: ['khyber-pass', 'monument', 'frontier', 'gateway', 'history', 'free'],
    operationalDataDisclaimer: 'Frontier national monument. Travel and access guidelines simulated.'
  },

  // 19. Shahi Mehman Khana & Hujra Cultural Lounge
  {
    id: 'exp_shahi_mehman_khana',
    name: 'Pashtun Hujra Cultural Pavilion',
    urduName: 'پشتون حجرہ اور شاہی مہمان خانہ',
    category: 'social',
    location: {
      area: 'University Road',
      address: 'Near Old Bara Road, University Town, Peshawar',
      lat: 33.9934,
      lng: 71.5012,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'Tehkal Station'
    },
    pricing: {
      averageCostPerPerson: 300,
      childCostPerPerson: 150,
      seniorCostPerPerson: 200,
      entryFeePerPerson: 0,
      tier: 'budget',
      pricingNote: 'Includes traditional hospitality snacks, dried mulberries, and live rubab music listening'
    },
    timing: {
      openHour: '11:00',
      closeHour: '21:00',
      closedDays: ['Monday'],
      bestTimeToVisit: 'evening',
      typicalDurationMinutes: 60
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Carpeted ground floor hall with plush floor bolsters (gao-takiya) as well as conventional sofa seating.'
    },
    culturalStory:
      'The Hujra is the soul of Pashtunwali code (Melmastia / Hospitality). A communal salon where guests are honored with green tea, dried fruits, storytelling, and acoustic Pashto Rubab and Mangay folk melodies.',
    insiderTip: 'Request the resident rubab player to explain how the gut strings and sympathetic resonance wires produce their haunting mountainous tone.',
    offers: [
      {
        offerId: 'off_hujra_group_hospitality',
        title: 'Pashtun Melmastia Group Concession',
        description: '20% off cultural tea service for visiting families of 5 or more.',
        discountType: 'percentage',
        discountValue: 20,
        minimumSpendingPKR: 1200,
        validDays: ['Tuesday', 'Wednesday', 'Thursday', 'Saturday', 'Sunday'],
        validFromHour: '12:00',
        validToHour: '20:00',
        expirationDate: '2027-12-31',
        applicableGroupSizeMin: 4,
        simulatedOffer: true
      }
    ],
    tags: ['hujra', 'hospitality', 'rubab', 'music', 'pashtunwali', 'social'],
    operationalDataDisclaimer: 'Cultural heritage center. Pacing and concession details are simulated.'
  },

  // 20. Hayatabad Food Street Promenade
  {
    id: 'exp_hayatabad_food_street',
    name: 'Hayatabad Food Street & BBQ Lawn',
    urduName: 'حیات آباد فوڈ اسٹریٹ',
    category: 'food',
    location: {
      area: 'Hayatabad',
      address: 'Phase 3 Commercial Boulevard, Hayatabad',
      lat: 33.9856,
      lng: 71.4421,
      indoorOutdoor: 'mixed',
      nearestBrtStation: 'Bab-e-Peshawar Station'
    },
    pricing: {
      averageCostPerPerson: 750,
      childCostPerPerson: 400,
      seniorCostPerPerson: 600,
      entryFeePerPerson: 0,
      tier: 'moderate',
      pricingNote: 'Mixed BBQ platters, Sajji, Afghan Kabuli Pulao, and ice cream'
    },
    timing: {
      openHour: '13:00',
      closeHour: '00:30',
      closedDays: [],
      bestTimeToVisit: 'evening',
      typicalDurationMinutes: 80
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Paved plaza with spacious table layouts, clean family washrooms, and ramped access from car drop-off.'
    },
    culturalStory:
      'The modern culinary hub of upscale Peshawar, offering family alfresco dining with authentic Afghan Kabuli Pulao dotted with caramelized carrots and sultanas, slow-roasted Balochi-style Sajji, and charcoal tikkas.',
    insiderTip: 'Try the authentic Kabuli Pulao paired with fresh doogh (mint-infused yogurt drink).',
    offers: [
      {
        offerId: 'off_hayatabad_family_bbq',
        title: 'Sunset Family Feast Offer',
        description: 'PKR 400 discount on family platters exceeding PKR 2,800 between 16:00 and 19:30.',
        discountType: 'flat',
        discountValue: 400,
        minimumSpendingPKR: 2800,
        validDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Sunday'],
        validFromHour: '16:00',
        validToHour: '19:30',
        expirationDate: '2027-12-31',
        applicableGroupSizeMin: 4,
        simulatedOffer: true
      }
    ],
    tags: ['food-street', 'kabuli-pulao', 'bbq', 'hayatabad', 'modern-family', 'outdoor-dining'],
    operationalDataDisclaimer: 'Contemporary dining strip. Pricing and family deal structures are simulated.'
  },

  // 21. Deans Community Trade Center & Craft Hub
  {
    id: 'exp_deans_craft_hub',
    name: 'Deans Trade Center & Khyber Artisans',
    urduName: 'ڈینز سینٹر خیبر دستکاری بازار',
    category: 'business',
    location: {
      area: 'Saddar Cantonment',
      address: 'Islamia Road / Soneri Bank Chowk, Saddar',
      lat: 34.0015,
      lng: 71.5532,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'Saddar Station'
    },
    pricing: {
      averageCostPerPerson: 100,
      childCostPerPerson: 50,
      seniorCostPerPerson: 50,
      entryFeePerPerson: 0,
      tier: 'budget',
      pricingNote: 'Free entry; artisanal handicrafts, gemstones, and Pashmina stalls'
    },
    timing: {
      openHour: '10:30',
      closeHour: '21:00',
      closedDays: ['Sunday'],
      bestTimeToVisit: 'afternoon',
      typicalDurationMinutes: 60
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Modern indoor multi-story trade complex with escalators, elevators, wide corridors, and climate control.'
    },
    culturalStory:
      'Home to over 80 regional handicraft retailers showcasing Chitrali woolen patti coats, lapis lazuli jewelry from Badakhshan, hand-knotted tribal carpets, and Swati woodcarving pieces under one weather-proof roof.',
    insiderTip: 'Visit the lower level gemstone co-op to see raw lapis lazuli, emeralds, and aquamarines cut by lapidary experts.',
    offers: [
      {
        offerId: 'off_deans_craft_tourist',
        title: 'Handicraft Artisan Co-op Voucher',
        description: '10% discount on Chitrali patti caps and woolen shawls over PKR 2,000.',
        discountType: 'percentage',
        discountValue: 10,
        minimumSpendingPKR: 2000,
        validDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        validFromHour: '11:00',
        validToHour: '20:00',
        expirationDate: '2027-12-31',
        applicableGroupSizeMin: 2,
        simulatedOffer: true
      }
    ],
    tags: ['shopping', 'crafts', 'indoor', 'air-conditioned', 'gemstones', 'carpets', 'saddar'],
    operationalDataDisclaimer: 'Major commercial handicraft arcade. Simulated operational data for weather fallback.'
  },

  // 22. Wazir Bagh (Historic 1810 Garden)
  {
    id: 'exp_wazir_bagh',
    name: 'Wazir Bagh Historic Pavilion & Grounds',
    urduName: 'وزیر باغ تاریخی باغ',
    category: 'nature',
    location: {
      area: 'Old City (Andar Shehr)',
      address: 'Yakkatoot Gate vicinity, Old Peshawar',
      lat: 33.9989,
      lng: 71.5841,
      indoorOutdoor: 'outdoor',
      nearestBrtStation: 'Malik Saad Shaheed Station'
    },
    pricing: {
      averageCostPerPerson: 10,
      childCostPerPerson: 5,
      seniorCostPerPerson: 0,
      entryFeePerPerson: 10,
      tier: 'free',
      pricingNote: 'Nominal upkeep ticket; free for elders'
    },
    timing: {
      openHour: '06:30',
      closeHour: '19:30',
      closedDays: [],
      bestTimeToVisit: 'morning',
      typicalDurationMinutes: 50
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Level gravel and paved paths; centuries-old weeping willows provide deep shade.'
    },
    culturalStory:
      'Laid out in 1810 by Sardar Fateh Muhammad Khan Barakzai, Wazir of Kabul, this Durrani-era garden boasts towering centuries-old peepal and cypress trees, a historic brick baradari pavilion, and deep peaceful stillness away from city noise.',
    insiderTip: 'Sit by the eastern corner near the pavilion to hear the chorus of mynas and parakeets at sunrise and dusk.',
    offers: [],
    tags: ['durrani', 'historic-garden', 'trees', 'peaceful', 'walking', 'free'],
    operationalDataDisclaimer: 'Municipal historical park. Timing and ticketing are simulated.'
  },

  // 23. Garrison Heritage Promenade & Cantt Park
  {
    id: 'exp_cantt_promenade',
    name: 'Cantonment Board Heritage Promenade',
    urduName: 'کینٹ ہیریٹیج پرومیناڈ اور گرین پارک',
    category: 'nature',
    location: {
      area: 'Saddar Cantonment',
      address: 'Near Mall Road & Club Road, Peshawar Cantt',
      lat: 34.0049,
      lng: 71.5438,
      indoorOutdoor: 'outdoor',
      nearestBrtStation: 'Cantonment Station'
    },
    pricing: {
      averageCostPerPerson: 30,
      childCostPerPerson: 15,
      seniorCostPerPerson: 15,
      entryFeePerPerson: 30,
      tier: 'free',
      pricingNote: 'Well-maintained public civic park'
    },
    timing: {
      openHour: '06:00',
      closeHour: '21:00',
      closedDays: [],
      bestTimeToVisit: 'morning',
      typicalDurationMinutes: 55
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Exceptional barrier-free accessibility with smooth brick-paver trails, gentle ramps, and manicured lawns.'
    },
    culturalStory:
      'Surrounded by colonial gabled bungalows, century-old banyan trees, and historical regiment monuments, this tranquil green belt offers elderly walkers and families one of the cleanest and most orderly pedestrian tracks in the city.',
    insiderTip: 'Combine this walk with an afternoon tea stop at nearby Jan’s Deli just two blocks down Mall Road.',
    offers: [],
    tags: ['cantonment', 'parks', 'walking', 'banyan-trees', 'peaceful', 'accessible'],
    operationalDataDisclaimer: 'Civic cantonment park. Operational data simulated for planning.'
  },

  // 24. Meena Bazaar Traditional Embroidery Guild
  {
    id: 'exp_meena_bazaar',
    name: 'Meena Bazaar Heritage Textile Guild',
    urduName: 'مینا بازار روایتی کشیدہ کاری مرکز',
    category: 'craft',
    location: {
      area: 'Old City (Andar Shehr)',
      address: 'Near Karim Pura, Old City, Peshawar',
      lat: 34.0142,
      lng: 71.5831,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'Malik Saad Shaheed Station'
    },
    pricing: {
      averageCostPerPerson: 150,
      childCostPerPerson: 50,
      seniorCostPerPerson: 100,
      entryFeePerPerson: 0,
      tier: 'budget',
      pricingNote: 'Free market browsing; craft purchases vary'
    },
    timing: {
      openHour: '10:00',
      closeHour: '18:30',
      closedDays: ['Friday'],
      bestTimeToVisit: 'morning',
      typicalDurationMinutes: 50
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Main covered market lane is smoothly paved with ground-level shops and comfortable stool seating.'
    },
    culturalStory:
      'Dating to the Durrani era, Meena Bazaar has historically been the epicenter for women’s hand embroidery, phulkari mirror-work, and silk-threaded shawls created by multi-generational craft families of Khyber Pakhtunkhwa.',
    insiderTip: 'Look for master embroiderers working with gold zari thread on traditional Pashtun bridal headpieces (chadors).',
    offers: [
      {
        offerId: 'off_meena_textile_concession',
        title: 'Handloom & Scarf Group Discount',
        description: '15% off hand-embroidered scarves on purchases above PKR 1,800.',
        discountType: 'percentage',
        discountValue: 15,
        minimumSpendingPKR: 1800,
        validDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Saturday'],
        validFromHour: '11:00',
        validToHour: '17:30',
        expirationDate: '2027-12-31',
        applicableGroupSizeMin: 2,
        simulatedOffer: true
      }
    ],
    tags: ['textiles', 'embroidery', 'meena-bazaar', 'crafts', 'women-artisans', 'shopping'],
    operationalDataDisclaimer: 'Historical craft market. Pricing, discounts, and schedules are simulated.'
  },

  // 25. Peshawar Falcon Complex & Indoor Recreation
  {
    id: 'exp_falcon_recreation',
    name: 'Peshawar Falcon Leisure & Bowling Hub',
    urduName: 'پشاور فالکن تفریحی مرکز و بولنگ کلب',
    category: 'recreation',
    location: {
      area: 'University Road',
      address: 'PAF Falcon Enclave, University Road',
      lat: 33.9961,
      lng: 71.4925,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'University of Peshawar Station'
    },
    pricing: {
      averageCostPerPerson: 400,
      childCostPerPerson: 350,
      seniorCostPerPerson: 250,
      entryFeePerPerson: 100,
      tier: 'moderate',
      pricingNote: 'Indoor bowling game or family arcade credits'
    },
    timing: {
      openHour: '11:00',
      closeHour: '22:30',
      closedDays: [],
      bestTimeToVisit: 'afternoon',
      typicalDurationMinutes: 75
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Fully air-conditioned, step-free ramps, elevators, lounge sofas for grandparents while kids bowl.'
    },
    culturalStory:
      'A modern climate-controlled family recreation space providing children and teens with bowling, board game lounges, and light dining, serving as an ideal indoor refuge during unexpected monsoon downpours or peak summer heat.',
    insiderTip: 'Perfect rainy day fallback when heritage walking tours get disrupted by sudden showers.',
    offers: [
      {
        offerId: 'off_falcon_rainy_day_deal',
        title: 'Indoor Family Bowling Special',
        description: '25% discount on 2 consecutive family bowling lanes on weekday afternoons.',
        discountType: 'percentage',
        discountValue: 25,
        minimumSpendingPKR: 1500,
        validDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        validFromHour: '12:00',
        validToHour: '17:00',
        expirationDate: '2027-12-31',
        applicableGroupSizeMin: 4,
        simulatedOffer: true
      }
    ],
    tags: ['indoor', 'recreation', 'bowling', 'kids-favorite', 'weather-proof', 'family'],
    operationalDataDisclaimer: 'Modern indoor leisure club. Pricing and rainy-day concessions simulated.'
  },

  // 26. Taru Jabba Traditional Chapli Feast
  {
    id: 'exp_taru_jabba_kabab',
    name: 'Taru Jabba Rambel Kabab House',
    urduName: 'ترو جبہ رامبیل چپلی کباب',
    category: 'food',
    location: {
      area: 'Ring Road & Charsadda Road',
      address: 'GT Road East / Taru Jabba Junction, Peshawar outskirts',
      lat: 34.0178,
      lng: 71.6821,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'Chamkani Station'
    },
    pricing: {
      averageCostPerPerson: 400,
      childCostPerPerson: 250,
      seniorCostPerPerson: 300,
      entryFeePerPerson: 0,
      tier: 'budget',
      pricingNote: 'Fresh crispy pan-fried spiced kababs with warm yogurt mint raita'
    },
    timing: {
      openHour: '11:30',
      closeHour: '23:00',
      closedDays: [],
      bestTimeToVisit: 'afternoon',
      typicalDurationMinutes: 60
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Spacious ground floor hall with ramp at roadside parking.'
    },
    culturalStory:
      'Taru Jabba is the legendary birthplace of the authentic crispy-rim Chapli Kabab. Long-distance truckers, governors, and food pilgrims pull off the Grand Trunk Road to savor kababs fried in shallow iron thals over roaring open flames.',
    insiderTip: 'Pair the kababs with their signature tangy dried plum (aloo bukhara) chutney and piping hot naan.',
    offers: [],
    tags: ['chapli-kabab', 'roadside-legend', 'gt-road', 'crispy', 'pulao', 'budget'],
    operationalDataDisclaimer: 'Highway food institution. Simulated operational parameters.'
  },

  // 27. Dabgari Pottery & Terracotta Workshop
  {
    id: 'exp_dabgari_pottery',
    name: 'Dabgari Blue Glazed Pottery Studio',
    urduName: 'ڈابگڑی نیلی مٹی کے برتن اسٹوڈیو',
    category: 'craft',
    location: {
      area: 'Old City (Andar Shehr)',
      address: 'Dabgari Gardens Alley, Old Peshawar',
      lat: 34.0041,
      lng: 71.5645,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'Railway Station / Saddar'
    },
    pricing: {
      averageCostPerPerson: 150,
      childCostPerPerson: 100,
      seniorCostPerPerson: 100,
      entryFeePerPerson: 0,
      tier: 'budget',
      pricingNote: 'Free potter wheel viewing; small clay painting workshop fee'
    },
    timing: {
      openHour: '10:00',
      closeHour: '18:00',
      closedDays: ['Sunday'],
      bestTimeToVisit: 'morning',
      typicalDurationMinutes: 45
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Ground level workshop studio with step-free entrance and wooden benches.'
    },
    culturalStory:
      'Utilizing fine alluvial clay from the Kabul River basin, Dabgari potters throw vessels on kick-wheels before applying traditional cobalt-blue and turquoise lead-free slip glazes inspired by Central Asian tile traditions.',
    insiderTip: 'Children can spin their own miniature clay pot under the guidance of ustad potter Chacha Rehmat.',
    offers: [
      {
        offerId: 'off_pottery_family_workshop',
        title: 'Young Artisan Pottery Pass',
        description: 'Free miniature clay pot painting kit for children when accompanying 2 paying adults.',
        discountType: 'free_item',
        discountValue: 150,
        minimumSpendingPKR: 500,
        validDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        validFromHour: '10:30',
        validToHour: '17:00',
        expirationDate: '2027-12-31',
        applicableGroupSizeMin: 3,
        simulatedOffer: true
      }
    ],
    tags: ['pottery', 'clay', 'artisan', 'kids-activity', 'hands-on', 'craft'],
    operationalDataDisclaimer: 'Traditional craft atelier. Workshop pricing and offers simulated for planning.'
  },

  // 28. University Town Literary Tea & Book Guild
  {
    id: 'exp_university_town_tea',
    name: 'University Town Literary Salon & Cafe',
    urduName: 'یونیورسٹی ٹاؤن ادبی چائے خانہ',
    category: 'social',
    location: {
      area: 'University Road',
      address: 'Park Avenue, University Town, Peshawar',
      lat: 33.9972,
      lng: 71.4981,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'Tehkal Station'
    },
    pricing: {
      averageCostPerPerson: 300,
      childCostPerPerson: 200,
      seniorCostPerPerson: 250,
      entryFeePerPerson: 0,
      tier: 'budget',
      pricingNote: 'Specialty teas, fresh bakery items, reading lounge'
    },
    timing: {
      openHour: '10:00',
      closeHour: '22:00',
      closedDays: [],
      bestTimeToVisit: 'afternoon',
      typicalDurationMinutes: 50
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Step-free garden path entrance, ground floor quiet book reading halls, ergonomic armchairs.'
    },
    culturalStory:
      'Set inside a shaded residential bungalow with a lush green lawn, this tea lounge hosts poetry gatherings (Mushairas), book clubs, and intellectual conversations celebrating Pashto, Urdu, and English literature.',
    insiderTip: 'Browse their collection of rare historical photography books documenting Old Peshawar and the Khyber Pass.',
    offers: [
      {
        offerId: 'off_literary_tea_discount',
        title: 'Readers & Family Tea Pairing',
        description: '15% off afternoon tea service when enjoying books as a group.',
        discountType: 'percentage',
        discountValue: 15,
        minimumSpendingPKR: 900,
        validDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Sunday'],
        validFromHour: '13:00',
        validToHour: '18:00',
        expirationDate: '2027-12-31',
        applicableGroupSizeMin: 3,
        simulatedOffer: true
      }
    ],
    tags: ['books', 'tea', 'quiet', 'literary', 'indoor', 'relaxed', 'senior-friendly'],
    operationalDataDisclaimer: 'Independent community book cafe. Operational parameters simulated.'
  },

  // 29. Shinwari Mutton Corner (Ring Road Hub)
  {
    id: 'exp_shinwari_ring_road',
    name: 'Shinwari Grand Mutton Hall (Ring Road)',
    urduName: 'شنواری گرینڈ مٹن ہال (رنگ روڈ)',
    category: 'food',
    location: {
      area: 'Ring Road & Charsadda Road',
      address: 'Peshawar Ring Road near Pishtakhara Interchange',
      lat: 33.9782,
      lng: 71.5312,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'Bab-e-Peshawar Station'
    },
    pricing: {
      averageCostPerPerson: 1150,
      childCostPerPerson: 650,
      seniorCostPerPerson: 900,
      entryFeePerPerson: 0,
      tier: 'moderate',
      pricingNote: 'Air-conditioned dining hall, tender lamb Shinwari karahi and grilled chops'
    },
    timing: {
      openHour: '12:00',
      closeHour: '01:00',
      closedDays: [],
      bestTimeToVisit: 'evening',
      typicalDurationMinutes: 80
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'State-of-the-art disabled access: entrance ramps, wide automated doors, pristine accessible restrooms, direct valet drop-off.'
    },
    culturalStory:
      'A spacious modern evolution of Namak Mandi, providing multi-generational families with pristine dining comfort, soundproof private booths, and authentic Shinwari charcoal grilling.',
    insiderTip: 'Reserve a glass-walled courtyard booth overlooking the open display tandoors.',
    offers: [
      {
        offerId: 'off_shinwari_ring_family',
        title: 'Grand Family Dining Rebate',
        description: 'PKR 500 flat discount on family orders exceeding PKR 4,000.',
        discountType: 'flat',
        discountValue: 500,
        minimumSpendingPKR: 4000,
        validDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        validFromHour: '12:30',
        validToHour: '18:00',
        expirationDate: '2027-12-31',
        applicableGroupSizeMin: 4,
        simulatedOffer: true
      }
    ],
    tags: ['shinwari', 'accessible', 'modern-family', 'spacious', 'air-conditioned', 'lamb-karahi'],
    operationalDataDisclaimer: 'Modern dining facility. Pricing and discount rules are simulated.'
  },

  // 30. Khyber Spice & Mountain Herb Pansari
  {
    id: 'exp_khyber_pansari',
    name: 'Khyber Spice & Wild Mountain Apothecary',
    urduName: 'خیبر جڑی بوٹیاں اور قدرتی پنساری مرکز',
    category: 'business',
    location: {
      area: 'Old City (Andar Shehr)',
      address: 'Pansari Gali, near Chowk Yadgar, Peshawar',
      lat: 34.0125,
      lng: 71.5772,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'Malik Saad Shaheed Station'
    },
    pricing: {
      averageCostPerPerson: 100,
      childCostPerPerson: 50,
      seniorCostPerPerson: 50,
      entryFeePerPerson: 0,
      tier: 'budget',
      pricingNote: 'Free sensory exploration; sample mountain salajeet, wild thyme, and saffron'
    },
    timing: {
      openHour: '09:00',
      closeHour: '20:00',
      closedDays: ['Sunday'],
      bestTimeToVisit: 'morning',
      typicalDurationMinutes: 35
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Street-level shop with aromatic open wooden barrels and seating stools.'
    },
    culturalStory:
      'For centuries, nomadic Kochis and mountain foragers brought wild herbs down from Tirah, Chitral, and the Pamir plateau to this alley: golden saffron, raw shilajit (salajeet), dried morels (gucchi), and aromatic mountain thyme (kandhari kakra).',
    insiderTip: 'Ask the herbalist for genuine organic wild mountain honey sourced from the acacia forests of Karak and Kohat.',
    offers: [],
    tags: ['spices', 'herbal', 'salajeet', 'apothecary', 'aromatic', 'authentic'],
    operationalDataDisclaimer: 'Traditional herbal apothecary. Simulated operational details.'
  },

  // 31. Army Stadium Family Promenade & Play Garden
  {
    id: 'exp_army_stadium_promenade',
    name: 'Cantt Family Recreation & Food Garden',
    urduName: 'کینٹ فیملی ریکریئشن گارڈن (آرمی اسٹیڈیم)',
    category: 'recreation',
    location: {
      area: 'Saddar Cantonment',
      address: 'Near Army Stadium Road / Saddar Cantt',
      lat: 34.0082,
      lng: 71.5491,
      indoorOutdoor: 'mixed',
      nearestBrtStation: 'Cantonment Station'
    },
    pricing: {
      averageCostPerPerson: 200,
      childCostPerPerson: 150,
      seniorCostPerPerson: 100,
      entryFeePerPerson: 30,
      tier: 'budget',
      pricingNote: 'Children ride tickets and light refreshments'
    },
    timing: {
      openHour: '14:00',
      closeHour: '23:00',
      closedDays: [],
      bestTimeToVisit: 'evening',
      typicalDurationMinutes: 65
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Paved walkways, baby stroller paths, benches under street lamps, clean public amenities.'
    },
    culturalStory:
      'A popular safe evening haven for Peshawar families featuring open-air ice cream parlors, children mini-trains, and seasonal craft kiosks.',
    insiderTip: 'A great post-dinner promenade for multi-generational families with both toddlers and grandparents.',
    offers: [
      {
        offerId: 'off_cantt_family_play',
        title: 'Children Evening Play Pass Discount',
        description: 'PKR 150 off total family ride tokens when purchasing 4 or more tickets.',
        discountType: 'flat',
        discountValue: 150,
        minimumSpendingPKR: 600,
        validDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Sunday'],
        validFromHour: '15:00',
        validToHour: '20:00',
        expirationDate: '2027-12-31',
        applicableGroupSizeMin: 3,
        simulatedOffer: true
      }
    ],
    tags: ['family', 'kids', 'recreation', 'safe', 'evening', 'accessible'],
    operationalDataDisclaimer: 'Civic recreational grounds. Ticketing and concession data simulated.'
  },

  // 32. Charsadda Rajjar Mithai & Kebab Guild
  {
    id: 'exp_charsadda_mithai',
    name: 'Rajjar Heritage Mithai & Sweet House',
    urduName: 'راجڑ روایتی میٹھائی و حلوہ',
    category: 'food',
    location: {
      area: 'Ring Road & Charsadda Road',
      address: 'Charsadda Road Interchange / Northern Outskirts',
      lat: 34.0251,
      lng: 71.5912,
      indoorOutdoor: 'indoor',
      nearestBrtStation: 'Malik Saad Shaheed Station'
    },
    pricing: {
      averageCostPerPerson: 200,
      childCostPerPerson: 150,
      seniorCostPerPerson: 150,
      entryFeePerPerson: 0,
      tier: 'budget',
      pricingNote: 'Plate of fresh melt-in-the-mouth Rajjar brown sweet and desi chai'
    },
    timing: {
      openHour: '09:00',
      closeHour: '21:00',
      closedDays: [],
      bestTimeToVisit: 'afternoon',
      typicalDurationMinutes: 35
    },
    accessibility: {
      wheelchairAccessible: true,
      elderlyFriendly: true,
      strollerFriendly: true,
      physicalExertionLevel: 'low',
      notes: 'Roadside shop with ramp access, wooden bench seating.'
    },
    culturalStory:
      'Crafted from pure buffalo milk curd and unrefined brown jaggery (gur), Rajjar Mithai is a celebrated regional delicacy with a soft caramel texture prepared without any artificial essences since the early 1900s.',
    insiderTip: 'Best enjoyed warm alongside a cup of steaming sugar-free black tea to balance the sweet molasses.',
    offers: [],
    tags: ['sweets', 'rajjar-mithai', 'jaggery', 'heritage-sweet', 'charsadda'],
    operationalDataDisclaimer: 'Authentic confectioner. Operational inputs simulated for planner.'
  }
];
