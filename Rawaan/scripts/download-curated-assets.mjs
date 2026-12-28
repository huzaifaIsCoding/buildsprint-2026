import https from 'https';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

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

function downloadFile(url, destPath, customHeaders = {}) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(destPath);
    const headers = {
      'User-Agent': 'RawaanTravelGuide/1.0 (https://github.com/buildsprint-2026/rawaan; contact: dev@rawaan.org)',
      ...customHeaders
    };

    https.get(url, { headers }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close();
        return downloadFile(res.headers.location, destPath, customHeaders).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        file.close();
        if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
        return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve({ path: destPath, size: fs.statSync(destPath).size });
      });
    }).on('error', (err) => {
      file.close();
      if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
      reject(err);
    });
  });
}

const WIKIMEDIA_ASSETS = [
  {
    filename: 'Sethi_House_Peshawar.jpg',
    target: 'sethi-house-haveli.jpg',
    title: 'Sethi House Haveli Complex',
    cluster: 'old-city',
    license: 'CC BY-SA 4.0',
    author: 'Asmar Hussain110'
  },
  {
    filename: 'Islamia_College_University,_KPK_Peshawar.jpg',
    target: 'islamia-college-peshawar.jpg',
    title: 'Islamia College Peshawar Main Campus',
    cluster: 'university',
    license: 'CC BY-SA 4.0',
    author: 'Hamza.khattak92'
  },
  {
    filename: 'Peshawar_Museum-2.JPG',
    target: 'peshawar-museum.jpg',
    title: 'Peshawar Museum (Gandharan Collection)',
    cluster: 'saddar',
    license: 'CC BY-SA 3.0',
    author: 'Khalid Mahmood'
  },
  {
    filename: 'Masjid_Muhabat_Khan.jpg',
    target: 'mahabat-khan-mosque.jpg',
    title: 'Mahabat Khan Mosque',
    cluster: 'old-city',
    license: 'CC BY-SA 3.0',
    author: 'Sheraz.khatri'
  },
  {
    filename: 'Baab-E-Khyber_2.jpg',
    target: 'bab-e-khyber-gate.jpg',
    title: 'Bab-e-Khyber (Khyber Pass Gateway)',
    cluster: 'khyber',
    license: 'CC BY-SA 4.0',
    author: 'Shaw Afridi'
  }
];

const UNSPLASH_ASSETS = [
  {
    url: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
    target: 'qahwa-tea-bazaar.jpg',
    title: 'Cardamom Green Qahwa & Teahouse Culture',
    cluster: 'old-city',
    license: 'Unsplash Free Commercial License',
    author: 'Oriento'
  },
  {
    url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80',
    target: 'shinwari-karahi-grill.jpg',
    title: 'Namak Mandi Charcoal Grills & Shinwari Mutton',
    cluster: 'ring-road',
    license: 'Unsplash Free Commercial License',
    author: 'Marta Dzedyshko'
  },
  {
    url: 'https://images.unsplash.com/photo-1528458876881-2292f7549079?auto=format&fit=crop&w=1200&q=80',
    target: 'bazaar-copper-brass.jpg',
    title: 'Bazaar-e-Misgaran Coppersmith & Brass Artisanship',
    cluster: 'old-city',
    license: 'Unsplash Free Commercial License',
    author: 'Vandana V'
  },
  {
    url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80',
    target: 'karkhano-spices-bazaar.jpg',
    title: 'Karkhano & Khyber Silk Road Spices & Dry Fruits',
    cluster: 'hayatabad',
    license: 'Unsplash Free Commercial License',
    author: 'Dmitry Dreyer'
  },
  {
    url: 'https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?auto=format&fit=crop&w=1200&q=80',
    target: 'charsadda-leather-craft.jpg',
    title: 'Charsadda Chappal Traditional Leather Guild',
    cluster: 'ring-road',
    license: 'Unsplash Free Commercial License',
    author: 'Cleyder Duque'
  },
  {
    url: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80',
    target: 'tandoor-naan-bread.jpg',
    title: 'Fresh Tandoor Patteer Naan & Street Gastronomy',
    cluster: 'ring-road',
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
      const res = await downloadFile(url, dest);
      console.log(`✓ Downloaded ${item.target} (${Math.round(res.size / 1024)} KB)`);
      results.push({ ...item, url, status: 'success', sizeKb: Math.round(res.size / 1024) });
    } catch (err) {
      console.warn(`✗ Failed Wikimedia ${item.filename}: ${err.message}`);
      results.push({ ...item, url, status: 'failed', error: err.message });
    }
  }

  for (const item of UNSPLASH_ASSETS) {
    const dest = path.join(ASSET_DIR, item.target);
    try {
      console.log(`Fetching Unsplash: ${item.title} -> ${item.target}...`);
      const res = await downloadFile(item.url, dest);
      console.log(`✓ Downloaded ${item.target} (${Math.round(res.size / 1024)} KB)`);
      results.push({ ...item, status: 'success', sizeKb: Math.round(res.size / 1024) });
    } catch (err) {
      console.warn(`✗ Failed Unsplash ${item.title}: ${err.message}`);
      results.push({ ...item, status: 'failed', error: err.message });
    }
  }

  // Generate ASSETS_CREDITS.md
  let credits = `# Visual Assets Documentation & Licensing

All photographic assets integrated into Rawaan have been curated from verified open-access sources (Wikimedia Commons Creative Commons licenses and Unsplash Free Commercial License) in compliance with fair cultural heritage representation.

| Asset File | Subject & Landmark | Source Platform | License | Attribution / Creator |
| :--- | :--- | :--- | :--- | :--- |
`;

  for (const r of results) {
    if (r.status === 'success') {
      credits += `| \`/assets/images/${r.target}\` | **${r.title}** | ${r.filename ? 'Wikimedia Commons' : 'Unsplash'} | \`${r.license}\` | ${r.author} |\n`;
    }
  }

  credits += `\n## Notes on Cultural Heritage Documentation\n` +
    `- Sethi House Haveli photographs document 19th-century Pinjrakari deodar woodwork and Central Asian stained glass.\n` +
    `- Islamia College Peshawar captures the 1913 red-brick Victorian-Mughal landmark.\n` +
    `- Peshawar Museum records Gandhara Greco-Buddhist antiquity and the Indo-Saracenic colonial hall.\n` +
    `- Mahabat Khan Mosque preserves 17th-century Mughal fresco and minaret architecture.\n` +
    `- Bab-e-Khyber documents the historic stone gateway to the Khyber Pass.\n` +
    `- Culinary & bazaar imagery depicts living traditions of green cardamom qahwa, tandoor naan, copper craftsmanship, and charcoal-grilled Shinwari cuisine.\n`;

  fs.writeFileSync(path.resolve('docs/ASSETS_CREDITS.md'), credits, 'utf-8');
  console.log('✓ Wrote docs/ASSETS_CREDITS.md');
}

main();
