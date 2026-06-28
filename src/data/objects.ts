import type { SpaceObject, SpaceObjectType } from "@/types/space";

export const objectTypes: SpaceObjectType[] = [
  "Planet",
  "Star",
  "Galaxy",
  "Nebula",
  "Moon",
  "Black Hole",
  "Exoplanet"
];

export const spaceObjects: SpaceObject[] = [
  {
    id: "obj-mercury",
    slug: "mercury",
    name: "Mercury",
    type: "Planet",
    shortDescription: "The smallest planet and the closest world to the Sun.",
    description:
      "Mercury is a cratered, airless rocky planet that races around the Sun in only 88 Earth days. Its surface preserves a long record of impacts and extreme temperature swings.",
    distanceFromEarth: "77 million km on average",
    diameter: "4,879 km",
    mass: "0.055 Earth masses",
    temperature: "100-700 K",
    discoveryYear: "Known since antiquity",
    constellation: "Not applicable",
    color: "#9ca3af",
    whyItMatters:
      "Mercury helps scientists study how rocky planets form close to stars and how solar radiation changes exposed surfaces.",
    quickFacts: [
      "Shortest year of any planet in the Solar System.",
      "Has almost no atmosphere.",
      "Contains water ice in permanently shadowed polar craters."
    ],
    metrics: {
      distanceLy: 0.0000081,
      diameterKm: 4879,
      massEarth: 0.055,
      temperatureK: 440
    }
  },
  {
    id: "obj-venus",
    slug: "venus",
    name: "Venus",
    type: "Planet",
    shortDescription: "A cloud-wrapped rocky planet with a runaway greenhouse climate.",
    description:
      "Venus is similar to Earth in size but dramatically different in environment. Dense carbon dioxide clouds trap heat, making its surface hotter than Mercury.",
    distanceFromEarth: "41 million km at closest approach",
    diameter: "12,104 km",
    mass: "0.815 Earth masses",
    temperature: "About 737 K",
    discoveryYear: "Known since antiquity",
    constellation: "Not applicable",
    color: "#f59e0b",
    whyItMatters:
      "Venus is a natural laboratory for climate physics, atmospheric chemistry, and the limits of planetary habitability.",
    quickFacts: [
      "Rotates slowly and in the opposite direction from most planets.",
      "Surface pressure is about 92 times Earth's.",
      "Brightest planet in Earth's night sky."
    ],
    metrics: {
      distanceLy: 0.0000043,
      diameterKm: 12104,
      massEarth: 0.815,
      temperatureK: 737
    }
  },
  {
    id: "obj-earth",
    slug: "earth",
    name: "Earth",
    type: "Planet",
    shortDescription: "Our ocean world and the only known home of life.",
    description:
      "Earth is a dynamic rocky planet with liquid water, plate tectonics, a protective magnetic field, and a biosphere that has transformed its atmosphere.",
    distanceFromEarth: "0 km",
    diameter: "12,742 km",
    mass: "1 Earth mass",
    temperature: "About 288 K average",
    discoveryYear: "Home world",
    constellation: "Not applicable",
    color: "#22d3ee",
    whyItMatters:
      "Earth is the reference point for every search for life and every measurement of planetary habitability.",
    quickFacts: [
      "About 71% of the surface is covered by water.",
      "Has one large natural satellite: the Moon.",
      "The atmosphere is mostly nitrogen and oxygen."
    ],
    metrics: {
      distanceLy: 0,
      diameterKm: 12742,
      massEarth: 1,
      temperatureK: 288
    }
  },
  {
    id: "obj-mars",
    slug: "mars",
    name: "Mars",
    type: "Planet",
    shortDescription: "The red planet, marked by volcanoes, canyons, and ancient water traces.",
    description:
      "Mars is a cold desert world with polar caps, dust storms, dry river valleys, and minerals that record a wetter ancient past.",
    distanceFromEarth: "78 million km on average",
    diameter: "6,779 km",
    mass: "0.107 Earth masses",
    temperature: "About 210 K average",
    discoveryYear: "Known since antiquity",
    constellation: "Not applicable",
    color: "#ef4444",
    whyItMatters:
      "Mars is one of the best places to investigate whether life ever emerged beyond Earth.",
    quickFacts: [
      "Olympus Mons is the largest volcano in the Solar System.",
      "Valles Marineris is a canyon system thousands of kilometers long.",
      "Robotic missions have found evidence of ancient water."
    ],
    metrics: {
      distanceLy: 0.0000082,
      diameterKm: 6779,
      massEarth: 0.107,
      temperatureK: 210
    }
  },
  {
    id: "obj-jupiter",
    slug: "jupiter",
    name: "Jupiter",
    type: "Planet",
    shortDescription: "The largest planet, a gas giant with a stormy atmosphere.",
    description:
      "Jupiter dominates the outer Solar System with immense gravity, colorful cloud bands, and the Great Red Spot, a storm larger than Earth.",
    distanceFromEarth: "628 million km on average",
    diameter: "139,820 km",
    mass: "317.8 Earth masses",
    temperature: "About 165 K cloud tops",
    discoveryYear: "Known since antiquity",
    constellation: "Not applicable",
    color: "#f97316",
    whyItMatters:
      "Jupiter shaped the architecture of the Solar System and protects, disturbs, and captures small bodies with its gravity.",
    quickFacts: [
      "Has dozens of moons, including the four Galilean moons.",
      "The Great Red Spot has persisted for centuries.",
      "It is more massive than all other planets combined."
    ],
    metrics: {
      distanceLy: 0.000066,
      diameterKm: 139820,
      massEarth: 317.8,
      temperatureK: 165
    }
  },
  {
    id: "obj-saturn",
    slug: "saturn",
    name: "Saturn",
    type: "Planet",
    shortDescription: "A ringed gas giant with icy moons and complex weather.",
    description:
      "Saturn is famous for its bright ring system, made mostly of water ice. Its moons include Titan, a world with lakes and a dense atmosphere.",
    distanceFromEarth: "1.28 billion km on average",
    diameter: "116,460 km",
    mass: "95.2 Earth masses",
    temperature: "About 134 K cloud tops",
    discoveryYear: "Known since antiquity",
    constellation: "Not applicable",
    color: "#facc15",
    whyItMatters:
      "Saturn's rings and moons reveal how disks, moons, atmospheres, and icy worlds evolve.",
    quickFacts: [
      "Least dense planet in the Solar System.",
      "Its rings span hundreds of thousands of kilometers.",
      "Cassini studied Saturn from 2004 to 2017."
    ],
    metrics: {
      distanceLy: 0.000135,
      diameterKm: 116460,
      massEarth: 95.2,
      temperatureK: 134
    }
  },
  {
    id: "obj-uranus",
    slug: "uranus",
    name: "Uranus",
    type: "Planet",
    shortDescription: "An ice giant tipped dramatically on its side.",
    description:
      "Uranus has a blue-green atmosphere rich in methane and an axial tilt of about 98 degrees, giving it extreme seasonal behavior.",
    distanceFromEarth: "2.72 billion km on average",
    diameter: "50,724 km",
    mass: "14.5 Earth masses",
    temperature: "About 76 K cloud tops",
    discoveryYear: "1781",
    constellation: "Not applicable",
    color: "#67e8f9",
    whyItMatters:
      "Uranus is essential for understanding ice giants, a class of planet common in exoplanet discoveries.",
    quickFacts: [
      "Discovered by William Herschel.",
      "Has faint rings and many moons.",
      "Its magnetic field is strongly tilted from its rotation axis."
    ],
    metrics: {
      distanceLy: 0.000287,
      diameterKm: 50724,
      massEarth: 14.5,
      temperatureK: 76
    }
  },
  {
    id: "obj-neptune",
    slug: "neptune",
    name: "Neptune",
    type: "Planet",
    shortDescription: "A distant ice giant with supersonic winds.",
    description:
      "Neptune is the outermost known planet, a cold blue world with powerful storms and winds that can exceed the speed of sound.",
    distanceFromEarth: "4.35 billion km on average",
    diameter: "49,244 km",
    mass: "17.1 Earth masses",
    temperature: "About 72 K cloud tops",
    discoveryYear: "1846",
    constellation: "Not applicable",
    color: "#2563eb",
    whyItMatters:
      "Neptune tests models of planetary migration, atmospheric dynamics, and the formation of distant giant planets.",
    quickFacts: [
      "Discovered through mathematical prediction.",
      "Its largest moon, Triton, likely came from the Kuiper Belt.",
      "Takes about 165 Earth years to orbit the Sun."
    ],
    metrics: {
      distanceLy: 0.00046,
      diameterKm: 49244,
      massEarth: 17.1,
      temperatureK: 72
    }
  },
  {
    id: "obj-moon",
    slug: "moon",
    name: "Moon",
    type: "Moon",
    shortDescription: "Earth's natural satellite and the brightest object in the night sky.",
    description:
      "The Moon records the impact history of the inner Solar System and drives Earth's tides. It is the only world beyond Earth visited by humans.",
    distanceFromEarth: "384,400 km on average",
    diameter: "3,474 km",
    mass: "0.0123 Earth masses",
    temperature: "About 100-390 K",
    discoveryYear: "Known since antiquity",
    constellation: "Not applicable",
    color: "#e5e7eb",
    whyItMatters:
      "The Moon anchors lunar science, human exploration, and the story of Earth's early history.",
    quickFacts: [
      "Always shows nearly the same face to Earth.",
      "Apollo astronauts landed there between 1969 and 1972.",
      "Contains ice in some permanently shadowed regions."
    ],
    metrics: {
      distanceLy: 0.0000000406,
      diameterKm: 3474,
      massEarth: 0.0123,
      temperatureK: 220
    }
  },
  {
    id: "obj-sun",
    slug: "sun",
    name: "Sun",
    type: "Star",
    shortDescription: "The G-type star that powers Earth's climate and biosphere.",
    description:
      "The Sun is a middle-aged main-sequence star that converts hydrogen into helium in its core. Its light and solar wind define the environment of the Solar System.",
    distanceFromEarth: "149.6 million km",
    diameter: "1.39 million km",
    mass: "333,000 Earth masses",
    temperature: "5,778 K surface",
    discoveryYear: "Known since antiquity",
    constellation: "Not applicable",
    color: "#fde047",
    whyItMatters:
      "The Sun is the benchmark for stellar physics and the source of nearly all energy used by life on Earth.",
    quickFacts: [
      "About 4.6 billion years old.",
      "Contains more than 99.8% of Solar System mass.",
      "Solar activity can affect satellites and power grids."
    ],
    metrics: {
      distanceLy: 0.0000158,
      diameterKm: 1390000,
      massEarth: 333000,
      temperatureK: 5778
    }
  },
  {
    id: "obj-sirius",
    slug: "sirius",
    name: "Sirius",
    type: "Star",
    shortDescription: "The brightest star in Earth's night sky.",
    description:
      "Sirius is a nearby binary star system made of a bright main-sequence star and a faint white dwarf companion.",
    distanceFromEarth: "8.6 light-years",
    diameter: "About 2.4 million km",
    mass: "About 2.1 solar masses",
    temperature: "About 9,940 K",
    discoveryYear: "Known since antiquity",
    constellation: "Canis Major",
    color: "#bfdbfe",
    whyItMatters:
      "Sirius is a key nearby system for studying stellar evolution and white dwarf companions.",
    quickFacts: [
      "Often called the Dog Star.",
      "Its companion Sirius B is a white dwarf.",
      "It appears bright because it is both luminous and close."
    ],
    metrics: {
      distanceLy: 8.6,
      diameterKm: 2400000,
      massEarth: 699300,
      temperatureK: 9940
    }
  },
  {
    id: "obj-betelgeuse",
    slug: "betelgeuse",
    name: "Betelgeuse",
    type: "Star",
    shortDescription: "A red supergiant nearing the late stages of stellar life.",
    description:
      "Betelgeuse is an enormous variable star whose outer layers pulse and shed material. It will eventually end its life as a supernova on astronomical timescales.",
    distanceFromEarth: "About 550 light-years",
    diameter: "About 1.2 billion km",
    mass: "About 16.5 solar masses",
    temperature: "About 3,500 K",
    discoveryYear: "Known since antiquity",
    constellation: "Orion",
    color: "#fb7185",
    whyItMatters:
      "Betelgeuse gives astronomers a nearby view of massive-star aging, mass loss, and pre-supernova behavior.",
    quickFacts: [
      "Forms one shoulder of Orion.",
      "Its brightness varies over time.",
      "Large enough that it would extend beyond Mars if placed at the Sun."
    ],
    metrics: {
      distanceLy: 550,
      diameterKm: 1200000000,
      massEarth: 5494500,
      temperatureK: 3500
    }
  },
  {
    id: "obj-polaris",
    slug: "polaris",
    name: "Polaris",
    type: "Star",
    shortDescription: "The North Star, located close to Earth's north celestial pole.",
    description:
      "Polaris is a multiple-star system and a Cepheid variable. Its apparent position makes it a famous navigation reference in the northern hemisphere.",
    distanceFromEarth: "About 447 light-years",
    diameter: "About 52 million km",
    mass: "About 5.4 solar masses",
    temperature: "About 6,000 K",
    discoveryYear: "Known since antiquity",
    constellation: "Ursa Minor",
    color: "#dbeafe",
    whyItMatters:
      "Polaris connects cultural navigation history with the astrophysics of variable stars.",
    quickFacts: [
      "Not exactly at the celestial pole, but very close.",
      "A useful guide for finding north.",
      "Its variability helps calibrate cosmic distances."
    ],
    metrics: {
      distanceLy: 447,
      diameterKm: 52000000,
      massEarth: 1798200,
      temperatureK: 6000
    }
  },
  {
    id: "obj-proxima-centauri",
    slug: "proxima-centauri",
    name: "Proxima Centauri",
    type: "Star",
    shortDescription: "The nearest known star to the Sun.",
    description:
      "Proxima Centauri is a small red dwarf and part of the Alpha Centauri system. It hosts at least one confirmed planet in a close orbit.",
    distanceFromEarth: "4.24 light-years",
    diameter: "About 200,000 km",
    mass: "0.122 solar masses",
    temperature: "About 3,042 K",
    discoveryYear: "1915",
    constellation: "Centaurus",
    color: "#fca5a5",
    whyItMatters:
      "As the closest stellar neighbor, Proxima Centauri is central to exoplanet studies and future interstellar mission concepts.",
    quickFacts: [
      "A flare star with strong magnetic activity.",
      "Much smaller and cooler than the Sun.",
      "Hosts Proxima Centauri b."
    ],
    metrics: {
      distanceLy: 4.24,
      diameterKm: 200000,
      massEarth: 40626,
      temperatureK: 3042
    }
  },
  {
    id: "obj-milky-way",
    slug: "milky-way",
    name: "Milky Way",
    type: "Galaxy",
    shortDescription: "Our barred spiral galaxy, home to the Solar System.",
    description:
      "The Milky Way contains hundreds of billions of stars, dark matter, gas, dust, and a central supermassive black hole. We see its disk as a pale band across dark skies.",
    distanceFromEarth: "We are inside it",
    diameter: "About 100,000 light-years",
    mass: "About 1.5 trillion solar masses",
    temperature: "Varies by region",
    discoveryYear: "Recognized as a galaxy in the 20th century",
    constellation: "Visible across many constellations",
    color: "#a78bfa",
    whyItMatters:
      "The Milky Way is the only large galaxy we can study from within, giving detailed insight into galactic structure.",
    quickFacts: [
      "A barred spiral galaxy.",
      "Contains the Solar System in the Orion Arm region.",
      "Its center lies toward Sagittarius."
    ],
    metrics: {
      distanceLy: 0,
      diameterKm: 9.461e17,
      massEarth: 4.995e17
    }
  },
  {
    id: "obj-andromeda-galaxy",
    slug: "andromeda-galaxy",
    name: "Andromeda Galaxy",
    type: "Galaxy",
    shortDescription: "The nearest major spiral galaxy to the Milky Way.",
    description:
      "Andromeda is a vast spiral galaxy moving toward the Milky Way. The two galaxies are expected to merge billions of years from now.",
    distanceFromEarth: "About 2.5 million light-years",
    diameter: "About 220,000 light-years",
    mass: "About 1 trillion solar masses",
    temperature: "Varies by region",
    discoveryYear: "Known since antiquity",
    constellation: "Andromeda",
    color: "#818cf8",
    whyItMatters:
      "Andromeda is a nearby laboratory for studying spiral galaxies and the long-term future of the Local Group.",
    quickFacts: [
      "Also cataloged as M31.",
      "Can be seen with the naked eye under dark skies.",
      "Contains roughly a trillion stars."
    ],
    metrics: {
      distanceLy: 2500000,
      diameterKm: 2.081e18,
      massEarth: 3.33e17
    }
  },
  {
    id: "obj-triangulum-galaxy",
    slug: "triangulum-galaxy",
    name: "Triangulum Galaxy",
    type: "Galaxy",
    shortDescription: "A graceful spiral galaxy in the Local Group.",
    description:
      "Triangulum, also known as M33, is smaller than the Milky Way and Andromeda but rich in star-forming regions.",
    distanceFromEarth: "About 2.73 million light-years",
    diameter: "About 60,000 light-years",
    mass: "About 50 billion solar masses",
    temperature: "Varies by region",
    discoveryYear: "Before 1654",
    constellation: "Triangulum",
    color: "#60a5fa",
    whyItMatters:
      "Triangulum helps astronomers compare Local Group galaxies of different sizes and star formation rates.",
    quickFacts: [
      "Also cataloged as M33.",
      "May be gravitationally bound to Andromeda.",
      "Contains the bright star-forming region NGC 604."
    ],
    metrics: {
      distanceLy: 2730000,
      diameterKm: 5.677e17,
      massEarth: 1.665e16
    }
  },
  {
    id: "obj-orion-nebula",
    slug: "orion-nebula",
    name: "Orion Nebula",
    type: "Nebula",
    shortDescription: "A nearby stellar nursery visible in Orion's sword.",
    description:
      "The Orion Nebula is an enormous cloud of gas and dust where new stars are forming. Its bright core can be seen with binoculars or even the naked eye under good skies.",
    distanceFromEarth: "About 1,344 light-years",
    diameter: "About 24 light-years",
    mass: "About 2,000 solar masses",
    temperature: "About 10,000 K ionized gas",
    discoveryYear: "1610",
    constellation: "Orion",
    color: "#f0abfc",
    whyItMatters:
      "The Orion Nebula is one of the best nearby places to study how stars and planetary systems are born.",
    quickFacts: [
      "Also cataloged as M42.",
      "Contains the young Trapezium Cluster.",
      "Visible as a fuzzy patch in Orion."
    ],
    metrics: {
      distanceLy: 1344,
      diameterKm: 2.271e14,
      massEarth: 666000000,
      temperatureK: 10000
    }
  },
  {
    id: "obj-crab-nebula",
    slug: "crab-nebula",
    name: "Crab Nebula",
    type: "Nebula",
    shortDescription: "A supernova remnant powered by a spinning neutron star.",
    description:
      "The Crab Nebula is the expanding debris from a supernova observed in 1054. At its center, a pulsar energizes the surrounding gas.",
    distanceFromEarth: "About 6,500 light-years",
    diameter: "About 11 light-years",
    mass: "About 4.6 solar masses",
    temperature: "About 10,000 K filaments",
    discoveryYear: "1054 supernova observed; nebula cataloged in 1731",
    constellation: "Taurus",
    color: "#fb923c",
    whyItMatters:
      "The Crab Nebula links historical sky records to modern high-energy astrophysics.",
    quickFacts: [
      "Also cataloged as M1.",
      "The central pulsar spins about 30 times per second.",
      "It emits radiation across the electromagnetic spectrum."
    ],
    metrics: {
      distanceLy: 6500,
      diameterKm: 1.041e14,
      massEarth: 1531800,
      temperatureK: 10000
    }
  },
  {
    id: "obj-eagle-nebula",
    slug: "eagle-nebula",
    name: "Eagle Nebula",
    type: "Nebula",
    shortDescription: "A star-forming region famous for the Pillars of Creation.",
    description:
      "The Eagle Nebula is a bright emission nebula where radiation from young stars sculpts towering columns of gas and dust.",
    distanceFromEarth: "About 7,000 light-years",
    diameter: "About 70 light-years",
    mass: "About 12,000 solar masses",
    temperature: "About 10,000 K ionized gas",
    discoveryYear: "1745",
    constellation: "Serpens",
    color: "#34d399",
    whyItMatters:
      "The Eagle Nebula shows how newborn stars shape their birth clouds and trigger further star formation.",
    quickFacts: [
      "Also cataloged as M16.",
      "Contains the Pillars of Creation.",
      "Its gas glows under ultraviolet light from young stars."
    ],
    metrics: {
      distanceLy: 7000,
      diameterKm: 6.623e14,
      massEarth: 3996000000,
      temperatureK: 10000
    }
  },
  {
    id: "obj-sagittarius-a",
    slug: "sagittarius-a",
    name: "Sagittarius A*",
    type: "Black Hole",
    shortDescription: "The supermassive black hole at the center of the Milky Way.",
    description:
      "Sagittarius A* is a compact radio source and supermassive black hole whose gravity shapes stellar orbits in the galactic center.",
    distanceFromEarth: "About 26,700 light-years",
    diameter: "Event horizon about 24 million km",
    mass: "About 4.3 million solar masses",
    temperature: "Extremely cold by Hawking temperature; hot accretion gas nearby",
    discoveryYear: "Radio source discovered in 1974",
    constellation: "Sagittarius",
    color: "#c084fc",
    whyItMatters:
      "Sagittarius A* is the nearest supermassive black hole and a key test for gravity in extreme environments.",
    quickFacts: [
      "Its image was released by the Event Horizon Telescope collaboration.",
      "Nearby stars orbit it at tremendous speeds.",
      "It is quiet compared with many active galactic nuclei."
    ],
    metrics: {
      distanceLy: 26700,
      diameterKm: 24000000,
      massEarth: 1431900000000
    }
  },
  {
    id: "obj-ton-618",
    slug: "ton-618",
    name: "TON 618",
    type: "Black Hole",
    shortDescription: "An ultramassive black hole powering an extremely luminous quasar.",
    description:
      "TON 618 is a distant quasar whose central black hole is among the most massive candidates known. Its light left when the universe was much younger.",
    distanceFromEarth: "About 10.4 billion light-years",
    diameter: "Event horizon roughly 390 billion km",
    mass: "About 66 billion solar masses",
    temperature: "Hot quasar environment; black hole temperature near absolute zero",
    discoveryYear: "1957",
    constellation: "Canes Venatici",
    color: "#a855f7",
    whyItMatters:
      "TON 618 challenges models of how black holes grew so massive in the early universe.",
    quickFacts: [
      "One of the most massive black hole candidates.",
      "Observed as a quasar, not directly as a dark disk.",
      "Its accretion environment is extraordinarily bright."
    ],
    metrics: {
      distanceLy: 10400000000,
      diameterKm: 390000000000,
      massEarth: 21978000000000000
    }
  },
  {
    id: "obj-proxima-centauri-b",
    slug: "proxima-centauri-b",
    name: "Proxima Centauri b",
    type: "Exoplanet",
    shortDescription: "A nearby Earth-mass exoplanet orbiting Proxima Centauri.",
    description:
      "Proxima Centauri b orbits within the conservative habitable-zone distance of its red dwarf star, though stellar flares make its environment challenging.",
    distanceFromEarth: "4.24 light-years",
    diameter: "Unknown; likely Earth-sized",
    mass: "At least 1.07 Earth masses",
    temperature: "Equilibrium temperature about 234 K",
    discoveryYear: "2016",
    constellation: "Centaurus",
    color: "#38bdf8",
    whyItMatters:
      "It is one of the closest known exoplanets and a prime target for future atmospheric and habitability studies.",
    quickFacts: [
      "Orbits Proxima Centauri in about 11.2 days.",
      "Receives much less visible light than Earth.",
      "May be tidally locked."
    ],
    metrics: {
      distanceLy: 4.24,
      massEarth: 1.07,
      temperatureK: 234
    }
  },
  {
    id: "obj-kepler-452b",
    slug: "kepler-452b",
    name: "Kepler-452b",
    type: "Exoplanet",
    shortDescription: "A super-Earth candidate orbiting in a Sun-like star's habitable zone.",
    description:
      "Kepler-452b is an exoplanet candidate larger than Earth, orbiting a star similar to the Sun. Its exact nature remains uncertain without a measured mass.",
    distanceFromEarth: "About 1,800 light-years",
    diameter: "About 1.6 Earth diameters",
    mass: "Unknown",
    temperature: "Estimated Earth-like stellar irradiation",
    discoveryYear: "2015",
    constellation: "Cygnus",
    color: "#2dd4bf",
    whyItMatters:
      "Kepler-452b is a compelling example of how planet searches identify Earth-like environments around Sun-like stars.",
    quickFacts: [
      "Found with NASA's Kepler space telescope.",
      "Its year is about 385 Earth days.",
      "Its composition is not yet confirmed."
    ],
    metrics: {
      distanceLy: 1800,
      diameterKm: 20387
    }
  },
  {
    id: "obj-europa",
    slug: "europa",
    name: "Europa",
    type: "Moon",
    shortDescription: "An icy moon of Jupiter with a likely subsurface ocean.",
    description:
      "Europa's cracked ice shell may hide a global ocean warmed by tidal flexing. That makes it one of the most important astrobiology targets in the Solar System.",
    distanceFromEarth: "About 628 million km on average",
    diameter: "3,122 km",
    mass: "0.008 Earth masses",
    temperature: "About 50-125 K",
    discoveryYear: "1610",
    constellation: "Not applicable",
    color: "#93c5fd",
    whyItMatters:
      "Europa may contain liquid water, chemistry, and energy sources needed for life beneath its ice.",
    quickFacts: [
      "Discovered by Galileo Galilei.",
      "Has a very smooth icy surface.",
      "Target of NASA's Europa Clipper mission."
    ],
    metrics: {
      distanceLy: 0.000066,
      diameterKm: 3122,
      massEarth: 0.008,
      temperatureK: 102
    }
  },
  {
    id: "obj-titan",
    slug: "titan",
    name: "Titan",
    type: "Moon",
    shortDescription: "Saturn's largest moon, with a dense atmosphere and methane lakes.",
    description:
      "Titan is a complex organic world where methane and ethane cycle through clouds, rain, rivers, and lakes. Beneath its crust may lie a water-rich ocean.",
    distanceFromEarth: "About 1.28 billion km on average",
    diameter: "5,150 km",
    mass: "0.0225 Earth masses",
    temperature: "About 94 K",
    discoveryYear: "1655",
    constellation: "Not applicable",
    color: "#fbbf24",
    whyItMatters:
      "Titan provides a rare chance to study prebiotic chemistry and weather on a world beyond Earth.",
    quickFacts: [
      "Larger than Mercury.",
      "Only moon with a dense atmosphere.",
      "NASA's Dragonfly mission is planned to explore it."
    ],
    metrics: {
      distanceLy: 0.000135,
      diameterKm: 5150,
      massEarth: 0.0225,
      temperatureK: 94
    }
  }
];

export const featuredObjects = spaceObjects.filter((object) =>
  ["earth", "sagittarius-a", "orion-nebula", "andromeda-galaxy", "proxima-centauri-b", "titan"].includes(
    object.slug
  )
);

export function getObjectBySlug(slug: string) {
  return spaceObjects.find((object) => object.slug === slug);
}
