import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

function parseCSVLine(line) {
  const fields = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      fields.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  fields.push(current.trim());
  return fields;
}

function toSlug(name) {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function clean(value) {
  return (value || '').trim();
}

// Map CSV category names to our category slugs
const categoryMap = {
  'Real estate agency': 'real-estate-agency',
  'Real estate agent': 'real-estate-agent',
  'Real estate developer': 'real-estate-developer',
  'Real estate consultant': 'real-estate-consultant',
  'Property management company': 'property-management',
  'Property administration service': 'property-management',
  'Vacation home rental agency': 'vacation-home-rental',
  'Commercial real estate agency': 'real-estate-agency',
  'Industrial real estate agency': 'real-estate-agency',
  'Apartment rental agency': 'apartment-complex',
  'Property investment company': 'real-estate-consultant',
  'Holiday apartment': 'vacation-home-rental',
  Villa: 'vacation-home-rental',
  Architect: 'home-builder',
  'Building firm': 'home-builder',
};

// Human-friendly labels keep generated copy natural even when the source
// category is a long Google Maps category.
const categoryLabels = {
  'real-estate-agency': 'real estate agency',
  'real-estate-agent': 'real estate agent',
  'real-estate-developer': 'real estate developer',
  'vacation-home-rental': 'vacation rental provider',
  'property-management': 'property management company',
  'real-estate-consultant': 'real estate consultant',
  'apartment-complex': 'apartment complex',
  'home-builder': 'home builder',
  'real-estate-attorney': 'real estate attorney',
  'real-estate-appraiser': 'real estate appraiser',
};

const categoryBlurbs = {
  'real-estate-agency':
    'works with buyers, sellers and investors on property search, pricing, negotiation and closing coordination',
  'real-estate-agent':
    'provides one-to-one representation and local introductions for buyers, sellers and renters',
  'real-estate-developer':
    'plans and delivers residential and mixed-use projects, from land acquisition through construction and sales',
  'vacation-home-rental':
    'manages short-term rentals for owners, including guest communication, pricing and property care',
  'property-management':
    'handles day-to-day property operations, tenant coordination, maintenance and owner reporting',
  'real-estate-consultant':
    'advises investors and developers on market analysis, feasibility and property strategy',
  'apartment-complex':
    'offers managed residential units with shared amenities and on-site services',
  'home-builder':
    'builds and renovates homes, handling design coordination, permits and construction',
  'real-estate-attorney':
    'handles title review, contracts, closings and property due diligence under Dominican law',
  'real-estate-appraiser':
    'provides independent property valuations for sales, financing, insurance and legal purposes',
};

// Map CSV municipality names to our location slugs
const locationMap = {
  'Las Terrenas': 'las-terrenas',
  'Santa Barbara de Samana': 'santa-barbara-de-samana',
  'Samaná': 'santa-barbara-de-samana',
  Sanchez: 'sanchez',
  'El Valle': 'el-valle',
  'Las Galeras': 'las-galeras',
  'El Limon': 'el-limon',
  'Arroyo Barril': 'arroyo-barril',
};

const locationNames = {
  'las-terrenas': 'Las Terrenas',
  'santa-barbara-de-samana': 'Santa Barbara de Samana',
  sanchez: 'Sanchez',
  'el-valle': 'El Valle',
  'las-galeras': 'Las Galeras',
  'el-limon': 'El Limon',
  'arroyo-barril': 'Arroyo Barril',
};

function buildDescription(listing, row) {
  if (clean(row.description)) return clean(row.description);

  const label = categoryLabels[listing.categorySlug] || listing.categorySlug.replace(/-/g, ' ');
  const locationName = locationNames[listing.locationSlug] || listing.locationSlug;
  const blurb =
    categoryBlurbs[listing.categorySlug] ||
    'provides professional property services to local and international clients';

  const meaningfulServices = listing.services.filter(
    (s) => !['Online appointments', 'On-site services'].includes(s),
  );
  const services =
    meaningfulServices.length > 0
      ? `Service options include ${meaningfulServices
          .slice(0, 5)
          .map((s) => s.toLowerCase())
          .join(', ')}. `
      : '';

  // Ratings, phone numbers and hours are rendered as structured UI elements on
  // the profile, so the description focuses on what the business actually does.
  return `${listing.name} is a ${label} based in ${locationName}, Samana province. The business ${blurb}. ${services}`.trim();
}

function main() {
  const csvPath = join(process.cwd(), 'listings-listings.csv');
  const csv = readFileSync(csvPath, 'utf-8');
  const lines = csv.split('\n').filter((l) => l.trim());

  const headers = parseCSVLine(lines[0]);

  const listings = [];
  const errors = [];
  const skipped = [];

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    if (values.length < headers.length) continue;

    const row = {};
    headers.forEach((h, idx) => {
      row[h] = values[idx];
    });

    if (!row.name) continue;

    const categorySlug = categoryMap[row.category];
    if (!categorySlug) {
      skipped.push(`Line ${i + 1}: Unknown category "${row.category}" for "${row.name}"`);
      continue;
    }

    const locationSlug = locationMap[row.municipality];
    if (!locationSlug) {
      skipped.push(`Line ${i + 1}: Unknown municipality "${row.municipality}" for "${row.name}"`);
      continue;
    }

    const lat = parseFloat(row.latitude) || 0;
    const lng = parseFloat(row.longitude) || 0;

    const phone = clean(row.phone);
    const whatsapp = clean(row.whatsapp);

    let hours = '';
    try {
      if (row.operating_hours) {
        const hoursObj = JSON.parse(row.operating_hours);
        const days = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
        const dayAbbr = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const hoursList = days.map((d, idx) => {
          const value = clean(hoursObj[d]) || 'Closed';
          return `${dayAbbr[idx]}: ${value}`;
        });
        hours = hoursList.join(', ');
      }
    } catch (e) {
      hours = clean(row.monday);
    }

    let services = [];
    let amenities = [];
    try {
      if (row.services) {
        const servicesArr = JSON.parse(row.services);
        servicesArr.forEach((s) => {
          if (s.service_options) services.push(...s.service_options);
          if (s.accessibility) amenities.push(...s.accessibility);
          if (s.amenities) amenities.push(...s.amenities);
        });
      }
    } catch (e) {}

    const slug = row.slug || toSlug(row.name);
    const languageList = clean(row.languages)
      ? clean(row.languages).split(',').map((l) => l.trim()).filter(Boolean)
      : ['English', 'Spanish'];

    const listing = {
      name: row.name,
      slug: slug,
      categorySlug: categorySlug,
      locationSlug: locationSlug,
      sourceCategory: clean(row.category),
      address: clean(row.address) || `${clean(row.street)}, ${clean(row.municipality)}`,
      street: clean(row.street),
      postalCode: clean(row.postal_code),
      phone: phone,
      whatsapp: whatsapp,
      email: clean(row.email),
      website: clean(row.website),
      googleMapsUrl: clean(row.map_url) || `https://maps.google.com/?cid=${clean(row.data_cid)}`,
      reviewUrl: clean(row.review_url),
      rating: parseFloat(row.rating_score) || 0,
      reviewCount: parseInt(row.rating_total_reviews) || 0,
      lat: lat,
      lng: lng,
      hours: hours || 'Mon-Fri 9:00-17:00',
      featured:
        ['true', '1', 'yes'].includes(clean(row.is_sponsored).toLowerCase()) ||
        (parseFloat(row.rating_score) >= 4.8 && parseInt(row.rating_total_reviews) >= 50),
      verified: ['true', '1', 'yes'].includes(clean(row.is_verified).toLowerCase()),
      sponsored: ['true', '1', 'yes'].includes(clean(row.is_sponsored).toLowerCase()),
      description: '',
      shortDescription: `${categoryLabels[categorySlug] || row.category} in ${locationNames[locationSlug]}`,
      yearEstablished: null,
      services: [...new Set(services)].slice(0, 8),
      amenities: [...new Set(amenities)].slice(0, 12),
      languages: languageList,
      priceRange: clean(row.price_range),
      photo: clean(row.photo),
      socials: {
        facebook: clean(row.facebook),
        instagram: clean(row.instagram),
        linkedin: clean(row.linkedin),
      },
    };

    listing.description = buildDescription(listing, row);
    listings.push(listing);
  }

  if (skipped.length > 0) {
    console.log('\nSkipped entries:');
    skipped.forEach((s) => console.log(`  ${s}`));
  }
  if (errors.length > 0) {
    console.log('\nErrors:');
    errors.forEach((e) => console.log(`  ${e}`));
  }

  const ts = `// AUTO-GENERATED by scripts/process-listings.mjs — DO NOT EDIT
export interface ListingSocials {
  facebook: string;
  instagram: string;
  linkedin: string;
}

export interface Listing {
  name: string;
  slug: string;
  categorySlug: string;
  locationSlug: string;
  sourceCategory: string;
  address: string;
  street: string;
  postalCode: string;
  phone: string;
  whatsapp: string;
  email: string;
  website: string;
  googleMapsUrl: string;
  reviewUrl: string;
  rating: number;
  reviewCount: number;
  lat: number;
  lng: number;
  hours: string;
  featured: boolean;
  verified: boolean;
  sponsored: boolean;
  description: string;
  shortDescription: string;
  yearEstablished: number | null;
  services: string[];
  amenities: string[];
  languages: string[];
  priceRange: string;
  photo: string;
  socials: ListingSocials;
}

export const listings: Listing[] = ${JSON.stringify(listings, null, 2)};

export function getListingBySlug(slug: string): Listing | undefined {
  return listings.find((l) => l.slug === slug);
}

export function getListingsByCategory(categorySlug: string): Listing[] {
  return listings.filter((l) => l.categorySlug === categorySlug);
}

export function getListingsByLocation(locationSlug: string): Listing[] {
  return listings.filter((l) => l.locationSlug === locationSlug);
}

export function getListingsByLocationAndCategory(locationSlug: string, categorySlug: string): Listing[] {
  return listings.filter((l) => l.locationSlug === locationSlug && l.categorySlug === categorySlug);
}

export function getFeaturedListings(): Listing[] {
  return listings.filter((l) => l.featured);
}

export function getTopRatedListings(limit = 6): Listing[] {
  return [...listings]
    .filter((l) => l.rating > 0)
    .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
    .slice(0, limit);
}

export function getRelatedListings(listing: Listing, limit = 3): Listing[] {
  return listings
    .filter((l) => l.slug !== listing.slug)
    .sort((a, b) => {
      const aScore = (a.categorySlug === listing.categorySlug ? 2 : 0) + (a.locationSlug === listing.locationSlug ? 1 : 0);
      const bScore = (b.categorySlug === listing.categorySlug ? 2 : 0) + (b.locationSlug === listing.locationSlug ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, limit);
}
`;

  const outPath = join(process.cwd(), 'src', 'data', 'listings.ts');
  writeFileSync(outPath, ts);
  console.log(`Generated ${listings.length} listings → src/data/listings.ts`);
}

main();
