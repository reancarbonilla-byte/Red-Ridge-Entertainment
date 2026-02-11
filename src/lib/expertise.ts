export type ExpertiseItem = {
  slug: string
  /** Exact label for home page grid (PDF: music, motion picture, Content Delivery Networks, etc.) */
  homeLabel: string
  title: string
  tagline: string
  intro: string[]
  services: { title: string; description?: string; items: string[] }[]
  closing: string
}

export const EXPERTISE_SLUGS = [
  'music',
  'motion-picture',
  'content-delivery-networks',
  'publications',
  'live-events',
  'talent',
  'creative-technology',
  'history',
] as const

export type ExpertiseSlug = (typeof EXPERTISE_SLUGS)[number]

export const expertiseItems: ExpertiseItem[] = [
  {
    slug: 'music',
    homeLabel: 'music',
    title: 'Music',
    tagline: 'From studio production to tour and event design.',
    intro: [
      'From studio production to tour and event design, Red Ridge Entertainment has worked with artists at every stage of their careers—from those releasing their first recordings to individuals and groups with multi-platinum certified projects.',
      'We partner with artists, bands, managers, and brands to develop music projects holistically, combining creative execution with infrastructure, relationships, and long-term strategy.',
      'From Porter Wagoner and Alan Jackson to Newsboys, Third Eye Blind, and The Beach Boys, Red Ridge Entertainment has worked alongside some of the most notable artists in the world.',
    ],
    services: [
      {
        title: 'Music Consulting & Production Services',
        items: [
          'Studio sound production for singles, EPs, and full-length albums',
          'Music video production and post-production',
          'Tour design and live experience strategy',
          'Event coordination and production design',
          'Branding services and relationship development',
          'Digital infrastructure, distribution support, and platform strategy',
        ],
      },
    ],
    closing:
      'Red Ridge approaches music as both art and enterprise—helping artists build sustainable careers, strong partnerships, and scalable systems around their work.',
  },
  {
    slug: 'motion-picture',
    homeLabel: 'motion picture',
    title: 'Motion Picture',
    tagline: 'From development and production to financing, positioning, and distribution.',
    intro: [
      'From development and production to financing, positioning, and distribution, Red Ridge Entertainment works across all facets of film and television.',
      'We partner with producers, creators, and rights-holders to help projects move from concept to audience—structuring teams, partnerships, and strategies that support both creative integrity and long-term viability.',
    ],
    services: [
      {
        title: 'Film & Television Consulting Services',
        items: [
          'Production team building and leadership strategy',
          'Brand partnerships and sponsor integration',
          'Product placement strategy',
          'Marketing and public relations',
          'Theatrical and event-based distribution',
          'Network and platform pitching',
          'Streaming platform placement and positioning',
          'Production and post-production oversight',
          'Sound scoring and effects editing coordination',
        ],
      },
    ],
    closing:
      'Red Ridge has supported projects through theatrical releases, brand integrations, and strategic partnerships—helping films and series reach the right platforms, audiences, and partners. Red Ridge Entertainment has worked alongside #1 blockbuster producers and internationally distributed productions, with deep roots in the film industry dating back to the 1980s.',
  },
  {
    slug: 'content-delivery-networks',
    homeLabel: 'Content Delivery Networks',
    title: 'Content Delivery Networks',
    tagline: 'Distribution strategy, technical oversight, and long-term scalability.',
    intro: [
      'Red Ridge Entertainment designs and manages content delivery infrastructure for media companies, publishers, producers, and brands—ensuring content is distributed efficiently, securely, and at scale.',
      'We work with clients to architect the systems that sit behind music, film, publications, and live events, helping content reach the right audiences across platforms, devices, and regions.',
      'Red Ridge has worked alongside some of the largest content delivery networks in the world, supporting initiatives ranging from software and technology development to brand partnership strategy, content aggregation, and advertiser procurement.',
      'From owned-and-operated platforms to third-party distribution, Red Ridge focuses on delivery strategy, technical oversight, and long-term scalability.',
    ],
    services: [
      {
        title: 'Content Delivery & Platform Services',
        items: [
          'Distribution strategy across web, mobile, OTT, and connected TV',
          'CDN architecture and vendor coordination',
          'Streaming and on-demand delivery planning',
          'Platform selection and implementation (owned vs. third-party)',
          'Content aggregation and catalog structuring',
          'Digital rights and access control strategy',
          'Monetization models (subscription, ad-supported, hybrid)',
          'Advertiser procurement and sponsorship integration',
          'Performance optimization and audience reach planning',
          'Ongoing platform management and technical oversight',
        ],
      },
    ],
    closing:
      'Red Ridge approaches content delivery as infrastructure, not an afterthought—helping creators and organizations retain control, maximize reach, and build sustainable digital ecosystems around their content.',
  },
  {
    slug: 'publications',
    homeLabel: 'publication',
    title: 'Publications',
    tagline: 'From 300-page novels to digital publications with millions of readers.',
    intro: [
      'From 300-page novels and local magazines to digital publications with millions of readers, Red Ridge Entertainment has worked alongside publications of all sizes and formats.',
      'We meet clients where they are—whether launching a first title or managing hundreds of thousands of copies in circulation—providing the structure and support needed to scale responsibly.',
      'Red Ridge partners with authors, publishers, brands, and organizations to develop, produce, and grow editorial platforms, combining creative execution with operational, technical, and distribution strategy.',
    ],
    services: [
      {
        title: 'Book Services',
        items: [
          'Writing and manuscript development',
          'Proofing and professional editing',
          'Layout, formatting, and interior design',
          'Cover design and pagination',
          'Endorsement and foreword procurement',
          'Publishing and printing coordination',
          'Physical and digital distribution',
          'Marketing and public relations',
        ],
      },
      {
        title: 'Publication & Editorial Platform Services',
        items: [
          'Digital publication management',
          'Software and platform development',
          'Writing, editing, and proofing',
          'Content sourcing and editorial planning',
          'Design and layout for print and digital',
          'Printer relationship management',
          'Web publishing and CMS implementation',
          'Application development (web and mobile)',
          'Advertiser procurement and sales strategy',
          'Brand partnerships and sponsorships',
          'Physical and digital distribution',
        ],
      },
    ],
    closing:
      'Red Ridge approaches publishing as infrastructure, not just content—helping publications operate sustainably, reach the right audiences, and grow over time.',
  },
  {
    slug: 'live-events',
    homeLabel: 'LIVE events',
    title: 'Live Events',
    tagline: 'From intimate galas to county-wide festivals and large-scale concerts.',
    intro: [
      'From intimate galas and fundraisers to county-wide festivals and large-scale concerts, Red Ridge Entertainment partners with organizations to design, structure, and execute events at scale.',
      'We work alongside municipalities, nonprofits, brands, and producers to oversee the full event ecosystem—ensuring every component aligns with the broader mission, audience, and long-term goals.',
    ],
    services: [
      {
        title: 'Event Consulting and Development Services',
        items: [
          'Event and festival architecture',
          'Logistics, administration, and operations',
          'Security coordination and risk planning',
          'Promotion, marketing, and public relations',
          'Talent strategy and acquisition',
          'Fundraising and donor engagement',
          'Sponsorship strategy and acquisition',
        ],
      },
    ],
    closing:
      'Red Ridge serves as an advocate and strategic partner, helping guide decision-making, streamline execution, and elevate outcomes—so events are not only successful, but sustainable. Reach out to learn how Red Ridge can support your event from concept to completion.',
  },
  {
    slug: 'talent',
    homeLabel: 'talent',
    title: 'Talent',
    tagline: 'From prime-time speakers and headline performers to private event talent.',
    intro: [
      'From prime-time speakers and headline performers to private event talent, Red Ridge Entertainment brokers talent internationally—matching the right individuals with the right audiences, formats, and objectives.',
      'We have secured appearances from multi-platinum artists as well as emerging and local talent, tailoring each engagement to the client\'s goals, budget, and vision.',
      'Red Ridge operates as a trusted intermediary, working directly with agencies, managers, and representatives to ensure professional negotiation, clear expectations, and seamless execution.',
    ],
    services: [
      {
        title: 'Music Talent',
        description:
          'Red Ridge works with agencies and managers—large and small—to identify, negotiate, and secure musical talent for concerts, festivals, private events, and branded experiences. Our role is to help clients find the right fit, manage the booking process, and support successful live performances.',
        items: [],
      },
      {
        title: 'Speaking Talent',
        description:
          'From keynote speakers and thought leaders to authors, public figures, and subject-matter experts, Red Ridge assists in sourcing and securing speakers for conferences, fundraisers, corporate events, and public programs.',
        items: [],
      },
      {
        title: 'Film & Television Talent',
        description:
          'Red Ridge has been booking actors since the 1990s, working with productions to source talent for film, television, and promotional appearances. We coordinate with agents and representatives to support casting needs, special appearances, and project-specific engagements.',
        items: [],
      },
      {
        title: 'Modeling',
        description:
          'Red Ridge assists brands, agencies, and producers in sourcing professional models for commercial campaigns, photo shoots, and promotional projects. We work with reputable agencies and independent representatives to identify talent that aligns with creative direction, usage requirements, and budget parameters.',
        items: [],
      },
    ],
    closing:
      'Clients may submit project details and budget considerations, and Red Ridge will follow up with appropriately vetted talent options.',
  },
  {
    slug: 'creative-technology',
    homeLabel: 'Creative Technology',
    title: 'Creative Technology',
    tagline: 'From websites and application design to logo systems and full branding packages.',
    intro: [
      'From websites and application design to logo systems and full branding packages, Red Ridge Entertainment helps organizations navigate the evolving intersection of design, technology, and media.',
      'Our designers and developers work alongside artists, brands, publishers, and networks to build digital and visual systems that are functional, scalable, and aligned with long-term goals.',
      'Red Ridge has led complete rebrands of television networks, as well as the development of custom software, API systems, and technical infrastructure for artists and brands.',
    ],
    services: [
      {
        title: 'Creative Technology Services',
        items: [
          'Website design and development',
          'Application design and development',
          'Brand identity systems and visual design',
          'Logo development and brand guidelines',
          'API development and system integration',
          'Custom software and platform development',
          'Digital infrastructure and technical consulting',
        ],
      },
    ],
    closing:
      'Red Ridge approaches creative technology as both form and function—ensuring every system is visually cohesive, technically sound, and built to evolve alongside the organization it supports.',
  },
  {
    slug: 'history',
    homeLabel: 'HISTORY',
    title: 'History',
    tagline: 'Founded in Nashville. Incorporated in 1990.',
    intro: [
      'Founded by Gary Sadker through his work in Nashville during the 1970s and 1980s, Red Ridge Entertainment was officially incorporated in 1990.',
      'With decades of experience across the entertainment industry, Red Ridge has evolved into a trusted resource for creatives, producers, brands, and organizations around the world.',
      'The company\'s history spans thousands of songs, countless television shows and films, and long-standing relationships with artists, talent representatives, and brands. This foundation of experience allows Red Ridge to support projects at every level—from early development to large-scale execution.',
      'Today, Red Ridge Entertainment brings that legacy forward, combining industry knowledge with modern strategy, technology, and infrastructure to serve the next generation of creative work.',
    ],
    services: [],
    closing:
      'Reach out to learn how Red Ridge can support your next project—from early development to large-scale execution.',
  },
]

export function getExpertiseBySlug(slug: string): ExpertiseItem | undefined {
  return expertiseItems.find((item) => item.slug === slug)
}

export function getAllExpertise(): ExpertiseItem[] {
  return expertiseItems
}
