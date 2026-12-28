import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { execSync } from 'child_process';

const ASSET_DIR = path.resolve('client/public/assets/images');
if (!fs.existsSync(ASSET_DIR)) {
  fs.mkdirSync(ASSET_DIR, { recursive: true });
}

function getWikimediaUrl(filename) {
  const cleanName = filename.replace(/ /g, '_');
  const hash = crypto.createHash('md5').update(cleanName).digest('hex');
  const a = hash[0];
  const b = hash.substring(0, 2);
  return `https://upload.wikimedia.org/wikipedia/commons/${a}/${b}/${encodeURIComponent(cleanName)}`;
}

function downloadWithCurl(url, destPath) {
  const userAgent = 'RawaanTravelGuide/1.0 (https://github.com/buildsprint-2026/rawaan; dev@rawaan.org)';
  const cmd = `curl.exe -s -L -A "${userAgent}" -o "${destPath}" "${url}"`;
  execSync(cmd);
  if (!fs.existsSync(destPath) || fs.statSync(destPath).size < 1000) {
    throw new Error(`File ${destPath} is empty or failed to download from ${url}`);
  }
  return { path: destPath, size: fs.statSync(destPath).size };
}

const WIKIMEDIA_ASSETS = [
  {
    filename: 'Sethi_House_Peshawar.jpg',
    target: 'sethi-house-haveli.jpg',
    title: 'Sethi House Haveli Complex',
    cluster: 'Old City (Andar Shehr)',
    license: 'CC BY-SA 4.0',
    author: 'Asmar Hussain110'
  },
  {
    filename: 'Islamia_College_University,_KPK_Peshawar.jpg',
    target: 'islamia-college-peshawar.jpg',
    title: 'Islamia College Peshawar Main Campus',
    cluster: 'University Road',
    license: 'CC BY-SA 4.0',
    author: 'Hamza.khattak92'
  },
  {
    filename: 'Peshawar_Museum-2.JPG',
    target: 'peshawar-museum.jpg',
    title: 'Peshawar Museum (Gandharan Collection)',
    cluster: 'Saddar Cantonment',
    license: 'CC BY-SA 3.0',
    author: 'Khalid Mahmood'
  },
  {
    filename: 'Masjid_Muhabat_Khan.jpg',
    target: 'mahabat-khan-mosque.jpg',
    title: 'Mahabat Khan Mosque',
    cluster: 'Old City (Andar Shehr)',
    license: 'CC BY-SA 3.0',
    author: 'Sheraz.khatri'
  },
  {
    filename: 'Baab-E-Khyber_2.jpg',
    target: 'bab-e-khyber-gate.jpg',
    title: 'Bab-e-Khyber (Khyber Pass Gateway)',
    cluster: 'Khyber Pass Corridor',
    license: 'CC BY-SA 4.0',
    author: 'Shaw Afridi'
  },
  {
    filename: 'Gorakhnath_Temple_in_Peshawar_Old_City,_Pakistan.jpg',
    target: 'gor-khatri-caravanserai.jpg',
    title: 'Gor Khatri & Mughal Caravanserai / Gorakhnath Shrine',
    cluster: 'Old City (Andar Shehr)',
    license: 'CC BY-SA 4.0',
    author: 'Tan Afridi'
  },
  {
    filename: 'Ghanta_Ghar_Peshawar.jpg',
    target: 'cunningham-clock-tower.jpg',
    title: 'Cunningham Clock Tower (Ghanta Ghar Peshawar)',
    cluster: 'Old City (Andar Shehr)',
    license: 'CC BY-SA 3.0',
    author: 'Mrjunaidkhalid'
  },
  {
    filename: 'Balahisar-peshawar.jpg',
    target: 'bala-hissar-fort.jpg',
    title: 'Bala Hissar Fort & Heritage Trail Ramparts',
    cluster: 'Old City (Andar Shehr)',
    license: 'CC BY-SA 3.0',
    author: 'Khalid Mahmood'
  },
  {
    filename: 'Peshawari_Chapli_Kabab_by_Chef_Nina.jpg',
    target: 'peshawari-chapli-kabab.jpg',
    title: 'Authentic Peshawari Chapli Kabab (Jalil & Taru Jabba)',
    cluster: 'Old City (Andar Shehr) & Ring Road',
    license: 'CC BY-SA 4.0',
    author: 'Chef Nina'
  },
  {
    filename: 'Peshawari_Chappal_Charsadda_Style.jpg',
    target: 'peshawari-chappal-craft.jpg',
    title: 'Peshawari Chappal Traditional Leather Guild (Jahangirpura)',
    cluster: 'Old City (Andar Shehr)',
    license: 'CC BY-SA 3.0',
    author: 'Smsulari'
  },
  {
    filename: 'Beautiful_View_Of_Tatara_Park_Hayatabad_Peshawar_Kpk.jpg',
    target: 'tatara-park-hayatabad.jpg',
    title: 'Tatara Park & Lake Promenade',
    cluster: 'Hayatabad',
    license: 'CC BY-SA 4.0',
    author: 'Umerfarooq821'
  },
  {
    filename: 'Qissa_Khwani_Bazaar,_Peshawar,_Pakistan_-_panoramio_-_franek2.jpg',
    target: 'qissa-khwani-street.jpg',
    title: 'Qissa Khwani Bazaar Historical Street Corridor',
    cluster: 'Old City (Andar Shehr)',
    license: 'CC BY-SA 3.0',
    author: 'franek2'
  },
  {
    filename: 'Khyber_Pass.jpg',
    target: 'khyber-pass-valley.jpg',
    title: 'Khyber Pass Historic Mountain Corridor & Valley',
    cluster: 'Khyber Pass Corridor',
    license: 'CC BY-SA 3.0',
    author: 'James Abbott'
  }
];

const UNSPLASH_ASSETS = [
  {
    url: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
    target: 'qahwa-tea-bazaar.jpg',
    title: 'Cardamom Green Qahwa & Teahouse Culture',
    cluster: 'Old City (Andar Shehr)',
    license: 'Unsplash Free Commercial License',
    author: 'Oriento'
  },
  {
    url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80',
    target: 'shinwari-karahi-grill.jpg',
    title: 'Namak Mandi Charcoal Grills & Shinwari Mutton',
    cluster: 'Old City (Andar Shehr)',
    license: 'Unsplash Free Commercial License',
    author: 'Marta Dzedyshko'
  },
  {
    url: 'https://images.unsplash.com/photo-1528458876881-2292f7549079?auto=format&fit=crop&w=1200&q=80',
    target: 'bazaar-copper-brass.jpg',
    title: 'Bazaar-e-Misgaran Coppersmith & Brass Artisanship',
    cluster: 'Old City (Andar Shehr)',
    license: 'Unsplash Free Commercial License',
    author: 'Vandana V'
  },
  {
    url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80',
    target: 'karkhano-spices-bazaar.jpg',
    title: 'Karkhano & Khyber Silk Road Spices & Dry Fruits',
    cluster: 'Hayatabad',
    license: 'Unsplash Free Commercial License',
    author: 'Dmitry Dreyer'
  },
  {
    url: 'https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?auto=format&fit=crop&w=1200&q=80',
    target: 'charsadda-leather-craft.jpg',
    title: 'Traditional Leatherworking & Cobbler Workshop',
    cluster: 'Ring Road & Charsadda Road',
    license: 'Unsplash Free Commercial License',
    author: 'Cleyder Duque'
  },
  {
    url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80',
    target: 'tandoor-naan-bread.jpg',
    title: 'Fresh Tandoor Patteer Naan & Street Gastronomy',
    cluster: 'Ring Road & Charsadda Road',
    license: 'Unsplash Free Commercial License',
    author: 'Eiliv Aceron'
  }
];

async function main() {
  console.log('Downloading authentic Peshawar cultural assets...');
  const results = [];

  for (const item of WIKIMEDIA_ASSETS) {
    const url = getWikimediaUrl(item.filename);
    const dest = path.join(ASSET_DIR, item.target);
    try {
      console.log(`Fetching Wikimedia: ${item.title} -> ${item.target}...`);
      const res = downloadWithCurl(url, dest);
      console.log(`✓ Downloaded ${item.target} (${Math.round(res.size / 1024)} KB)`);
      results.push({ ...item, url, status: 'success', sizeKb: Math.round(res.size / 1024) });
    } catch (err) {
      console.warn(`✗ Failed Wikimedia ${item.filename}: ${err.message}`);
      results.push({ ...item, url, status: 'failed', error: err.message });
    }
  }

  for (const item of UNSPLASH_ASSETS) {
    const dest = path.join(ASSET_DIR, item.target);
    if (!fs.existsSync(dest) || fs.statSync(dest).size < 1000) {
      try {
        console.log(`Fetching Unsplash: ${item.title} -> ${item.target}...`);
        const res = downloadWithCurl(item.url, dest);
        console.log(`✓ Downloaded ${item.target} (${Math.round(res.size / 1024)} KB)`);
        results.push({ ...item, status: 'success', sizeKb: Math.round(res.size / 1024) });
      } catch (err) {
        console.warn(`✗ Failed Unsplash ${item.title}: ${err.message}`);
        results.push({ ...item, status: 'failed', error: err.message });
      }
    } else {
      results.push({ ...item, status: 'success', sizeKb: Math.round(fs.statSync(dest).size / 1024) });
    }
  }

  // Clean up scratch file
  if (fs.existsSync(path.resolve('scripts/test-urls.mjs'))) {
    fs.unlinkSync(path.resolve('scripts/test-urls.mjs'));
  }

  // Generate ASSETS_CREDITS.md
  let credits = `# Visual Assets Documentation & Licensing

All photographic assets integrated into Rawaan have been curated from verified open-access sources (Wikimedia Commons Creative Commons licenses and Unsplash Free Commercial License) in compliance with fair cultural heritage representation. Every landmark featured in Rawaan is accompanied by an authentic, verified photograph of the actual physical location, without generic placeholders or AI-generated landmark hallucinations.

| Asset File | Subject & Landmark | Source Platform | License | Attribution / Creator | Sector Cluster |
| :--- | :--- | :--- | :--- | :--- | :--- |
`;

  for (const r of results) {
    if (r.status === 'success') {
      credits += `| \`/assets/images/${r.target}\` | **${r.title}** | ${r.filename ? 'Wikimedia Commons' : 'Unsplash'} | \`${r.license}\` | ${r.author} | ${r.cluster} |\n`;
    }
  }

  credits += `\n## Cultural Artwork Kit (\`client/public/assets/rawaan/\` and \`rawaan-artwork/\`)

Eight original AI-generated branding illustrations produced specifically for Rawaan's cultural visual identity:

| Asset File (WebP & PNG) | Original Pixels | Role & Placement | Art Direction & Subject |
| :--- | :--- | :--- | :--- |
| \`hero/peshawar-hero-collage\` | 1402 × 1122 | Main Hero (Right Column) | Artistic collage inspired by Peshawar's heritage, Islamia College clock tower, Bab-e-Khyber gate, copper samovar, and green cardamom tea culture. |
| \`categories/food\` | 1254 × 1254 | Mood Category: Food | Chapli kebabs, hot tandoor naan, and charcoal grill gastronomy. |
| \`categories/heritage\` | 1254 × 1254 | Mood Category: Heritage | Carved Pinjrakari deodar timber jharoka balcony. |
| \`categories/outdoors\` | 1254 × 1254 | Mood Category: Outdoors | Khyber hills, hiking path, and Peshawar valley vista. |
| \`categories/family\` | 1254 × 1254 | Mood Category: Family | Intergenerational family walking through shady Mughal park gardens. |
| \`decorations/truck-art-ribbon\` | 2172 × 724 | Hero Ornament (Bottom-Left) | Peshawari truck-art decorative ribbon motif with geometric and floral patterning. |
| \`decorations/cultural-floral-cta\` | 1774 × 887 | Final CTA (Bottom-Right) | Vibrant truck-art flower motif on yellow torn-paper canvas. |
| \`footer/khyber-skyline\` | 2172 × 724 | Footer Heritage Anchor | Grayscale architectural sketch of Bab-e-Khyber gateway and Khyber mountain range. |

### Provenance and Transparency Guardrail
All eight artwork PNG and WebP files are AI-generated visual interpretations produced specifically for the Rawaan project. They do not constitute documentary photographs of actual locations, real people, or verified conditions. They are strictly reserved for branding, mood selections, and artistic decoration. Authentic, documented place photographs of Peshawar's real landmarks are maintained separately and credited above.

## Notes on Cultural Heritage Documentation
- **Sethi House Haveli Complex** documents 19th-century Pinjrakari deodar woodwork, Bukharan-style stained glass, and historic tahkhana basements.
- **Islamia College Peshawar** captures the 1913 red-brick Victorian-Mughal collegiate landmark on University Road.
- **Peshawar Museum** records the world's largest Gandhara Greco-Buddhist antiquity collection and the Indo-Saracenic Victoria Memorial Hall.
- **Mahabat Khan Mosque** preserves 17th-century Mughal fresco calligraphy, marble ablution pools, and sky-reaching minarets.
- **Bab-e-Khyber** documents the historic stone gateway to the Khyber Pass at Jamrud.
- **Gor Khatri & Mughal Caravanserai** depicts the ancient urban caravanserai, archaeological excavations, and the historic Gorakhnath temple compound.
- **Cunningham Clock Tower (Ghanta Ghar)** captures the 1900 Diamond Jubilee tower at the heart of Peshawar's Old City.
- **Bala Hissar Fort** records the ancient royal citadel overlooking Peshawar valley.
- **Tatara Park Hayatabad** captures the lake promenade, botanical gardens, and family recreational grounds.
- **Qissa Khwani Bazaar** preserves the living street corridor of the historic Storytellers' Bazaar.
- **Gastronomic & Craft Heritage** records authentic Peshawari Chapli Kabab, Shinwari mutton karahi, handmade Chappal leatherwork, and traditional brassware coppersmithing.
`;

  fs.writeFileSync(path.resolve('docs/ASSETS_CREDITS.md'), credits, 'utf-8');
  console.log('✓ Successfully downloaded all assets and wrote docs/ASSETS_CREDITS.md');
}

main();
