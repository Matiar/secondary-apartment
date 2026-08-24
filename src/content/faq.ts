export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqPageId = "buy" | "sell" | "process" | "locations";

export const faqs: Record<FaqPageId, FaqItem[]> = {
  buy: [
    {
      question: "What is a secondary or resale apartment?",
      answer:
        "A secondary apartment is an existing home being sold by the current owner — not a primary-market or developer handover. Dhaka Prime Flips focuses on verified resale apartments in prime Dhaka locations.",
    },
    {
      question: "How do you verify listings?",
      answer:
        "We review ownership documents, basic building facts (lift, parking, floor), and presentation quality before we feature an apartment. Final due diligence still happens with you before an offer.",
    },
    {
      question: "Can I visit before making an offer?",
      answer:
        "Yes. Share your budget and preferred areas, then request a viewing. We schedule visits and walk through the checks that matter for a resale purchase in Dhaka.",
    },
    {
      question: "Are featured apartments always available?",
      answer:
        "Availability is confirmed on request. Featured listings show the type of verified inventory we curate in Gulshan, Banani, Dhanmondi, and other prime areas.",
    },
  ],
  sell: [
    {
      question: "How do I start selling my apartment in Dhaka?",
      answer:
        "Request a valuation with your area, size, and a few property notes. We return a market-aligned range and a selling plan for prime Dhaka resale apartments.",
    },
    {
      question: "What do you need for a valuation?",
      answer:
        "Location, approximate size in square feet, floor, parking, lift, facing, and document status are enough to start. Photos help us tighten the range.",
    },
    {
      question: "How long does a resale typically take?",
      answer:
        "Timelines vary by area and pricing. A well-priced apartment in Gulshan, Banani, or Dhanmondi with clear documents and screened buyers usually moves faster than an unfocused public listing.",
    },
    {
      question: "Do I need to list publicly?",
      answer:
        "Not always. Many owners prefer a guided process with buyer screening so they are not hosting endless viewings. We will recommend the right level of visibility for your home.",
    },
  ],
  process: [
    {
      question: "How does buying a secondary apartment work?",
      answer:
        "Shortlist verified apartments, visit and evaluate, complete due diligence, then negotiate and close. We stay involved so each step is explicit rather than improvised.",
    },
    {
      question: "How does selling work?",
      answer:
        "Valuation, premium presentation, buyer screening, then a guided close and handover. The goal is pace without sacrificing trust.",
    },
    {
      question: "What is due diligence on a Dhaka resale?",
      answer:
        "Document checks, building and parking confirmation, and clarity on what transfers with the apartment. We structure this before you commit so surprises are less likely.",
    },
    {
      question: "Do you work with both buyers and sellers?",
      answer:
        "Yes. Dhaka Prime Flips is built for both sides of a secondary apartment transaction in prime Dhaka locations.",
    },
  ],
  locations: [
    {
      question: "Which Dhaka areas do you focus on?",
      answer:
        "We specialize in high-trust neighborhoods: Gulshan, Banani, Dhanmondi, selected Uttara sectors, Bashundhara R/A, and selected Baridhara pockets.",
    },
    {
      question: "Do you work outside these neighborhoods?",
      answer:
        "Our process and network are built around prime Dhaka resale corridors. If your apartment or search is nearby, share the details and we will tell you honestly whether we can help.",
    },
    {
      question: "Why do location pages matter if inventory changes?",
      answer:
        "Resale demand is neighborhood-specific. These guides explain how we buy and sell in each area so you can start with the right expectations, then shortlist live matches.",
    },
  ],
};

export function locationFaqs(name: string): FaqItem[] {
  return [
    ...faqs.locations,
    {
      question: `Do you handle resale apartments in ${name}?`,
      answer: `Yes. ${name} is one of the prime Dhaka areas we focus on for verified secondary apartments. Share your budget or property details and we will outline next steps.`,
    },
  ];
}
