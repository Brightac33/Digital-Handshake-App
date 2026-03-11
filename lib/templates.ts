export interface ContractTemplate {
  id: string;
  title: string;
  category: string;
  description: string;
  content: string;
  recommendedMilestones: string[];
}

export const contractTemplates: ContractTemplate[] = [
  {
    id: 'general-contractor',
    title: 'Home Improvement/Renovation',
    category: 'Construction',
    description: 'Standard agreement for general home repairs and renovations.',
    content: `This agreement is made between [Provider Name] and [Client Name].
    
    1. Scope of Work: The Provider agrees to perform the following services: [Service Details].
    2. Payment: The total agreed-upon value is [Total Value]. Payments will be released via escrow upon milestone approval.
    3. Materials: Unless otherwise stated, materials are [included/not included].
    4. Timeline: Work will commence on [Start Date] and be completed by [Deadline].
    5. Cleanup: The Provider will maintain a tidy workspace and remove all debris upon completion.`,
    recommendedMilestones: ['Demolition & Preparation', 'Main Construction/Installation', 'Final Walkthrough & Punch list']
  },
  {
    id: 'freelance-design',
    title: 'Creative Design & Branding',
    category: 'Creative',
    description: 'Agreement for logos, web design, or brand identity work.',
    content: `This agreement is made between [Provider Name] and [Client Name].
    
    1. Creative Scope: The Provider will deliver [Number] initial concepts and [Number] rounds of revisions.
    2. Deliverables: Final files will be provided in [Format, e.g., AI, SVG, PNG].
    3. Copyright: Ownership of final designs transfers to the Client upon full payment release from escrow.
    4. Timeline: First drafts due in [Number] days.`,
    recommendedMilestones: ['Initial Concept Discovery', 'First Draft Review', 'Final Asset Delivery']
  },
  {
    id: 'handyman-service',
    title: 'Handyman/Quick Repair',
    category: 'Home Services',
    description: 'Simplified agreement for short-term fixes and maintenance.',
    content: `1. Service: [Service Description].
    2. Rate: [Hourly/Flat] rate of [Value].
    3. Guarantees: Provider guarantees work for [Number] days following completion.
    4. Payment: Total amount to be held in escrow and released immediately upon job satisfaction.`,
    recommendedMilestones: ['Job Completion & Demonstration']
  },
  {
    id: 'commercial-transport',
    title: 'Professional Hauling/Transport',
    category: 'Logistics',
    description: 'Agreement for moving goods, equipment, or materials.',
    content: `1. Cargo: [Item Description].
    2. Route: Pickup at [Origin] and delivery at [Destination].
    3. Insurance: Provider confirms valid commercial insurance and CDL licensing.
    4. Liability: Provider assumes responsibility for cargo until signed delivery receipt.`,
    recommendedMilestones: ['Cargo Loaded & Inspected', 'Successful Delivery & Unloading']
  }
];
