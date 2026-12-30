export const solutions = [
  {
    slug: 'waterproofing',
    name: 'Waterproofing',
    tagline: 'Stop leakage at the source, not the symptom.',
    intro:
      'Retaining wall, roof, basement, bathroom, and tank waterproofing using APP membrane, cementitious coats, and epoxy systems, chosen for your structure’s actual failure point rather than a one-size-fits-all coating.',
    subTypes: ['Retaining Wall', 'Roof', 'Basement', 'Bathroom', 'Tank'],
    approach: [
      { step: 1, title: 'Consult', description: 'Site visit to identify the source and extent of water ingress.' },
      { step: 2, title: 'Supply', description: 'A genuine system selected for the specific substrate and exposure.' },
      { step: 3, title: 'Apply', description: 'A trained application crew installs the system to manufacturer specification.' },
    ],
    isPhase1: true,
  },
  {
    slug: 'concrete-repair',
    name: 'Concrete Repair',
    tagline: 'Restore structural integrity, not just appearance.',
    intro:
      'Crack injection, honeycomb repair, brick bat coba, and structural strengthening using manufacturer-specified repair mortars and grouts.',
    subTypes: ['Crack Repair', 'Honeycomb Repair', 'Brick Bat Coba', 'Structural Repair'],
    approach: [
      { step: 1, title: 'Consult', description: 'Structural assessment of the damage and its cause.' },
      { step: 2, title: 'Supply', description: 'Repair mortar, grout, or injection system matched to the defect.' },
      { step: 3, title: 'Apply', description: 'Surface preparation, treatment, and finishing to restore integrity.' },
    ],
    isPhase1: true,
  },
  {
    slug: 'grouting',
    name: 'Grouting',
    tagline: 'Fill the gap, restore the load path.',
    intro:
      'Non-shrink, epoxy, and cementitious grouting for baseplates, anchors, and structural gaps, selected to transfer load, not just fill space.',
    subTypes: ['Non-Shrink Grouting', 'Anchor Grouting', 'Epoxy Grouting'],
    approach: [
      { step: 1, title: 'Consult', description: 'Assess the gap, load path, and clearance the grout needs to handle.' },
      { step: 2, title: 'Supply', description: 'Non-shrink, epoxy, or cementitious grout matched to the load and flow requirement.' },
      { step: 3, title: 'Apply', description: 'Mixed and placed to the manufacturer’s flow, thickness, and cure specification.' },
    ],
    isPhase1: true,
  },
  {
    slug: 'sealants',
    name: 'Sealants',
    tagline: 'Keep joints watertight and flexible.',
    intro:
      'Polysulphide, polyurethane, and silicone joint sealants that accommodate structural movement while keeping water and debris out.',
    subTypes: ['Expansion Joint Sealants', 'Construction Joint Sealants', 'Polysulphide Sealants', 'Polyurethane Sealants'],
    approach: [
      { step: 1, title: 'Consult', description: 'Assess joint type, expected movement, and exposure.' },
      { step: 2, title: 'Supply', description: 'Sealant chemistry selected for movement capability and substrate bond.' },
      { step: 3, title: 'Apply', description: 'Backer rod, primer, and sealant installed to the correct joint profile.' },
    ],
    isPhase1: true,
  },
  {
    slug: 'crack-repair-systems',
    name: 'Crack & Joint Systems',
    tagline: 'Seal the crack, restore the bond.',
    intro:
      'Epoxy and polyurethane injection systems for structural crack repair, plus joint filler systems for construction joints.',
    subTypes: ['Epoxy Injection', 'Polyurethane Injection', 'Joint Fillers'],
    approach: [
      { step: 1, title: 'Consult', description: 'Determine whether the crack is structural (load-bearing) or non-structural.' },
      { step: 2, title: 'Supply', description: 'Injection resin or joint filler matched to crack width and movement.' },
      { step: 3, title: 'Apply', description: 'Injected or filled to full depth, sealed, and finished flush.' },
    ],
    isPhase1: true,
  },
  {
    slug: 'tank-waterproofing',
    name: 'Tank Waterproofing',
    tagline: 'Watertight systems, safe for water storage.',
    intro:
      'Waterproofing for swimming pools and for potable, underground, and overhead water tanks, using coatings and membranes suited to constant water contact.',
    subTypes: ['Swimming Pool', 'Potable Water Tanks', 'Underground Tanks', 'Overhead Tanks'],
    approach: [
      { step: 1, title: 'Consult', description: 'Identify the tank type and its exposure.' },
      { step: 2, title: 'Supply', description: 'Coating or membrane system suited to constant water contact, including food-grade where required.' },
      { step: 3, title: 'Apply', description: 'Applied and cured before the tank is returned to service.' },
    ],
    isPhase1: true,
  },
];

export function getSolutionBySlug(slug) {
  return solutions.find((s) => s.slug === slug);
}
