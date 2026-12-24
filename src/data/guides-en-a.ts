import type { Guide } from './guides';

export const guidesEnA: Guide[] = [
  {
    slug: 'buying-property-in-samana-guide',
    title: 'Buying property in Samaná: the complete 2026 guide',
    description:
      'A researched, practical guide to buying a house, condo, villa or land in Samaná province — strategy, area selection, taxes, title checks, the 60-metre coastal rule and closing.',
    category: 'Buying guide',
    readingTime: '12 min read',
    published: '2026-11-08',
    updated: '2026-12-16',
    image: '/images/home/hero.webp',
    excerpt:
      'How to buy well in Samaná without overpaying or inheriting infrastructure problems: area strategy, true costs, legal checks and a realistic view of the market.',
    keyTakeaways: [
      'Samaná is a group of micro-markets, not one market: Las Terrenas is the most liquid and rental-driven; Santa Bárbara de Samaná is the services hub; Las Galeras, El Valle and El Limón are nature plays; Sánchez and Arroyo Barril are value and infrastructure plays.',
      'Foreigners can own titled property on the same legal terms as Dominican citizens, with no residency requirement. The risk is rarely the law itself — it is weak due diligence on title, boundaries, permits and condominium rules.',
      'Budget beyond the sticker price: property transfer tax is 3% (on the higher of price or DGII appraisal), plus legal, notary and registry costs. Allow roughly 4–6% all-in and ask for a written closing statement.',
      'Annual IPI property tax applies to the combined value of an individual’s property above RD$10,695,494 (2026 threshold), at 1% of the excess. Special regimes such as CONFOTUR and pensioner exemptions exist but must be verified and registered.',
      'Check the 60-metre public maritime-terrestrial zone (Law 305-68), environmental permits, flood and drainage exposure, water and power backup, and whether short-term rentals are allowed in the building or community.',
    ],
    sections: [
      {
        heading: '1. Start with a strategy, not a property',
        paragraphs: [
          'Samaná offers very different products inside a peninsula roughly 50 km long. Las Terrenas behaves like a small international resort economy with the deepest short-term rental market on the peninsula. Santa Bárbara de Samaná behaves like a provincial capital: services, schools, healthcare and government offices, with steadier year-round living and a less tourism-dependent rental market. Las Galeras, El Valle and El Limón are low-density nature markets. Sánchez and Arroyo Barril are value and infrastructure plays, with new port and road investment but thinner buyer pools.',
          'Decide first what the property must do: be your full-time home, a holiday base, an income asset, a development site, or a hedge against inflation. A well-located two-bedroom condo in Las Terrenas, a hillside house in El Limón and a commercial lot near Arroyo Barril have almost nothing in common in terms of liquidity, operating costs, tenant profile and exit strategy.',
        ],
        callout: {
          title: 'Samaná has no public MLS',
          text: 'The Dominican Republic does not publish a central register of sold prices. Asking prices, portal averages and developer projections are not the same as completed transactions. Triangulate valuation using recent sales evidence, local agents, an independent appraiser and your attorney.',
        },
      },
      {
        heading: '2. Choose the right area for your objective',
        table: {
          headers: ['Area', 'Market character', 'Best for', 'Main watch-outs'],
          rows: [
            ['Las Terrenas', 'Deepest international demand; condos, villas, STRs', 'Yield, lifestyle, resale liquidity', 'Water/power/drainage strain; rising supply; HOA costs'],
            ['Santa Bárbara de Samaná', 'Provincial capital; services and year-round living', 'Full-time living, services, local business', 'Less tourism-driven rental demand; older housing stock'],
            ['Las Galeras', 'Low-density, nature-led, small market', 'Privacy, eco-tourism, long-term hold', 'Very thin resale market; limited services; Rincón Bay execution risk'],
            ['El Valle', 'Eco/rainforest coast; large plots', 'Eco-lodges, retreats, privacy', 'Access, utilities, permitting, environmental restrictions'],
            ['El Limón', 'Rural hills, fincas and waterfall tourism', 'Land, views, small eco-projects', 'Road access, water rights, power reliability, land classification'],
            ['Sánchez', 'Historic town, value and larger plots', 'Renovation, value-add, long-term holds', 'Lower liquidity; flood/utilities checks; older titles'],
            ['Arroyo Barril', 'Emerging logistics/port corridor', 'Land, commercial, affordable housing', 'Port project timeline; flood risk; infrastructure still developing'],
          ],
        },
        paragraphs: [
          'A useful rule: tour the area at least twice, in high season and low season if possible, and check the actual route to the beach, supermarket, clinic and airport at different times of day. A 10-minute drive on a dry afternoon can become a 30-minute detour after heavy rain.',
        ],
      },
      {
        heading: '3. Budget the full cost of ownership',
        paragraphs: [
          'The purchase price is only the entry ticket. In the Dominican Republic, the buyer normally pays a 3% transfer tax calculated on the higher of the agreed price or the DGII assessed value, plus notary, registry and legal fees. As a practical planning range, many standard residential transactions carry 4–6% in total closing costs, depending on fees, structure and any commission or condominium transfer charge. Always ask for a written estimate before signing.',
          'After closing, budget for IPI property tax, condominium/HOA fees, insurance, maintenance, pool and garden care, electricity, water storage and any generator or solar backup. If you rent the property out, add management fees (commonly 8–15% of monthly rent long-term, or 20–30% of gross income short-term), platform commissions, cleaning, accounting and vacancy.',
        ],
        bullets: [
          'IPI (2026): 1% per year on the combined value of an individual’s taxable property above RD$10,695,494; declared in the first 60 days of the year and paid in two instalments (11 March and 11 September).',
          'CONFOTUR (Law 158-01): qualifying tourism projects may carry transfer-tax and IPI exemptions for a limited period. Ask how many years remain and whether resale buyers keep the benefit.',
          'Rentistas/pensioners and owners aged 65+ may qualify for IPI reductions or exemptions on a primary residence; these are not automatic and must be accredited with the DGII.',
          'If you plan short-term rentals, confirm ITBIS treatment and condominium rules before you buy, not after.',
        ],
      },
      {
        heading: '4. Build an independent team and do real due diligence',
        paragraphs: [
          'Your real estate agent or agency can help with search, pricing and negotiation, but they are not your lawyer. Appoint an independent Dominican attorney who represents you, not the seller, developer or listing agency. For larger or complex purchases, add a licensed surveyor and an independent appraiser.',
          'Due diligence happens before any binding commitment or large deposit. Your attorney should request a current certificate of title from the Registry of Titles, check the ownership history, liens, mortgages and annotations, confirm the seller’s legal capacity to sell (including marital regime or corporate authority), and compare the registered title with a recent survey of the physical land.',
        ],
        bullets: [
          'Coastal rule: Law 305-68 reserves a 60-metre strip landward from the ordinary high-water line as public domain. Construction is generally prohibited unless exceptionally authorised by executive decree; the Constitutional Court has reinforced public beach access. Verify the setback with a survey, not a sales brochure.',
          'Environmental and zoning checks: protected areas, mangroves, wetlands, forest cover, river sources, flood zones and municipal land use. The Ministry of Environment reports enforcement actions and demolitions inside the 60-metre zone.',
          'Physical and utility checks: water pressure and storage, power reliability and backup, internet, drainage and flood history, roof, damp and electrical condition.',
          'Condominium checks: HOA budget, reserve fund, pending special assessments, insurance, rules on short-term rentals, noise and renovations.',
          'Developer/pre-construction checks: completed projects, permits, title to the project land, construction schedule, penalty clauses, payment receipts and warranty terms.',
        ],
      },
      {
        heading: '5. Offer, contract, closing and registration',
        paragraphs: [
          'Once you have a shortlist, negotiate in writing. A reservation document should be clear about what is refundable and under which conditions. The sale contract should identify the parties, property, price, deposit, closing date, inclusions, who pays each tax and fee, and what happens if title or permits fail.',
          'At closing, the deed is signed before a notary and the transfer is registered in your favour at the Registry of Titles. Keep every receipt and a complete digital file. If you are buying from abroad, a special power of attorney can be used, but it must be properly executed, apostilled or legalised and accepted by the notary and registry.',
        ],
        callout: {
          title: 'Infrastructure and environment are part of the price',
          text: 'Local reporting in 2025 documented a Las Terrenas construction boom alongside chronic water shortages, protests, electricity reliability complaints, drainage failures and concerns from the Samaná Environmental Forum about wetland filling and coastal erosion. The 2025 local climate adaptation plan for Las Terrenas found roughly 27.5% of households lacked piped water and flagged flood exposure. A lower purchase price can be erased by missing water, power, drainage or permits.',
        },
      },
      {
        heading: '6. Plan the ownership phase before you close',
        paragraphs: [
          'If the property will be rented, decide early who will manage it and what the net income assumptions are. Underwrite using realistic annual occupancy, not peak-season figures or developer pro-formas. Keep a reserve for repairs, furniture replacement, insurance deductibles and low-season cash flow.',
          'Samaná is changing quickly: cruise arrivals grew in 2025, new port infrastructure is coming online, and local authorities are investing in roads and public spaces. That can support long-term values, but it also brings more supply, environmental scrutiny and infrastructure pressure. Buy for the long term, verify what is actually approved and built, and treat projections as scenarios rather than promises.',
        ],
      },
    ],
    perspectives: [
      {
        title: 'The lifestyle buyer',
        text: 'Wants walkability, beach access, community and services. Often happy to accept lower yield for personal use — but should still check resale liquidity, HOA rules and seasonal noise.',
      },
      {
        title: 'The yield-focused investor',
        text: 'Compares nightly rates, annual occupancy, management fees, ITBIS and operating costs. The strongest rental depth is in Las Terrenas, but competition is rising and net returns depend heavily on management quality.',
      },
      {
        title: 'The Dominican seller or developer',
        text: 'Sees strong international demand, new port investment and room for price growth. Buyers should test those narratives against construction timelines, permits, utility capacity and actual completed sales.',
      },
      {
        title: 'The local community and environment',
        text: 'Community and environmental groups warn that water, sanitation, drainage and wetland protection are lagging behind construction. These issues directly affect living quality and long-term property values.',
      },
    ],
    faqs: [
      {
        q: 'Can foreigners buy property in Samaná?',
        a: 'Yes. Foreigners can acquire titled property in the Dominican Republic on the same legal terms as citizens, with no residency requirement. Certain coastal, border and protected areas carry restrictions or permitting requirements, so an independent attorney should verify title, zoning and the 60-metre coastal rule for the specific property.',
      },
      {
        q: 'What are the real closing costs in the Dominican Republic?',
        a: 'The largest item is the 3% transfer tax, calculated on the higher of the agreed price or DGII appraised value. Add legal, notary, registry and administrative fees; total closing costs commonly land around 4–6% for a standard residential purchase, though fees and commission arrangements vary. Request a written closing statement.',
      },
      {
        q: 'How long does a purchase take in Samaná?',
        a: 'A clean resale can close in several weeks once price and terms are agreed. Complex titles, missing surveys, inheritance, environmental issues or pre-construction contracts can take longer. The timeline is driven mostly by how quickly title, survey and permit issues are resolved.',
      },
      {
        q: 'What should I check before paying a deposit?',
        a: 'Confirm the seller’s identity and authority, review a current title certificate and liens, check the survey against physical boundaries, verify the 60-metre coastal setback, zoning and environmental status, review condominium rules and ask for a written contract reviewed by your independent attorney.',
      },
    ],
    sourceIds: [
      'peraltaRomero',
      'dgiiIpi',
      'dominicanAwayTaxes',
      'law305',
      'tc0751',
      'hoyTerransBoom',
      'listinEnvironment',
      'placcTerrenas',
      'evalúaMarket',
    ],
    relatedLocations: ['las-terrenas', 'santa-barbara-de-samana', 'las-galeras'],
    relatedCategories: ['real-estate-agency', 'real-estate-attorney', 'real-estate-appraiser'],
    relatedGuideSlugs: [
      'best-areas-to-buy-property-in-samana',
      'foreigners-buying-property-dominican-republic',
      'cost-of-buying-property-dominican-republic',
    ],
  },
  {
    slug: 'best-areas-to-buy-property-in-samana',
    title: 'Best areas to buy property in Samaná: an evidence-based comparison',
    description:
      'A balanced 2026 comparison of Las Terrenas, Las Galeras, Santa Bárbara de Samaná, El Valle, El Limón, Sánchez and Arroyo Barril — market roles, liquidity, rental depth, infrastructure and risks.',
    category: 'Area comparison',
    readingTime: '11 min read',
    published: '2026-11-08',
    updated: '2026-12-16',
    image: '/images/locations/las-galeras.webp',
    excerpt:
      'Seven locations, seven different bets. A practical framework built from tourism data, mobility, services, rental depth and honest infrastructure constraints.',
    keyTakeaways: [
      'Las Terrenas is the peninsula’s commercial and rental engine, with the deepest expat infrastructure and the most competition. It is not the cheapest, and water, electricity and drainage are real operating risks.',
      'Santa Bárbara de Samaná is the practical base for year-round living, services and local business; it has less short-term rental depth than Las Terrenas.',
      'Las Galeras, El Valle and El Limón are nature and low-density plays. They offer space and privacy, but thinner resale markets, limited services and higher diligence requirements.',
      'Sánchez and Arroyo Barril are value and infrastructure plays: El Catey international airport (AZS) is in Sánchez, and a US$68 million cruise terminal project is under construction in Arroyo Barril, with an announced first-call target in late 2026. Treat timelines and projections with caution.',
      'Air access and tourism are expanding, but unevenly: MITUR reported 64,218 cruise passengers in Samaná in 2025 (+46% year on year), while El Catey arrivals have historically fluctuated. Don’t underwrite a single airline route or mega-project as guaranteed.',
    ],
    sections: [
      {
        heading: 'Read the peninsula as connected but unequal',
        paragraphs: [
          'Samaná’s tourism and property market is increasingly visible internationally. The Ministry of Tourism reported 64,218 cruise passengers in Samaná in 2025 across 35 ship calls, up 46% from 2024. Analysis of MITUR data also highlights that the peninsula had around 2,775 registered hotel rooms, while Las Terrenas alone had roughly 2,092 active short-term rental listings. That gap explains why hotel occupancy statistics can understate real visitor demand — and why short-term rental supply is a competitive force in itself.',
          'Access shapes value. El Catey International Airport (Presidente Juan Bosch, AZS) sits in Sánchez, roughly 8 km west of the town, with seasonal routes mainly from Canada and France plus some other connections. Many US and European visitors still fly to Santo Domingo, Punta Cana or Puerto Plata and drive. The Santo Domingo–Samaná highway and road improvements have shortened journeys, but airport route changes and ferry/road conditions still matter.',
        ],
        callout: {
          title: 'Two things can be true at once',
          text: 'Samaná can be a compelling long-term lifestyle and investment destination while also having infrastructure deficits and environmental pressure. The strongest decisions hold both facts: optimism about demand, discipline about costs, water, power, permitting and exit liquidity.',
        },
      },
      {
        heading: 'Las Terrenas: liquidity leader, highest competition',
        paragraphs: [
          'Las Terrenas is the main market: restaurants, international schools, clinics, supermarkets, a walkable centre and the largest concentration of agents, developers, property managers and expat buyers. It has the broadest price range and the deepest short-term rental demand on the peninsula. For buyers who want to rent when not using the property, it is usually the first market to study.',
          'The trade-off is cost and congestion. Local reporting in 2025 described 30+ projects and roughly 5,000 rooms under construction, alongside water shortages, electricity reliability complaints, limited road capacity and drainage problems. Environmental groups have flagged wetland filling and coastal erosion. New supply can also compress rental rates in the mid-market. Underwrite with conservative occupancy and realistic management fees.',
        ],
      },
      {
        heading: 'Las Galeras, El Valle and El Limón: space, nature and patience',
        paragraphs: [
          'Las Galeras is a low-density village at the eastern end of the peninsula, with around 130 km² and roughly 35% of its territory under protection, according to local destination information. It is known for Playa Rincón, Frontón, diving and a slower pace, and was certified as a sustainable destination in 2020. A large long-term master plan, Rincón Bay (700 hectares, thousands of keys envisioned), is a signal of ambition — but it is a multi-year project with execution, permitting and market-timing risk.',
          'El Valle combines a broad beach, rainforest hills and larger plots east of Santa Bárbara. It suits eco-lodges, retreats and privacy seekers, but road access, utilities, environmental rules and approvals need careful verification. El Limón is rural and hilly, known for its waterfall and fincas; it offers land and views at lower entry prices, with narrower roads, power reliability concerns and fewer urban services. In all three, resale can take time: buy quality and plan to hold.',
        ],
      },
      {
        heading: 'Santa Bárbara, Sánchez and Arroyo Barril: services, value and new infrastructure',
        paragraphs: [
          'Santa Bárbara de Samaná is the provincial capital: banks, healthcare, schools, government offices and the Malecón, which was reconstructed in 2025 with a major public investment. It suits full-time residents, public-sector or tourism-service businesses and buyers who want a functional town with access to the whole peninsula. Short-term rental demand is thinner than in Las Terrenas, so rental yield should not be the only reason to buy.',
          'Sánchez is a historic port town between Santa Bárbara and El Catey airport. It offers lower entry prices, larger plots and renovation opportunities, with a smaller and less tourism-driven market. Arroyo Barril, just west of Santa Bárbara, is the site of the US$68 million Samaná Port cruise terminal public-private project at the old Puerto Duarte; authorities announced construction in 2025 and projected a first cruise call for late 2026, with significant job estimates. It also has a domestic airport (Arroyo Barril), while the international airport is El Catey in Sánchez. The upside is infrastructure-led; the risks are timeline slippage, flood exposure, land speculation and environmental constraints.',
        ],
      },
      {
        heading: 'Compare the trade-offs',
        table: {
          headers: ['Area', 'Market role', 'Liquidity', 'Rental depth', 'Watch-outs'],
          rows: [
            ['Las Terrenas', 'Main international hub', 'Deepest on peninsula', 'Strongest, seasonal', 'Water/power/drainage, new supply, HOA costs'],
            ['Santa Bárbara de Samaná', 'Capital & services', 'Moderate', 'Moderate / year-round', 'Less tourism demand, older stock'],
            ['Las Galeras', 'Nature & low density', 'Thin', 'Seasonal / boutique', 'Limited services, Rincón Bay execution, thin resale'],
            ['El Valle', 'Eco & retreats', 'Very thin', 'Niche', 'Access, utilities, permits, environmental restrictions'],
            ['El Limón', 'Rural & land', 'Thin', 'Niche / seasonal', 'Roads, water rights, power, land classification'],
            ['Sánchez', 'Value & airport access', 'Moderate / thin', 'Moderate / local', 'Lower liquidity, flood checks, renovation costs'],
            ['Arroyo Barril', 'Infrastructure / port play', 'Thin / emerging', 'Limited today', 'Port timeline, flooding, speculation, services'],
          ],
          note: 'Qualitative assessment based on local market structure, 2025–2026 reporting and infrastructure projects. It is not investment advice.',
        },
      },
      {
        heading: 'Match the area to the goal',
        bullets: [
          'Rental income with services and resale liquidity: Las Terrenas first; well-located parts of Santa Bárbara de Samaná second.',
          'Year-round living with schools, healthcare and administrative services: Santa Bárbara de Samaná, then Las Terrenas.',
          'Privacy, nature and larger plots: Las Galeras, El Valle and El Limón — with longer holding periods.',
          'Value-add renovation or land: Sánchez, Arroyo Barril and selected El Limón parcels — with strong legal, flood and access checks.',
          'Long-term infrastructure play: Arroyo Barril / Samaná Port corridor, but size positions for delays and verify permits and environmental restrictions.',
        ],
        callout: {
          title: 'The market is not liquid like a stock',
          text: 'Market analysts estimate that resale in thinner parts of Samaná can take 12–24 months. There is no central MLS and asking-price data can be misleading. If your plan requires an exit within 1–2 years, you are taking liquidity risk on top of property risk.',
        },
      },
    ],
    perspectives: [
      {
        title: 'Lifestyle buyer',
        text: 'Prioritises beach, community, schools and walkability. Las Terrenas and Santa Bárbara de Samaná lead; Las Galeras appeals for quiet coastal living.',
      },
      {
        title: 'Income investor',
        text: 'Looks at occupancy, nightly rates, management quality and supply. Las Terrenas is the main short-term market, but net yield after 20–30% management, ITBIS, utilities and vacancy is far below marketing gross figures.',
      },
      {
        title: 'Local business owner or worker',
        text: 'Sees rising costs and seasonal traffic alongside new cruise and airport opportunities. Infrastructure and affordable housing matter as much as luxury developments.',
      },
      {
        title: 'Environmental planner',
        text: 'Warns that water, wetlands, erosion and the 60-metre coastal zone are binding constraints. Good projects will need better drainage, wastewater and environmental design.',
      },
    ],
    faqs: [
      {
        q: 'Which area of Samaná has the strongest rental market?',
        a: 'Las Terrenas has the deepest short-term rental market and the most professional management infrastructure. Rental performance still depends on location, amenities, reviews, management and seasonality; analysts caution that average annual occupancy is much lower than peak-season figures.',
      },
      {
        q: 'Where is the best place for foreigners to buy a holiday home?',
        a: 'Las Terrenas is the most convenient for international buyers wanting walkability, services and a large expat community. Las Galeras and El Valle suit privacy and nature; Santa Bárbara de Samaná suits buyers who value year-round services and a real Dominican town.',
      },
      {
        q: 'Is Arroyo Barril a good investment because of the new cruise port?',
        a: 'It is a legitimate infrastructure-led story, but it is early-stage. The port is under construction with an announced opening target, yet execution, cruise schedules, flood risk, zoning and service capacity still need verification. Treat projected jobs and visitor numbers as scenarios, not guaranteed outcomes.',
      },
      {
        q: 'How does El Catey airport affect property values?',
        a: 'El Catey (AZS) improves access from Canada, France and other seasonal markets, supporting tourism and rental demand. Some routes are seasonal and visitor numbers have fluctuated, so buyers should not rely on a single airline connection.',
      },
    ],
    sourceIds: [
      'miturCruises2025',
      'miturMemory2025',
      'clicMitur',
      'drlistingsSamana',
      'hoyTerransBoom',
      'hoySamanaWorks',
      'lasGalerasOfficial',
      'rinconBay',
      'portSamanaPort',
      'portBayport',
      'listinEnvironment',
      'evalúaMarket',
    ],
    relatedLocations: ['las-terrenas', 'las-galeras', 'santa-barbara-de-samana', 'el-valle', 'arroyo-barril'],
    relatedCategories: ['real-estate-agency', 'real-estate-agent', 'vacation-home-rental'],
    relatedGuideSlugs: ['buying-property-in-samana-guide', 'living-in-las-terrenas-guide', 'property-management-and-vacation-rentals-in-samana'],
  },
  {
    slug: 'foreigners-buying-property-dominican-republic',
    title: 'Can foreigners buy property in the Dominican Republic? Rules, taxes and risks',
    description:
      'How foreign buyers own property in the Dominican Republic: title registration, 3% transfer tax, IPI, CONFOTUR, the 60-metre coastal rule, power of attorney and practical due diligence in Samaná.',
    category: 'Legal & ownership',
    readingTime: '10 min read',
    published: '2026-11-08',
    updated: '2026-12-16',
    image: '/images/categories/real-estate-attorney.webp',
    excerpt:
      'Foreign ownership is straightforward in law and demanding in practice. Here is what the rules say, where buyers get caught and how to buy remotely without losing control.',
    keyTakeaways: [
      'Foreigners can buy, hold and sell titled property in the Dominican Republic on the same legal terms as citizens. Residency is not required to buy.',
      'Ownership is recorded in the Registry of Titles under Law 108-05. An independent attorney’s title and survey review is your main protection.',
      'Purchase taxes: 3% transfer tax calculated on the higher of price or DGII appraisal, plus legal, notary and registry costs. Annual IPI applies above the 2026 threshold of RD$10,695,494 (1% of the excess).',
      'Law 305-68 makes the 60-metre strip along the coast public domain; construction is generally prohibited without exceptional executive authorisation. The Constitutional Court has protected public beach access.',
      'Buying remotely with a power of attorney is possible, but the document must be properly executed, apostilled or legalised and accepted by the notary and registry. Never send funds without written instructions and receipts.',
    ],
    sections: [
      {
        heading: 'Foreign ownership rights in plain language',
        paragraphs: [
          'The Dominican Constitution and property laws allow foreigners to acquire and register real estate with the same ownership protections as Dominican citizens. You do not need residency, a local company or a special investor visa to buy a home or land. The transfer is registered at the Registry of Titles in accordance with Law 108-05, and your name appears on the certificate of title.',
          'There are exceptions and restrictions in specific areas: border zones, some protected natural areas, certain coastal and public-domain strips, and properties subject to special regimes. Those are property-specific checks, not a general ban on foreign ownership. A local attorney should confirm the legal status of the exact parcel and any required permits.',
        ],
      },
      {
        heading: 'Due diligence before you sign anything',
        paragraphs: [
          'Most foreign-buyer disputes in the Dominican Republic are not about nationality; they are about old surveys, overlapping claims, informal subdivisions, unpaid taxes, missing permits or sellers who lack authority. Complete diligence before paying a non-refundable deposit.',
        ],
        bullets: [
          'Title: current certificate of title, ownership history, liens, mortgages, annotations and any court or inheritance issues.',
          'Survey (deslinde): confirm the registered boundaries match the physical plot; check access, easements and setbacks.',
          'Seller capacity: identity, marital regime, corporate authority, power of attorney or succession documents as applicable.',
          'Planning and environment: zoning, protected areas, forest or wetland restrictions, flood risk and the 60-metre maritime zone under Law 305-68.',
          'Building and condominium: permits, HOA finances, reserve fund, insurance, pending assessments and short-term rental rules.',
          'Utilities: legal water and electricity connections, capacity, generator/solar backup and internet.',
        ],
      },
      {
        heading: 'Taxes at purchase and while you own',
        paragraphs: [
          'The transfer tax is 3% of the higher of the agreed price or the value determined by the DGII valuation unit. The buyer usually pays it, although the contract can allocate costs differently. Add notary, registry and legal fees; a written closing statement should separate each item. Certain transactions are exempt or reduced, including qualifying CONFOTUR tourism projects and some pensioner purchases under Law 171-07; exemptions require paperwork and confirmation.',
          'The annual property tax (IPI) is 1% on the combined value of an individual’s taxable real estate above RD$10,695,494 (2026 threshold), payable in two instalments on 11 March and 11 September. Trusts pay 1% on total taxable value without the individual threshold. Check exemptions for owners aged 65+ (sole home), foreign-source pensioners/rentistas (50% on primary residence) and CONFOTUR properties.',
        ],
        table: {
          headers: ['Item', 'Who / when', 'Practical note'],
          rows: [
            ['Transfer tax 3%', 'Buyer, at transfer', 'On higher of price or DGII appraisal; exemptions exist'],
            ['Legal / notary / registry', 'Buyer, at closing', 'Get a written estimate; fees vary by complexity'],
            ['IPI 1%', 'Owner, annual', 'Above RD$10,695,494 (2026); two instalments'],
            ['ITBIS 18%', 'Short-term tourist rentals', 'DGII treats furnished tourist rentals as taxable services'],
            ['Rental income tax', 'Owner / landlord', 'Depends on residency and structure; ask an accountant'],
          ],
        },
      },
      {
        heading: 'The 60-metre coastal rule and environmental limits',
        paragraphs: [
          'Law 305-68 defines a 60-metre maritime-terrestrial strip measured landward from the ordinary high-water line as public domain. Construction is prohibited except where exceptionally authorised by the Executive for tourism or public utility, and enforcement can include demolition. The Constitutional Court has reinforced free public access to beaches and water resources. In Samaná, the Environment Ministry and local groups have raised concerns about wetland filling, coastal erosion and building in restricted zones.',
          'If a listing promotes “beachfront” or “first line”, ask your surveyor to plot the 60-metre line on the plan and ask your attorney for the permit history. A beautiful beach view is not proof that the building, pool or access road is legally compliant.',
        ],
        callout: {
          title: 'Remote purchase checklist',
          text: 'Use a special power of attorney if you cannot attend closing; confirm apostille/legalisation, certified translation and registry acceptance. Insist on video walkthroughs, independent survey and title reports, and payments through documented, regulated channels with receipts for every transfer.',
        },
      },
      {
        heading: 'Residency, banking and practical life',
        paragraphs: [
          'Buying does not require residency, but residency or a local tax ID/bank account can simplify banking, utility contracts, tax filings and future sales. Local mortgage financing for non-residents is possible but often slower and more limited than in the buyer’s home country; many international buyers pay cash or finance abroad.',
          'Plan for currency, taxes and succession. Property may be priced in USD while living costs are partly in Dominican pesos; exchange-rate moves affect net returns. Ownership structure, inheritance and capital gains should be discussed with a Dominican accountant and attorney before you choose how to hold title.',
        ],
      },
    ],
    perspectives: [
      {
        title: 'The foreign buyer',
        text: 'Wants a straightforward process and clear costs. The biggest practical barriers are language, distance, unfamiliar registry procedures and over-reliance on the seller’s paperwork.',
      },
      {
        title: 'The Dominican attorney',
        text: 'Sees clean deals and avoidable disputes. A title search, survey match and careful contract review are not bureaucracy — they are the buyer’s main protection.',
      },
      {
        title: 'The accountant',
        text: 'Focuses on IPI thresholds, rental ITBIS/income tax, residency status and holding structure. Tax outcomes vary by how the property is owned and used.',
      },
      {
        title: 'The local lender or banker',
        text: 'Notes that non-resident financing is more restricted and due diligence-heavy. Cash purchases still need anti-money-laundering documentation and traceable funds.',
      },
    ],
    faqs: [
      {
        q: 'Do I need residency to buy property in the Dominican Republic?',
        a: 'No. Foreigners can buy and own property without residency. Residency or a local tax ID and bank account can make banking, tax administration and utility contracts easier, so discuss your plans with an attorney and accountant.',
      },
      {
        q: 'Can foreigners get a mortgage in Samaná?',
        a: 'Local bank financing for non-residents exists but is often slower and more limited than in the buyer’s home country. Many foreign buyers pay cash or finance through their home-country bank. Compare rates, currency risk, fees and approval timelines carefully.',
      },
      {
        q: 'Is the 3% transfer tax always based on the purchase price?',
        a: 'No. It is calculated on the higher of the agreed price or the DGII assessed value. If the official appraisal exceeds the price, the tax can be higher than 3% of the contract figure.',
      },
      {
        q: 'Can I buy remotely with a power of attorney?',
        a: 'Yes, but the power must be properly executed, apostilled or legalised and translated where required, and accepted by the notary and registry. Your attorney should confirm the exact wording and registration requirements before you sign remotely.',
      },
    ],
    sourceIds: [
      'peraltaRomero',
      'dgiiIpi',
      'dominicanAwayTaxes',
      'law305',
      'tc0751',
      'dgiiItbisRentals',
      'dominicanAwayTaxes',
      'drlistingsSamana',
    ],
    relatedLocations: ['las-terrenas', 'santa-barbara-de-samana'],
    relatedCategories: ['real-estate-attorney', 'real-estate-agency'],
    relatedGuideSlugs: ['buying-property-in-samana-guide', 'cost-of-buying-property-dominican-republic'],
  },
  {
    slug: 'cost-of-buying-property-dominican-republic',
    title: 'Cost of buying property in the Dominican Republic: the 2026 budget guide',
    description:
      'A realistic budget for buying and owning property in Samaná: 3% transfer tax, legal and closing costs, IPI, HOA fees, rental taxes, electricity and construction/renovation ranges.',
    category: 'Costs & taxes',
    readingTime: '10 min read',
    published: '2026-11-08',
    updated: '2026-12-16',
    image: '/images/categories/real-estate-appraiser.webp',
    excerpt:
      'What the purchase really costs, what ownership costs every year, and how to stress-test a rental or renovation budget before committing.',
    keyTakeaways: [
      'Transfer tax is 3% on the higher of price or DGII appraisal, plus legal, notary and registry fees. Plan for roughly 4–6% in total closing costs and request a written statement.',
      'Annual IPI is 1% on an individual’s combined taxable real estate above RD$10,695,494 in 2026, paid in two instalments. Exemptions and special regimes exist but must be verified.',
      'Ongoing costs include HOA fees, insurance, maintenance, utilities, generator/water backup and — if rented — management commissions and taxes. Furnished tourist rentals are subject to ITBIS at 18% under DGII criteria.',
      'Rental projections should use conservative annual occupancy and net income after management, cleaning, utilities, platform fees, taxes and vacancy. Market estimates suggest annual occupancy can be far below peak-season claims.',
      'Construction and renovation in Samaná require a contingency for access, utilities, imported finishes, permits and site conditions; cheap quotes often hide scope gaps.',
    ],
    sections: [
      {
        heading: 'Closing costs: what you actually pay',
        paragraphs: [
          'The main tax is the 3% property transfer tax. It is not simply 3% of the price on the contract: the DGII calculates it on the higher of the agreed price or its official appraisal. Then come notary, registry and legal fees, plus minor administrative charges. For a standard residential resale, many buyers should budget 4–6% of the price all-in, though fees vary with complexity, value and who pays what.',
          'Ask your attorney for a closing statement that separates government taxes, notary and registry charges, legal fees, due diligence costs and any real estate commission or condominium transfer fee. Clarify in the sale contract who pays each item.',
        ],
        table: {
          headers: ['Illustrative purchase — US$300,000 condo', 'Planning range', 'Notes'],
          rows: [
            ['Transfer tax (3%)', 'US$9,000', 'On higher of price or DGII appraisal'],
            ['Legal, notary & registry (1–2.5%)', 'US$3,000–7,500', 'Depends on complexity and quoted fees'],
            ['Due diligence (title, survey, inspection)', 'US$500–1,500', 'Independent professionals; scope varies'],
            ['Indicative all-in closing costs', '~US$13,000–18,000 (4.3–6%)', 'Illustration only; request a written quote'],
            ['Annual IPI (illustrative)', '~US$1,200–1,400', 'If taxable value exceeds 2026 threshold; FX and assessment vary'],
          ],
          note: 'Illustrative figures for planning only. Not a quote; exchange rates, DGII appraisal, fees and exemptions change outcomes.',
        },
      },
      {
        heading: 'Annual ownership costs',
        bullets: [
          'IPI: 1% on the excess above RD$10,695,494 (2026) for individuals; payment deadlines 11 March and 11 September.',
          'Condominium/HOA fees: vary widely with amenities, building age, security, pool and generator. Ask for the last 12 months of statements, reserve fund balance and pending special assessments.',
          'Insurance: building, contents and storm/hurricane cover; premiums depend on construction, location and deductible.',
          'Maintenance: pool, garden, air conditioning, paint, roof, lifts and repairs. In coastal climates, salt and humidity accelerate wear.',
          'Utilities and backup: electricity can be costly; many properties rely on generators, inverters or solar. Water storage is common in Las Terrenas due to supply problems.',
          'Management and accounting: if you rent or live abroad, add property management (often 8–15% long-term, 20–30% short-term) and tax filing costs.',
        ],
      },
      {
        heading: 'Rental investment: gross is not net',
        paragraphs: [
          'Sellers and developers often present gross yield or peak-season daily rates. Independent market analyses paint a more nuanced picture: Las Terrenas has strong demand and a large short-term rental base, but average annual occupancy is much lower than high-season occupancy, and competition is rising. A conservative model should test occupancy, nightly rate, management fee, cleaning, platform commission, utilities, maintenance, taxes and vacancy.',
          'DGII technical criteria treat furnished tourist rentals such as villas, apart-hotels and tourist apartments as taxable services for ITBIS (18%); ordinary residential leasing for housing is treated differently. Confirm your registration, invoicing and income-tax position with a Dominican accountant before listing a property.',
        ],
        callout: {
          title: 'Build a downside case',
          text: 'If a property only works at 75% annual occupancy and top nightly rates, it does not work as an investment. Model a base case and a downside case with lower occupancy, higher management costs, higher electricity and a repair reserve.',
        },
      },
      {
        heading: 'Construction and renovation budgets',
        paragraphs: [
          'Construction costs depend heavily on site access, slope, soil, imported finishes, air conditioning, pool and outdoor works. As a broad planning range, standard construction may start around US$400–800 per square metre; premium villas and difficult sites can exceed US$1,000–1,500+ per square metre. These are indicative ranges, not fixed quotes.',
          'For renovation projects in towns such as Sánchez or Arroyo Barril, inspect structure, roof, damp, electrical and plumbing before making an offer. Add a contingency of at least 15–25% for surprises found once work starts, permit delays and logistics. Get a bill of quantities and milestone-based payment schedule with receipts.',
        ],
      },
    ],
    perspectives: [
      {
        title: 'Buyer',
        text: 'Wants certainty on total cash needed. The purchase price is only part of the budget; closing costs, reserves and utility upgrades can change affordability.',
      },
      {
        title: 'Seller',
        text: 'May agree to split transfer costs or include furniture to close a deal, but the tax authority’s appraisal still sets the floor for transfer tax.',
      },
      {
        title: 'Rental investor',
        text: 'Should underwrite net yield after 20–30% management, ITBIS, cleaning, utilities, maintenance and vacancy. The best-managed properties outperform average listings, but costs are real.',
      },
      {
        title: 'Property manager / accountant',
        text: 'Sees the recurring costs owners underestimate: electricity, water storage, repairs, tax compliance and the time cost of managing guests or tenants remotely.',
      },
    ],
    faqs: [
      {
        q: 'What is the 2026 IPI exemption in the Dominican Republic?',
        a: 'For individuals, the DGII lists RD$10,695,494 as the exempt threshold for 2026, with a 1% rate on the excess of total taxable real estate holdings. Thresholds are adjusted over time; confirm the current figure with the DGII or an accountant.',
      },
      {
        q: 'Can closing costs be negotiated?',
        a: 'Government taxes and registry charges are generally fixed, while legal fees, commissions and some service charges can be negotiated. The sale contract can allocate costs differently between buyer and seller, so clarify every line item in writing.',
      },
      {
        q: 'Does Airbnb-style renting pay ITBIS in the Dominican Republic?',
        a: 'DGII technical criteria state that furnished rentals for tourism or commercial use, including villas and tourist apartments, are subject to ITBIS at 18%; ordinary housing leases are treated differently. Confirm your specific case with an accountant and issue proper receipts.',
      },
      {
        q: 'How much should I keep as a maintenance reserve?',
        a: 'A practical reserve depends on property age and amenities, but owners should budget annually for repairs, pool and AC servicing, painting, insurance deductibles and eventual furniture/appliance replacement. A reserve of 1–3% of property value per year is a useful starting point for planning.',
      },
    ],
    sourceIds: [
      'peraltaRomero',
      'dgiiIpi',
      'dominicanAwayTaxes',
      'dgiiItbisRentals',
      'ley8525',
      'evalúaMarket',
      'areavista',
      'hoyTerransBoom',
    ],
    relatedLocations: ['las-terrenas', 'santa-barbara-de-samana', 'sanchez'],
    relatedCategories: ['real-estate-appraiser', 'real-estate-attorney', 'property-management'],
    relatedGuideSlugs: ['buying-property-in-samana-guide', 'property-management-and-vacation-rentals-in-samana'],
  },
];
