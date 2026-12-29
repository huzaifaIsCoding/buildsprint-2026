/**
 * Rawaan — Friendly Destination Copy & Clean Presentation
 * Provides short, everyday English descriptions and warm local tips
 * without technical jargon or academic verbosity.
 */

export interface FriendlyDestinationCopy {
  cleanName: string;
  story: string;
  tip: string;
}

export const FRIENDLY_DESTINATION_COPY: Record<string, FriendlyDestinationCopy> = {
  exp_sethi_house: {
    cleanName: 'Sethi House Haveli',
    story: 'A stunning 1884 merchant haveli with carved wooden ceilings, colorful stained glass, and cool historic basements.',
    tip: 'Step into the underground cellar to feel the natural cooling vents built long before electricity.'
  },
  exp_gor_khatri: {
    cleanName: 'Gor Khatri Caravanserai',
    story: 'An ancient hilltop caravanserai mentioned in Mughal memoirs. Stroll through 2,000 years of living history.',
    tip: 'Visit the small artisan corner inside, where local master calligraphers still practice their craft.'
  },
  exp_qissa_khwani: {
    cleanName: 'Qissa Khwani Bazaar',
    story: 'The legendary Street of Storytellers, where merchants and travelers have gathered for centuries over fresh tea.',
    tip: 'Sit at a traditional tea shop, order hot Peshawari kahwa, and enjoy roasted almonds on the side.'
  },
  exp_peshawar_museum: {
    cleanName: 'Peshawar Museum',
    story: 'A grand red-brick museum holding the world’s most celebrated collection of Gandharan Buddhist art and sculptures.',
    tip: 'Start in the main central hall to see the Buddha life-story reliefs before exploring the coin galleries.'
  },
  exp_mahabat_khan: {
    cleanName: 'Mahabat Khan Mosque',
    story: 'A magnificent 17th-century Mughal mosque with white marble domes, tall minarets, and intricate floral frescoes.',
    tip: 'Visit between afternoon prayer times when sunlight washes across the courtyard marble.'
  },
  exp_namak_mandi_karahi: {
    cleanName: 'Namak Mandi Shinwari Karahi',
    story: 'Peshawar’s most famous food street, renowned for tender lamb karahi cooked simply with salt, tomatoes, and ginger.',
    tip: 'Choose your own cut of lamb at the counter and ask for piping hot tandoori naan straight from the oven.'
  },
  exp_jalil_kabab: {
    cleanName: 'Jalil Kabab House',
    story: 'A beloved culinary landmark frying authentic spiced Peshawari chapli kebabs in deep iron skillets since 1950.',
    tip: 'Pair your kebab with fresh mint chutney, sliced red onions, and hot tandoori bread.'
  },
  exp_charsi_tikka: {
    cleanName: 'Charsi Tikka Namak Mandi',
    story: 'World-famous Shinwari barbecue where fresh mutton ribs and skewers are grilled over fragrant charcoal embers.',
    tip: 'Order the signature mutton chops (dumba karahi); they are seasoned only with salt and natural fats.'
  },
  exp_jans_deli: {
    cleanName: "Jan's Falooda & Ice Cream",
    story: 'A nostalgic Saddar dessert parlor serving rich rabri falooda with chilled milk noodles and pistachio kulfi.',
    tip: 'Order the classic rose-scented royal falooda for the ultimate refreshing afternoon treat.'
  },
  exp_shirin_mahal: {
    cleanName: 'Shirin Mahal Halwa',
    story: 'Peshawar’s premier sweet shop crafting traditional sohan halwa, habshi halwa, and rich nut sweets since 1928.',
    tip: 'Ask for freshly packed warm walnut halwa — it makes a wonderful gift to take home.'
  },
  exp_islamia_college: {
    cleanName: 'Islamia College Peshawar',
    story: 'A historic college campus featuring iconic red-brick Gothic-Mughal arches, tranquil lawns, and tall clock towers.',
    tip: 'Walk through the central quadrangle in the late afternoon for beautiful golden-hour photos.'
  },
  exp_chappal_guild: {
    cleanName: 'Jahangirpura Chappal Bazaar',
    story: 'A bustling lane of master cobblers hand-stitching traditional Peshawari chappals from pure leather.',
    tip: 'Ask for custom sizing with double-padded soles — local shoemakers will adjust them while you wait.'
  },
  exp_misgaran_bazaar: {
    cleanName: 'Misgaran Brass & Copper Bazaar',
    story: 'An atmospheric market echoing with the rhythmic clatter of artisans engraving brass teapots and copper platters.',
    tip: 'Look for hand-hammered qahwa teapots and decorative trays with traditional floral engravings.'
  },
  exp_tatara_park: {
    cleanName: 'Tatara Park Hayatabad',
    story: 'A peaceful suburban park at the foot of the Khyber hills with boating lakes, paved walking paths, and green lawns.',
    tip: 'Rent a pedal boat on the lake around sunset for calm views of the surrounding hills.'
  },
  exp_shahi_bagh: {
    cleanName: 'Shahi Bagh Royal Gardens',
    story: 'Peshawar’s oldest public park, once a Mughal royal orchard and now a lively open space for morning walks.',
    tip: 'Stop by the Quaid-e-Azam memorial pavilion at the northern end for quiet shaded benches.'
  },
  exp_heritage_trail: {
    cleanName: 'Old City Heritage Trail',
    story: 'A paved walking trail connecting historic city gates, carved wooden balconies, and vibrant merchant alleyways.',
    tip: 'Wear comfortable walking shoes and begin at Ghanta Ghar (Clock Tower) toward Chowk Yadgar.'
  },
  exp_cunningham_clock_tower: {
    cleanName: 'Cunningham Clock Tower',
    story: 'Erected in 1900, this landmark stone clock tower stands proudly at the busy junction of the Old City.',
    tip: 'Best photographed from the eastern pedestrian corner where traditional rickshaws pass beneath.'
  },
  exp_bab_e_khyber: {
    cleanName: 'Bab-e-Khyber (Khyber Gate)',
    story: 'The legendary arched stone gateway marking the historic entrance to the Khyber Pass and the Silk Road.',
    tip: 'Stop at the roadside viewpoint for photos with the stone battlements and mountain backdrop.'
  },
  exp_shahi_mehman_khana: {
    cleanName: 'Shahi Mehman Khana',
    story: 'A traditional banquet restaurant serving lavish tribal dastarkhwan platters, spiced kabuli pulao, and slow-cooked rosh.',
    tip: 'Gather a group of 3 or 4 to share the family lamb rosh platter served on communal floor carpets.'
  },
  exp_hayatabad_food_street: {
    cleanName: 'Hayatabad Food Street',
    story: 'A modern, family-friendly evening food hub lined with barbecue grills, fresh juices, and open-air seating.',
    tip: 'Arrive after 8 PM when the street comes alive with outdoor sizzle and live acoustic music.'
  },
  exp_deans_craft_hub: {
    cleanName: 'Deans Trade Centre Craft Wing',
    story: 'An air-conditioned shopping center housing authentic Khyber carpet weavers, gemstone dealers, and antique crafts.',
    tip: 'Head to the lower ground floor for natural Swat emeralds and handwoven wool rugs.'
  },
  exp_wazir_bagh: {
    cleanName: 'Wazir Bagh Historic Gardens',
    story: 'A tranquil 19th-century Durrani garden filled with towering old trees, marble fountains, and stone pavilions.',
    tip: 'An ideal spot for a restful break with a book under the shade of century-old chinar trees.'
  },
  exp_cantt_promenade: {
    cleanName: 'Cantonment Mall & Promenade',
    story: 'A clean, tree-lined walking boulevard in Saddar with colonial-era architecture, bookshops, and cozy cafes.',
    tip: 'A great area for safe, pleasant evening strolls followed by tea at one of the roadside cafes.'
  },
  exp_meena_bazaar: {
    cleanName: 'Meena Bazaar Textile Market',
    story: 'A vibrant, women-centric bazaar filled with colorful embroidered shawls, unstitched silks, and traditional jewelry.',
    tip: 'Look for hand-embroidered Pashtun kurtas and woven pashmina wraps in the covered lanes.'
  },
  exp_falcon_recreation: {
    cleanName: 'Falcon Recreation Complex',
    story: 'A family amusement and sports complex with go-karts, bowling lanes, and lakeside picnic spots.',
    tip: 'Great for families with energetic kids who want outdoor activities and amusement rides.'
  },
  exp_taru_jabba_kabab: {
    cleanName: 'Taru Jabba Chapli Kabab',
    story: 'A legendary culinary outpost on the Grand Trunk Road, famous for crisp, melt-in-your-mouth beef chapli kebabs.',
    tip: 'Order your kebabs with extra tomatoes and pair them with cool local curd (dahi).'
  },
  exp_dabgari_pottery: {
    cleanName: 'Dabgari Pottery Quarter',
    story: 'A traditional neighborhood of terracotta potters shaping clay water vessels, tea cups, and garden planters.',
    tip: 'Pick up an unglazed earthenware tea cup (matka); it adds a pleasant earthy aroma to fresh kahwa.'
  },
  exp_university_town_tea: {
    cleanName: 'University Town Tea Garden',
    story: 'A green residential neighborhood featuring modern tea lounges, open-air garden cafes, and artisanal bakeries.',
    tip: 'Visit during the late afternoon for specialty herbal teas in relaxing garden settings.'
  },
  exp_shinwari_ring_road: {
    cleanName: 'Ring Road Dera Shinwari',
    story: 'A sprawling roadside dera offering traditional charpai seating, sizzling lamb platters, and open night skies.',
    tip: 'Book a family takht (raised platform) for a relaxed outdoor dinner under the evening stars.'
  },
  exp_khyber_pansari: {
    cleanName: 'Khyber Spice & Herb Market',
    story: 'A fragrant apothecary alley packed with mountain wild honey, green cardamom, saffron, and natural herbal remedies.',
    tip: 'Pick up small packets of wild Chitrali saffron and pure mountain honey at fair local prices.'
  },
  exp_army_stadium_promenade: {
    cleanName: 'Army Stadium Food Promenade',
    story: 'A lively sports and food boulevard featuring popular local eateries, ice cream stalls, and walking tracks.',
    tip: 'Great for an easy dinner where everyone can pick their favorite food from different stalls.'
  },
  exp_charsadda_mithai: {
    cleanName: 'Charsadda Rajjar Sweets',
    story: 'A beloved shop serving Rajjar mithai, a warm cheese-based sweet immersed in fragrant cardamom sugar syrup.',
    tip: 'Always eat it fresh and warm at the counter — the soft texture melts in your mouth.'
  }
};

/**
 * Sanitize itinerary titles by removing technical revision suffixes
 */
export function sanitizePlanTitle(title?: string | null): string {
  if (!title) return 'Peshawar Day Plan';
  return title
    .replace(/\s*[\(\[-]?\s*Adaptive\s+Revision(?:\s*\d+)?\s*[\)\]]?/gi, '')
    .trim();
}

/**
 * Get clean destination name without long technical parentheticals
 */
export function getCleanDestinationName(exp: { id: string; name: string }): string {
  if (FRIENDLY_DESTINATION_COPY[exp.id]) {
    return FRIENDLY_DESTINATION_COPY[exp.id].cleanName;
  }
  return exp.name
    .replace(' & Archaeological Cellars', '')
    .replace(' & Kahwa Chana', '')
    .replace(' (Gandhara Gallery)', '')
    .replace(' (17th c. Mughal)', '')
    .replace(' (Namak Mandi Hub)', '')
    .replace(' (Since 1950)', '')
    .replace(' (Since 1928)', '')
    .replace(' (Traditional Delicacy)', '')
    .replace(' (Ghanta Ghar)', '')
    .replace(' (Gateway to Silk Road)', '')
    .trim();
}

/**
 * Get warm, concise, everyday English story
 */
export function getFriendlyStory(exp: { id: string; culturalStory: string }): string {
  if (FRIENDLY_DESTINATION_COPY[exp.id]) {
    return FRIENDLY_DESTINATION_COPY[exp.id].story;
  }
  // Fallback: take first two sentences cleanly
  const sentences = exp.culturalStory.split(/(?<=[.?!])\s+/);
  return sentences.slice(0, 2).join(' ');
}

/**
 * Get warm, actionable local tip
 */
export function getFriendlyTip(exp: { id: string; insiderTip?: string }): string {
  if (FRIENDLY_DESTINATION_COPY[exp.id]) {
    return FRIENDLY_DESTINATION_COPY[exp.id].tip;
  }
  return exp.insiderTip || 'Ask a local shopkeeper or guide for recommendations on the best spots to visit.';
}
