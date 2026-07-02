export interface Collection {
  id: string
  name: string
  nameAr?: string
  description: string
  icon: string
  count: number
  color: string
  accentColor: string
  domainIds: string[]
}

const collections: Collection[] = [
  {
    id: 'fintech',
    name: 'Fintech',
    description: 'Names built for the next wave of financial innovation — from neobanks to payment rails.',
    icon: '◈',
    count: 3,
    color: 'from-cyan-accent/10 to-transparent',
    accentColor: '#4DE1FF',
    domainIds: ['egyptfintech-com', 'levant-vc-com', 'atlaspro-com']
  },
  {
    id: 'arabic-names',
    name: 'Arabic Names',
    nameAr: 'أسماء عربية',
    description: 'Rare Arabic-origin domains with deep cultural meaning. Impossible to recreate — only to discover.',
    icon: 'ع',
    count: 5,
    color: 'from-gold-DEFAULT/10 to-transparent',
    accentColor: '#D6B25E',
    domainIds: ['nuqta-co', 'zeyt-io', 'raya-app-com', 'qaraat-com', 'maqra-io']
  },
  {
    id: 'premium-one-word',
    name: 'Premium One-Word',
    description: 'Single-word domains are the rarest digital assets. Clean, memorable, and infinitely scalable.',
    icon: '◉',
    count: 4,
    color: 'from-gold-DEFAULT/10 to-transparent',
    accentColor: '#D6B25E',
    domainIds: ['nuqta-co', 'coraa-ai', 'zeyt-io', 'kinara-co']
  },
  {
    id: 'saas',
    name: 'SaaS & Dev Tools',
    description: 'Names designed for software products that scale. Clear, confident, and platform-ready.',
    icon: '▣',
    count: 4,
    color: 'from-cyan-accent/10 to-transparent',
    accentColor: '#4DE1FF',
    domainIds: ['atlaspro-com', 'vaultlabs-io', 'coraa-ai', 'maqra-io']
  },
  {
    id: 'ai',
    name: 'AI & Machine Learning',
    description: 'The next trillion-dollar sector needs names that sound like the future. These do.',
    icon: '⬡',
    count: 2,
    color: 'from-cyan-accent/10 to-transparent',
    accentColor: '#4DE1FF',
    domainIds: ['coraa-ai', 'atlaspro-com']
  },
  {
    id: 'food',
    name: 'Food & Lifestyle',
    description: 'Names for brands that live at the intersection of culture, taste, and identity.',
    icon: '◎',
    count: 2,
    color: 'from-gold-DEFAULT/8 to-transparent',
    accentColor: '#D6B25E',
    domainIds: ['zeyt-io', 'sunnah-health-com']
  }
]

export default collections
