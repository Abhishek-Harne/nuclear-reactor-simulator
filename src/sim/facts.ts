export interface Fact {
  id: string
  category: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'
  title: string
  text: string
}

export const FACTS: Fact[] = [
  {
    id: 'fission-basics',
    category: 'Beginner',
    title: 'Why uranium works',
    text: 'Uranium atoms are so heavy and unstable that when a neutron strikes one, it splits apart, releasing energy as heat plus more neutrons — which go on to split more atoms.',
  },
  {
    id: 'chain-reaction',
    category: 'Beginner',
    title: 'What is a chain reaction?',
    text: 'Each split (fission) releases 2-3 new neutrons. If enough of them strike new atoms, the reaction sustains itself automatically — that\'s a chain reaction.',
  },
  {
    id: 'control-rods',
    category: 'Beginner',
    title: 'Why control rods exist',
    text: 'Control rods are made of materials like boron that absorb neutrons. Pushing them in "soaks up" neutrons and slows the reaction. Pulling them out lets the reaction speed up.',
  },
  {
    id: 'steam-turbine',
    category: 'Beginner',
    title: 'Why steam drives turbines',
    text: 'Fast-moving steam carries a lot of energy. When it rushes past the angled blades of a turbine, it pushes them and spins the whole wheel — just like wind spinning a windmill.',
  },
  {
    id: 'generator-basics',
    category: 'Intermediate',
    title: 'How a generator makes electricity',
    text: 'Inside the generator, the spinning turbine turns a magnet inside coils of wire. A moving magnetic field pushes electrons through the wire, creating an electric current.',
  },
  {
    id: 'water-coolant',
    category: 'Intermediate',
    title: 'Why water is the coolant',
    text: 'Water absorbs huge amounts of heat without a huge temperature change, and it is cheap and abundant. It carries heat away from the radioactive fuel and into the steam system.',
  },
  {
    id: 'moderator',
    category: 'Intermediate',
    title: 'What is a moderator?',
    text: 'Neutrons released by fission move too fast to easily split more uranium. A moderator (often water or graphite) slows them down so they are more likely to cause another fission.',
  },
  {
    id: 'enrichment',
    category: 'Intermediate',
    title: 'What does "enriched" uranium mean?',
    text: 'Natural uranium is mostly U-238, which barely fissions. Enrichment increases the share of fissile U-235 so the fuel can sustain a chain reaction.',
  },
  {
    id: 'void-coefficient',
    category: 'Advanced',
    title: 'The danger of a positive void coefficient',
    text: 'In some reactor designs, if water turns to steam (a "void"), it can actually increase reactivity instead of decreasing it. This unstable feedback loop was a key factor at Chernobyl.',
  },
  {
    id: 'decay-heat',
    category: 'Advanced',
    title: 'Why reactors stay hot after shutdown',
    text: 'Even after the chain reaction stops, leftover radioactive fission products keep decaying and releasing "decay heat" for days. This is why cooling must continue after a SCRAM — it is what failed at Fukushima.',
  },
  {
    id: 'scram',
    category: 'Advanced',
    title: 'What does SCRAM mean?',
    text: 'SCRAM is the emergency shutdown of a reactor — all control rods are driven fully in within seconds, absorbing enough neutrons to stop the chain reaction almost immediately.',
  },
  {
    id: 'waste',
    category: 'Advanced',
    title: 'How nuclear waste is handled',
    text: 'Used fuel is first cooled in water pools for years, then often moved into thick steel-and-concrete dry casks for long-term, deeply monitored storage.',
  },
  {
    id: 'chernobyl-vs-fukushima',
    category: 'Expert',
    title: 'Why Chernobyl and Fukushima were different',
    text: 'Chernobyl was a design-flaw and operator-error reactivity accident during a test, with no containment building, releasing radiation directly. Fukushima was a natural-disaster cooling failure inside a containment structure, with damage from hydrogen explosions and prolonged loss of cooling, not a reactivity excursion.',
  },
  {
    id: 'tmi',
    category: 'Expert',
    title: 'What happened at Three Mile Island',
    text: 'A stuck-open relief valve drained cooling water while a misleading indicator told operators the valve was shut. Confusing instrumentation led operators to reduce cooling further, partially uncovering and damaging the core — but the containment building held.',
  },
  {
    id: 'breeding',
    category: 'Expert',
    title: 'How thorium becomes fuel',
    text: 'Thorium-232 absorbs a neutron and decays through several steps into uranium-233, which is fissile. A thorium reactor needs an initial neutron source (often enriched uranium) to "breed" its own fuel as it runs.',
  },
]
