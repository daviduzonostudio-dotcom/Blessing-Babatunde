export const site = {
  name: 'Uzono Vistuals',
  tagline: 'Creative ideas. Extraordinary visuals.',
  description:
    'Uzono Vistuals is a multimedia creative studio transforming ideas into compelling visual experiences — combining design, technology, and storytelling across visual identities, 3D environments, and engaging multimedia content for brands, businesses, and individuals.',
  location: 'Nigeria',
  contactEmail: null as string | null,
  contactPhone: null as string | null,
  socials: [
    { label: 'Instagram', handle: '@uzonovistuals', url: null as string | null },
    { label: 'LinkedIn', handle: 'Uzono Vistuals', url: null as string | null },
    { label: 'Behance', handle: 'uzonovistuals', url: null as string | null },
  ],
};

export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
  icon: string;
}

export const services: Service[] = [
  {
    slug: '3d-modelling-architectural-visualization',
    title: '3D Modelling & Architectural Visualization',
    short: 'Turn plans and concepts into precise, photoreal 3D spaces.',
    description:
      'From floor plans and briefs, we build accurate 3D models and architectural visualizations that let you walk through a space before it exists — perfect for presentations, marketing, and design decisions.',
    deliverables: ['3D models', 'Exterior & interior views', 'Walkthrough-ready scenes'],
    icon: 'building2',
  },
  {
    slug: '3d-rendering-interior-visualization',
    title: '3D Rendering & Interior Visualization',
    short: 'Cinematic renders and interior scenes with real atmosphere.',
    description:
      'We craft high-quality renders of interiors and products with realistic lighting, materials, and styling — helping developers, architects, and brands present their vision with emotional impact.',
    deliverables: ['Photoreal renders', 'Lighting & material studies', 'Styling variations'],
    icon: 'lamp',
  },
  {
    slug: 'graphic-design-visual-communication',
    title: 'Graphic Design & Visual Communication',
    short: 'Design that communicates clearly and looks unmistakable.',
    description:
      'Campaign graphics, marketing collateral, social content, and print — every piece designed to carry your message clearly while staying true to your visual identity.',
    deliverables: ['Campaign & social graphics', 'Marketing collateral', 'Print & digital assets'],
    icon: 'pen-tool',
  },
  {
    slug: 'brand-identity-creative-direction',
    title: 'Brand Identity & Creative Direction',
    short: 'Visual identities and creative direction that give brands a voice.',
    description:
      'We develop visual identities — logo systems, color, typography, and guidelines — and provide ongoing creative direction so every touchpoint speaks with one consistent voice.',
    deliverables: ['Logo systems', 'Brand guidelines', 'Creative direction'],
    icon: 'palette',
  },
  {
    slug: 'video-editing-motion-graphics',
    title: 'Video Editing & Motion Graphics',
    short: 'Edits and motion design that hold attention.',
    description:
      'Promos, social videos, title sequences, and animated graphics — cut and animated with rhythm and intent to keep audiences watching and stories moving.',
    deliverables: ['Promos & social cuts', 'Motion graphics', 'Title & logo animation'],
    icon: 'clapperboard',
  },
  {
    slug: 'website-design-development',
    title: 'Website Design & Development',
    short: 'Modern, responsive websites that perform as good as they look.',
    description:
      'We design and build fast, responsive, and accessible websites that express your brand and turn visitors into customers — from landing pages to full business sites.',
    deliverables: ['UX/UI design', 'Responsive development', 'Launch & handover'],
    icon: 'monitor-smartphone',
  },
  {
    slug: 'multimedia-content-production',
    title: 'Multimedia Content Production',
    short: 'End-to-end production of visual content for every channel.',
    description:
      'A complete production pipeline — concept, capture, design, animation, and delivery — producing cohesive multimedia content across web, social, and presentation channels.',
    deliverables: ['Concept & storyboards', 'Production & post', 'Channel-ready delivery'],
    icon: 'layers',
  },
];

export interface PortfolioProject {
  slug: string;
  title: string;
  category: string;
  serviceSlug: string;
  description: string;
  image: string;
  tags: string[];
  concept: boolean;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: 'modern-luxury-residential-interior',
    title: 'Modern Luxury Residential Interior',
    category: '3D Visualization',
    serviceSlug: '3d-modelling-architectural-visualization',
    description:
      'A concept study for a luxury residential living space — full 3D visualization with warm material palettes, layered lighting, and editorial-grade final renders.',
    image:
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    tags: ['3D Visualization', 'Interior', 'Rendering'],
    concept: true,
  },
  {
    slug: 'product-visualization',
    title: 'Product Visualization',
    category: '3D Modelling',
    serviceSlug: '3d-rendering-interior-visualization',
    description:
      'Studio-quality product modelling and rendering concept — a hero product scene with controlled studio lighting, exploded views, and detail callouts.',
    image:
      'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    tags: ['3D Modelling', 'Rendering', 'Product'],
    concept: true,
  },
  {
    slug: 'brand-identity-exploration',
    title: 'Brand Identity Exploration',
    category: 'Graphic Design',
    serviceSlug: 'brand-identity-creative-direction',
    description:
      'A proposed identity exploration — logo directions, color systems, and typographic voice presented as a complete brand board for a modern business.',
    image:
      'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    tags: ['Branding', 'Identity', 'Design'],
    concept: true,
  },
  {
    slug: 'digital-campaign',
    title: 'Digital Campaign',
    category: 'Motion Graphics',
    serviceSlug: 'video-editing-motion-graphics',
    description:
      'A concept for a short-form digital campaign — kinetic type, animated brand elements, and tight editing built for social-first attention spans.',
    image:
      'https://images.pexels.com/photos/7681626/pexels-photo-7681626.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    tags: ['Video', 'Motion Graphics', 'Campaign'],
    concept: true,
  },
  {
    slug: 'creative-business-website',
    title: 'Creative Business Website',
    category: 'Web Design',
    serviceSlug: 'website-design-development',
    description:
      'A proposed web design direction for a creative business — bold typography, immersive visuals, and a conversion-focused page flow on every screen size.',
    image:
      'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    tags: ['Web Design', 'Development', 'UI'],
    concept: true,
  },
];

export interface TeamRole {
  title: string;
  summary: string;
  icon: string;
}

export const teamRoles: TeamRole[] = [
  {
    title: 'Creative Director',
    summary: 'Owns the vision — guiding concept, quality, and creative consistency across every project.',
    icon: 'compass',
  },
  {
    title: '3D Artist & Visualizer',
    summary: 'Builds and renders 3D worlds, from architectural scenes to product visuals.',
    icon: 'building2',
  },
  {
    title: 'Graphic Designer',
    summary: 'Shapes brand systems, campaign graphics, and visual communication assets.',
    icon: 'pen-tool',
  },
  {
    title: 'Video Editor & Motion Designer',
    summary: 'Cuts and animates stories — edits, motion graphics, and title design.',
    icon: 'clapperboard',
  },
  {
    title: 'Web Designer & Developer',
    summary: 'Designs and builds responsive websites that bring the brand to the browser.',
    icon: 'monitor-smartphone',
  },
];

export const values = [
  {
    title: 'Story first',
    summary: 'Every frame, render, and layout starts with the story it needs to tell.',
    icon: 'book-open',
  },
  {
    title: 'Craft without shortcuts',
    summary: 'Detail-obsessed production — realistic light, clean type, intentional motion.',
    icon: 'gem',
  },
  {
    title: 'Design meets technology',
    summary: 'We pair creative thinking with modern tools to deliver work that performs.',
    icon: 'cpu',
  },
  {
    title: 'Built on trust',
    summary: 'Clear communication, honest timelines, and work delivered as promised.',
    icon: 'handshake',
  },
];

export const capabilities = [
  '3D Visualization',
  'Architectural Rendering',
  'Interior Visualization',
  'Product Rendering',
  'Brand Identity',
  'Creative Direction',
  'Graphic Design',
  'Video Editing',
  'Motion Graphics',
  'Web Design',
  'Web Development',
  'Content Production',
];
