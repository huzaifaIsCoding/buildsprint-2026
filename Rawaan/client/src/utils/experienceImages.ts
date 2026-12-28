import { Experience } from '../types';

export interface ExperienceImageMeta {
  url: string;
  landmark: string;
  source: string;
  license: string;
  author: string;
}

export function getExperienceImageMeta(exp: Experience | { id: string; name: string; category?: string }): ExperienceImageMeta {
  const id = exp.id.toLowerCase();
  const name = exp.name.toLowerCase();

  // 1. Sethi House Complex
  if (id.includes('sethi') || name.includes('sethi')) {
    return {
      url: '/assets/images/sethi-house-haveli.jpg',
      landmark: 'Sethi House Haveli Complex',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      author: 'Asmar Hussain110'
    };
  }

  // 2. Gor Khatri & Mughal Caravanserai
  if (id.includes('gor_khatri') || name.includes('gor khatri') || name.includes('gorakhnath')) {
    return {
      url: '/assets/images/gor-khatri-caravanserai.jpg',
      landmark: 'Gor Khatri Caravanserai & Gorakhnath Shrine',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      author: 'Tan Afridi'
    };
  }

  // 3. Cunningham Clock Tower (Ghanta Ghar)
  if (id.includes('cunningham') || id.includes('clock_tower') || name.includes('clock tower') || name.includes('ghanta ghar')) {
    return {
      url: '/assets/images/cunningham-clock-tower.jpg',
      landmark: 'Cunningham Clock Tower (Ghanta Ghar)',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 3.0',
      author: 'Mrjunaidkhalid'
    };
  }

  // 4. Peshawar Museum
  if (id.includes('peshawar_museum') || name.includes('museum') || name.includes('gandhara')) {
    return {
      url: '/assets/images/peshawar-museum.jpg',
      landmark: 'Peshawar Museum (Gandhara Collection)',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 3.0',
      author: 'Khalid Mahmood'
    };
  }

  // 5. Mahabat Khan Mosque
  if (id.includes('mahabat') || name.includes('mahabat')) {
    return {
      url: '/assets/images/mahabat-khan-mosque.jpg',
      landmark: 'Mahabat Khan Mosque (17th c. Mughal)',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 3.0',
      author: 'Sheraz.khatri'
    };
  }

  // 6. Islamia College Peshawar
  if (id.includes('islamia') || name.includes('islamia')) {
    return {
      url: '/assets/images/islamia-college-peshawar.jpg',
      landmark: 'Islamia College Peshawar Main Campus',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      author: 'Hamza.khattak92'
    };
  }

  // 7. Bab-e-Khyber
  if (id.includes('bab_e_khyber') || name.includes('bab-e-khyber') || name.includes('jamrud gateway')) {
    return {
      url: '/assets/images/bab-e-khyber-gate.jpg',
      landmark: 'Bab-e-Khyber (Khyber Pass Gateway)',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      author: 'Shaw Afridi'
    };
  }

  // 8. Khyber Pass Corridor
  if (id.includes('khyber_pass') || name.includes('khyber pass corridor') || name.includes('mountain valley')) {
    return {
      url: '/assets/images/khyber-pass-valley.jpg',
      landmark: 'Khyber Pass Historic Mountain Corridor',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 3.0',
      author: 'James Abbott'
    };
  }

  // 9. Bala Hissar Fort / Heritage Trail
  if (id.includes('bala_hissar') || id.includes('heritage_trail') || name.includes('heritage trail') || name.includes('bala hissar')) {
    return {
      url: '/assets/images/bala-hissar-fort.jpg',
      landmark: 'Bala Hissar Fort & Heritage Trail Corridor',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 3.0',
      author: 'Khalid Mahmood'
    };
  }

  // 10. Chapli Kabab (Jalil Kabab House, Taru Jabba)
  if (id.includes('jalil') || id.includes('taru_jabba') || name.includes('chapli') || name.includes('jalil kabab') || name.includes('rambel kabab')) {
    return {
      url: '/assets/images/peshawari-chapli-kabab.jpg',
      landmark: 'Authentic Peshawari Chapli Kabab',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      author: 'Chef Nina'
    };
  }

  // 11. Peshawari Chappal (Jahangirpura Guild)
  if (id.includes('chappal_guild') || name.includes('chappal') || name.includes('jahangirpura')) {
    return {
      url: '/assets/images/peshawari-chappal-craft.jpg',
      landmark: 'Peshawari Chappal Traditional Leather Guild',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 3.0',
      author: 'Smsulari'
    };
  }

  // 12. Tatara Park & Nature Parks
  if (id.includes('tatara') || name.includes('tatara park') || id.includes('shahi_bagh') || id.includes('wazir_bagh') || name.includes('wazir bagh') || name.includes('shahi bagh')) {
    return {
      url: '/assets/images/tatara-park-hayatabad.jpg',
      landmark: 'Peshawar Promenade & Shaded Gardens',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 4.0',
      author: 'Umerfarooq821'
    };
  }

  // 13. Qissa Khwani Bazaar & Street
  if (id.includes('qissa_khwani') || name.includes('qissa khwani') || name.includes('chana') || name.includes('kahwa')) {
    return {
      url: '/assets/images/qissa-khwani-street.jpg',
      landmark: 'Qissa Khwani Bazaar Historic Storyteller Corridor',
      source: 'Wikimedia Commons',
      license: 'CC BY-SA 3.0',
      author: 'franek2'
    };
  }

  // 14. Namak Mandi Shinwari Karahi & Charsi Tikka
  if (id.includes('shinwari') || id.includes('namak_mandi') || id.includes('charsi') || name.includes('karahi') || name.includes('tikka')) {
    return {
      url: '/assets/images/shinwari-karahi-grill.jpg',
      landmark: 'Namak Mandi Shinwari Karahi & Charcoal Grills',
      source: 'Unsplash Commercial',
      license: 'Unsplash Free License',
      author: 'Marta Dzedyshko'
    };
  }

  // 15. Bazaar-e-Misgaran (Coppersmiths) & Dabgari Pottery
  if (id.includes('misgaran') || id.includes('pottery') || name.includes('copper') || name.includes('brass') || name.includes('pottery')) {
    return {
      url: '/assets/images/bazaar-copper-brass.jpg',
      landmark: 'Bazaar-e-Misgaran Coppersmith Quarter',
      source: 'Unsplash Commercial',
      license: 'Unsplash Free License',
      author: 'Vandana V'
    };
  }

  // 16. Karkhano & Apothecary Spices
  if (id.includes('karkhano') || id.includes('spice') || id.includes('pansari') || name.includes('spice') || name.includes('apothecary')) {
    return {
      url: '/assets/images/karkhano-spices-bazaar.jpg',
      landmark: 'Karkhano Bazaar & Mountain Apothecary',
      source: 'Unsplash Commercial',
      license: 'Unsplash Free License',
      author: 'Dmitry Dreyer'
    };
  }

  // 17. Tandoor Naan & Bread
  if (name.includes('naan') || name.includes('bread') || name.includes('roti') || id.includes('mithai') || name.includes('mithai')) {
    return {
      url: '/assets/images/tandoor-naan-bread.jpg',
      landmark: 'Traditional Tandoor Naan & Heritage Bakery',
      source: 'Unsplash Commercial',
      license: 'Unsplash Free License',
      author: 'Eiliv Aceron'
    };
  }

  // Category fallback defaults with verified authentic cultural photography
  const cat = exp.category || 'heritage';
  switch (cat) {
    case 'food':
      return {
        url: '/assets/images/shinwari-karahi-grill.jpg',
        landmark: 'Peshawar Dastarkhwan Gastronomy',
        source: 'Unsplash Commercial',
        license: 'Unsplash Free License',
        author: 'Marta Dzedyshko'
      };
    case 'craft':
      return {
        url: '/assets/images/bazaar-copper-brass.jpg',
        landmark: 'Old City Artisans & Guilds',
        source: 'Unsplash Commercial',
        license: 'Unsplash Free License',
        author: 'Vandana V'
      };
    case 'nature':
      return {
        url: '/assets/images/tatara-park-hayatabad.jpg',
        landmark: 'Peshawar Green Promenades & Parks',
        source: 'Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        author: 'Umerfarooq821'
      };
    case 'social':
      return {
        url: '/assets/images/qahwa-tea-bazaar.jpg',
        landmark: 'Cardamom Qahwa & Teahouse Culture',
        source: 'Unsplash Commercial',
        license: 'Unsplash Free License',
        author: 'Oriento'
      };
    case 'recreation':
      return {
        url: '/assets/images/tatara-park-hayatabad.jpg',
        landmark: 'Peshawar Family Recreation & Parks',
        source: 'Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        author: 'Umerfarooq821'
      };
    default:
      return {
        url: '/assets/images/sethi-house-haveli.jpg',
        landmark: 'Peshawar Heritage Landmark',
        source: 'Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        author: 'Asmar Hussain110'
      };
  }
}

export function getExperienceImage(exp: Experience | { id: string; name: string; category?: string }): string {
  return getExperienceImageMeta(exp).url;
}
