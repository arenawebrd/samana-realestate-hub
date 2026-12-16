export interface CategoryFaq {
  q: string;
  a: string;
}

export interface Category {
  slug: string;
  name: string;
  nameEs: string;
  classification: string;
  classificationEn: string;
  tagline: string;
  description: string;
  /** Services buyers should expect from a provider in this category. */
  typicalServices: string[];
  /** Practical checklist shown on category and money pages. */
  howToChoose: string[];
  faqs: CategoryFaq[];
}

export const categories: Category[] = [
  {
    slug: 'real-estate-agency',
    name: 'Real Estate Agency',
    nameEs: 'Agencia inmobiliaria',
    classification: 'Empresas y Oficinas',
    classificationEn: 'Businesses & Offices',
    tagline: 'Professional agencies guiding your property journey.',
    description:
      'Real estate agencies in Samana offer comprehensive services including property listing, buyer representation, seller assistance, market analysis, and negotiation support. They have deep knowledge of the local market and can help you navigate the buying, selling, or renting process with confidence.',
    typicalServices: [
      'Buyer and seller representation',
      'Property search and shortlisting',
      'Market pricing and comparative analysis',
      'Listing marketing and photography',
      'Negotiation and offer management',
      'Closing coordination with attorneys and notaries',
      'Relocation and rental support',
    ],
    howToChoose: [
      'Ask for recent transactions in the specific location or building you are targeting.',
      'Confirm who the agency represents and request a written fee agreement before viewing properties.',
      'Check that they can explain title, survey and closing steps clearly, not just show listings.',
      'Ask for bilingual support if you are buying from abroad and will not attend every appointment.',
    ],
    faqs: [
      {
        q: 'How much does a real estate agency charge in Samana?',
        a: 'Commission is negotiable and usually paid by the seller in a standard resale transaction, commonly in the 3–6% range. Buyer-side representation, rentals and development sales can have different arrangements. Always ask for the fee structure in writing before you commit.',
      },
      {
        q: 'Do I need a real estate agency to buy property in Samana?',
        a: 'It is not legally required, but a good local agency can save time on property search, price benchmarking and negotiation. You should still appoint an independent attorney to verify the title and handle the closing.',
      },
      {
        q: 'How do I verify a real estate agency is reputable?',
        a: 'Ask for a physical office address, recent client references, examples of completed transactions and clear professional credentials. Be cautious of anyone who pressures you to pay a deposit before you have seen the title and had independent legal advice.',
      },
    ],
  },
  {
    slug: 'real-estate-agent',
    name: 'Real Estate Agent',
    nameEs: 'Agente inmobiliario',
    classification: 'Asesores e Individuos',
    classificationEn: 'Advisors & Individuals',
    tagline: 'Personal expertise for your real estate needs.',
    description:
      'Independent real estate agents in Samana provide personalized service and one-on-one attention. With deep local knowledge and industry connections, they help clients find the perfect property or sell their home at the best price.',
    typicalServices: [
      'Personal property search',
      'Off-market introductions',
      'Neighbourhood and building advice',
      'Seller pricing and marketing',
      'Viewing coordination',
      'Offer negotiation',
      'Referrals to attorneys, surveyors and contractors',
    ],
    howToChoose: [
      'Ask how many transactions they completed in the last 12 months and in which areas.',
      'Confirm whether they work independently or under an agency, and who pays their fee.',
      'Test their local knowledge with specific questions about access, utilities, HOA rules and resale demand.',
      'Request references from recent buyers or sellers with similar requirements.',
    ],
    faqs: [
      {
        q: 'What is the difference between an agent and an agency in Samana?',
        a: 'An independent agent usually provides a more personal, one-to-one service and may operate alone or under a small brand. An agency has a team, broader listing inventory and more backup capacity. The right choice depends on the property type and the level of support you need.',
      },
      {
        q: 'Should I use a buyer’s agent?',
        a: 'A buyer’s agent can help you compare properties, negotiate and avoid overpaying, especially if you are not familiar with the local market. Clarify in writing who represents whom and how the agent is compensated.',
      },
      {
        q: 'How can I check an agent’s track record?',
        a: 'Ask for recent completed deals, client references and examples of properties they have sold or rented. Cross-check their online presence and reviews, and avoid relying solely on self-reported success stories.',
      },
    ],
  },
  {
    slug: 'real-estate-developer',
    name: 'Real Estate Developer',
    nameEs: 'Promotora inmobiliaria',
    classification: 'Desarrollo y Proyectos',
    classificationEn: 'Development & Projects',
    tagline: 'Building the future of Samana.',
    description:
      'Real estate developers in Samana are shaping the region’s landscape with residential communities, condominiums, and mixed-use projects. They handle everything from land acquisition to construction and sales, offering investment opportunities in one of the Caribbean’s fastest-growing markets.',
    typicalServices: [
      'Land acquisition and feasibility studies',
      'Project design and permitting',
      'Construction and delivery',
      'Pre-construction sales',
      'Financing and payment plans',
      'Property management handover',
      'Warranty and post-sale support',
    ],
    howToChoose: [
      'Check the developer’s completed projects and visit at least one in person.',
      'Ask for the construction permit, environmental approvals and title for the project land.',
      'Review the payment schedule, delivery date, penalty clauses and warranty terms in the contract.',
      'Confirm who will manage the project after delivery and what the HOA fees are expected to be.',
    ],
    faqs: [
      {
        q: 'Is buying pre-construction in Samana safe?',
        a: 'Pre-construction can offer better pricing and payment plans, but it carries delivery and completion risk. Protect yourself by verifying the developer’s track record, permits and title, using a lawyer to review the contract, and avoiding large unreceipted payments.',
      },
      {
        q: 'What should a pre-construction contract include?',
        a: 'It should specify the unit, finishes, delivery date, payment schedule, penalties for delay, warranty terms, HOA obligations and the process for resolving defects. Ask for a Spanish version and an independent translation if you are not fluent.',
      },
      {
        q: 'How much should I budget beyond the purchase price?',
        a: 'Allow for closing costs, furniture, HOA fees, property tax, insurance and any connection or upgrade charges. For pre-construction, also budget for price adjustments, parking or storage and the cost of carrying the property until it is rented or occupied.',
      },
    ],
  },
  {
    slug: 'vacation-home-rental',
    name: 'Vacation Home Rental Service',
    nameEs: 'Servicio de alquiler de viviendas de vacaciones',
    classification: 'Rentas Cortas / Turismo',
    classificationEn: 'Short-term Rentals & Tourism',
    tagline: 'Your home away from home in the Caribbean.',
    description:
      'Vacation home rental services in Samana manage short-term and seasonal rentals for property owners and tourists. From beachfront villas to cozy mountain retreats, they provide fully managed rental solutions that generate income for owners while delivering unforgettable experiences for guests.',
    typicalServices: [
      'Listing creation and photography',
      'Dynamic pricing and calendar management',
      'Guest communication and check-in',
      'Cleaning and linen service',
      'Maintenance coordination',
      'Owner reporting and payments',
      'Compliance and tax support',
    ],
    howToChoose: [
      'Ask for actual occupancy, average nightly rate and net owner statements from the last 12 months.',
      'Confirm what is included in the management fee and what is billed separately.',
      'Check how they handle damages, cancellations, chargebacks and emergency repairs.',
      'Verify that the property is licensed and compliant with local tourism and tax rules.',
    ],
    faqs: [
      {
        q: 'How much do vacation rental managers charge in Samana?',
        a: 'Management fees commonly range from 20–30% of gross rental income, depending on the level of service and the property. Some companies also charge setup, photography or maintenance markups. Ask for a full fee schedule and a sample owner statement.',
      },
      {
        q: 'How much can I earn from a short-term rental in Las Terrenas?',
        a: 'Income depends on location, property size, amenities, reviews and seasonality. A well-located two-bedroom condo with professional management can outperform a larger villa with poor access, but you should underwrite using conservative occupancy and net income after fees, taxes and vacancy.',
      },
      {
        q: 'Do I need a licence for short-term rentals in the Dominican Republic?',
        a: 'Short-term rental rules and tax obligations can change and may involve tourism registration and ITBIS reporting. Confirm the current requirements with a local accountant or the tourism authority before listing your property.',
      },
    ],
  },
  {
    slug: 'property-management',
    name: 'Property Management Company',
    nameEs: 'Empresa de gestion de propiedades',
    classification: 'Gestion y Administracion',
    classificationEn: 'Management & Administration',
    tagline: 'Expert care for your property investment.',
    description:
      'Property management companies in Samana handle the day-to-day operations of residential and commercial properties. Services include tenant screening, rent collection, maintenance, repairs, and financial reporting, allowing property owners to enjoy passive income without the hassle.',
    typicalServices: [
      'Tenant screening and leasing',
      'Rent collection and arrears follow-up',
      'Maintenance and contractor coordination',
      'HOA and utility payments',
      'Property inspections',
      'Financial reporting',
      'Move-in and move-out administration',
    ],
    howToChoose: [
      'Ask for a sample monthly statement and confirm how expenses are approved and documented.',
      'Clarify the fee structure: percentage of rent, minimum fee, leasing fee and maintenance markup.',
      'Check how quickly they respond to emergencies and who is on call outside office hours.',
      'Ask for references from owners with similar properties and confirm their local presence.',
    ],
    faqs: [
      {
        q: 'How much does property management cost in Samana?',
        a: 'Long-term management typically ranges from 8–15% of monthly rent, often with a minimum fee. Short-term rental management is usually 20–30% of gross income. Leasing, repairs and legal costs may be charged separately.',
      },
      {
        q: 'What should a property management contract include?',
        a: 'It should define the scope of services, fees, approval limits for repairs, reporting frequency, notice periods and the process for terminating the agreement. Ask for a clear schedule of all charges before signing.',
      },
      {
        q: 'Can a management company help if I live abroad?',
        a: 'Yes. A reliable local manager can handle tenants, maintenance, inspections and payments while you are overseas. The key is clear reporting, documented expenses and a communication protocol you are comfortable with.',
      },
    ],
  },
  {
    slug: 'real-estate-consultant',
    name: 'Real Estate Consultant',
    nameEs: 'Consultor inmobiliario',
    classification: 'Asesoria y Estrategia',
    classificationEn: 'Advisory & Strategy',
    tagline: 'Strategic advice for smarter property decisions.',
    description:
      'Real estate consultants in Samana provide expert analysis, market research, and strategic guidance for investors, developers, and property owners. They help clients make informed decisions about buying, selling, developing, or investing in real estate.',
    typicalServices: [
      'Market and neighbourhood research',
      'Investment strategy and underwriting',
      'Highest-and-best-use analysis',
      'Development feasibility',
      'Due diligence coordination',
      'Portfolio and exit planning',
      'Negotiation support',
    ],
    howToChoose: [
      'Ask for a written scope of work and the data sources they will use.',
      'Confirm whether they are independent or receive commissions from developers or agencies.',
      'Request examples of past assignments and references from institutional or private clients.',
      'Make sure their analysis includes downside scenarios, not only optimistic projections.',
    ],
    faqs: [
      {
        q: 'What does a real estate consultant do in Samana?',
        a: 'A consultant helps buyers, developers and investors make decisions using market data, financial modelling and local due diligence. The work can range from a single property review to a full development feasibility study.',
      },
      {
        q: 'How much does a real estate consultant cost?',
        a: 'Fees vary by scope and are usually quoted as a fixed project fee or an hourly/day rate. For investment advice, clarify whether any commission or referral fee is involved, and ask for a written scope before work begins.',
      },
      {
        q: 'When should I hire a consultant instead of an agent?',
        a: 'Use an agent when you need help finding or selling a specific property. Use a consultant when you need independent analysis, a development strategy, portfolio advice or a second opinion before a major commitment.',
      },
    ],
  },
  {
    slug: 'apartment-complex',
    name: 'Apartment Complex',
    nameEs: 'Complejo de apartamentos',
    classification: 'Proyectos y Ubicaciones',
    classificationEn: 'Projects & Locations',
    tagline: 'Modern living spaces in paradise.',
    description:
      'Apartment complexes in Samana range from affordable residential buildings to luxury beachfront condominiums. These developments offer amenities like pools, gyms, security, and parking, making them popular choices for both residents and vacation property investors.',
    typicalServices: [
      '24/7 security and access control',
      'Pool, gym and common-area maintenance',
      'Parking and storage',
      'Waste and utility management',
      'Building insurance coordination',
      'Short-term rental administration',
      'Reserve-fund planning',
    ],
    howToChoose: [
      'Review the HOA budget, reserve fund and any pending special assessments.',
      'Ask what percentage of units are owner-occupied and whether short-term rentals are permitted.',
      'Check water pressure, generator coverage, internet and parking before buying.',
      'Read the condominium regulations and confirm the process for renovations and rentals.',
    ],
    faqs: [
      {
        q: 'What are HOA fees like in Samana apartment complexes?',
        a: 'Monthly fees vary widely with amenities and building size, commonly from around US$100–$400 for standard buildings and more for premium beachfront complexes. Always ask what the fee covers and whether a reserve fund is funded.',
      },
      {
        q: 'Can I rent out an apartment short-term in Samana?',
        a: 'It depends on the condominium regulations and the individual building. Some complexes allow short-term rentals, others restrict them or require registration. Confirm the rules in writing before buying for rental income.',
      },
      {
        q: 'What should I check in an apartment building?',
        a: 'Check the HOA financials, reserve fund, insurance, maintenance history, security, water and power backup, and any planned works. Speak to owners and review the minutes of recent HOA meetings if available.',
      },
    ],
  },
  {
    slug: 'home-builder',
    name: 'Home Builder',
    nameEs: 'Constructor de viviendas',
    classification: 'Construccion',
    classificationEn: 'Construction',
    tagline: 'Custom homes built to your vision.',
    description:
      'Home builders in Samana construct custom residential properties ranging from modest family homes to luxury villas. They handle design, permits, construction, and finishing, using local materials and craftsmanship suited to the Caribbean climate.',
    typicalServices: [
      'Design and permit coordination',
      'Site preparation and foundations',
      'Structural and finishing works',
      'Electrical, plumbing and AC installation',
      'Pool and outdoor works',
      'Project management',
      'Warranty and defect correction',
    ],
    howToChoose: [
      'Visit at least one completed project and speak to the owner about quality and after-sales service.',
      'Ask for a detailed bill of quantities, payment milestones and a realistic construction schedule.',
      'Confirm who is responsible for permits, inspections and utility connections.',
      'Get a written warranty and a retention mechanism for defects after handover.',
    ],
    faqs: [
      {
        q: 'How much does it cost to build a house in Samana?',
        a: 'As an indicative range, standard construction often starts around US$400–$800 per square metre, while high-end finishes and complex sites can exceed US$1,000–$1,500 per square metre. Access, topography, imported materials and pool or outdoor works materially affect the final cost.',
      },
      {
        q: 'How are builders usually paid in the Dominican Republic?',
        a: 'Most builders use milestone payments, often with an initial mobilisation payment and subsequent payments as work is completed. Avoid paying large sums ahead of verified progress, and keep receipts and signed progress reports for every payment.',
      },
      {
        q: 'Do I need an architect and permits?',
        a: 'Yes. A licensed architect or engineer should prepare and stamp the plans, and the project should have the required municipal and environmental permits. Confirm who is responsible for obtaining them before construction starts.',
      },
    ],
  },
  {
    slug: 'real-estate-attorney',
    name: 'Real Estate Attorney',
    nameEs: 'Abogado especializado en bienes raices',
    classification: 'Servicios Legales',
    classificationEn: 'Legal Services',
    tagline: 'Legal protection for your property transaction.',
    description:
      'Real estate attorneys in Samana provide essential legal services for property transactions including title searches, contract review, closing assistance, and dispute resolution. They ensure your investment is legally protected and all procedures comply with Dominican law.',
    typicalServices: [
      'Title search and certificate review',
      'Survey and boundary verification',
      'Contract drafting and review',
      'Closing and notarisation',
      'Transfer tax and registration',
      'Power of attorney for overseas buyers',
      'Dispute and inheritance support',
    ],
    howToChoose: [
      'Choose an attorney who is independent from the seller, developer or agency.',
      'Ask for a written scope, fee estimate and timeline before work begins.',
      'Confirm they have experience with the specific property type and municipality.',
      'Never send funds to a personal account without a clear written instruction and receipt.',
    ],
    faqs: [
      {
        q: 'How much does a real estate attorney cost in Samana?',
        a: 'For a standard residential transaction, legal fees commonly range from around US$500–$1,500 plus taxes and registration costs. Complex title issues, development projects or litigation can cost more. Request a written estimate and clarify what is included.',
      },
      {
        q: 'What does a title search involve in the Dominican Republic?',
        a: 'The attorney reviews the certificate of title at the Registry of Titles, checks for liens, mortgages, annotations and ownership history, and confirms that the seller has the legal capacity to sell. A survey is usually needed to confirm the physical boundaries match the title.',
      },
      {
        q: 'Can I buy property from abroad using a power of attorney?',
        a: 'Yes, but the power of attorney must be properly executed, apostilled or legalised, and translated if necessary. Your attorney should confirm the exact wording and registration requirements before you sign anything remotely.',
      },
    ],
  },
  {
    slug: 'real-estate-appraiser',
    name: 'Real Estate Appraiser',
    nameEs: 'Tasador inmobiliario',
    classification: 'Valuacion y Peritaje',
    classificationEn: 'Valuation & Appraisal',
    tagline: 'Accurate property valuations you can trust.',
    description:
      'Real estate appraisers in Samana provide professional property valuations for buying, selling, financing, and legal purposes. Their expertise in local market conditions ensures accurate and fair assessments of residential and commercial properties.',
    typicalServices: [
      'Residential market valuations',
      'Commercial and land appraisals',
      'Bank and financing reports',
      'Probate and legal valuations',
      'Insurance reinstatement values',
      'Rental and investment analysis',
      'Expert witness reports',
    ],
    howToChoose: [
      'Confirm the appraiser’s credentials and experience with the specific property type and location.',
      'Ask for a written report that explains the comparable sales, adjustments and assumptions.',
      'Clarify whether the report is for internal use, financing, legal proceedings or tax purposes.',
      'Check that the appraiser inspects the property in person rather than relying on photos.',
    ],
    faqs: [
      {
        q: 'How much does a property appraisal cost in Samana?',
        a: 'A standard residential appraisal commonly costs around US$200–$500 depending on size, complexity and travel. Commercial, development or litigation assignments are usually quoted separately.',
      },
      {
        q: 'Why do I need an appraisal?',
        a: 'An appraisal provides an independent opinion of value for buying, selling, financing, insurance, probate or legal disputes. It can also help you avoid overpaying in a market where asking prices vary widely.',
      },
      {
        q: 'How long does an appraisal take?',
        a: 'A standard residential appraisal is often completed within 3–7 business days after inspection, depending on document availability and the complexity of the property.',
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
