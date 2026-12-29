import { Experience } from '../types';

export interface ExperienceImageMeta {
  url: string;
  landmark: string;
  source: string;
  license: string;
  author: string;
  authorUri?: string;
  isRepresentative?: boolean;
}

export function getExperienceImageMeta(exp: Experience | { id: string; name: string; category?: string; googlePlaceMetadata?: any }): ExperienceImageMeta {
  // If verified live Google Places Photo is available, prioritize it with full attribution
  if ('googlePlaceMetadata' in exp && exp.googlePlaceMetadata?.photoUri) {
    const meta = exp.googlePlaceMetadata;
    return {
      url: meta.photoUri,
      landmark: meta.verifiedName || exp.name,
      source: 'Google Places API (New)',
      license: 'Google Maps Platform Terms',
      author: meta.photoAttribution?.authorName || 'Google Maps Contributor',
      authorUri: meta.photoAttribution?.authorUri,
      isRepresentative: false
    };
  }

  const id = exp.id.toLowerCase();
  const name = exp.name.toLowerCase();

  // 1. Sethi House Complex (Verified Authentic Physical Landmark)
  if (id === 'exp_sethi_house' || id.includes('sethi') || name.includes('sethi')) {
    return {
      url: '/assets/images/sethi-house-haveli.jpg',
      landmark: 'Sethi House Haveli Complex',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      author: 'Asmar Hussain110',
      isRepresentative: false
    };
  }

  // 2. Gor Khatri & Mughal Caravanserai (Verified Authentic Physical Landmark)
  if (id === 'exp_gor_khatri' || id.includes('gor_khatri') || name.includes('gor khatri') || name.includes('gorakhnath')) {
    return {
      url: '/assets/images/gor-khatri-caravanserai.jpg',
      landmark: 'Gor Khatri Caravanserai & Gorakhnath Shrine',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      author: 'Tan Afridi',
      isRepresentative: false
    };
  }

  // 3. Cunningham Clock Tower (Ghanta Ghar) (Verified Authentic Physical Landmark)
  if (id === 'exp_cunningham_clock_tower' || id.includes('cunningham') || id.includes('clock_tower') || name.includes('clock tower') || name.includes('ghanta ghar')) {
    return {
      url: '/assets/images/cunningham-clock-tower.jpg',
      landmark: 'Cunningham Clock Tower (Ghanta Ghar)',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 3.0',
      author: 'Mrjunaidkhalid',
      isRepresentative: false
    };
  }

  // 4. Peshawar Museum (Verified Authentic Physical Landmark)
  if (id === 'exp_peshawar_museum' || id.includes('peshawar_museum') || name.includes('peshawar museum') || name.includes('gandhara')) {
    return {
      url: '/assets/images/peshawar-museum.jpg',
      landmark: 'Peshawar Museum (Gandhara Collection)',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 3.0',
      author: 'Khalid Mahmood',
      isRepresentative: false
    };
  }

  // 5. Mahabat Khan Mosque (Verified Authentic Physical Landmark)
  if (id === 'exp_mahabat_khan' || id.includes('mahabat') || name.includes('mahabat')) {
    return {
      url: '/assets/images/mahabat-khan-mosque.jpg',
      landmark: 'Mahabat Khan Mosque (17th c. Mughal)',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 3.0',
      author: 'Sheraz.khatri',
      isRepresentative: false
    };
  }

  // 6. Islamia College Peshawar (Verified Authentic Physical Landmark)
  if (id === 'exp_islamia_college' || id.includes('islamia') || name.includes('islamia')) {
    return {
      url: '/assets/images/islamia-college-peshawar.jpg',
      landmark: 'Islamia College Peshawar Main Campus',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      author: 'Hamza.khattak92',
      isRepresentative: false
    };
  }

  // 7. Bab-e-Khyber (Verified Authentic Physical Landmark)
  if (id === 'exp_bab_e_khyber' || id.includes('bab_e_khyber') || name.includes('bab-e-khyber') || name.includes('jamrud gateway')) {
    return {
      url: '/assets/images/bab-e-khyber-gate.jpg',
      landmark: 'Bab-e-Khyber (Khyber Pass Gateway)',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      author: 'Shaw Afridi',
      isRepresentative: false
    };
  }

  // 8. Khyber Pass Corridor (Verified Authentic Physical Landmark)
  if (id.includes('khyber_pass') || name.includes('khyber pass corridor') || name.includes('mountain valley')) {
    return {
      url: '/assets/images/khyber-pass-valley.jpg',
      landmark: 'Khyber Pass Historic Mountain Corridor',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 3.0',
      author: 'James Abbott',
      isRepresentative: false
    };
  }

  // 9. Bala Hissar Fort / Heritage Trail (Verified Authentic Physical Landmark)
  if (id === 'exp_heritage_trail' || id.includes('bala_hissar') || id.includes('heritage_trail') || name.includes('heritage trail') || name.includes('bala hissar')) {
    return {
      url: '/assets/images/bala-hissar-fort.jpg',
      landmark: 'Bala Hissar Fort & Heritage Trail Corridor',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 3.0',
      author: 'Khalid Mahmood',
      isRepresentative: false
    };
  }

  // 10. Tatara Park (Verified Authentic Physical Landmark in Hayatabad)
  if (id === 'exp_tatara_park' || (name.includes('tatara') && name.includes('park'))) {
    return {
      url: '/assets/images/tatara-park-hayatabad.jpg',
      landmark: 'Tatara Park & Lake Promenade (Hayatabad)',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      author: 'Umerfarooq821',
      isRepresentative: false
    };
  }

  // 11. Qissa Khwani Bazaar (Verified Authentic Physical Landmark)
  if (id === 'exp_qissa_khwani' || id.includes('qissa_khwani') || name.includes('qissa khwani')) {
    return {
      url: '/assets/images/qissa-khwani-street.jpg',
      landmark: 'Qissa Khwani Bazaar Historic Storyteller Corridor',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 3.0',
      author: 'franek2',
      isRepresentative: false
    };
  }

  // 12. Jahangirpura Peshawari Chappal Guild (Verified Authentic Craft Guild)
  if (id === 'exp_chappal_guild' || name.includes('chappal') || name.includes('jahangirpura')) {
    return {
      url: '/assets/images/peshawari-chappal-craft.jpg',
      landmark: 'Peshawari Chappal Traditional Leather Guild',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 3.0',
      author: 'Smsulari',
      isRepresentative: false
    };
  }

  // 13. Bazaar-e-Misgaran Coppersmiths (Verified Authentic Craft Quarter)
  if (id === 'exp_misgaran_bazaar' || name.includes('misgaran') || (name.includes('copper') && name.includes('bazaar'))) {
    return {
      url: '/assets/images/bazaar-copper-brass.jpg',
      landmark: 'Bazaar-e-Misgaran Coppersmith Quarter',
      source: 'Unsplash Commercial',
      license: 'Unsplash Free License',
      author: 'Vandana V',
      isRepresentative: false
    };
  }

  // 14. Chapli Kabab (Jalil Kabab House & Taru Jabba)
  if (id === 'exp_jalil_kabab' || id === 'exp_taru_jabba_kabab' || name.includes('chapli')) {
    return {
      url: '/assets/images/peshawari-chapli-kabab.jpg',
      landmark: 'Authentic Peshawari Chapli Kabab Gastronomy',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      author: 'Chef Nina',
      isRepresentative: id === 'exp_taru_jabba_kabab' // Jalil is primary subject, Taru Jabba is representative craft
    };
  }

  // 15. Namak Mandi Shinwari Karahi & Charsi Tikka
  if (id === 'exp_namak_mandi_karahi' || id === 'exp_charsi_tikka' || id === 'exp_shinwari_ring_road' || id === 'exp_hayatabad_food_street') {
    return {
      url: '/assets/images/shinwari-karahi-grill.jpg',
      landmark: id === 'exp_namak_mandi_karahi' ? 'Namak Mandi Charcoal Grills & Shinwari Mutton' : 'Peshawari Shinwari Karahi & Charcoal BBQ (Representative)',
      source: 'Unsplash Commercial',
      license: 'Unsplash Free License',
      author: 'Marta Dzedyshko',
      isRepresentative: id !== 'exp_namak_mandi_karahi'
    };
  }

  // 16. Karkhano Bazaar & Apothecary Spices
  if (id === 'exp_khyber_pansari' || id.includes('karkhano') || name.includes('pansari') || name.includes('apothecary')) {
    return {
      url: '/assets/images/karkhano-spices-bazaar.jpg',
      landmark: 'Peshawar Mountain Apothecary & Silk Road Herbs (Representative)',
      source: 'Unsplash Commercial',
      license: 'Unsplash Free License',
      author: 'Dmitry Dreyer',
      isRepresentative: true
    };
  }

  // 17. Deans Craft Hub & Meena Bazaar (Handicrafts, Textiles, Leather)
  if (id === 'exp_deans_craft_hub' || id === 'exp_meena_bazaar') {
    return {
      url: '/assets/images/charsadda-leather-craft.jpg',
      landmark: id === 'exp_deans_craft_hub' ? 'Peshawar Artisan Guild & Handicraft Center (Representative)' : 'Old City Traditional Textile & Craft Bazaar (Representative)',
      source: 'Unsplash Commercial',
      license: 'Unsplash Free License',
      author: 'Cleyder Duque',
      isRepresentative: true
    };
  }

  // 18. Dabgari Pottery Workshop
  if (id === 'exp_dabgari_pottery' || name.includes('pottery')) {
    return {
      url: '/assets/images/bazaar-copper-brass.jpg',
      landmark: 'Old City Traditional Artisan Quarter (Representative)',
      source: 'Unsplash Commercial',
      license: 'Unsplash Free License',
      author: 'Vandana V',
      isRepresentative: true
    };
  }

  // 19. Sweets & Bakeries (Shirin Mahal, Charsadda Mithai)
  if (id === 'exp_shirin_mahal' || id === 'exp_charsadda_mithai' || name.includes('mithai')) {
    return {
      url: '/assets/images/tandoor-naan-bread.jpg',
      landmark: 'Traditional Peshawar Confectionery & Bakery Craft (Representative)',
      source: 'Unsplash Commercial',
      license: 'Unsplash Free License',
      author: 'Eiliv Aceron',
      isRepresentative: true
    };
  }

  // 20. Social Teahouses (Jan\'s Deli, University Town Tea, Shahi Mehman Khana)
  if (id === 'exp_jans_deli' || id === 'exp_university_town_tea' || id === 'exp_shahi_mehman_khana' || name.includes('tea') || name.includes('deli') || name.includes('hujra')) {
    return {
      url: '/assets/images/qahwa-tea-bazaar.jpg',
      landmark: id === 'exp_shahi_mehman_khana' ? 'Pashtun Hujra Cardamom Qahwa Hospitality (Representative)' : 'Peshawar Teahouse & Literary Gathering (Representative)',
      source: 'Unsplash Commercial',
      license: 'Unsplash Free License',
      author: 'Oriento',
      isRepresentative: true
    };
  }

  // 21. Shaded Gardens & Promenades (Shahi Bagh, Wazir Bagh, Cantt Promenade, Falcon Recreation, Army Stadium)
  // Note: These are not Tatara Park; we label them honestly as representative green gardens
  if (id === 'exp_shahi_bagh' || id === 'exp_wazir_bagh' || id === 'exp_cantt_promenade' || id === 'exp_falcon_recreation' || id === 'exp_army_stadium_promenade' || name.includes('bagh') || name.includes('promenade') || name.includes('stadium') || name.includes('recreation')) {
    return {
      url: '/assets/images/tatara-park-hayatabad.jpg',
      landmark: id.includes('bagh') ? 'Historic Peshawar Shaded Garden Setting (Representative)' : 'Peshawar Family Greenery & Recreation Setting (Representative)',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      author: 'Umerfarooq821',
      isRepresentative: true
    };
  }

  // Category fallback defaults with explicit representative status
  const cat = exp.category || 'heritage';
  switch (cat) {
    case 'food':
      return {
        url: '/assets/images/shinwari-karahi-grill.jpg',
        landmark: 'Peshawar Gastronomy & Dastarkhwan (Representative)',
        source: 'Unsplash Commercial',
        license: 'Unsplash Free License',
        author: 'Marta Dzedyshko',
        isRepresentative: true
      };
    case 'craft':
      return {
        url: '/assets/images/bazaar-copper-brass.jpg',
        landmark: 'Peshawar Artisan Guild Quarter (Representative)',
        source: 'Unsplash Commercial',
        license: 'Unsplash Free License',
        author: 'Vandana V',
        isRepresentative: true
      };
    case 'nature':
    case 'recreation':
      return {
        url: '/assets/images/tatara-park-hayatabad.jpg',
        landmark: 'Peshawar Green Garden Setting (Representative)',
        source: 'Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        author: 'Umerfarooq821',
        isRepresentative: true
      };
    case 'social':
      return {
        url: '/assets/images/qahwa-tea-bazaar.jpg',
        landmark: 'Peshawar Cardamom Qahwa Tradition (Representative)',
        source: 'Unsplash Commercial',
        license: 'Unsplash Free License',
        author: 'Oriento',
        isRepresentative: true
      };
    default:
      return {
        url: '/assets/images/cultural-placeholder.svg',
        landmark: 'Peshawar Cultural Setting (Rawaan Archive)',
        source: 'Rawaan Cultural Archive',
        license: 'CC BY-SA 4.0',
        author: 'Rawaan Heritage Project',
        isRepresentative: true
      };
  }
}

export const DEFAULT_FALLBACK_IMAGE = '/assets/images/cultural-placeholder.svg';

export function getExperienceImage(exp: Experience | { id: string; name: string; category?: string }): string {
  return getExperienceImageMeta(exp).url;
}
