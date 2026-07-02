export interface FAQ {
  id: string
  question: string
  answer: string
  category: 'buying' | 'transfer' | 'pricing' | 'selling'
}

const faqs: FAQ[] = [
  {
    id: 'how-to-buy',
    question: 'How do I purchase a domain?',
    answer: 'Click "Make an Offer" or "Buy Now" on any domain page. You\'ll enter a secure checkout flow where you can pay by card, wire transfer, or crypto. Once payment clears, we initiate the transfer within 24 hours.',
    category: 'buying'
  },
  {
    id: 'transfer-time',
    question: 'How long does the transfer take?',
    answer: 'Most transfers complete within 1–7 days depending on the registrar. We use an escrow-protected handover — you won\'t pay until you own the domain. ICANN transfers typically take 5–7 days; same-registrar transfers are often under 24 hours.',
    category: 'transfer'
  },
  {
    id: 'escrow',
    question: 'Is my payment protected?',
    answer: 'Yes. All transactions go through a licensed escrow service. Your payment is held securely until you confirm domain ownership. If anything goes wrong during transfer, you get a full refund.',
    category: 'buying'
  },
  {
    id: 'negotiate-price',
    question: 'Can I negotiate the price?',
    answer: 'Many domains on NameVault have "Make Offer" enabled. Submit your offer and the seller will respond within 48 hours. For premium domains, we recommend offering within 20% of the listed price to increase acceptance odds.',
    category: 'pricing'
  },
  {
    id: 'how-valued',
    question: 'How are domains priced?',
    answer: 'Each domain is evaluated on: character count, memorability, industry relevance, TLD value, brandability score, and market comps. Our NameScore metric (0–100) reflects these factors. Premium one-word .com domains command the highest prices.',
    category: 'pricing'
  },
  {
    id: 'sell-domain',
    question: 'How do I list my domain for sale?',
    answer: 'Submit your domain via the "Sell a Domain" page. Our team reviews all submissions within 3–5 business days. If accepted, we\'ll list it with full brand copy, a NameScore, and professional presentation. We charge a 15% commission on successful sales.',
    category: 'selling'
  },
  {
    id: 'what-makes-premium',
    question: 'What makes a domain "premium"?',
    answer: 'Premium domains are typically: short (under 8 characters), one or two real words, easy to spell and pronounce, available in .com or .io TLD, and carry inherent brand meaning. Arabic-origin one-word domains are especially rare and command high premiums.',
    category: 'pricing'
  },
  {
    id: 'after-transfer',
    question: 'What do I get after the transfer?',
    answer: 'Full domain ownership with registrar login credentials. You\'re also welcome to keep the brand copy we created (taglines, use cases, logo direction) — it\'s yours with the purchase. Many buyers tell us this is the most valuable part.',
    category: 'transfer'
  }
]

export default faqs
