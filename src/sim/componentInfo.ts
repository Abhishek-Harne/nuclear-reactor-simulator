export interface ComponentInfo {
  id: string
  title: string
  text: string
}

export const COMPONENT_INFO: Record<string, ComponentInfo> = {
  fuelRod: {
    id: 'fuelRod',
    title: 'Fuel Rod',
    text: 'Think of this like the wood in a campfire. This is where energy starts — uranium atoms inside split apart and release heat.',
  },
  controlRod: {
    id: 'controlRod',
    title: 'Control Rod',
    text: 'Think of this as the brake pedal for the reactor. Pushing it in absorbs neutrons and slows the reaction. Pull it out, and the reaction speeds up.',
  },
  vessel: {
    id: 'vessel',
    title: 'Reactor Vessel',
    text: 'A thick steel container that holds the fuel, control rods, and coolant. It is built to safely contain enormous heat and pressure.',
  },
  steamGenerator: {
    id: 'steamGenerator',
    title: 'Steam Generator',
    text: 'Hot water from the reactor passes through tubes here, boiling a separate loop of water into steam — without ever mixing the two.',
  },
  pipe: {
    id: 'pipe',
    title: 'Steam Pipe',
    text: 'High-pressure steam races through this pipe on its way to the turbine, carrying the reactor\'s heat energy with it.',
  },
  turbine: {
    id: 'turbine',
    title: 'Steam Turbine',
    text: 'Like a giant fan being pushed by steam. Steam rushes past angled blades and spins the whole wheel at high speed.',
  },
  generator: {
    id: 'generator',
    title: 'Generator',
    text: 'Like a bicycle dynamo, but much larger. The spinning turbine turns a magnet inside coils of wire, generating electric current.',
  },
  transmission: {
    id: 'transmission',
    title: 'Transmission Lines',
    text: 'Electricity is stepped up to very high voltage so it can travel long distances efficiently, then stepped back down before reaching homes.',
  },
  house: {
    id: 'house',
    title: 'The Home',
    text: 'After traveling possibly hundreds of miles, the electricity finally reaches your house, lighting bulbs and powering everything you plug in.',
  },
  coolant: {
    id: 'coolant',
    title: 'Coolant Water',
    text: 'Water circulates around the fuel rods, absorbing their heat and carrying it away — keeping the fuel from overheating while transporting energy onward.',
  },
}
