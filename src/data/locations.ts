export interface LocationFaq {
  q: string;
  a: string;
}

export interface PriceBand {
  type: string;
  range: string;
}

export interface Location {
  slug: string;
  name: string;
  type: string;
  typeEn: string;
  municipality: string;
  tagline: string;
  description: string;
  lat: number;
  lng: number;
  zoom: number;
  /** Longer, unique introduction used on location and money pages. */
  intro: string;
  neighborhoods: string[];
  propertyTypes: string[];
  bestFor: string;
  /** Indicative 2026 budget bands. Always presented as guidance, not a valuation. */
  priceGuide: PriceBand[];
  buyerTips: string[];
  faqs: LocationFaq[];
  nearby: string[];
}

export const locations: Location[] = [
  {
    slug: 'santa-barbara-de-samana',
    name: 'Santa Barbara de Samana',
    type: 'Municipio (Cabecera)',
    typeEn: 'Municipality (Capital)',
    municipality: 'Samana',
    tagline: "The heart of Samana's real estate market.",
    description:
      'Santa Barbara de Samana, the provincial capital, offers a diverse real estate market from beachfront condos to mountain-view villas. As the main urban center, it hosts the highest concentration of real estate agencies and services in the province.',
    intro:
      'Santa Barbara de Samana is the administrative and commercial capital of Samana province. The market combines a working Dominican town centre with a growing selection of waterfront apartments, hillside homes and small-scale tourism projects. Because the city is the gateway to the peninsula, it attracts buyers who want year-round services, schools and healthcare within reach, while still being 30–45 minutes from the beaches of Las Terrenas and the trails of El Valle.',
    lat: 19.20561,
    lng: -69.33685,
    zoom: 13,
    neighborhoods: [
      'Centro and Malecon',
      'Port and commercial district',
      'Samana–Las Terrenas road corridor',
      'Hillsides with bay views',
    ],
    propertyTypes: [
      'Waterfront and bay-view apartments',
      'Townhouses and family homes',
      'Hillside villas',
      'Commercial premises and land',
    ],
    bestFor:
      'Buyers who want full-time services, a genuine Dominican community and easy access to the entire peninsula.',
    priceGuide: [
      { type: 'Apartments and condos', range: 'US$70,000 – US$350,000' },
      { type: 'Houses and villas', range: 'US$180,000 – US$1.2M+' },
      { type: 'Residential land', range: 'US$30 – US$150 per m²' },
      { type: 'Commercial space', range: 'US$80,000 – US$600,000' },
    ],
    buyerTips: [
      'Ask for a recent title certificate (certificado de título) and confirm there are no liens or boundary disputes.',
      'Budget 3–5% of the purchase price for closing costs, transfer taxes and legal fees.',
      'Verify road access, water pressure, electricity and internet before making an offer on a hillside property.',
      'Use an independent attorney and a licensed surveyor rather than relying only on the seller’s paperwork.',
    ],
    faqs: [
      {
        q: 'Is Santa Barbara de Samana a good place to buy property?',
        a: 'Yes, if you value everyday services and access to the whole province. The capital has the widest choice of healthcare, schools, banks and government offices in Samana, and property prices are generally lower than in Las Terrenas. It is a practical base for buyers who plan to live in the DR for most of the year.',
      },
      {
        q: 'How much does property cost in Santa Barbara de Samana?',
        a: 'As an indicative guide, apartments typically start around US$70,000 and can exceed US$350,000 for waterfront or renovated units. Houses and villas generally range from US$180,000 to over US$1.2M. Land and commercial premises vary widely by access and frontage, so a local appraisal is essential.',
      },
      {
        q: 'Can foreigners buy real estate in the Dominican Republic?',
        a: 'Yes. Foreigners can own property in the Dominican Republic and receive the same title protection as citizens. Certain protected coastal, border and environmentally sensitive areas have restrictions, so a local real estate attorney should confirm the zoning and title status of any specific property.',
      },
    ],
    nearby: ['las-terrenas', 'el-valle', 'arroyo-barril'],
  },
  {
    slug: 'las-terrenas',
    name: 'Las Terrenas',
    type: 'Municipio',
    typeEn: 'Municipality',
    municipality: 'Las Terrenas',
    tagline: 'Caribbean living at its finest.',
    description:
      'Las Terrenas is one of the most sought-after real estate markets in the Dominican Republic. With its pristine beaches, international community, and growing infrastructure, it attracts investors and retirees from around the world looking for vacation homes and rental properties.',
    intro:
      'Las Terrenas is the most internationally visible property market in Samana province. The town combines a walkable centre, a long beachfront and a series of coves and gated communities that appeal to European, Canadian and American buyers. Demand is driven by lifestyle buyers, remote workers and short-term rental investors, which keeps well-located condos and villas liquid compared with the rest of the peninsula.',
    lat: 19.31102,
    lng: -69.5428,
    zoom: 13,
    neighborhoods: [
      'Playa Bonita',
      'Playa Las Ballenas',
      'Playa Coson',
      'Pueblo de los Pescadores',
      'La Ceiba and the town centre',
      'El Portillo road corridor',
    ],
    propertyTypes: [
      'Beachfront and beach-access condos',
      'Detached villas and gated-community homes',
      'Short-term rental investment properties',
      'Residential and development land',
    ],
    bestFor:
      'International buyers, remote workers and investors looking for rental income, walkability and a established expat infrastructure.',
    priceGuide: [
      { type: 'Apartments and condos', range: 'US$90,000 – US$450,000' },
      { type: 'Villas and gated homes', range: 'US$250,000 – US$2M+' },
      { type: 'Land', range: 'US$50 – US$250 per m²' },
      { type: 'Long-term rent', range: 'US$600 – US$2,500 per month' },
    ],
    buyerTips: [
      'Compare the total cost of ownership: HOA fees, property tax, insurance, pool and generator maintenance can add 1–3% of value per year.',
      'For rental investments, ask the developer or manager for actual occupancy and net income, not projected gross yield.',
      'Check the legal status of beachfront land and any protected-zone restrictions before paying a deposit.',
      'Visit in both high and low season to understand noise, access, erosion and service levels.',
    ],
    faqs: [
      {
        q: 'Is Las Terrenas a good market for rental income?',
        a: 'Las Terrenas has the strongest short-term rental demand in Samana province, driven by tourism and a large international community. Well-managed properties near Playa Bonita, Las Ballenas and the town centre can perform well, but returns depend on location, amenities, professional management and seasonality. Always underwrite using net income after fees, taxes and vacancy.',
      },
      {
        q: 'What are the best neighborhoods in Las Terrenas?',
        a: 'Playa Bonita and Playa Las Ballenas are popular for beachfront and beach-access properties. Playa Coson suits buyers looking for larger villas and privacy. The town centre and La Ceiba offer walkability and easier access to services. The right choice depends on whether you prioritise rental yield, lifestyle or capital preservation.',
      },
      {
        q: 'How much are closing costs in the Dominican Republic?',
        a: 'As a rule of thumb, allow 3–5% of the purchase price for transfer tax, registration, legal fees and related costs. Some transactions also involve real estate commission or HOA transfer fees. Your attorney should provide a written cost estimate before closing.',
      },
      {
        q: 'Can foreigners buy property in Las Terrenas?',
        a: 'Yes. Foreign buyers can acquire titled property in Las Terrenas and across most of the Dominican Republic. The key is independent legal due diligence: verify the title, survey, zoning and any condominium regulations before signing.',
      },
    ],
    nearby: ['santa-barbara-de-samana', 'sanchez', 'el-valle'],
  },
  {
    slug: 'sanchez',
    name: 'Sanchez',
    type: 'Municipio',
    typeEn: 'Municipality',
    municipality: 'Sanchez',
    tagline: 'Historic charm meets modern opportunity.',
    description:
      'Sanchez, one of the oldest towns in the region, offers affordable real estate options with rich cultural heritage. Its strategic location between Samana and Las Terrenas makes it an emerging area for property investment and development.',
    intro:
      'Sanchez sits on the southern shore of the Samana peninsula, between the provincial capital and Las Terrenas. It is a working town with a historic centre, a seafront malecon and lower entry prices than the main tourist areas. Buyers are typically attracted by value, larger plots and the possibility of renovation or small development projects, rather than by a mature short-term rental market.',
    lat: 19.229842,
    lng: -69.61328,
    zoom: 13,
    neighborhoods: [
      'Historic centre',
      'Malecon and bayfront',
      'Sanchez–Samana road corridor',
      'Hillside areas with bay views',
    ],
    propertyTypes: [
      'Townhouses and renovation projects',
      'Family homes on larger plots',
      'Land for small developments',
      'Commercial and mixed-use buildings',
    ],
    bestFor:
      'Value-focused buyers, long-term residents and investors willing to renovate or assemble land.',
    priceGuide: [
      { type: 'Houses and townhouses', range: 'US$60,000 – US$250,000' },
      { type: 'Renovation projects', range: 'US$40,000 – US$150,000' },
      { type: 'Residential land', range: 'US$15 – US$80 per m²' },
      { type: 'Commercial buildings', range: 'US$50,000 – US$300,000' },
    ],
    buyerTips: [
      'Inspect older buildings for roof, damp and electrical issues; renovation budgets often exceed initial estimates.',
      'Confirm that water and electricity connections are legal and metered before purchase.',
      'Ask about flood history and drainage if the property is close to the bay or a river.',
      'Check the title and survey carefully; inherited or informally divided land is more common in secondary towns.',
    ],
    faqs: [
      {
        q: 'Why buy property in Sanchez instead of Las Terrenas?',
        a: 'Sanchez offers lower entry prices, larger plots and a more local day-to-day atmosphere. It suits buyers who want space and value, or a renovation project, and who do not need to be inside a tourist hub. Las Terrenas remains stronger for short-term rental demand and walkable amenities.',
      },
      {
        q: 'Is Sanchez a good place for real estate investment?',
        a: 'It can be, particularly for long-term holds and value-add renovations. The market is less liquid and less tourist-driven than Las Terrenas, so investors should focus on realistic exit strategies, local rental demand and careful renovation budgeting.',
      },
      {
        q: 'What should I check before buying in Sanchez?',
        a: 'Prioritise title verification, a current survey, legal utility connections and the physical condition of the building. Because the market is smaller, it is also worth speaking to several local agents and comparing recent sales rather than relying on asking prices alone.',
      },
    ],
    nearby: ['santa-barbara-de-samana', 'las-terrenas', 'arroyo-barril'],
  },
  {
    slug: 'el-valle',
    name: 'El Valle',
    type: 'Paraje / Comunidad Costera',
    typeEn: 'Coastal Community',
    municipality: 'Samana',
    tagline: 'Hidden gem of the Samana coast.',
    description:
      'El Valle is a tranquil coastal community nestled between mountains and sea. This hidden gem offers unique real estate opportunities for those seeking privacy, natural beauty, and authentic Dominican lifestyle away from the tourist crowds.',
    intro:
      'El Valle is a small coastal community east of Santa Barbara de Samana, framed by rainforest-covered hills and a broad, often empty beach. The area appeals to buyers who want privacy, nature and larger plots, and it has become a target for eco-lodges, boutique projects and low-density residential development. Infrastructure is less developed than in Las Terrenas, so access, utilities and planning permission deserve extra attention.',
    lat: 19.2767694,
    lng: -69.3364408,
    zoom: 13,
    neighborhoods: [
      'Playa El Valle',
      'Hillside and rainforest plots',
      'Coastal road corridor',
      'River and valley areas',
    ],
    propertyTypes: [
      'Beachfront and beach-access land',
      'Eco villas and retreat projects',
      'Farms and large plots',
      'Boutique hospitality projects',
    ],
    bestFor:
      'Nature lovers, eco-tourism developers and buyers seeking privacy and larger landholdings.',
    priceGuide: [
      { type: 'Land', range: 'US$25 – US$150 per m²' },
      { type: 'Eco villas and homes', range: 'US$150,000 – US$800,000' },
      { type: 'Farms and large plots', range: 'US$50,000 – US$500,000+' },
      { type: 'Boutique projects', range: 'Case-by-case' },
    ],
    buyerTips: [
      'Confirm legal road access and whether the plot has an easement; some land is reachable only by informal tracks.',
      'Check environmental and coastal zoning before designing a project, especially near the beach or river.',
      'Budget for off-grid or backup systems: solar, water storage and generator capacity are often necessary.',
      'Speak to neighbours and local authorities about future development and land-use plans.',
    ],
    faqs: [
      {
        q: 'What is special about El Valle real estate?',
        a: 'El Valle offers a rare combination of beach, rainforest and large plots close to Santa Barbara de Samana. It is one of the least built-up coastal areas on the peninsula, which makes it attractive for privacy, eco-tourism and low-density projects, but it also means fewer services and a longer approval process for development.',
      },
      {
        q: 'Is El Valle suitable for a vacation rental business?',
        a: 'It can work for a differentiated eco-lodge or boutique retreat, but the market is smaller and more seasonal than Las Terrenas. Success depends on a clear concept, strong online distribution and a realistic assessment of access, utilities and guest expectations.',
      },
      {
        q: 'What should I verify before buying land in El Valle?',
        a: 'Verify the title, survey, road access, zoning and environmental restrictions. Confirm water and electricity availability, and ask specifically about flood risk and protected areas. Independent legal and technical advice is essential in this part of the province.',
      },
    ],
    nearby: ['santa-barbara-de-samana', 'las-galeras', 'el-limon'],
  },
  {
    slug: 'las-galeras',
    name: 'Las Galeras',
    type: 'Distrito Municipal',
    typeEn: 'Municipal District',
    municipality: 'Samana',
    tagline: 'Pristine beaches, unlimited potential.',
    description:
      'Las Galeras sits at the eastern tip of the Samana peninsula, home to some of the most beautiful beaches in the Caribbean. Real estate here offers exceptional value with beachfront properties and eco-tourism development opportunities.',
    intro:
      'Las Galeras is a laid-back coastal village at the eastern end of the peninsula, surrounded by some of the Dominican Republic’s most celebrated beaches. The property market is small and driven by lifestyle buyers, small hotels and eco-tourism. Buyers come for privacy, nature and a slower pace, and should expect a more limited pool of comparable sales and professional services than in Las Terrenas.',
    lat: 19.2819,
    lng: -69.2028,
    zoom: 13,
    neighborhoods: [
      'La Playita',
      'Playa Grande',
      'Playa Fronton area',
      'Town centre and fishermen’s beach',
    ],
    propertyTypes: [
      'Beachfront and ocean-view villas',
      'Eco-lodges and boutique hotels',
      'Land with development potential',
      'Small residential homes',
    ],
    bestFor:
      'Buyers seeking privacy, nature and beach access, plus hospitality investors with a clear eco-tourism concept.',
    priceGuide: [
      { type: 'Villas and homes', range: 'US$150,000 – US$1M+' },
      { type: 'Land', range: 'US$30 – US$180 per m²' },
      { type: 'Boutique hotel projects', range: 'Case-by-case' },
      { type: 'Long-term rent', range: 'US$500 – US$1,800 per month' },
    ],
    buyerTips: [
      'Check access to the property in wet season and confirm whether the road is public or shared.',
      'For beachfront land, investigate erosion, setbacks and protected-zone rules before buying.',
      'Review the title and survey carefully; small coastal parcels can have informal boundaries.',
      'Assess demand for any rental project against the limited size of the local market.',
    ],
    faqs: [
      {
        q: 'Is Las Galeras a good place to buy a villa?',
        a: 'Las Galeras is ideal if you prioritise privacy, nature and beach access over amenities. Villas and homes can offer excellent lifestyle value, but the resale market is smaller than in Las Terrenas, so buyers should plan for a longer holding period and focus on unique, well-located properties.',
      },
      {
        q: 'What are the most popular areas in Las Galeras?',
        a: 'La Playita and Playa Grande are popular for beach access, while the hills and the road toward Playa Fronton appeal to buyers seeking views and privacy. The town centre offers walkability and easier access to services.',
      },
      {
        q: 'Do I need a car to live in Las Galeras?',
        a: 'A car is highly recommended. Public transport and taxis exist, but the area is spread out and many beaches and services are not within walking distance of each other.',
      },
    ],
    nearby: ['el-limon', 'santa-barbara-de-samana', 'las-terrenas'],
  },
  {
    slug: 'el-limon',
    name: 'El Limon',
    type: 'Distrito Municipal',
    typeEn: 'Municipal District',
    municipality: 'Samana',
    tagline: 'Where mountains meet the sea.',
    description:
      'El Limon is known for its famous waterfall and lush mountain landscapes. The real estate market here offers hillside properties with stunning ocean views, making it ideal for eco-lodges, boutique hotels, and residential developments.',
    intro:
      'El Limon is a rural district known for the El Limon waterfall and its green, hilly landscape. Property here is predominantly land, farms and hillside homes rather than dense residential developments. It appeals to buyers looking for views, space, agriculture or small eco-tourism projects, with the trade-off of narrower roads and fewer urban services.',
    lat: 19.292288,
    lng: -69.43082,
    zoom: 13,
    neighborhoods: [
      'Town centre and waterfall road',
      'Hillside viewpoints',
      'Coastal access road',
      'Rural and farming areas',
    ],
    propertyTypes: [
      'Fincas and agricultural land',
      'Hillside homes with views',
      'Eco-lodge and retreat sites',
      'Development land',
    ],
    bestFor:
      'Buyers looking for land, views and privacy, and small hospitality or agricultural projects.',
    priceGuide: [
      { type: 'Land and fincas', range: 'US$10 – US$80 per m²' },
      { type: 'Hillside homes', range: 'US$80,000 – US$450,000' },
      { type: 'Eco-lodge sites', range: 'US$50,000 – US$300,000+' },
      { type: 'Long-term rent', range: 'US$350 – US$1,200 per month' },
    ],
    buyerTips: [
      'Confirm water rights and access for agricultural land; do not assume a well or spring is included.',
      'Inspect road access and gradients, especially if you plan to build on a hillside plot.',
      'Ask about land-use classification and whether tourism or commercial use is permitted.',
      'Use a local surveyor to confirm boundaries, especially on larger rural parcels.',
    ],
    faqs: [
      {
        q: 'What type of property can I buy in El Limon?',
        a: 'Most opportunities are land, fincas, hillside homes and small hospitality sites. There are fewer condos and gated communities than in Las Terrenas, so buyers usually come for space, views and a rural lifestyle rather than turnkey rental products.',
      },
      {
        q: 'Is El Limon good for an eco-lodge?',
        a: 'The area has strong natural assets, including the waterfall and surrounding forest, and can support small eco-lodges or retreats. Success requires a clear concept, reliable access, water and power planning, and realistic marketing to reach guests outside the main tourist hubs.',
      },
      {
        q: 'What are the main risks of buying land in El Limon?',
        a: 'The main risks are unclear boundaries, informal access roads, water availability and land-use restrictions. Independent legal and technical due diligence, including a current survey and title check, is essential.',
      },
    ],
    nearby: ['las-galeras', 'el-valle', 'santa-barbara-de-samana'],
  },
  {
    slug: 'arroyo-barril',
    name: 'Arroyo Barril',
    type: 'Distrito Municipal',
    typeEn: 'Municipal District',
    municipality: 'Samana',
    tagline: 'Emerging real estate frontier.',
    description:
      'Arroyo Barril is an emerging real estate destination with affordable land and growing infrastructure. Its proximity to Samana city and the airport makes it attractive for both residential and commercial development projects.',
    intro:
      'Arroyo Barril sits on the bay just west of Santa Barbara de Samana and is home to the area’s airport. The district is less developed than the capital but benefits from road access, port activity and proximity to Samana town. Buyers are mostly looking at land, warehousing, service businesses and affordable residential projects rather than beachfront lifestyle properties.',
    lat: 19.203739,
    lng: -69.446554,
    zoom: 13,
    neighborhoods: [
      'Town centre',
      'Airport corridor',
      'Bayfront and port area',
      'Samana road corridor',
    ],
    propertyTypes: [
      'Residential and commercial land',
      'Warehouses and service premises',
      'Affordable family homes',
      'Small development parcels',
    ],
    bestFor:
      'Land bankers, commercial operators and buyers looking for affordable space close to Samana and the airport.',
    priceGuide: [
      { type: 'Residential land', range: 'US$15 – US$80 per m²' },
      { type: 'Commercial land', range: 'US$30 – US$150 per m²' },
      { type: 'Houses', range: 'US$50,000 – US$220,000' },
      { type: 'Warehouse / commercial', range: 'US$40,000 – US$300,000' },
    ],
    buyerTips: [
      'Check zoning and airport-area restrictions before planning a commercial or residential project.',
      'Confirm that the parcel has legal road access and utility connections.',
      'Ask about flood risk and drainage, particularly near the bay and low-lying areas.',
      'Compare land prices per square metre with nearby Samana and Sanchez parcels.',
    ],
    faqs: [
      {
        q: 'Why consider Arroyo Barril for real estate?',
        a: 'Arroyo Barril offers lower land and commercial costs than Samana city and Las Terrenas, with direct access to the airport and the provincial capital. It suits buyers who need space, logistics or an affordable base rather than a beachfront lifestyle.',
      },
      {
        q: 'Is Arroyo Barril good for commercial investment?',
        a: 'It can be, especially for businesses connected to transport, logistics, construction or local services. As with any emerging area, verify demand, zoning and infrastructure before committing to a project.',
      },
      {
        q: 'What should I know before buying land in Arroyo Barril?',
        a: 'Confirm the title, survey, access and zoning, and investigate flood risk. Because the area is developing, it is also worth checking municipal plans and speaking with local agents about recent transactions.',
      },
    ],
    nearby: ['santa-barbara-de-samana', 'sanchez', 'el-valle'],
  },
];

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}

export function getNearbyLocations(slug: string): Location[] {
  const location = getLocationBySlug(slug);
  if (!location) return [];
  return location.nearby
    .map((nearbySlug) => getLocationBySlug(nearbySlug))
    .filter((loc): loc is Location => Boolean(loc));
}
