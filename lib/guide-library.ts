import type { Guide } from "@/lib/guides";
import { guideSections } from "@/lib/guide-content";

type GuideEntry = Pick<Guide, "slug" | "title" | "description" | "publishedAt" | "updatedAt" | "category" | "tags" | "sources" | "relatedPaths">;

const entries: GuideEntry[] = [
  {
    slug: "what-is-a-super-earth", publishedAt: "2026-12-19",
    title: "What Is a Super-Earth?",
    description: "Super-Earths are planets larger or more massive than Earth. Learn what the label reveals, how scientists study their interiors, and why it does not promise life.",
    category: "Space Science", tags: ["Super-Earths","Exoplanets","Planet density","Habitability"],
    sources: [
      { label: "NASA: What is a super-Earth?", url: "https://science.nasa.gov/exoplanets/super-earth/" },
      { label: "NASA: Terrestrial planets", url: "https://science.nasa.gov/exoplanets/terrestrial/" },
      { label: "NASA: The big exoplanet questions", url: "https://science.nasa.gov/exoplanets/big-questions/" }
    ],
    relatedPaths: [
      { label: "How Astronomers Find Planets Around Other Stars", href: "/guides/how-we-find-exoplanets" },
      { label: "The Habitable Zone Is Not a Promise of Life", href: "/guides/what-the-habitable-zone-means" },
      { label: "How Do We Study a Distant Planet's Atmosphere?", href: "/guides/how-do-we-study-exoplanet-atmospheres" }
    ]
  },
  {
    slug: "what-is-a-hot-jupiter", publishedAt: "2026-12-19",
    title: "What Is a Hot Jupiter?",
    description: "Hot Jupiters are giant planets in scorching orbits close to their stars. Learn how astronomers find them and why their origins challenge planet formation models.",
    category: "Space Science", tags: ["Hot Jupiters","Gas giants","Planet migration","Exoplanet atmospheres"],
    sources: [
      { label: "NASA: Gas giants and migrating planets", url: "https://science.nasa.gov/exoplanets/gas-giant/" },
      { label: "NASA JPL: Spitzer studies hot Jupiter atmospheres", url: "https://www.jpl.nasa.gov/news/nasas-spitzer-puts-planets-in-a-petri-dish/" },
      { label: "NASA JPL: Jupiter's extended family", url: "https://www.jpl.nasa.gov/news/jupiters-extended-family-a-billion-or-more/" }
    ],
    relatedPaths: [
      { label: "How Astronomers Find Planets Around Other Stars", href: "/guides/how-we-find-exoplanets" },
      { label: "Can You Land on Jupiter?", href: "/guides/can-you-land-on-jupiter" },
      { label: "How Was the Solar System Formed?", href: "/guides/how-was-the-solar-system-formed" }
    ]
  },
  {
    slug: "how-do-solar-sails-work", publishedAt: "2026-12-19",
    title: "How Do Solar Sails Work?",
    description: "Solar sails use the gentle pressure of sunlight to change a spacecraft's orbit. Learn how photons provide thrust and why a large, lightweight sail matters.",
    category: "Missions", tags: ["Solar sails","Photon pressure","Spacecraft propulsion","Composite booms"],
    sources: [
      { label: "NASA Space Place: Solar sailing", url: "https://spaceplace.nasa.gov/review/sailmast/solar_sailing.html" },
      { label: "NASA: Advanced Composite Solar Sail System design", url: "https://www.nasa.gov/general/nasa-next-generation-solar-sail-boom-technology-ready-for-launch/" },
      { label: "NASA: Space Storm Solar Sail Sentinel", url: "https://www.nasa.gov/space-storm-solar-sail-sentinel-s5/" },
      { label: "NASA: Diffractive lightsails and navigation", url: "https://www.nasa.gov/general/diffractive-lightsails/" }
    ],
    relatedPaths: [
      { label: "How Do Spacecraft Steer Without Air?", href: "/guides/how-do-spacecraft-steer-in-space" },
      { label: "How Do Ion Engines Work?", href: "/guides/how-do-ion-engines-work" },
      { label: "What Is the Solar Wind?", href: "/guides/what-is-the-solar-wind" }
    ]
  },
  {
    slug: "how-do-ion-engines-work", publishedAt: "2026-12-19",
    title: "How Do Ion Engines Work?",
    description: "Ion engines use electricity to accelerate charged propellant and slowly reshape a spacecraft's orbit. Learn why their small thrust can make long missions possible.",
    category: "Missions", tags: ["Ion propulsion","Dawn mission","Xenon","Electric propulsion"],
    sources: [
      { label: "NASA Dawn: Ion propulsion", url: "https://science.nasa.gov/mission/dawn/technology/ion-propulsion/" },
      { label: "NASA Dawn: Spacecraft and electrical power", url: "https://science.nasa.gov/mission/dawn/technology/spacecraft/" },
      { label: "NASA Dawn: Frequently asked questions", url: "https://science.nasa.gov/mission/dawn/faq/" }
    ],
    relatedPaths: [
      { label: "How Do Rockets Work in Space Without Air?", href: "/guides/how-do-rockets-work-in-space" },
      { label: "How Do Solar Sails Work?", href: "/guides/how-do-solar-sails-work" },
      { label: "How Do Spacecraft Get Power Far From the Sun?", href: "/guides/how-do-spacecraft-get-power-far-from-sun" }
    ]
  },
  {
    slug: "what-are-the-van-allen-radiation-belts", publishedAt: "2026-12-19",
    title: "What Are the Van Allen Radiation Belts?",
    description: "The Van Allen belts contain energetic particles trapped by Earth's magnetic field. Learn how they were discovered, how storms change them, and why missions care.",
    category: "Space Science", tags: ["Van Allen belts","Magnetosphere","Space radiation","Explorer 1"],
    sources: [
      { label: "NASA: What are the Van Allen belts?", url: "https://science.nasa.gov/biological-physical/stories/van-allen-belts/" },
      { label: "NASA: A short history of Earth's radiation belts", url: "https://www.nasa.gov/history/a-short-history-of-earths-radiation-belts/" },
      { label: "NASA: Temporary radiation belts after the May 2024 storm", url: "https://science.nasa.gov/science-research/heliophysics/nasa-cubesat-finds-new-radiation-belts-after-may-2024-solar-storm/" }
    ],
    relatedPaths: [
      { label: "Why Does Earth Have a Magnetic Field?", href: "/guides/why-does-earth-have-a-magnetic-field" },
      { label: "Auroras and Space Weather", href: "/guides/auroras-and-space-weather" },
      { label: "Earth Orbits and Lagrange Points", href: "/guides/orbits-and-lagrange-points" }
    ]
  },
  {
    slug: "why-does-triton-orbit-neptune-backwards", publishedAt: "2026-12-19",
    title: "Why Does Triton Orbit Neptune Backwards?",
    description: "Triton circles Neptune against the planet's rotation, a clue that it was captured. Explore the evidence and how its unusual arrival may have heated this icy moon.",
    category: "Solar System", tags: ["Triton","Neptune moons","Retrograde orbits","Tidal heating"],
    sources: [
      { label: "NASA: Triton facts", url: "https://science.nasa.gov/neptune/moons/triton/" },
      { label: "Hammond and Collins: Triton's captured youth and tidal heating", url: "https://iopscience.iop.org/article/10.3847/PSJ/ad6744" }
    ],
    relatedPaths: [
      { label: "Uranus and Neptune: What Makes an Ice Giant?", href: "/guides/uranus-and-neptune-ice-giants" },
      { label: "What Is the Kuiper Belt Beyond Neptune?", href: "/guides/what-is-the-kuiper-belt" },
      { label: "How Can Ice Volcanoes Exist?", href: "/guides/how-can-ice-volcanoes-exist" }
    ]
  },
  {
    slug: "what-is-the-local-group", publishedAt: "2026-12-19",
    title: "What Is the Local Group of Galaxies?",
    description: "The Local Group is the Milky Way's family of neighboring galaxies. Meet Andromeda, Triangulum, and the dwarfs, and see how a galaxy group fits into the cosmic web.",
    category: "Deep Space", tags: ["Local Group","Andromeda","Triangulum","Galaxy groups"],
    sources: [
      { label: "NASA: Galaxies and our Milky Way", url: "https://science.nasa.gov/universe/galaxies/" },
      { label: "NASA: Groups, clusters, and large-scale structures", url: "https://science.nasa.gov/universe/galaxies/large-scale-structures/" },
      { label: "NASA Imagine the Universe: The Local Group", url: "https://imagine.gsfc.nasa.gov/features/cosmic/local_group_info.html" }
    ],
    relatedPaths: [
      { label: "Galaxies and the Milky Way", href: "/guides/galaxies-and-our-milky-way" },
      { label: "How to Find the Andromeda Galaxy", href: "/guides/how-to-find-andromeda-galaxy" },
      { label: "What Happens When Two Galaxies Collide?", href: "/guides/what-happens-when-galaxies-collide" }
    ]
  },
  {
    slug: "how-to-find-the-southern-cross", publishedAt: "2026-12-19",
    title: "How to Find the Southern Cross and True South",
    description: "Find Crux, the Southern Cross, using a local star chart and the Pointer stars. Learn how its long axis helps locate the south celestial pole and true south.",
    category: "Skywatching", tags: ["Southern Cross","Crux","South celestial pole","Southern sky"],
    sources: [
      { label: "ESO: The Southern Cross and Coalsack", url: "https://www.eso.org/public/images/yb_southern_cross_cc/" },
      { label: "Te Ara: Navigating by the Southern Cross", url: "https://teara.govt.nz/en/diagram/7486/navigating-by-the-southern-cross" },
      { label: "Astronomical Society of NSW: Observing the southern sky", url: "https://www.asnsw.com/i2ao4" }
    ],
    relatedPaths: [
      { label: "Constellations and Star Charts for Beginners", href: "/guides/constellations-and-star-charts" },
      { label: "Find Polaris and Estimate Your Latitude", href: "/guides/find-polaris-and-true-north" },
      { label: "Altitude and Azimuth", href: "/guides/sky-coordinates-altitude-and-azimuth" }
    ]
  },
  {
    slug: "what-is-a-kilonova", publishedAt: "2026-12-19",
    title: "What Is a Kilonova?",
    description: "A kilonova is the fading glow of radioactive debris from a merger involving a neutron star. Learn how its light reveals heavy elements and complements gravitational waves.",
    category: "Deep Space", tags: ["Kilonovae","Neutron star mergers","Heavy elements","GW170817"],
    sources: [
      { label: "NASA Hubble: Neutron star collision creates a kilonova", url: "https://science.nasa.gov/asset/hubble/neutron-star-collision-creates-kilonova/" },
      { label: "US Department of Energy: Neutron star mergers create heavy elements", url: "https://www.energy.gov/science/henp/articles/neutron-star-mergers-create-heavy-elements" },
      { label: "NASA Webb: Heavy element detected after a star merger", url: "https://science.nasa.gov/missions/webb/nasas-webb-makes-first-detection-of-heavy-element-from-star-merger/" }
    ],
    relatedPaths: [
      { label: "Pulsars and Neutron Stars", href: "/guides/neutron-stars-and-pulsars" },
      { label: "Gravitational Waves: Read a LIGO Chirp", href: "/guides/gravitational-waves-and-ligo" },
      { label: "Where Does Gold Come From in Space?", href: "/guides/where-does-gold-come-from-in-space" },
      { label: "What Is a Gamma-Ray Burst?", href: "/guides/what-is-a-gamma-ray-burst" }
    ]
  },
  {
    slug: "what-is-an-einstein-ring", publishedAt: "2026-12-19",
    title: "What Is an Einstein Ring?",
    description: "An Einstein ring forms when gravity bends a distant galaxy's light around a foreground object. Learn what the alignment reveals about galaxies and hidden mass.",
    category: "Deep Space", tags: ["Einstein rings","Gravitational lensing","Euclid","Dark matter"],
    sources: [
      { label: "NASA Hubble: Gravitational lenses and Einstein rings", url: "https://science.nasa.gov/mission/hubble/science/universe-uncovered/hubbles-gravitational-lenses/" },
      { label: "ESA: Euclid discovers an Einstein ring around NGC 6505", url: "https://www.esa.int/Science_Exploration/Space_Science/Euclid/Euclid_discovers_a_stunning_Einstein_ring" },
      { label: "ESA: Strong gravitational lenses captured by Euclid", url: "https://www.esa.int/media/strong-gravitational-lenses-captured-by-euclid" }
    ],
    relatedPaths: [
      { label: "What Is Gravitational Lensing?", href: "/guides/what-is-gravitational-lensing" },
      { label: "Dark Matter vs. Dark Energy", href: "/guides/dark-matter-vs-dark-energy" },
      { label: "How to Read a Space Image Beyond the Colors", href: "/guides/how-to-read-space-images" }
    ]
  },
  {
    slug: "how-was-the-solar-system-formed", publishedAt: "2026-12-18",
    title: "How Was the Solar System Formed?",
    description: "The solar system formed about 4.6 billion years ago from a collapsing cloud of gas and dust. Learn how a spinning disk built the Sun, planets, and leftovers.",
    category: "Solar System", tags: ["Solar system formation","Solar nebula","Accretion","Planetesimals"],
    sources: [
      { label: "NASA: Solar system facts and formation", url: "https://science.nasa.gov/solar-system/solar-system-facts/" },
      { label: "NASA: Planetary systems", url: "https://science.nasa.gov/universe/stars/planetary-system/" },
      { label: "NASA Astrobiology: How did our solar system form?", url: "https://science.nasa.gov/astrobiology/learning-resources/alp/how-did-our-solar-system-form/" }
    ],
    relatedPaths: [
      { label: "What Is the Asteroid Belt?", href: "/guides/what-is-the-asteroid-belt" },
      { label: "What Is the Kuiper Belt Beyond Neptune?", href: "/guides/what-is-the-kuiper-belt" },
      { label: "How Did the Moon Form?", href: "/guides/how-did-the-moon-form" },
      { label: "How Old Is the Earth?", href: "/guides/how-old-is-the-earth" }
    ]
  },
  {
    slug: "how-old-is-the-earth", publishedAt: "2026-12-18",
    title: "How Old Is the Earth?",
    description: "Earth formed about 4.5 billion years ago. Learn how radioactive dating of meteorites and ancient crystals gives the age and what happened in Earth's early history.",
    category: "Astronomy Basics", tags: ["Age of Earth","Radiometric dating","Meteorites","Early Earth"],
    sources: [
      { label: "NASA: What is the universe and how old is Earth?", url: "https://science.nasa.gov/exoplanets/what-is-the-universe" },
      { label: "NASA: Evolving Earth", url: "https://science.nasa.gov/resource/evolving-earth" },
      { label: "NASA Earth Observatory: Ancient crystals suggest an earlier ocean", url: "https://science.nasa.gov/earth/earth-observatory/ancient-crystals-suggest-earlier-ocean" }
    ],
    relatedPaths: [
      { label: "How Was the Solar System Formed?", href: "/guides/how-was-the-solar-system-formed" },
      { label: "How Did the Moon Form?", href: "/guides/how-did-the-moon-form" },
      { label: "How Old Is the Universe?", href: "/guides/how-old-is-the-universe" },
      { label: "Why Does the Moon Have So Many Craters?", href: "/guides/why-does-the-moon-have-so-many-craters" }
    ]
  },
  {
    slug: "why-does-mars-have-two-moons", publishedAt: "2026-12-18",
    title: "Why Does Mars Have Two Moons?",
    description: "Mars has two small, dark moons, Phobos and Deimos. Learn what they are like, why their origin is still debated, and how a sample-return mission could settle it.",
    category: "Solar System", tags: ["Phobos","Deimos","Mars moons","MMX mission"],
    sources: [
      { label: "NASA: Mars moons facts", url: "https://science.nasa.gov/mars/moons/facts" },
      { label: "NASA: Making Mars' moons, supercomputers offer a disruptive new explanation", url: "https://www.nasa.gov/solar-system/planets/mars/making-mars-moons-supercomputers-offer-disruptive-new-explanation-2" },
      { label: "NASA: Help unlock the mysteries of Mars' moons", url: "https://science.nasa.gov/directorates/smd/planetary-science-division/nasa-to-help-unlock-mysteries-of-mars-moons-in-upcoming-mission" },
      { label: "NASA: Phobos", url: "https://science.nasa.gov/mars/moons/phobos" }
    ],
    relatedPaths: [
      { label: "Mars: Why It Is Red and When Detail Is Visible", href: "/guides/mars-red-color-and-observing" },
      { label: "Why Do Some Asteroids Have Moons?", href: "/guides/why-do-some-asteroids-have-moons" },
      { label: "How Did the Moon Form?", href: "/guides/how-did-the-moon-form" },
      { label: "Asteroid, Comet, Meteor, or Meteorite?", href: "/guides/asteroids-comets-and-meteorites" }
    ]
  },
  {
    slug: "what-is-a-gamma-ray-burst", publishedAt: "2026-12-18",
    title: "What Is a Gamma-Ray Burst?",
    description: "Gamma-ray bursts are brief, intense flashes of the highest-energy light from dying stars or merging compact objects. Learn what causes them and why they matter.",
    category: "Deep Space", tags: ["Gamma-ray bursts","Neutron stars","Black holes","High-energy astronomy"],
    sources: [
      { label: "NASA Hubble: Gamma-ray bursts", url: "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-gamma-ray-bursts/" },
      { label: "NASA SVS: What are gamma-ray bursts?", url: "https://svs.gsfc.nasa.gov/14738" },
      { label: "NASA Imagine the Universe: Gamma-ray bursts", url: "https://imagine.gsfc.nasa.gov/science/objects/bursts1.html" }
    ],
    relatedPaths: [
      { label: "Nova vs. Supernova: What Is the Difference?", href: "/guides/nova-vs-supernova" },
      { label: "Black Holes: What They Are and How We Find Them", href: "/guides/black-holes-explained" },
      { label: "Gravitational Waves: Read a LIGO Chirp", href: "/guides/gravitational-waves-and-ligo" },
      { label: "What Is a Quasar?", href: "/guides/what-is-a-quasar" }
    ]
  },
  {
    slug: "what-is-a-red-dwarf-star", publishedAt: "2026-12-18",
    title: "What Is a Red Dwarf Star?",
    description: "Red dwarfs are the smallest, coolest, and most common main-sequence stars. Learn how they shine for trillions of years and what their flares mean for orbiting planets.",
    category: "Deep Space", tags: ["Red dwarfs","M dwarf stars","Proxima Centauri","Stellar lifetimes"],
    sources: [
      { label: "NASA: Types of stars and red dwarfs", url: "https://science.nasa.gov/universe/stars/types/" },
      { label: "NASA: Stars in an exoplanet world", url: "https://science.nasa.gov/exoplanets/stars/" },
      { label: "NASA Hubble: Superflares from young dwarf stars imperil planets", url: "https://science.nasa.gov/missions/hubble/superflares-from-young-dwarf-stars-imperil-planets/" },
      { label: "NASA Hubble: Proxima Centauri", url: "https://science.nasa.gov/asset/hubble/proxima-centauri/" }
    ],
    relatedPaths: [
      { label: "What Is the Closest Star to Earth?", href: "/guides/closest-star-to-earth" },
      { label: "Could Life Exist on a Tidally Locked Planet?", href: "/guides/can-tidally-locked-planets-support-life" },
      { label: "Why Do Stars Become Red Giants?", href: "/guides/why-do-stars-become-red-giants" },
      { label: "The Habitable Zone Is Not a Promise of Life", href: "/guides/what-the-habitable-zone-means" }
    ]
  },
  {
    slug: "what-is-the-coldest-place-in-the-universe", publishedAt: "2026-12-18",
    title: "What Is the Coldest Place in the Universe?",
    description: "The coldest known natural place is the Boomerang Nebula, about one kelvin above absolute zero. Learn how a dying star makes it colder than deep space.",
    category: "Deep Space", tags: ["Boomerang Nebula","Absolute zero","Cosmic microwave background","Planetary nebula"],
    sources: [
      { label: "NASA JPL: Boomerang Nebula boasts the coolest spot in the universe", url: "https://www.jpl.nasa.gov/news/boomerang-nebula-boasts-the-coolest-spot-in-the-universe" },
      { label: "NASA JPL: Ghostly specter haunts the coldest place in the universe", url: "https://www.jpl.nasa.gov/news/ghostly-specter-haunts-the-coldest-place-in-the-universe" },
      { label: "NASA: A guide to cosmic temperatures", url: "https://science.nasa.gov/svs/a-guide-to-cosmic-temperatures" },
      { label: "NASA Hubble: Boomerang Nebula", url: "https://science.nasa.gov/missions/hubble/boomerang-nebula" }
    ],
    relatedPaths: [
      { label: "Why Is Space Cold If the Sun Is So Hot?", href: "/guides/why-is-space-cold" },
      { label: "Planetary Nebulae: Beautiful Shells, Not Planets", href: "/guides/planetary-nebulae-not-planets" },
      { label: "The Cosmic Microwave Background: Read the Oldest Light", href: "/guides/cosmic-microwave-background" },
      { label: "What Is a Dark Nebula?", href: "/guides/what-is-a-dark-nebula" }
    ]
  },
  {
    slug: "how-fast-does-the-international-space-station-travel", publishedAt: "2026-12-18",
    title: "How Fast Does the International Space Station Travel?",
    description: "The International Space Station orbits Earth at about 17,500 mph, circling the planet every 90 minutes. Learn why it moves so fast and what the crew sees.",
    category: "Missions", tags: ["International Space Station","Orbital speed","Low Earth orbit","Microgravity"],
    sources: [
      { label: "NASA: Spot the Station frequently asked questions", url: "https://www.nasa.gov/missions/station/spot-the-station-frequently-asked-questions" },
      { label: "NASA: What is the International Space Station?", url: "https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-the-international-space-station" },
      { label: "NASA: Space station orbit tutorial", url: "https://eol.jsc.nasa.gov/Tools/orbitTutorial.htm" },
      { label: "NASA: What is an orbit?", url: "https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-an-orbit-grades-k-4" },
      { label: "NASA: Spot the Station", url: "https://www.nasa.gov/spot-the-station" }
    ],
    relatedPaths: [
      { label: "How to Spot the International Space Station", href: "/guides/how-to-spot-the-space-station" },
      { label: "Earth Orbits and Lagrange Points: Where Missions Go", href: "/guides/orbits-and-lagrange-points" },
      { label: "Why Astronauts Float When Gravity Is Still There", href: "/guides/why-astronauts-float-in-microgravity" },
      { label: "How Do Astronauts Sleep in Space?", href: "/guides/how-do-astronauts-sleep" }
    ]
  },
  {
    slug: "can-plants-grow-in-space", publishedAt: "2026-12-18",
    title: "Can Plants Grow in Space?",
    description: "Astronauts have grown lettuce, peppers, tomatoes, and flowers on the space station. Learn how plant chambers replace gravity, soil, and rainfall in orbit.",
    category: "Missions", tags: ["Plants in space","Veggie","Space crops","Microgravity"],
    sources: [
      { label: "NASA: Station Science 101 and plant research", url: "https://www.nasa.gov/missions/station/ways-the-international-space-station-helps-us-study-plant-growth-in-space/" },
      { label: "NASA: Growing plants in space", url: "https://www.nasa.gov/exploration-research-and-technology/growing-plants-in-space/" },
      { label: "NASA: The challenges of growing plants in space", url: "https://science.nasa.gov/biological-physical/the-challenges-of-growing-plants-in-space" },
      { label: "NASA: Teams persevere through plant challenges in space", url: "https://www.nasa.gov/feature/nasa-teams-persevere-through-plant-challenges-in-space" }
    ],
    relatedPaths: [
      { label: "How Do Astronauts Eat in Space?", href: "/guides/how-do-astronauts-eat-in-space" },
      { label: "How Do Astronauts Get Oxygen in Space?", href: "/guides/how-do-astronauts-get-oxygen" },
      { label: "How Do Astronauts Drink Water in Space?", href: "/guides/how-do-astronauts-drink-water" },
      { label: "How Do Space Toilets Work Without Gravity?", href: "/guides/how-do-space-toilets-work" }
    ]
  },
  {
    slug: "how-to-tell-a-planet-from-a-star", publishedAt: "2026-12-18",
    title: "How to Tell a Planet From a Star",
    description: "Bright points of light can be stars or planets. Learn to use steady versus twinkling light, color, movement, binoculars, and sky charts to tell them apart.",
    category: "Skywatching", tags: ["Planets vs stars","Stargazing","Twinkling","Naked-eye astronomy"],
    sources: [
      { label: "NASA: What's Up June 2024 skywatching tips", url: "https://science.nasa.gov/solar-system/skywatching/whats-up-june-2024-skywatching-tips-from-nasa" },
      { label: "NASA: Skywatching tips", url: "https://www.nasa.gov/skywatching" },
      { label: "NASA: Skywatching FAQ", url: "https://science.nasa.gov/skywatching/faq/" }
    ],
    relatedPaths: [
      { label: "Why Stars Twinkle: Seeing Versus Clear Skies", href: "/guides/why-stars-twinkle-and-seeing" },
      { label: "Planet Conjunctions and Opposition: What to Look For", href: "/guides/planets-conjunctions-and-opposition" },
      { label: "How to See Mercury After Sunset or Before Sunrise", href: "/guides/how-to-see-mercury" },
      { label: "Constellations and Star Charts for Beginners", href: "/guides/constellations-and-star-charts" }
    ]
  },
  {
    slug: "what-is-the-solar-cycle", publishedAt: "2026-12-18",
    title: "What Is the Solar Cycle?",
    description: "The Sun's magnetic activity rises and falls over an 11-year cycle, driving sunspots, flares, and coronal mass ejections. Learn how the cycle works and how it is tracked.",
    category: "Space Science", tags: ["Solar cycle","Sunspots","Solar maximum","Space weather"],
    sources: [
      { label: "NASA: How does the Sun behave?", url: "https://www.nasa.gov/learning-resources/for-kids-and-students/how-does-the-sun-behave" },
      { label: "NASA: Sunspots", url: "https://science.nasa.gov/sun/sunspots" },
      { label: "NASA: How scientists around the world track the solar cycle", url: "https://www.nasa.gov/science-research/heliophysics/how-scientists-around-the-world-track-the-solar-cycle" },
      { label: "NASA SVS: The Solar Cycle", url: "https://svs.gsfc.nasa.gov/10804" }
    ],
    relatedPaths: [
      { label: "Why Are Sunspots Dark if the Sun Is So Hot?", href: "/guides/why-are-sunspots-dark" },
      { label: "Solar Flares and CMEs Are Not the Same Thing", href: "/guides/solar-flares-versus-coronal-mass-ejections" },
      { label: "Auroras and Space Weather: Why the Sky Glows", href: "/guides/auroras-and-space-weather" },
      { label: "How Do We Know What Is Inside the Sun?", href: "/guides/how-do-we-know-what-is-inside-the-sun" }
    ]
  },
  {
    slug: "how-did-the-moon-form", publishedAt: "2026-12-17",
    title: "How Did the Moon Form?",
    description: "Apollo samples point to a giant impact between early Earth and a Mars-sized body. Learn how the debris became the Moon and why key details remain debated.",
    category: "Moon", tags: ["Moon formation","Giant impact","Theia","Apollo samples"],
    sources: [
      { label: "NASA: Moon formation", url: "https://science.nasa.gov/moon/formation/" },
      { label: "NASA: A fast collision simulation for lunar origins", url: "https://www.nasa.gov/feature/ames/lunar-origins-simulations" },
      { label: "NASA: Moon facts", url: "https://science.nasa.gov/moon/facts/" }
    ],
    relatedPaths: [
      { label: "Why Does the Moon's Far Side Look Different?", href: "/guides/why-is-the-moons-far-side-different" },
      { label: "Read the Moon's Dark Plains and Bright Highlands", href: "/guides/lunar-maria-and-highlands" },
      { label: "Why Is the Moon Moving Away From Earth?", href: "/guides/why-is-the-moon-moving-away" },
      { label: "Is There Water on the Moon?", href: "/guides/is-there-water-on-the-moon" },
      { label: "How Was the Solar System Formed?", href: "/guides/how-was-the-solar-system-formed" }
    ]
  },
  {
    slug: "what-is-the-asteroid-belt", publishedAt: "2026-12-17",
    title: "What Is the Asteroid Belt?",
    description: "The main asteroid belt lies between Mars and Jupiter, but it is mostly empty space. Learn what the belt contains, how it formed, and why it is not a dense barrier.",
    category: "Asteroids", tags: ["Asteroid belt","Main belt","Ceres","Solar system formation"],
    sources: [
      { label: "NASA: Asteroid facts and classifications", url: "https://science.nasa.gov/solar-system/asteroids/facts/" },
      { label: "NASA: What's That Space Rock?", url: "https://science.nasa.gov/solar-system/10-things-whats-that-space-rock/" },
      { label: "NASA: Fact sheet on the Dawn mission to the asteroid belt", url: "https://science.nasa.gov/resource/fact-sheet-dawn-to-the-asteroid-belt/" },
      { label: "NASA: Pioneer 10 and the first crossing of the asteroid belt", url: "https://science.nasa.gov/missions/pioneer/pioneer-11/10-things-about-pioneer-spacecraft/" }
    ],
    relatedPaths: [
      { label: "What Are Jupiter's Trojan Asteroids?", href: "/guides/what-are-jupiter-trojan-asteroids" },
      { label: "Asteroid, Comet, Meteor, or Meteorite?", href: "/guides/asteroids-comets-and-meteorites" },
      { label: "Why Do Some Asteroids Have Moons?", href: "/guides/why-do-some-asteroids-have-moons" },
      { label: "What Is the Kuiper Belt Beyond Neptune?", href: "/guides/what-is-the-kuiper-belt" }
    ]
  },
  {
    slug: "what-are-jupiter-trojan-asteroids", publishedAt: "2026-12-17",
    title: "What Are Jupiter's Trojan Asteroids?",
    description: "Jupiter's Trojan asteroids share the giant planet's orbit in two swarms around Lagrange points. Learn how they stay trapped and what NASA's Lucy will reveal.",
    category: "Asteroids", tags: ["Trojan asteroids","Jupiter","Lagrange points","Lucy mission"],
    sources: [
      { label: "NASA: Lucy mission overview", url: "https://science.nasa.gov/mission/lucy/mission-overview/" },
      { label: "NASA: Lucy mission frequently asked questions", url: "https://science.nasa.gov/mission/lucy/frequently-asked-questions/" },
      { label: "NASA: Lucy science goals", url: "https://science.nasa.gov/mission/lucy/science/" },
      { label: "NASA: Asteroid facts and classifications", url: "https://science.nasa.gov/solar-system/asteroids/facts/" }
    ],
    relatedPaths: [
      { label: "What Is the Asteroid Belt?", href: "/guides/what-is-the-asteroid-belt" },
      { label: "Asteroid, Comet, Meteor, or Meteorite?", href: "/guides/asteroids-comets-and-meteorites" },
      { label: "Why Do Some Asteroids Have Moons?", href: "/guides/why-do-some-asteroids-have-moons" },
      { label: "What Is a Contact Binary in the Solar System?", href: "/guides/what-is-a-contact-binary" }
    ]
  },
  {
    slug: "what-is-a-quasar", publishedAt: "2026-12-17",
    title: "What Is a Quasar?",
    description: "A quasar is the brilliant core of a galaxy powered by a supermassive black hole feeding on gas. Learn how accretion disks, jets, and surveys reveal them.",
    category: "Deep Space", tags: ["Quasars","Active galactic nuclei","Supermassive black holes","Accretion"],
    sources: [
      { label: "NASA Hubble: Quasars", url: "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-quasars" },
      { label: "NASA: Types of galaxies and quasars", url: "https://science.nasa.gov/universe/galaxies/types" },
      { label: "NASA Webb: What are active galactic nuclei?", url: "https://science.nasa.gov/mission/webb/science-overview/science-explainers/what-are-active-galactic-nuclei" }
    ],
    relatedPaths: [
      { label: "Black Holes: What They Are and How We Find Them", href: "/guides/black-holes-explained" },
      { label: "How Many Galaxies Are There?", href: "/guides/how-many-galaxies-are-there" },
      { label: "Galaxies and the Milky Way: Finding Our Place", href: "/guides/galaxies-and-our-milky-way" },
      { label: "Why Are Some Galaxies Red and Others Blue?", href: "/guides/why-are-galaxies-different-colors" }
    ]
  },
  {
    slug: "why-is-jupiters-great-red-spot-shrinking", publishedAt: "2026-12-17",
    title: "Why Is Jupiter's Great Red Spot Shrinking?",
    description: "Jupiter's Great Red Spot has been contracting for decades even as it wobbles and grows taller. Explore what Hubble and Juno reveal and what may come next.",
    category: "Solar System", tags: ["Great Red Spot","Jupiter","Hubble","Juno"],
    sources: [
      { label: "NASA Hubble: Jupiter's Great Red Spot behaves like a stress ball", url: "https://science.nasa.gov/missions/hubble/nasas-hubble-watches-jupiters-great-red-spot-behave-like-a-stress-ball/" },
      { label: "NASA Hubble: Jupiter's Great Red Spot is smaller than ever measured", url: "https://science.nasa.gov/missions/hubble/nasas-hubble-shows-jupiters-great-red-spot-is-smaller-than-ever-measured" },
      { label: "NASA Hubble: Jupiter's Great Red Spot is getting taller as it shrinks", url: "https://science.nasa.gov/missions/hubble-space-telescope/jupiters-great-red-spot-getting-taller-as-it-shrinks-nasa-team-finds" },
      { label: "NASA: A Storm of Change", url: "https://science.nasa.gov/photojournal/a-storm-of-change" }
    ],
    relatedPaths: [
      { label: "Why Does Jupiter Have Stripes?", href: "/guides/why-does-jupiter-have-stripes" },
      { label: "Jupiter and Its Moons: Your First Observation", href: "/guides/observing-jupiter-and-its-moons" },
      { label: "Can You Land on Jupiter? Does It Have a Surface?", href: "/guides/can-you-land-on-jupiter" },
      { label: "Why Is Saturn's North Pole a Hexagon?", href: "/guides/why-does-saturn-have-a-hexagon" }
    ]
  },
  {
    slug: "how-do-astronauts-eat-in-space", publishedAt: "2026-12-17",
    title: "How Do Astronauts Eat in Space?",
    description: "Space food is packaged to stay put, rehydrate, and avoid floating crumbs. Learn how crews prepare meals, use trays, and get fresh food on the station.",
    category: "Missions", tags: ["Space food","Eating in space","Food packaging","Astronaut life"],
    sources: [
      { label: "NASA: Food in space", url: "https://www.nasa.gov/ochmo/food-in-space/" },
      { label: "NASA: Space Food Systems", url: "https://www.nasa.gov/directorates/esdmd/hhp/space-food-systems/" },
      { label: "NASA history: Food on the International Space Station", url: "https://www.nasa.gov/history/space-station-20th-food-on-iss/" },
      { label: "NASA: Space nutrition and space food", url: "https://www.nasa.gov/wp-content/uploads/2024/10/2024-space-nutrition-2nd-edition-2024.pdf" }
    ],
    relatedPaths: [
      { label: "How Do Astronauts Drink Water in Space?", href: "/guides/how-do-astronauts-drink-water" },
      { label: "How Do Astronauts Get Oxygen in Space?", href: "/guides/how-do-astronauts-get-oxygen" },
      { label: "How Do Space Toilets Work Without Gravity?", href: "/guides/how-do-space-toilets-work" },
      { label: "Can Astronauts Cry in Space?", href: "/guides/can-astronauts-cry-in-space" },
      { label: "Can Plants Grow in Space?", href: "/guides/can-plants-grow-in-space" }
    ]
  },
  {
    slug: "why-does-earth-have-a-magnetic-field", publishedAt: "2026-12-17",
    title: "Why Does Earth Have a Magnetic Field?",
    description: "Earth's magnetic field comes from churning molten iron in its outer core. Learn how the geodynamo works and how the magnetosphere shields the planet.",
    category: "Space Science", tags: ["Earth's magnetic field","Geodynamo","Magnetosphere","Outer core"],
    sources: [
      { label: "NASA: Earth's magnetosphere protects the planet", url: "https://science.nasa.gov/earth/earths-magnetosphere-protecting-our-planet-from-harmful-space-energy" },
      { label: "NASA: Magnetospheres", url: "https://www.nasa.gov/magnetosphere" },
      { label: "NASA: Earth's magnetosphere", url: "https://science.nasa.gov/science-research/planetary-science/earths-magnetosphere" }
    ],
    relatedPaths: [
      { label: "What Are the Van Allen Radiation Belts?", href: "/guides/what-are-the-van-allen-radiation-belts" },
      { label: "Auroras and Space Weather: Why the Sky Glows", href: "/guides/auroras-and-space-weather" },
      { label: "What Is the Solar Wind?", href: "/guides/what-is-the-solar-wind" },
      { label: "How Did Mars Lose Most of Its Atmosphere?", href: "/guides/how-did-mars-lose-its-atmosphere" },
      { label: "Solar Flares and CMEs Are Not the Same Thing", href: "/guides/solar-flares-versus-coronal-mass-ejections" }
    ]
  },
  {
    slug: "does-earth-have-a-second-moon", publishedAt: "2026-12-17",
    title: "Does Earth Have a Second Moon?",
    description: "Earth has one large Moon, but small asteroids sometimes linger nearby as quasi-moons or temporary visitors. Learn what those objects are and are not.",
    category: "Moon", tags: ["Second moon","Quasi-moon","Near-Earth asteroids","Kamo'oalewa"],
    sources: [
      { label: "NASA: 2016 HO3, a quasi-moon for Earth", url: "https://www.nasa.gov/wp-content/uploads/2019/03/2016_ho3-a-quasi-moon-for-earth.pdf" },
      { label: "NASA: Study finds Earth's small asteroid visitor likely chunk of Moon rock", url: "https://www.nasa.gov/science-research/planetary-science/study-finds-earths-small-asteroid-visitor-likely-chunk-of-moon-rock" },
      { label: "NASA: Asteroid 2024 PT5's orbit around the Sun", url: "https://science.nasa.gov/photojournal/asteroid-2024-pt5s-orbit-around-the-sun-animation" },
      { label: "NASA: Moon facts", url: "https://science.nasa.gov/moon/facts/" }
    ],
    relatedPaths: [
      { label: "How Far Away Is the Moon? Distance and Travel Time", href: "/guides/how-far-away-is-the-moon" },
      { label: "Can Moons Have Moons? Submoons Explained", href: "/guides/can-moons-have-moons" },
      { label: "What Is a Near-Earth Object?", href: "/guides/what-is-a-near-earth-object" },
      { label: "Why Do Some Asteroids Have Moons?", href: "/guides/why-do-some-asteroids-have-moons" }
    ]
  },
  {
    slug: "how-many-galaxies-are-there", publishedAt: "2026-12-17",
    title: "How Many Galaxies Are There?",
    description: "The observable universe may contain hundreds of billions or even trillions of galaxies. Learn how deep-field surveys estimate the number and why the answer keeps changing.",
    category: "Deep Space", tags: ["Galaxies","Observable universe","Hubble deep fields","Galaxy surveys"],
    sources: [
      { label: "NASA Hubble: Observable universe contains 10 times more galaxies than previously thought", url: "https://science.nasa.gov/missions/hubble/hubble-reveals-observable-universe-contains-10-times-more-galaxies-than-previously-thought" },
      { label: "NASA: What is the universe?", url: "https://science.nasa.gov/exoplanets/what-is-the-universe" },
      { label: "NASA Hubble: Hubble Legacy Field", url: "https://science.nasa.gov/asset/hubble/hubble-legacy-field" }
    ],
    relatedPaths: [
      { label: "How Big Is the Observable Universe?", href: "/guides/how-big-is-the-observable-universe" },
      { label: "Galaxies and the Milky Way: Finding Our Place", href: "/guides/galaxies-and-our-milky-way" },
      { label: "What Is a Quasar?", href: "/guides/what-is-a-quasar" },
      { label: "What Is a Cosmic Void? Is It Really Empty?", href: "/guides/what-is-a-cosmic-void" }
    ]
  },
  {
    slug: "how-to-find-the-big-dipper", publishedAt: "2026-12-17",
    title: "How to Find the Big Dipper in the Night Sky",
    description: "The Big Dipper is a bright asterism in Ursa Major that is easy to spot. Learn how to find its seven stars, use it to locate Polaris, and see Mizar and Alcor.",
    category: "Skywatching", tags: ["Big Dipper","Ursa Major","Polaris","Asterisms"],
    sources: [
      { label: "NASA: What are asterisms?", url: "https://science.nasa.gov/solar-system/skywatching/what-are-asterisms" },
      { label: "NASA: What is the North Star and how do you find it?", url: "https://science.nasa.gov/solar-system/skywatching/what-is-the-north-star-and-how-do-you-find-it" },
      { label: "NASA: What's Up April 2022 and the Big Dipper's double star", url: "https://science.nasa.gov/resource/whats-up-april-2022" },
      { label: "NASA APOD: The Big Dipper", url: "https://science.nasa.gov/image-article/apod-2013-april-21-the-big-dipper" }
    ],
    relatedPaths: [
      { label: "Find Polaris and Estimate Your Latitude", href: "/guides/find-polaris-and-true-north" },
      { label: "Constellations and Star Charts for Beginners", href: "/guides/constellations-and-star-charts" },
      { label: "Altitude and Azimuth: Find Your Way Around the Sky", href: "/guides/sky-coordinates-altitude-and-azimuth" },
      { label: "Why Do Stars Rise Earlier Each Night?", href: "/guides/why-do-stars-rise-earlier-each-night" }
    ]
  },
  {
    slug: "how-do-astronauts-get-oxygen", publishedAt: "2026-12-04",
    title: "How Do Astronauts Get Oxygen in Space?",
    description: "Space station crews make oxygen from water, but breathable air needs more than oxygen. Learn how electrolysis, carbon dioxide removal, and backups work.",
    category: "Missions", tags: ["Oxygen in space","Life support","Electrolysis","ISS"],
    sources: [
      { label: "NASA: Environmental control and life support", url: "https://www.nasa.gov/reference/environmental-control-and-life-support-systems-eclss/" },
      { label: "ESA: Space station life-support systems", url: "https://wsn.spaceflight.esa.int/docs/Factsheets/30%20ECLSS%20LR.pdf" }
    ],
    relatedPaths: [
      { label: "How Do Astronauts Drink Water in Space?", href: "/guides/how-do-astronauts-drink-water" },
      { label: "How Do Space Toilets Work Without Gravity?", href: "/guides/how-do-space-toilets-work" },
      { label: "Can Fire Burn in Space?", href: "/guides/can-fire-burn-in-space" }
    ]
  },
  {
    slug: "why-do-astronauts-exercise-in-space", publishedAt: "2026-12-04",
    title: "Why Do Astronauts Exercise in Space?",
    description: "Floating feels effortless, but muscles and bones still need loading. Discover how astronauts use resistance, treadmills, and cycling to prepare for gravity.",
    category: "Missions", tags: ["Exercise in space","Astronaut fitness","Microgravity","Resistance training"],
    sources: [
      { label: "NASA: Counteracting bone and muscle loss", url: "https://www.nasa.gov/humans-in-space/counteracting-bone-and-muscle-loss-in-microgravity/" },
      { label: "NASA: Reduced fitness risks in spaceflight", url: "https://www.nasa.gov/reference/risk-of-reduced-cardiorespiratory-and-musculoskeletal-fitness/" },
      { label: "NASA: Exercise technical overview", url: "https://www.nasa.gov/ochmo-tb-031-exercise-overview-2/" }
    ],
    relatedPaths: [
      { label: "Why Astronauts Float When Gravity Is Still There", href: "/guides/why-astronauts-float-in-microgravity" },
      { label: "How Do Astronauts Sleep in Space?", href: "/guides/how-do-astronauts-sleep" },
      { label: "Why Do Astronauts Grow Taller in Space?", href: "/guides/why-do-astronauts-grow-taller-in-space" }
    ]
  },
  {
    slug: "what-if-an-astronaut-floats-away", publishedAt: "2026-12-04",
    title: "What If an Astronaut Floats Away During a Spacewalk?",
    description: "Spacewalkers use tethers and rescue equipment to prevent separation. Learn what drifting in orbit means and why a rescue backpack is only a backup.",
    category: "Missions", tags: ["Spacewalk safety","SAFER","Safety tethers","Orbital motion"],
    sources: [
      { label: "NASA: Spacewalk safety and training", url: "https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-a-spacewalk/" },
      { label: "NASA: Testing the SAFER rescue aid", url: "https://www.nasa.gov/history/30-years-ago-sts-64-astronauts-test-a-spacewalk-rescue-aid/" },
      { label: "NASA: EVA systems", url: "https://www.nasa.gov/reference/jsc-eva-systems/" }
    ],
    relatedPaths: [
      { label: "Why Astronauts Float When Gravity Is Still There", href: "/guides/why-astronauts-float-in-microgravity" },
      { label: "Why Are Spacewalk Spacesuits White?", href: "/guides/why-are-spacesuits-white" },
      { label: "How Do Rockets Work in Space Without Air?", href: "/guides/how-do-rockets-work-in-space" }
    ]
  },
  {
    slug: "how-do-spacecraft-steer-in-space", publishedAt: "2026-12-04",
    title: "How Do Spacecraft Steer Without Air?",
    description: "Spacecraft turn using thrusters, spinning wheels, and other actuators. Learn why pointing a spacecraft is different from changing its orbit.",
    category: "Space Science", tags: ["Spacecraft steering","Reaction wheels","Attitude control","Thrusters"],
    sources: [
      { label: "ESA: Anatomy of a spacecraft", url: "https://www.esa.int/articles/about-us/directorates/science/anatomy-of-a-spacecraft" },
      { label: "ESA: Spacecraft control systems", url: "https://www.esa.int/articles/control-systems" },
      { label: "NASA: Guidance, navigation, and control", url: "https://www.nasa.gov/smallsat-institute/sst-soa/guidance-navigation-and-control/" }
    ],
    relatedPaths: [
      { label: "How Do Solar Sails Work?", href: "/guides/how-do-solar-sails-work" },
      { label: "How Do Rockets Work in Space Without Air?", href: "/guides/how-do-rockets-work-in-space" },
      { label: "Earth Orbits and Lagrange Points: Where Missions Go", href: "/guides/orbits-and-lagrange-points" },
      { label: "Talking to Spacecraft: Signals, Antennas, and Delay", href: "/guides/deep-space-communication-and-light-delay" }
    ]
  },
  {
    slug: "can-a-helicopter-fly-on-the-moon", publishedAt: "2026-12-04",
    title: "Could a Helicopter Fly on the Moon?",
    description: "A helicopter needs air as well as spinning blades. Explore why Ingenuity could fly on Mars but a lunar aircraft would need a different propulsion system.",
    category: "Space Science", tags: ["Moon helicopter","Aerodynamic lift","Ingenuity","Lunar atmosphere"],
    sources: [
      { label: "NASA: Moon facts and atmosphere", url: "https://science.nasa.gov/moon/facts/" },
      { label: "NASA: Ingenuity Mars Helicopter", url: "https://science.nasa.gov/mission/mars-2020-perseverance/ingenuity-mars-helicopter/" },
      { label: "NASA: The engineering of powered flight on Mars", url: "https://science.nasa.gov/resource/nasas-ingenuity-mars-helicopter-the-first-aircraft-on-mars/" }
    ],
    relatedPaths: [
      { label: "Does the Moon Have an Atmosphere?", href: "/guides/does-the-moon-have-an-atmosphere" },
      { label: "How Do Rockets Work in Space Without Air?", href: "/guides/how-do-rockets-work-in-space" },
      { label: "How Did Mars Lose Most of Its Atmosphere?", href: "/guides/how-did-mars-lose-its-atmosphere" }
    ]
  },
  {
    slug: "why-do-satellites-flash-in-the-sky", publishedAt: "2026-12-04",
    title: "Why Do Satellites Flash in the Night Sky?",
    description: "A satellite can briefly brighten when sunlight reflects toward you. Learn how glints, rotation, and Earth's shadow differ from aircraft lights and meteors.",
    category: "Skywatching", tags: ["Satellite flashes","Satellite flares","Reflected sunlight","Tumbling satellites"],
    sources: [
      { label: "ESA conference paper: Satellite effects on astronomy", url: "https://conference.sdo.esoc.esa.int/proceedings/sdc8/paper/112/SDC8-paper112.pdf" },
      { label: "ESA: Observing the tumbling of defunct satellites", url: "https://www.esa.int/ESA_Multimedia/Images/2023/11/A_satellite_s_death_spiral" },
      { label: "IAU: Dark and quiet skies technical report", url: "https://indico.esa.int/event/511/attachments/6068/10331/Dark_and_quiet_skies_techdoc102.pdf" }
    ],
    relatedPaths: [
      { label: "How to Spot the International Space Station", href: "/guides/how-to-spot-the-space-station" },
      { label: "A Line of Lights in the Sky? How to Identify a Starlink Train", href: "/guides/starlink-train-lights-in-sky" },
      { label: "What Is Space Junk, and Why Is It Dangerous?", href: "/guides/what-is-space-junk" }
    ]
  },
  {
    slug: "why-do-stars-rise-earlier-each-night", publishedAt: "2026-12-04",
    title: "Why Do Stars Rise Earlier Each Night?",
    description: "Most rising stars return about four minutes earlier each night. Learn how Earth's orbit separates a sidereal day from the solar day on your clock.",
    category: "Astronomy Basics", tags: ["Sidereal day","Seasonal constellations","Star rising times","Solar day"],
    sources: [
      { label: "NASA: Reference systems and Earth's rotation", url: "https://science.nasa.gov/learn/basics-of-space-flight/chapter2-1/" },
      { label: "ESA Navipedia: Solar and sidereal time", url: "https://gssc.esa.int/navipedia/index.php/Solar_and_Sidereal_Times_relationship" },
      { label: "ESO education: Solar and sidereal days", url: "https://www.eso.org/public/archives/education/pdf/edu_0072.pdf" }
    ],
    relatedPaths: [
      { label: "Constellations and Star Charts for Beginners", href: "/guides/constellations-and-star-charts" },
      { label: "Why Earth Has Seasons, Solstices, and Equinoxes", href: "/guides/why-earth-has-seasons" },
      { label: "Altitude and Azimuth: Find Your Way Around the Sky", href: "/guides/sky-coordinates-altitude-and-azimuth" }
    ]
  },
  {
    slug: "why-is-venus-so-bright", publishedAt: "2026-12-04",
    title: "Why Is Venus So Bright in the Sky?",
    description: "Venus combines reflective clouds, proximity, and changing phases to shine brilliantly. Find out why its brightest appearance is not a full disk.",
    category: "Solar System", tags: ["Venus brightness","Albedo","Planet phases","Evening star"],
    sources: [
      { label: "NASA: Venus facts", url: "https://science.nasa.gov/venus/venus-facts/" },
      { label: "Royal Belgian Institute for Space Aeronomy: Venus phases", url: "https://aeronomy.be/en/encyclopedia/venus-phases-not-line-geocentric-model" },
      { label: "NASA APOD: Bright Venus", url: "https://science.nasa.gov/image-article/apod-2001-march-8-bright-venus/" }
    ],
    relatedPaths: [
      { label: "Venus: Morning Star, Evening Star, and Crescent", href: "/guides/venus-morning-evening-star-and-phases" },
      { label: "Star Magnitudes: Smaller Numbers, Brighter Stars", href: "/guides/stellar-magnitudes-and-brightness" },
      { label: "How to See Mercury After Sunset or Before Sunrise", href: "/guides/how-to-see-mercury" }
    ]
  },
  {
    slug: "why-is-neptune-blue", publishedAt: "2026-12-04",
    title: "Why Is Neptune Blue? Its Real Color Explained",
    description: "Methane and atmospheric haze shape Neptune's blue-green appearance. Learn why familiar deep-blue images can exaggerate its difference from Uranus.",
    category: "Solar System", tags: ["Neptune color","Methane absorption","Uranus","True-color images"],
    sources: [
      { label: "NASA: Neptune's atmosphere and facts", url: "https://science.nasa.gov/neptune/neptune-facts/" },
      { label: "University of Oxford: Reconstructing Neptune and Uranus colors", url: "https://www.ox.ac.uk/news/2024-01-05-new-images-reveal-what-neptune-and-uranus-really-look-0" },
      { label: "NASA: Atmospheric haze on Uranus and Neptune", url: "https://science.nasa.gov/solar-system/why-uranus-and-neptune-are-different-colors/" }
    ],
    relatedPaths: [
      { label: "Uranus and Neptune: What Makes an Ice Giant?", href: "/guides/uranus-and-neptune-ice-giants" },
      { label: "How to Read a Space Image Beyond the Colors", href: "/guides/how-to-read-space-images" },
      { label: "Why Is Earth's Sky Blue?", href: "/guides/why-is-earths-sky-blue" }
    ]
  },
  {
    slug: "why-is-the-moons-far-side-different", publishedAt: "2026-12-04",
    title: "Why Does the Moon's Far Side Look Different?",
    description: "The far side has fewer dark lava plains and a thicker crust. Explore the evidence for lunar asymmetry and why its full origin is still being investigated.",
    category: "Moon", tags: ["Lunar far side","Lunar maria","Crust thickness","GRAIL"],
    sources: [
      { label: "NASA: Lunar composition and crust", url: "https://science.nasa.gov/moon/composition/" },
      { label: "NASA: GRAIL data reveal differences inside the Moon", url: "https://www.nasa.gov/solar-system/asteroids/vesta/nasa-studies-reveal-hidden-secrets-about-interiors-of-moon-vesta/" },
      { label: "NASA: Exploring the Moon teaching guide", url: "https://science.nasa.gov/wp-content/uploads/2024/01/exploring-the-moon-teachers-guide.pdf" }
    ],
    relatedPaths: [
      { label: "The Moon Rotates: Why We Still See the Same Face", href: "/guides/why-the-moon-has-a-far-side" },
      { label: "Read the Moon's Dark Plains and Bright Highlands", href: "/guides/lunar-maria-and-highlands" },
      { label: "Does the Moon Have Earthquakes? Moonquakes Explained", href: "/guides/does-the-moon-have-moonquakes" },
      { label: "How Did the Moon Form?", href: "/guides/how-did-the-moon-form" }
    ]
  },
  {
    slug: "is-there-water-on-the-moon", publishedAt: "2026-12-04",
    title: "Is There Water on the Moon?",
    description: "Water exists on the Moon as ice and molecules in surface material, not familiar lakes. Learn what spacecraft measured and what remains uncertain.",
    category: "Moon", tags: ["Lunar water","Polar ice","SOFIA","Chandrayaan-1"],
    sources: [
      { label: "NASA: Water and ices on the Moon", url: "https://science.nasa.gov/moon/moon-water-and-ices/" },
      { label: "NASA: What lunar water detections actually mean", url: "https://science.nasa.gov/solar-system/moon/theres-water-on-the-moon/" }
    ],
    relatedPaths: [
      { label: "How Can Mercury Have Ice So Close to the Sun?", href: "/guides/how-can-mercury-have-ice" },
      { label: "How Hot and Cold Does the Moon Get?", href: "/guides/how-hot-and-cold-is-the-moon" },
      { label: "Why Is Moon Dust So Dangerous?", href: "/guides/why-is-moon-dust-dangerous" }
    ]
  },
  {
    slug: "where-does-the-solar-system-end", publishedAt: "2026-12-04",
    title: "Where Does the Solar System End?",
    description: "The heliopause, planetary region, and distant Oort Cloud mark different boundaries. Learn why entering interstellar space is not escaping the Sun's gravity.",
    category: "Solar System", tags: ["Solar system boundary","Heliopause","Voyager","Oort Cloud"],
    sources: [
      { label: "NASA: The extent of the solar system", url: "https://science.nasa.gov/solar-system/solar-system-facts/" },
      { label: "NASA Voyager: Frequently asked questions", url: "https://science.nasa.gov/mission/voyager/frequently-asked-questions/" }
    ],
    relatedPaths: [
      { label: "What Is the Kuiper Belt Beyond Neptune?", href: "/guides/what-is-the-kuiper-belt" },
      { label: "What Is the Oort Cloud? Have We Actually Seen It?", href: "/guides/what-is-the-oort-cloud" },
      { label: "What Is the Solar Wind?", href: "/guides/what-is-the-solar-wind" }
    ]
  },
  {
    slug: "why-does-the-night-sky-glow", publishedAt: "2026-12-04",
    title: "Why Does the Night Sky Glow Even in Dark Places?",
    description: "Earth's upper atmosphere produces faint airglow even far from cities. Learn how it differs from auroras, twilight, and artificial light pollution.",
    category: "Skywatching", tags: ["Airglow","Nightglow","Dark skies","Upper atmosphere"],
    sources: [
      { label: "NASA: Why scientists observe airglow", url: "https://www.nasa.gov/solar-system/why-nasa-watches-airglow-the-colors-of-the-upper-atmospheric-wind/" },
      { label: "NASA Earth Observatory: Nighttime atmospheric light", url: "https://science.nasa.gov/earth/earth-observatory/earth-awash-in-lights-of-the-night-92912/" },
      { label: "Royal Belgian Institute for Space Aeronomy: Airglow mechanisms", url: "https://www.aeronomy.be/en/encyclopedia/airglow-day-and-night-mechanisms-explained" }
    ],
    relatedPaths: [
      { label: "Light Pollution: Finding a Better View of the Stars", href: "/guides/light-pollution-and-dark-skies" },
      { label: "Auroras and Space Weather: Why the Sky Glows", href: "/guides/auroras-and-space-weather" },
      { label: "When Is It Dark Enough to Stargaze?", href: "/guides/twilight-civil-nautical-astronomical" }
    ]
  },
  {
    slug: "why-are-galaxies-different-colors", publishedAt: "2026-12-04",
    title: "Why Are Some Galaxies Red and Others Blue?",
    description: "Galaxy colors combine starlight, dust, and the wavelengths an image records. Learn why red does not always mean old and blue does not mean cold.",
    category: "Deep Space", tags: ["Galaxy colors","Stellar populations","Dust reddening","Astronomy images"],
    sources: [
      { label: "NASA Hubble: A universe of diverse galaxies", url: "https://science.nasa.gov/wp-content/uploads/2023/07/hubble-litho-diverse-galaxies.pdf" },
      { label: "STScI: Reading star-cluster colors and dust", url: "https://mast.stsci.edu/m83/resources/science.html" },
      { label: "NASA Spitzer: Andromeda in visible and infrared light", url: "https://science.nasa.gov/photojournal/fade-to-red/" }
    ],
    relatedPaths: [
      { label: "Galaxies and the Milky Way: Finding Our Place", href: "/guides/galaxies-and-our-milky-way" },
      { label: "How to Read a Space Image Beyond the Colors", href: "/guides/how-to-read-space-images" },
      { label: "Cosmological Redshift: How Old Light Reaches Webb", href: "/guides/cosmological-redshift-and-lookback-time" }
    ]
  },
  {
    slug: "how-do-astronomers-weigh-stars", publishedAt: "2026-12-04",
    title: "How Do Astronomers Weigh a Star?",
    description: "Astronomers infer stellar mass from gravity rather than a scale. Explore binary orbits, Doppler shifts, and how mass differs from brightness or size.",
    category: "Deep Space", tags: ["Stellar mass","Binary stars","Orbital dynamics","Gaia"],
    sources: [
      { label: "NASA-hosted research white paper: Masses from binary orbits", url: "https://asd.gsfc.nasa.gov/spice/documents/WP_8_Schaefer_BinaryStars_SSE.pdf" },
      { label: "ESA: How Gaia detects binary stars", url: "https://www.esa.int/media/how-gaia-detects-binary-stars" },
      { label: "ESA/Hubble: Measuring the mass of Sirius B", url: "https://esahubble.org/news/heic0516/" }
    ],
    relatedPaths: [
      { label: "Stellar Parallax: Measuring Distance with Geometry", href: "/guides/stellar-parallax-and-distance" },
      { label: "Spectroscopy: Read the Information in Starlight", href: "/guides/spectroscopy-reading-starlight" },
      { label: "What Is a White Dwarf, and Why Does It Still Glow?", href: "/guides/what-is-a-white-dwarf" }
    ]
  },
  {
    slug: "why-do-stars-become-red-giants", publishedAt: "2026-12-04",
    title: "Why Do Stars Become Red Giants?",
    description: "A star can expand while its core contracts. Learn how shell fusion creates a red giant and why a cooler surface does not mean the whole star is cooling.",
    category: "Deep Space", tags: ["Red giants","Hydrogen shell fusion","Stellar evolution","Helium core"],
    sources: [
      { label: "NASA: Stars and their changing energy sources", url: "https://science.nasa.gov/exoplanets/stars/" },
      { label: "ESA/Hubble: Red giant definition", url: "https://esahubble.org/wordbank/red-giant/" },
      { label: "NASA: Life cycles of stars", url: "https://imagine.gsfc.nasa.gov/educators/lessons/xray_spectra/background-lifecycles.html" }
    ],
    relatedPaths: [
      { label: "How Stars Are Born, Shine, and Die", href: "/guides/how-stars-are-born-and-die" },
      { label: "What Is a White Dwarf, and Why Does It Still Glow?", href: "/guides/what-is-a-white-dwarf" },
      { label: "Will the Sun Become a Black Hole?", href: "/guides/will-the-sun-become-a-black-hole" }
    ]
  },
  {
    slug: "what-is-a-cosmic-void", publishedAt: "2026-12-04",
    title: "What Is a Cosmic Void? Is It Really Empty?",
    description: "Cosmic voids are huge regions with relatively few galaxies, not holes outside the universe. Learn how they fit into the cosmic web and how we map them.",
    category: "Deep Space", tags: ["Cosmic voids","Cosmic web","Galaxy surveys","Large-scale structure"],
    sources: [
      { label: "NASA: Large-scale structures and the cosmic web", url: "https://science.nasa.gov/universe/galaxies/large-scale-structures/" },
      { label: "NASA Hubble: A galaxy inside the Local Void", url: "https://science.nasa.gov/missions/hubble/hubble-sees-stellar-glitter-in-a-cosmic-void/" }
    ],
    relatedPaths: [
      { label: "How Big Is the Observable Universe?", href: "/guides/how-big-is-the-observable-universe" },
      { label: "Galaxies and the Milky Way: Finding Our Place", href: "/guides/galaxies-and-our-milky-way" },
      { label: "Does the Universe Have a Center?", href: "/guides/does-the-universe-have-a-center" }
    ]
  },
  {
    slug: "can-a-star-disappear-without-exploding", publishedAt: "2026-12-04",
    title: "Can a Star Disappear Without Exploding?",
    description: "Some massive stars may collapse without a bright supernova. Learn what a failed supernova means and how astronomers rule out dust and other explanations.",
    category: "Deep Space", tags: ["Failed supernova","Disappearing stars","Black hole formation","Infrared astronomy"],
    sources: [
      { label: "NASA: NEOWISE data trace a failed supernova", url: "https://science.nasa.gov/blogs/science-news/2026/02/12/archival-data-from-nasas-neowise-tracks-star-turning-into-black-hole/" },
      { label: "Adams and colleagues: Follow-up of a failed-supernova candidate", url: "https://assets.science.nasa.gov/content/dam/science/missions/hubble/releases/2017/05/STScI-01EVSR1EBQM9RZAP1NZ23VNCK7.pdf" }
    ],
    relatedPaths: [
      { label: "Nova vs. Supernova: What Is the Difference?", href: "/guides/nova-vs-supernova" },
      { label: "Black Holes: What They Are and How We Find Them", href: "/guides/black-holes-explained" },
      { label: "Are the Stars We See Already Dead?", href: "/guides/are-the-stars-we-see-already-dead" }
    ]
  },
  {
    slug: "what-is-a-dark-nebula", publishedAt: "2026-12-04",
    title: "What Is a Dark Nebula?",
    description: "A dark nebula is a cloud blocking background starlight, not an empty hole. Discover how dust hides stars and why infrared views reveal a different scene.",
    category: "Deep Space", tags: ["Dark nebula","Interstellar dust","Molecular clouds","Infrared light"],
    sources: [
      { label: "ESO: A dark molecular cloud in visible and infrared light", url: "https://www.eso.org/public/images/potw1518a/" },
      { label: "NASA Webb: The galactic center at different wavelengths", url: "https://science.nasa.gov/asset/webb/infrared-universe-galactic-center/" }
    ],
    relatedPaths: [
      { label: "How Stars Are Born, Shine, and Die", href: "/guides/how-stars-are-born-and-die" },
      { label: "How to Find the Orion Nebula Below Orion's Belt", href: "/guides/how-to-find-orion-nebula" },
      { label: "How to Read a Space Image Beyond the Colors", href: "/guides/how-to-read-space-images" }
    ]
  },
  {
    slug: "how-do-we-study-exoplanet-atmospheres", publishedAt: "2026-12-04",
    title: "How Do We Study a Distant Planet's Atmosphere?",
    description: "Starlight can reveal gases around worlds we cannot resolve. Learn how transmission spectra work, what clouds hide, and why a molecule is not proof of life.",
    category: "Deep Space", tags: ["Exoplanet atmospheres","Transmission spectroscopy","Webb","Molecular absorption"],
    sources: [
      { label: "NASA: Reading an atmospheric transmission spectrum", url: "https://science.nasa.gov/asset/webb/reading-an-earth-like-exoplanets-transmission-spectrum/" },
      { label: "NASA: WASP-39 b spectrum and its uncertainties", url: "https://science.nasa.gov/asset/webb/exoplanet-wasp-39-b-nirspec-transmission-spectrum/" },
      { label: "ESA: Atmospheric signals and the search for life", url: "https://www.esa.int/articles/about-us/directorates/science/exoplanets/life-on-exoplanets" }
    ],
    relatedPaths: [
      { label: "How Astronomers Find Planets Around Other Stars", href: "/guides/how-we-find-exoplanets" },
      { label: "Spectroscopy: Read the Information in Starlight", href: "/guides/spectroscopy-reading-starlight" },
      { label: "The Habitable Zone Is Not a Promise of Life", href: "/guides/what-the-habitable-zone-means" }
    ]
  },
  {
    slug: "can-fire-burn-in-space", publishedAt: "2026-11-30",
    title: "Can Fire Burn in Space?",
    description: "Fire can burn inside a spacecraft, but microgravity changes its shape and behavior. Learn why cabin air, ventilation, and an onboard oxidizer matter.",
    category: "Space Science", tags: ["Fire in space", "Microgravity flames", "Combustion", "Spacecraft safety"],
    sources: [
      { label: "NASA Glenn: Combustion science", url: "https://www.nasa.gov/glenn/glenn-expertise-space-exploration/physical-sciences-program/combustion-science/" },
      { label: "NASA: Fire protection technical brief", url: "https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-008-fire-protection.pdf" },
      { label: "NASA: Combustion and spherical flames", url: "https://science.nasa.gov/image-detail/candle-flames-3/" }
    ],
    relatedPaths: [
      { label: "How rockets work without air", href: "/guides/how-do-rockets-work-in-space" },
      { label: "Why astronauts float", href: "/guides/why-astronauts-float-in-microgravity" },
      { label: "How the Sun shines without oxygen", href: "/guides/how-does-the-sun-burn-without-oxygen" }
    ]
  },
  {
    slug: "can-astronauts-cry-in-space", publishedAt: "2026-11-30",
    title: "Can Astronauts Cry in Space?",
    description: "Astronauts can make tears, but those tears do not fall normally. Explore what a space demonstration reveals about surface tension and floating liquids.",
    category: "Missions", tags: ["Tears in space", "Astronaut life", "Surface tension", "Microgravity"],
    sources: [
      { label: "Canadian Space Agency: Tears in space", url: "https://www.asc-csa.gc.ca/eng/multimedia/search/video/17848?type=2" },
      { label: "NASA: Surface tension STEMonstration", url: "https://www.nasa.gov/wp-content/uploads/2018/06/stemonstrations_surface-tension.pdf" }
    ],
    relatedPaths: [
      { label: "How astronauts drink water", href: "/guides/how-do-astronauts-drink-water" },
      { label: "Sleeping in space", href: "/guides/how-do-astronauts-sleep" },
      { label: "What microgravity means", href: "/guides/why-astronauts-float-in-microgravity" }
    ]
  },
  {
    slug: "why-are-spacesuits-white", publishedAt: "2026-11-30",
    title: "Why Are Spacewalk Spacesuits White?",
    description: "White spacewalk suits help reflect sunlight, but color is only part of their protection. Discover how suit layers, cooling, pressure, and visors work.",
    category: "Missions", tags: ["White spacesuits", "Spacewalks", "Thermal control", "Life support"],
    sources: [
      { label: "NASA: Spacewalk spacesuit basics", url: "https://www.nasa.gov/centers-and-facilities/johnson/spacewalk-spacesuit-basics/" },
      { label: "NASA: What is a spacesuit?", url: "https://www.nasa.gov/humans-in-space/what-is-a-spacesuit/" },
      { label: "NASA: Spacesuits, with an EMU hardware manager", url: "https://www.nasa.gov/podcasts/houston-we-have-a-podcast/spacesuits/" }
    ],
    relatedPaths: [
      { label: "Why lunar dust is dangerous", href: "/guides/why-is-moon-dust-dangerous" },
      { label: "Why space can be cold", href: "/guides/why-is-space-cold" },
      { label: "Spacecraft thermal blankets", href: "/guides/why-do-spacecraft-have-gold-foil" },
      { label: "What If an Astronaut Floats Away During a Spacewalk?", href: "/guides/what-if-an-astronaut-floats-away" }
    ]
  },
  {
    slug: "how-do-space-toilets-work", publishedAt: "2026-11-30",
    title: "How Do Space Toilets Work Without Gravity?",
    description: "Space toilets use airflow instead of a normal flush to collect waste. Learn about separate collection, restraints, and the link to water recycling.",
    category: "Missions", tags: ["Space toilets", "Astronaut hygiene", "Airflow", "Water recycling"],
    sources: [
      { label: "NASA: How the Universal Waste Management System works", url: "https://www.nasa.gov/humans-in-space/boldly-go-nasas-new-space-toilet-offers-more-comfort-improved-efficiency-for-deep-space-missions/" },
      { label: "NASA: Space hygiene, with waste-system specialists", url: "https://www.nasa.gov/podcasts/houston-we-have-a-podcast/space-hygiene/" },
      { label: "NASA technical report: The dual fan separator", url: "https://ntrs.nasa.gov/citations/20140009944" }
    ],
    relatedPaths: [
      { label: "How astronauts drink water", href: "/guides/how-do-astronauts-drink-water" },
      { label: "How astronauts sleep", href: "/guides/how-do-astronauts-sleep" },
      { label: "Why astronauts float", href: "/guides/why-astronauts-float-in-microgravity" }
    ]
  },
  {
    slug: "why-do-spacecraft-have-gold-foil", publishedAt: "2026-11-30",
    title: "Why Are Spacecraft Wrapped in Gold Foil?",
    description: "The gold-colored covering on a spacecraft is often a thermal blanket, not solid gold. Learn how multilayer insulation controls radiative heat exchange.",
    category: "Space Science", tags: ["Spacecraft gold foil", "Multilayer insulation", "Kapton", "Thermal blankets"],
    sources: [
      { label: "NASA Cassini: Thermal blankets", url: "https://science.nasa.gov/mission/cassini/thermal-blankets/" },
      { label: "NASA: Onboard systems and thermal control", url: "https://science.nasa.gov/learn/basics-of-space-flight/chapter11-4/" }
    ],
    relatedPaths: [
      { label: "Why space is cold", href: "/guides/why-is-space-cold" },
      { label: "Spacecraft power far from the Sun", href: "/guides/how-do-spacecraft-get-power-far-from-sun" },
      { label: "Why spacesuits are white", href: "/guides/why-are-spacesuits-white" }
    ]
  },
  {
    slug: "why-do-spacecraft-need-heat-shields", publishedAt: "2026-11-30",
    title: "Why Do Spacecraft Need Heat Shields?",
    description: "Atmospheric entry turns a spacecraft's speed into intense heating. Explore shock waves, ablation, insulation, and why a heat shield is not ordinary armor.",
    category: "Space Science", tags: ["Heat shields", "Atmospheric entry", "Shock waves", "Ablation"],
    sources: [
      { label: "NASA Ames: Thermophysics facilities FAQ", url: "https://www.nasa.gov/ames/entry-systems-and-technology-division/thermophysics-facilities-faq/" },
      { label: "NASA: Protecting planetary missions from extreme heat", url: "https://science.nasa.gov/science-research/science-enabling-technology/technology-highlights/protecting-future-planetary-missions-from-extreme-heat/" },
      { label: "NASA Ames: Entry systems", url: "https://www.nasa.gov/ames/core-area-of-expertise-entry-systems/" }
    ],
    relatedPaths: [
      { label: "Asteroid sample return", href: "/guides/asteroid-sample-return" },
      { label: "Spacecraft thermal blankets", href: "/guides/why-do-spacecraft-have-gold-foil" },
      { label: "Where space begins", href: "/guides/where-does-space-begin-karman-line" }
    ]
  },
  {
    slug: "why-do-launch-pads-use-so-much-water", publishedAt: "2026-11-30",
    title: "Why Do Rocket Launch Pads Use So Much Water?",
    description: "Launch-pad water does more than cool hot structures. Discover how deluge systems reduce dangerous acoustic loads and why the launch pad is part of the design.",
    category: "Missions", tags: ["Launch pad water", "Sound suppression", "Rocket acoustics", "Water deluge"],
    sources: [
      { label: "NASA Kennedy: Pad 39B water-flow test", url: "https://www.nasa.gov/centers-and-facilities/kennedy/pad-39b-water-flow-test-comes-through-loud-and-clear/" },
      { label: "NASA NESC: Identifying launch noise sources", url: "https://www.nasa.gov/centers-and-facilities/nesc/identification-of-noise-sources-during-launch-using-phased-array-microphone-systems/" },
      { label: "NASA Ames: Simulating the launch environment", url: "https://www.nasa.gov/aeronautics/artemis-sls-launch-sim/" }
    ],
    relatedPaths: [
      { label: "Launch windows and countdowns", href: "/guides/rocket-launch-windows-and-countdowns" },
      { label: "How rockets work", href: "/guides/how-do-rockets-work-in-space" },
      { label: "Why rockets curve after launch", href: "/guides/why-do-rockets-curve-after-launch" }
    ]
  },
  {
    slug: "why-is-earths-sky-blue", publishedAt: "2026-11-30",
    title: "Why Is Earth's Sky Blue?",
    description: "Air molecules scatter sunlight unevenly, giving Earth its blue sky. Learn why sunsets turn red, clouds look white, and the ocean is not the explanation.",
    category: "Astronomy Basics", tags: ["Blue sky", "Rayleigh scattering", "Sunset colors", "Earth atmosphere"],
    sources: [
      { label: "NASA Space Place: Why is the sky blue?", url: "https://spaceplace.nasa.gov/blue-sky/en/" },
      { label: "National Weather Service: Sky color and scattering", url: "https://www.weather.gov/fgz/SkyBlue" },
      { label: "NASA Earth Observatory: Light scattering and rays", url: "https://science.nasa.gov/earth/earth-observatory/crepuscular-rays-and-light-scattering-150090/" }
    ],
    relatedPaths: [
      { label: "Why sunsets are blue on Mars", href: "/guides/why-are-sunsets-blue-on-mars" },
      { label: "Why space is black", href: "/guides/why-is-space-black" },
      { label: "What color the Sun is", href: "/guides/what-color-is-the-sun" }
    ]
  },
  {
    slug: "why-does-the-moon-look-upside-down", publishedAt: "2026-11-30",
    title: "Why Does the Moon Look Upside Down?",
    description: "The Moon can look inverted when you change hemispheres. Learn how your horizon, viewing direction, and telescope affect its orientation without changing its phase.",
    category: "Moon", tags: ["Moon upside down", "Lunar orientation", "Hemispheres", "Moon phases"],
    sources: [
      { label: "NASA: Top Moon questions", url: "https://science.nasa.gov/moon/top-moon-questions/" },
      { label: "NASA: Daily Moon Guide FAQ", url: "https://science.nasa.gov/moon/daily-moon-guide/faq/" },
      { label: "NASA: Moon phases and apparent motion", url: "https://science.nasa.gov/moon/moon-phases/" }
    ],
    relatedPaths: [
      { label: "Understanding lunar phases", href: "/guides/understanding-moon-phases" },
      { label: "Lunar libration", href: "/guides/lunar-libration" },
      { label: "Explore the Moon", href: "/moon" }
    ]
  },
  {
    slug: "why-does-the-sun-make-a-figure-eight", publishedAt: "2026-11-30",
    title: "Why Does the Sun Trace a Figure Eight?",
    description: "An analemma plots the Sun at the same clock time through a year. Discover how Earth's tilt and uneven orbital speed create the familiar figure-eight pattern.",
    category: "Astronomy Basics", tags: ["Analemma", "Equation of time", "Earth axial tilt", "Solar motion"],
    sources: [
      { label: "NASA APOD: The analemma and the Temple of Olympian Zeus", url: "https://science.nasa.gov/image-article/apod-2006-december-23-the-analemma-and-the-temple-of-olympian-zeus/" },
      { label: "NASA APOD: Two worlds, two analemmas", url: "https://science.nasa.gov/image-article/apod-2025-june-21-two-worlds-two-analemmas/" },
      { label: "NASA: Solar viewing safety", url: "https://science.nasa.gov/eclipses/safety/" }
    ],
    relatedPaths: [
      { label: "Why Earth has seasons", href: "/guides/why-earth-has-seasons" },
      { label: "Why we have leap years", href: "/guides/why-do-we-have-leap-years" },
      { label: "Altitude and azimuth", href: "/guides/sky-coordinates-altitude-and-azimuth" }
    ]
  },
  {
    slug: "what-causes-a-ring-around-the-sun-or-moon", publishedAt: "2026-11-30",
    title: "What Causes a Ring Around the Sun or Moon?",
    description: "A large halo around the Sun or Moon often comes from ice crystals high in the atmosphere. Learn what a 22-degree halo means and how it differs from a corona.",
    category: "Skywatching", tags: ["Sun halo", "Moon halo", "Ice crystals", "22-degree halo"],
    sources: [
      { label: "National Weather Service: Halos, sundogs, and pillars", url: "https://www.weather.gov/arx/why_halos_sundogs_pillars" },
      { label: "National Weather Service: Atmospheric optical phenomena", url: "https://www.weather.gov/owlie/weird-weather" },
      { label: "NASA APOD: A colorful lunar corona", url: "https://science.nasa.gov/image-article/apod-2015-june-15-a-colorful-lunar-corona/" },
      { label: "NASA: Solar observing safety", url: "https://science.nasa.gov/eclipses/safety/" }
    ],
    relatedPaths: [
      { label: "Earth's blue sky", href: "/guides/why-is-earths-sky-blue" },
      { label: "Earth's shadow and twilight colors", href: "/guides/earth-shadow-and-belt-of-venus" },
      { label: "Safe solar viewing", href: "/guides/solar-eclipses-and-eye-safety" }
    ]
  },
  {
    slug: "why-does-the-sun-look-flattened-at-sunset", publishedAt: "2026-11-30",
    title: "Why Does the Sun Look Flattened at Sunset?",
    description: "The low Sun can look squashed because Earth's atmosphere bends its light unevenly. Understand differential refraction, mirages, and safe observing limits.",
    category: "Skywatching", tags: ["Flattened Sun", "Atmospheric refraction", "Sunset", "Solar mirages"],
    sources: [
      { label: "NASA: Refraction in Earth's atmosphere", url: "https://science.nasa.gov/learn/basics-of-space-flight/chapter6-6/" },
      { label: "NASA APOD: A seemingly square Sun", url: "https://science.nasa.gov/image-article/apod-1998-may-26-a-seemingly-square-sun/" },
      { label: "NASA: Solar viewing safety", url: "https://science.nasa.gov/eclipses/safety/" }
    ],
    relatedPaths: [
      { label: "Why Earth has a blue sky", href: "/guides/why-is-earths-sky-blue" },
      { label: "Atmospheric extinction", href: "/guides/airmass-and-atmospheric-extinction" },
      { label: "The Moon illusion", href: "/guides/moon-illusion-and-supermoons" }
    ]
  },
  {
    slug: "how-can-we-see-the-milky-way-from-inside", publishedAt: "2026-11-30",
    title: "How Can We See the Milky Way From Inside It?",
    description: "The Milky Way's bright band is an inside view along our galaxy's disk. Learn why it crosses the sky and why a top-down galaxy picture is a reconstruction.",
    category: "Deep Space", tags: ["Milky Way band", "Galactic disk", "Dust lanes", "Gaia maps"],
    sources: [
      { label: "NASA Hubble: The Milky Way center at multiple wavelengths", url: "https://science.nasa.gov/asset/hubble/milky-way-center-in-multiple-wavelengths/" },
      { label: "ESA Gaia: A reconstructed top-down Milky Way", url: "https://www.esa.int/media/top-down-view-of-the-milky-way-annotated" },
      { label: "NASA APOD: Gaia reconstructs a side view of our galaxy", url: "https://science.nasa.gov/image-article/apod-2025-may-12-gaia-reconstructs-a-side-view-of-our-galaxy/" }
    ],
    relatedPaths: [
      { label: "Our place in the Milky Way", href: "/guides/galaxies-and-our-milky-way" },
      { label: "When to see the Milky Way", href: "/guides/best-time-to-see-milky-way" },
      { label: "How many stars our galaxy contains", href: "/guides/how-many-stars-in-the-milky-way" }
    ]
  },
  {
    slug: "do-all-stars-have-planets", publishedAt: "2026-11-30",
    title: "Do All Stars Have Planets?",
    description: "Planets are common around stars, but common does not mean every star has a confirmed planet. Explore what surveys reveal and what their limits leave unknown.",
    category: "Deep Space", tags: ["Stars with planets", "Exoplanet frequency", "Detection bias", "Planetary systems"],
    sources: [
      { label: "NASA: Where are exoplanets?", url: "https://science.nasa.gov/exoplanets/where-are-exoplanets/" },
      { label: "NASA: The big exoplanet questions", url: "https://science.nasa.gov/exoplanets/big-questions/" },
      { label: "ESO Supernova: What is an exoplanet?", url: "https://supernova.eso.org/exhibition/0501/?lang=en" }
    ],
    relatedPaths: [
      { label: "How we find exoplanets", href: "/guides/how-we-find-exoplanets" },
      { label: "Can planets orbit two stars?", href: "/guides/can-a-planet-orbit-two-stars" },
      { label: "What the habitable zone means", href: "/guides/what-the-habitable-zone-means" }
    ]
  },
  {
    slug: "how-do-stars-get-their-names", publishedAt: "2026-11-30",
    title: "How Do Stars Get Their Names?",
    description: "Stars can have traditional names and several catalog identifiers. Learn who standardizes names, why numbers matter, and what a purchased certificate does not do.",
    category: "Astronomy Basics", tags: ["Star names", "Star catalogs", "IAU", "Bayer designations"],
    sources: [
      { label: "IAU: Astronomy frequently asked questions", url: "https://www.iau.org/IAU/IAU/Astronomy-FAQs/FAQs.aspx" },
      { label: "ESA Hipparcos catalog: Identification charts and naming tables", url: "https://vizier.cfa.harvard.edu/vizier/ftp/cats/more/HIP/cdroms/docs/vol1/sect2_10.pdf" },
      { label: "IAU: Star names reflecting global astronomical culture", url: "https://www.iau.org/IAU/IAU/News/Ann2026/New-Star-Names-2026.aspx" }
    ],
    relatedPaths: [
      { label: "Constellations and charts", href: "/guides/constellations-and-star-charts" },
      { label: "Finding Sirius", href: "/guides/how-to-find-sirius" },
      { label: "The closest stars", href: "/guides/closest-star-to-earth" }
    ]
  },
  {
    slug: "what-is-a-light-echo", publishedAt: "2026-11-30",
    title: "What Is a Light Echo in Space?",
    description: "A light echo reveals dust as an old flash reaches it along longer paths. Learn why its changing shape can look faster than light without breaking relativity.",
    category: "Deep Space", tags: ["Light echoes", "Interstellar dust", "V838 Monocerotis", "Infrared echoes"],
    sources: [
      { label: "NASA Hubble: Light echo from V838 Monocerotis", url: "https://science.nasa.gov/asset/hubble/light-echo-from-star-v838-monocerotis/" },
      { label: "NASA Hubble: Light echoes from a red supergiant", url: "https://science.nasa.gov/missions/hubble/light-echoes-from-a-red-supergiant/" },
      { label: "NASA Webb: An infrared light echo reveals interstellar dust", url: "https://science.nasa.gov/missions/webb/nasas-webb-reveals-intricate-layers-of-interstellar-dust-gas/" }
    ],
    relatedPaths: [
      { label: "Why faster-than-light travel is restricted", href: "/guides/why-cant-we-travel-faster-than-light" },
      { label: "How to read space images", href: "/guides/how-to-read-space-images" },
      { label: "Gravitational lensing", href: "/guides/what-is-gravitational-lensing" }
    ]
  },
  {
    slug: "why-does-io-have-so-many-volcanoes", publishedAt: "2026-11-30",
    title: "Why Does Io Have So Many Volcanoes?",
    description: "Jupiter's moon Io is heated by repeated tidal flexing. Discover how neighboring moons maintain its eccentric orbit and what Juno found about its interior.",
    category: "Solar System", tags: ["Io volcanoes", "Tidal heating", "Orbital resonance", "Juno"],
    sources: [
      { label: "NASA: Io facts", url: "https://science.nasa.gov/jupiter/jupiter-moons/io/facts/" },
      { label: "NASA Juno: The source of Io's volcanic activity", url: "https://www.nasa.gov/missions/juno/nasas-juno-mission-uncovers-heart-of-jovian-moons-volcanic-rage/" },
      { label: "NASA Space Place: High tide on Io", url: "https://spaceplace.nasa.gov/io-tides/en/" }
    ],
    relatedPaths: [
      { label: "Jupiter and its moons", href: "/guides/observing-jupiter-and-its-moons" },
      { label: "Europa and Enceladus' oceans", href: "/guides/europa-and-enceladus-oceans" },
      { label: "Why the Moon causes tides", href: "/guides/why-the-moon-causes-tides" }
    ]
  },
  {
    slug: "what-is-the-kuiper-belt", publishedAt: "2026-11-30",
    title: "What Is the Kuiper Belt Beyond Neptune?",
    description: "The Kuiper Belt contains icy worlds beyond Neptune, including Pluto. Learn how it differs from the asteroid belt and Oort Cloud, and what probes have seen.",
    category: "Solar System", tags: ["Kuiper Belt", "Trans-Neptunian objects", "Pluto", "New Horizons"],
    sources: [
      { label: "NASA: Kuiper Belt facts", url: "https://science.nasa.gov/solar-system/kuiper-belt/facts/" },
      { label: "NASA: Exploring the Kuiper Belt", url: "https://science.nasa.gov/solar-system/kuiper-belt/exploration/" },
      { label: "NASA: Arrokoth facts", url: "https://science.nasa.gov/solar-system/kuiper-belt/arrokoth-2014-mu69/facts/" }
    ],
    relatedPaths: [
      { label: "What the Oort Cloud is", href: "/guides/what-is-the-oort-cloud" },
      { label: "Pluto and dwarf planets", href: "/guides/dwarf-planets-pluto-and-ceres" },
      { label: "Contact binaries", href: "/guides/what-is-a-contact-binary" },
      { label: "Where Does the Solar System End?", href: "/guides/where-does-the-solar-system-end" }
    ]
  },
  {
    slug: "can-a-comet-look-like-an-asteroid", publishedAt: "2026-11-30",
    title: "Can a Comet Look Like an Asteroid?",
    description: "An inactive comet can look like an asteroid, while some asteroids release dust. Learn why activity, orbit, and composition do not always fit a simple divide.",
    category: "Solar System", tags: ["Dormant comets", "Active asteroids", "Comet activity", "2003 EH1"],
    sources: [
      { label: "ESA: Types of comets", url: "https://www.esa.int/articles/about-us/directorates/science/comet-interceptor/what-types-of-comets-are-there" },
      { label: "Weissman, Bottke, and Levison: Evolution of comets into asteroids", url: "https://www2.boulder.swri.edu/~bottke/Reprints/Weissman-Bottke-Levison_2002_AstIII_Cometary_Ast.pdf" },
      { label: "INAF: Active asteroids and causes of activity", url: "https://www.oas.inaf.it/en/active-asteroids/" },
      { label: "NASA: The Quadrantids' unusual parent body", url: "https://science.nasa.gov/solar-system/meteors-meteorites/quadrantids/" },
      { label: "NASA Earth Observatory: Watching meteors from space", url: "https://science.nasa.gov/earth/earth-observatory/watching-meteors-from-space-146171/" }
    ],
    relatedPaths: [
      { label: "Asteroids, comets, and meteorites", href: "/guides/asteroids-comets-and-meteorites" },
      { label: "Why comets have tails", href: "/guides/why-comets-have-tails" },
      { label: "Why comet brightness is uncertain", href: "/guides/why-comet-brightness-is-hard-to-predict" }
    ]
  },
  {
    slug: "what-is-a-contact-binary", publishedAt: "2026-11-30",
    title: "What Is a Contact Binary in the Solar System?",
    description: "Some small worlds have two lobes joined at a neck. Explore what Arrokoth and comet 67P reveal about gentle mergers, later erosion, and planet formation.",
    category: "Solar System", tags: ["Contact binary", "Arrokoth", "Comet 67P", "Planetesimal formation"],
    sources: [
      { label: "NASA: Arrokoth's two-lobed shape", url: "https://science.nasa.gov/solar-system/kuiper-belt/arrokoth-2014-mu69/facts/" },
      { label: "ESA Rosetta: How comet 67P got its shape", url: "https://blogs.esa.int/rosetta/2015/09/28/how-rosettas-comet-got-its-shape/" },
      { label: "ESA: Rosetta's comet sculpted by stress", url: "https://www.esa.int/Science_Exploration/Space_Science/Rosetta/Rosetta_s_comet_sculpted_by_stress" }
    ],
    relatedPaths: [
      { label: "Explore the Kuiper Belt", href: "/guides/what-is-the-kuiper-belt" },
      { label: "Why asteroids have moons", href: "/guides/why-do-some-asteroids-have-moons" },
      { label: "Why many small bodies are not round", href: "/guides/why-are-planets-round" }
    ]
  },
  {
    slug: "why-is-moon-dust-dangerous", publishedAt: "2026-11-27",
    title: "Why Is Moon Dust So Dangerous?",
    description: "Lunar dust is sharp, abrasive, and hard to keep out of equipment. Discover why it clings to spacesuits and what makes it a challenge for lunar exploration.",
    category: "Moon", tags: ["Lunar dust", "Regolith", "Spacesuits", "Lunar exploration"],
    sources: [
      { label: "NASA: What is lunar regolith?", url: "https://science.nasa.gov/biological-physical/what-is-lunar-regolith/" },
      { label: "NASA Kennedy: Technology that guards against lunar dust", url: "https://www.nasa.gov/centers-and-facilities/kennedy/nasa-technology-helps-guard-against-lunar-dust/" },
      { label: "NASA: Experiments with highly charged Moon dust", url: "https://www.nasa.gov/missions/artemis/nasa-experiment-sheds-light-on-highly-charged-moon-dust/" }
    ],
    relatedPaths: [
      { label: "Why spacewalk suits are white", href: "/guides/why-are-spacesuits-white" },
      { label: "Does the Moon have an atmosphere?", href: "/guides/does-the-moon-have-an-atmosphere" },
      { label: "How long lunar footprints last", href: "/guides/how-long-do-footprints-last-on-the-moon" },
      { label: "Lunar maria and highlands", href: "/guides/lunar-maria-and-highlands" }
    ]
  },
  {
    slug: "how-hot-and-cold-is-the-moon", publishedAt: "2026-11-27",
    title: "How Hot and Cold Does the Moon Get?",
    description: "The Moon can be scorching in sunlight and intensely cold in darkness. Learn why surface temperature depends on location, local time, and terrain.",
    category: "Moon", tags: ["Moon temperature", "Lunar night", "Polar cold traps", "Diviner"],
    sources: [
      { label: "NASA: Moon facts", url: "https://science.nasa.gov/moon/facts/" },
      { label: "NASA: Weather on the Moon", url: "https://science.nasa.gov/moon/weather-on-the-moon/" },
      { label: "NASA LRO: Mapping lunar temperature variations", url: "https://science.nasa.gov/wp-content/uploads/2024/01/lrolitho7temperaturevariation27may2014.pdf" }
    ],
    relatedPaths: [
      { label: "How Mercury can have ice", href: "/guides/how-can-mercury-have-ice" },
      { label: "Why space can be cold", href: "/guides/why-is-space-cold" },
      { label: "Explore lunar phases", href: "/moon" },
      { label: "Is There Water on the Moon?", href: "/guides/is-there-water-on-the-moon" }
    ]
  },
  {
    slug: "how-long-do-footprints-last-on-the-moon", publishedAt: "2026-11-27",
    title: "How Long Do Footprints Last on the Moon?",
    description: "Apollo tracks survive without wind or rain, but the Moon is not an untouched museum. Explore how impacts slowly change the surface and erase traces.",
    category: "Moon", tags: ["Apollo footprints", "Lunar surface", "Impact gardening", "LRO"],
    sources: [
      { label: "NASA: About Lunar Reconnaissance Orbiter", url: "https://science.nasa.gov/mission/lro/about/" },
      { label: "NASA SVS: Gardening rates on the Moon", url: "https://svs.gsfc.nasa.gov/4505/" },
      { label: "NASA: The dynamic Moon", url: "https://science.nasa.gov/resource/dynamic-moon/" }
    ],
    relatedPaths: [
      { label: "Can you see Apollo landing sites?", href: "/guides/can-you-see-apollo-landing-sites-from-earth" },
      { label: "Why lunar dust is troublesome", href: "/guides/why-is-moon-dust-dangerous" },
      { label: "Why the Moon has so many craters", href: "/guides/why-does-the-moon-have-so-many-craters" }
    ]
  },
  {
    slug: "can-you-see-great-wall-from-space", publishedAt: "2026-11-27",
    title: "Can You See the Great Wall of China From Space?",
    description: "The Great Wall is not visible from the Moon with unaided eyes. Understand why altitude, contrast, and camera lenses matter more than a landmark's length.",
    category: "Earth Observation", tags: ["Great Wall from space", "Astronaut photography", "Resolution", "Earth observation"],
    sources: [
      { label: "NASA: Photographing the Great Wall", url: "https://www.nasa.gov/image-article/great-wall/" },
      { label: "NASA history: Great Wall less great from space", url: "https://www.nasa.gov/wp-content/uploads/static/history/PDFs/great_wall_less_great_from_space.pdf" }
    ],
    relatedPaths: [
      { label: "Why stars disappear in space photos", href: "/guides/why-no-stars-in-space-photos" },
      { label: "How to read space images", href: "/guides/how-to-read-space-images" },
      { label: "Reading Landsat images", href: "/guides/read-landsat-false-color-images" }
    ]
  },
  {
    slug: "how-do-astronauts-sleep", publishedAt: "2026-11-27",
    title: "How Do Astronauts Sleep in Space?",
    description: "Astronauts use secured sleeping bags rather than ordinary beds. Learn how ventilation, light, and schedules make sleeping in microgravity possible.",
    category: "Missions", tags: ["Sleeping in space", "Astronaut life", "Microgravity", "ISS"],
    sources: [
      { label: "Canadian Space Agency: Sleeping in space", url: "https://www.asc-csa.gc.ca/eng/astronauts/living-in-space/sleeping-in-space.asp" },
      { label: "NASA: Fundamentals of human health", url: "https://www.nasa.gov/reference/fundamentals-of-human-health/" },
      { label: "NASA: Sleep accommodations technical brief", url: "https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-041-sleep-accommodations.pdf" }
    ],
    relatedPaths: [
      { label: "How space toilets work", href: "/guides/how-do-space-toilets-work" },
      { label: "Why astronauts float", href: "/guides/why-astronauts-float-in-microgravity" },
      { label: "How astronauts drink water", href: "/guides/how-do-astronauts-drink-water" },
      { label: "Why astronauts grow taller", href: "/guides/why-do-astronauts-grow-taller-in-space" }
    ]
  },
  {
    slug: "how-do-astronauts-drink-water", publishedAt: "2026-11-27",
    title: "How Do Astronauts Drink Water in Space?",
    description: "Water does not pour normally in microgravity. Discover how sealed pouches, straws, surface tension, and specially shaped cups help astronauts drink.",
    category: "Missions", tags: ["Drinking in space", "Surface tension", "Capillary cups", "Microgravity"],
    sources: [
      { label: "NASA SVS: Drinking in zero gravity", url: "https://svs.gsfc.nasa.gov/11412/" },
      { label: "NASA: Capillary beverage experiment aboard the ISS", url: "https://www.nasa.gov/blogs/stationreport/2015/07/08/iss-daily-summary-report-07-08-15/" },
      { label: "NASA history: Andy Thomas on everyday life aboard Mir", url: "https://www.nasa.gov/history/SP-4225/documentation/thomas-letters/typical.htm" }
    ],
    relatedPaths: [
      { label: "Can astronauts cry in space?", href: "/guides/can-astronauts-cry-in-space" },
      { label: "Sleeping in space", href: "/guides/how-do-astronauts-sleep" },
      { label: "What microgravity means", href: "/guides/why-astronauts-float-in-microgravity" },
      { label: "What space smells like", href: "/guides/what-does-space-smell-like" },
      { label: "How Do Astronauts Get Oxygen in Space?", href: "/guides/how-do-astronauts-get-oxygen" },
      { label: "How Do Astronauts Eat in Space?", href: "/guides/how-do-astronauts-eat-in-space" }
    ]
  },
  {
    slug: "how-do-rockets-work-in-space", publishedAt: "2026-11-27",
    title: "How Do Rockets Work in Space Without Air?",
    description: "Rockets do not need air to push against. Learn how exhaust momentum produces thrust, why oxidizer travels onboard, and why spacecraft can coast.",
    category: "Space Science", tags: ["Rocket thrust", "Vacuum", "Momentum", "Oxidizer"],
    sources: [
      { label: "NASA Glenn: Rocket thrust", url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/rocket-thrust/" },
      { label: "NASA Glenn: Newton's laws of motion", url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/" }
    ],
    relatedPaths: [
      { label: "How Do Ion Engines Work?", href: "/guides/how-do-ion-engines-work" },
      { label: "Can fire burn in space?", href: "/guides/can-fire-burn-in-space" },
      { label: "Why rockets curve after launch", href: "/guides/why-do-rockets-curve-after-launch" },
      { label: "Rocket stages and deployment", href: "/guides/rocket-stages-fairings-and-deployment" },
      { label: "Orbits and Lagrange points", href: "/guides/orbits-and-lagrange-points" },
      { label: "How Do Spacecraft Steer Without Air?", href: "/guides/how-do-spacecraft-steer-in-space" }
    ]
  },
  {
    slug: "why-do-rockets-curve-after-launch", publishedAt: "2026-11-27",
    title: "Why Do Rockets Curve After Launch?",
    description: "An orbital rocket must gain sideways speed, not just altitude. Learn why launch paths bend, what a gravity turn does, and why camera views can mislead.",
    category: "Missions", tags: ["Launch trajectory", "Gravity turn", "Orbital speed", "Rocket flight"],
    sources: [
      { label: "NASA Glenn: Flight to orbit", url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/flight-to-orbit/" },
      { label: "NASA Glenn: Rocket rotations", url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/rocket-rotations/" },
      { label: "NASA technical study: Gravity-turn launch trajectories", url: "https://ntrs.nasa.gov/api/citations/20150000182/downloads/20150000182.pdf" }
    ],
    relatedPaths: [
      { label: "Launch windows and countdowns", href: "/guides/rocket-launch-windows-and-countdowns" },
      { label: "How rockets work in a vacuum", href: "/guides/how-do-rockets-work-in-space" },
      { label: "Why Earth does not fall into the Sun", href: "/guides/why-doesnt-earth-fall-into-the-sun" }
    ]
  },
  {
    slug: "what-is-space-junk", publishedAt: "2026-11-27",
    title: "What Is Space Junk, and Why Is It Dangerous?",
    description: "Space junk includes dead satellites, rocket stages, and tiny fragments. Understand collision risk, tracking limits, and why preventing debris matters.",
    category: "Space Science", tags: ["Space junk", "Orbital debris", "Collision avoidance", "Space sustainability"],
    sources: [
      { label: "NASA: What is orbital debris?", url: "https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-orbital-debris/" },
      { label: "ESA: Space debris frequently asked questions", url: "https://www.esa.int/articles/space-debris-faq-frequently-asked-questions" },
      { label: "ESA: The impact of space debris", url: "https://www.esa.int/media/the-impact-of-space-debris" }
    ],
    relatedPaths: [
      { label: "Weather satellite orbits", href: "/guides/weather-satellite-orbits" },
      { label: "Why astronauts float in orbit", href: "/guides/why-astronauts-float-in-microgravity" },
      { label: "Starlink trains in the sky", href: "/guides/starlink-train-lights-in-sky" }
    ]
  },
  {
    slug: "how-do-spacecraft-get-power-far-from-sun", publishedAt: "2026-11-27",
    title: "How Do Spacecraft Get Power Far From the Sun?",
    description: "Deep-space probes can turn radioactive decay into electricity. Learn how RTGs differ from reactors and why some distant missions still use solar panels.",
    category: "Missions", tags: ["Spacecraft power", "RTG", "Radioisotope power", "Solar panels"],
    sources: [
      { label: "NASA: Radioisotope power technology overview", url: "https://science.nasa.gov/planetary-science/programs/radioisotope-power-systems/overview/" },
      { label: "NASA: Radioisotope power systems FAQ", url: "https://science.nasa.gov/planetary-science/programs/radioisotope-power-systems/faq/" },
      { label: "NASA: Cassini's electrical power and propulsion", url: "https://science.nasa.gov/missions/cassini/insiders-cassini-power-propulsion-and-andrew-ging/" }
    ],
    relatedPaths: [
      { label: "Why spacecraft look gold-wrapped", href: "/guides/why-do-spacecraft-have-gold-foil" },
      { label: "Deep-space communication", href: "/guides/deep-space-communication-and-light-delay" },
      { label: "Gravity assists", href: "/guides/gravity-assists-and-spacecraft-flybys" },
      { label: "How rockets produce thrust", href: "/guides/how-do-rockets-work-in-space" }
    ]
  },
  {
    slug: "why-do-we-have-leap-years", publishedAt: "2026-11-27",
    title: "Why Do We Have Leap Years?",
    description: "Earth's seasonal year is not exactly 365 days. Understand February 29, the Gregorian leap-year rule, and why 2000 was a leap year but 2100 will not be.",
    category: "Astronomy Basics", tags: ["Leap years", "Gregorian calendar", "Tropical year", "Earth orbit"],
    sources: [
      { label: "US Naval Observatory: Leap years", url: "https://aa.usno.navy.mil/faq/leap_years" },
      { label: "US Naval Observatory: Introduction to calendars", url: "https://aa.usno.navy.mil/faq/calendars" },
      { label: "US Naval Observatory: Seasons and Earth's orbit", url: "https://aa.usno.navy.mil/faq/seasons_orbit" }
    ],
    relatedPaths: [
      { label: "Why Earth has seasons", href: "/guides/why-earth-has-seasons" },
      { label: "December solstice 2026", href: "/guides/december-solstice-2026" },
      { label: "How long a day is on each planet", href: "/guides/how-long-is-a-day-on-each-planet" }
    ]
  },
  {
    slug: "why-are-sunspots-dark", publishedAt: "2026-11-27",
    title: "Why Are Sunspots Dark if the Sun Is So Hot?",
    description: "Sunspots are cooler than the surrounding photosphere, not cold holes. Learn how magnetic fields affect heat flow and why contrast makes them look dark.",
    category: "Space Science", tags: ["Sunspots", "Solar magnetic field", "Photosphere", "Solar safety"],
    sources: [
      { label: "NASA: Sunspots and the solar maximum", url: "https://science.nasa.gov/earth/earth-observatory/sunspots-and-the-solar-max/" },
      { label: "NASA: A sunspot up close", url: "https://science.nasa.gov/image-article/apod-2005-november-6-a-sunspot-up-close/" },
      { label: "NASA: Solar viewing safety", url: "https://science.nasa.gov/eclipses/safety/" }
    ],
    relatedPaths: [
      { label: "How hot the Sun is", href: "/guides/how-hot-is-the-sun" },
      { label: "Solar flares versus mass ejections", href: "/guides/solar-flares-versus-coronal-mass-ejections" },
      { label: "Safe eclipse viewing", href: "/guides/solar-eclipses-and-eye-safety" },
      { label: "What Is the Solar Cycle?", href: "/guides/what-is-the-solar-cycle" }
    ]
  },
  {
    slug: "what-is-the-solar-wind", publishedAt: "2026-11-27",
    title: "What Is the Solar Wind?",
    description: "The solar wind is a stream of charged particles, not sunlight or ordinary air. Explore its source, Earth's magnetic shield, and its role in space weather.",
    category: "Space Science", tags: ["Solar wind", "Plasma", "Space weather", "Magnetosphere"],
    sources: [
      { label: "NASA: What is the solar wind?", url: "https://science.nasa.gov/sun/what-is-the-solar-wind/" },
      { label: "NASA: The Heliopedia", url: "https://science.nasa.gov/reference/the-heliopedia/" },
      { label: "NASA: Basics of space flight, the solar system", url: "https://science.nasa.gov/learn/basics-of-space-flight/chapter1-1/" }
    ],
    relatedPaths: [
      { label: "Auroras and space weather", href: "/guides/auroras-and-space-weather" },
      { label: "Why comets have tails", href: "/guides/why-comets-have-tails" },
      { label: "The Sun's hot corona", href: "/guides/why-is-the-suns-corona-hotter-than-its-surface" }
    ]
  },
  {
    slug: "why-is-olympus-mons-so-big", publishedAt: "2026-11-27",
    title: "Why Is Olympus Mons on Mars So Big?",
    description: "Olympus Mons is a vast shield volcano, not a steep Martian Everest. Learn how long-lived volcanism, limited plate motion, and gravity helped build it.",
    category: "Solar System", tags: ["Olympus Mons", "Mars volcanoes", "Shield volcano", "Planetary geology"],
    sources: [
      { label: "ESA: At the foot of Mars' giant volcano", url: "https://www.esa.int/Science_Exploration/Space_Science/Mars_Express/At_the_foot_of_the_Red_Planet_s_giant_volcano" },
      { label: "Musiol and colleagues: Olympus Mons flexure and spreading", url: "https://agupubs.onlinelibrary.wiley.com/doi/full/10.1002/2015JE004896" },
      { label: "USGS: Geologic map of Olympus Mons caldera", url: "https://www.usgs.gov/maps/geologic-map-olympus-mons-caldera-mars" }
    ],
    relatedPaths: [
      { label: "Mars' red color and observing", href: "/guides/mars-red-color-and-observing" },
      { label: "How Mars lost its atmosphere", href: "/guides/how-did-mars-lose-its-atmosphere" },
      { label: "How ice volcanoes exist", href: "/guides/how-can-ice-volcanoes-exist" }
    ]
  },
  {
    slug: "can-meteorites-come-from-mars", publishedAt: "2026-11-27",
    title: "Can Meteorites on Earth Come From Mars?",
    description: "Some meteorites really are pieces of Mars. Discover how impacts launch rocks between planets and how trapped gases help scientists identify their origin.",
    category: "Solar System", tags: ["Martian meteorites", "Trapped gases", "Impact ejecta", "Viking"],
    sources: [
      { label: "NASA: Meteors and meteorites facts", url: "https://science.nasa.gov/solar-system/meteors-meteorites/facts/" },
      { label: "NASA: Cleaning and identifying a Martian meteorite", url: "https://science.nasa.gov/resource/cleaning-a-martian-meteorite/" },
      { label: "NASA technical report: The SNC meteorites are from Mars", url: "https://ntrs.nasa.gov/search.jsp?R=20000085942" }
    ],
    relatedPaths: [
      { label: "Asteroids, comets, and meteorites", href: "/guides/asteroids-comets-and-meteorites" },
      { label: "Asteroid sample return", href: "/guides/asteroid-sample-return" },
      { label: "Mars' atmosphere", href: "/guides/how-did-mars-lose-its-atmosphere" }
    ]
  },
  {
    slug: "why-do-some-asteroids-have-moons", publishedAt: "2026-11-27",
    title: "Why Do Some Asteroids Have Moons?",
    description: "Even small asteroids can have companions. Learn how rotation and collisions can create asteroid moons and why binary systems matter for planetary defense.",
    category: "Asteroids", tags: ["Asteroid moons", "Binary asteroids", "Rotational fission", "Didymos"],
    sources: [
      { label: "NASA: Didymos and Dimorphos", url: "https://science.nasa.gov/solar-system/asteroids/didymos/" },
      { label: "ESA: Didymos and Dimorphos", url: "https://www.esa.int/articles/about-us/directorates/operations/space-safety/hera/didymos-and-dimorphos" },
      { label: "NASA: Asteroid facts", url: "https://science.nasa.gov/solar-system/asteroids/facts/" }
    ],
    relatedPaths: [
      { label: "Joined lobes versus orbiting companions", href: "/guides/what-is-a-contact-binary" },
      { label: "How planetary defense works", href: "/guides/how-planetary-defense-works" },
      { label: "Asteroid light curves and rotation", href: "/guides/asteroid-light-curves-and-rotation" },
      { label: "Can moons have moons?", href: "/guides/can-moons-have-moons" }
    ]
  },
  {
    slug: "what-is-antimatter", publishedAt: "2026-11-27",
    title: "What Is Antimatter, and Is It Real?",
    description: "Antimatter is real, but it is not dark matter or ready-made starship fuel. Learn what antiparticles are, what annihilation means, and why storage is hard.",
    category: "Space Science", tags: ["Antimatter", "Antiparticles", "Annihilation", "CERN"],
    sources: [
      { label: "CERN: Antimatter", url: "https://home.cern/science/physics/antimatter/" },
      { label: "CERN: First atoms of antimatter", url: "https://home.cern/first-atoms-antimatter-produced-cern/" },
      { label: "CERN: The ALPHA antihydrogen experiment", url: "https://home.cern/science/experiments/alpha" }
    ],
    relatedPaths: [
      { label: "Dark matter versus dark energy", href: "/guides/dark-matter-vs-dark-energy" },
      { label: "Why faster-than-light travel is difficult", href: "/guides/why-cant-we-travel-faster-than-light" },
      { label: "Can black holes evaporate?", href: "/guides/can-black-holes-evaporate" }
    ]
  },
  {
    slug: "where-does-gold-come-from-in-space", publishedAt: "2026-11-27",
    title: "Where Does Gold Come From in Space?",
    description: "Gold's atoms formed before Earth existed. Explore rapid neutron capture, neutron-star mergers, and why the full cosmic origin of heavy elements is complex.",
    category: "Deep Space", tags: ["Origin of gold", "R-process", "Neutron star mergers", "Kilonova"],
    sources: [
      { label: "ESO: First light from a gravitational-wave source", url: "https://www.hq.eso.org/public/news/eso1733/" },
      { label: "NASA: Where does gold come from?", url: "https://science.nasa.gov/universe/stars/neutron-stars/magnetars/where-does-gold-come-from-nasa-data-has-clues/" },
      { label: "NASA: A neutron-star merger's cosmic explosion", url: "https://science.nasa.gov/missions/fermi/nasa-missions-probe-game-changing-cosmic-explosion/" }
    ],
    relatedPaths: [
      { label: "Neutron stars and pulsars", href: "/guides/neutron-stars-and-pulsars" },
      { label: "Gravitational waves and LIGO", href: "/guides/gravitational-waves-and-ligo" },
      { label: "What a magnetar is", href: "/guides/what-is-a-magnetar" }
    ]
  },
  {
    slug: "what-is-gravitational-lensing", publishedAt: "2026-11-27",
    title: "What Is Gravitational Lensing?",
    description: "Gravity can bend a distant object's light into arcs, rings, or multiple images. Learn how gravitational lenses reveal galaxies, planets, and unseen mass.",
    category: "Deep Space", tags: ["Gravitational lensing", "Einstein rings", "Microlensing", "Dark matter"],
    sources: [
      { label: "NASA Hubble: Gravitational lenses", url: "https://science.nasa.gov/mission/hubble/science/universe-uncovered/hubbles-gravitational-lenses/" },
      { label: "NASA Roman: Microlensing", url: "https://science.nasa.gov/mission/roman-space-telescope/microlensing/" },
      { label: "ESA: Weak lensing and dark matter", url: "https://www.esa.int/ESA_Multimedia/Videos/2024/09/Weak_gravitational_lensing_how_Euclid_maps_dark_matter" }
    ],
    relatedPaths: [
      { label: "What Is an Einstein Ring?", href: "/guides/what-is-an-einstein-ring" },
      { label: "Dark matter and dark energy", href: "/guides/dark-matter-vs-dark-energy" },
      { label: "How we find exoplanets", href: "/guides/how-we-find-exoplanets" },
      { label: "Webb and Hubble compared", href: "/guides/webb-and-hubble-compared" }
    ]
  },
  {
    slug: "how-do-we-know-what-is-inside-the-sun", publishedAt: "2026-11-27",
    title: "How Do We Know What Is Inside the Sun?",
    description: "We cannot photograph the Sun's core directly. Discover how solar oscillations, neutrinos, and physics let scientists test what happens beneath the surface.",
    category: "Space Science", tags: ["Inside the Sun", "Helioseismology", "Solar neutrinos", "Nuclear fusion"],
    sources: [
      { label: "NASA and ESA SOHO: Interior solar oscillations", url: "https://soho.nascom.nasa.gov/gallery/Helioseismology/mdi004.html" },
      { label: "NASA: The science of stellar sound waves", url: "https://science.nasa.gov/universe/exoplanets/symphony-of-stars-the-science-of-stellar-sound-waves/" },
      { label: "Arthur McDonald: SNO solar neutrino Nobel lecture", url: "https://www.nobelprize.org/uploads/2018/06/mcdonald-lecture.pdf" }
    ],
    relatedPaths: [
      { label: "How hot the Sun is", href: "/guides/how-hot-is-the-sun" },
      { label: "How the Sun burns without oxygen", href: "/guides/how-does-the-sun-burn-without-oxygen" },
      { label: "How spectroscopy reads starlight", href: "/guides/spectroscopy-reading-starlight" }
    ]
  },
  {
    slug: "why-no-stars-in-space-photos", publishedAt: "2026-11-26",
    title: "Why Are There No Stars in Space Photos?",
    description: "Stars are still there in Apollo and spacecraft photos. Learn how exposure, bright foregrounds, and camera settings determine which light gets recorded.",
    category: "Space Science", tags: ["Stars in space photos", "Apollo photography", "Camera exposure", "Dynamic range"],
    sources: [
      { label: "NASA Earth Observatory: Where are the stars?", url: "https://science.nasa.gov/blogs/earth-matters/2011/09/28/where-are-the-stars/" },
      { label: "NASA Johnson: Astronaut photography frequently asked questions", url: "https://eol.jsc.nasa.gov/FAQ/default.htm" }
    ],
    relatedPaths: [
      { label: "How to read space images", href: "/guides/how-to-read-space-images" },
      { label: "Can you see the Apollo landing sites?", href: "/guides/can-you-see-apollo-landing-sites-from-earth" },
      { label: "Photograph the night sky with a phone", href: "/guides/photographing-the-night-sky-with-a-phone" }
    ]
  },
  {
    slug: "does-the-moon-have-moonquakes", publishedAt: "2026-11-26",
    title: "Does the Moon Have Earthquakes? Moonquakes Explained",
    description: "The Moon shakes from tidal stress, cooling, impacts, and temperature changes. Discover what Apollo measured and why moonquakes matter for lunar bases.",
    category: "Moon", tags: ["Moonquakes", "Lunar geology", "Apollo seismometers", "Lunar exploration"],
    sources: [
      { label: "NASA: Moonquakes", url: "https://science.nasa.gov/moon/moonquakes/" },
      { label: "NASA: Shrinking Moon and south-pole faults", url: "https://www.nasa.gov/solar-system/moon/shrinking-moon-causing-moonquakes-and-faults-near-lunar-south-pole/" },
      { label: "NASA: Apollo samples and LRO help forecast moonquakes", url: "https://science.nasa.gov/solar-system/moon/nasas-apollo-samples-lro-help-scientists-forecast-moonquakes/" }
    ],
    relatedPaths: [
      { label: "Why the Moon has so many craters", href: "/guides/why-does-the-moon-have-so-many-craters" },
      { label: "Lunar maria and highlands", href: "/guides/lunar-maria-and-highlands" },
      { label: "Explore the Moon", href: "/moon" }
    ]
  },
  {
    slug: "why-is-the-moon-rusting", publishedAt: "2026-11-26",
    title: "Why Is the Moon Rusting Without Much Air?",
    description: "Researchers found signs of hematite near the lunar poles. Explore how Earth's oxygen might help form rust, and why the explanation is still being tested.",
    category: "Moon", tags: ["Lunar rust", "Hematite", "Chandrayaan-1", "Earth magnetotail"],
    sources: [
      { label: "NASA JPL: The Moon is rusting", url: "https://www.jpl.nasa.gov/news/the-moon-is-rusting-and-researchers-want-to-know-why/" },
      { label: "University of Hawaii: Earth's oxygen and lunar hematite", url: "https://manoa.hawaii.edu/news/article.php?aId=10866" },
      { label: "Li and colleagues: Widespread hematite at high lunar latitudes", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7467685/" },
      { label: "Zeng and colleagues: Laboratory tests of Earth-wind oxidation", url: "https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2025GL116170" }
    ],
    relatedPaths: [
      { label: "Does the Moon have an atmosphere?", href: "/guides/does-the-moon-have-an-atmosphere" },
      { label: "How spectroscopy identifies materials", href: "/guides/spectroscopy-reading-starlight" },
      { label: "What causes moonquakes?", href: "/guides/does-the-moon-have-moonquakes" }
    ]
  },
  {
    slug: "why-does-mercury-have-a-tail", publishedAt: "2026-11-26",
    title: "Why Does Mercury Have a Tail Like a Comet?",
    description: "Mercury trails a faint stream of sodium atoms pushed by sunlight. Learn where the atoms come from and why this rocky planet is not becoming a comet.",
    category: "Solar System", tags: ["Mercury tail", "Sodium atoms", "Exosphere", "MESSENGER"],
    sources: [
      { label: "NASA: Mercury's sodium tail, observed by MESSENGER", url: "https://science.nasa.gov/photojournal/mercurys-sodium-tail/" },
      { label: "NASA: Mercury facts and exosphere", url: "https://science.nasa.gov/mercury/facts/" },
      { label: "NASA APOD: Imaging Mercury's sodium tail", url: "https://science.nasa.gov/image-article/apod-2020-july-8-mercurys-sodium-tail/" }
    ],
    relatedPaths: [
      { label: "How Mercury can have ice", href: "/guides/how-can-mercury-have-ice" },
      { label: "Why comets have tails", href: "/guides/why-comets-have-tails" },
      { label: "How to see Mercury", href: "/guides/how-to-see-mercury" }
    ]
  },
  {
    slug: "why-does-saturn-have-a-hexagon", publishedAt: "2026-11-26",
    title: "Why Does Saturn Have a Hexagon at Its North Pole?",
    description: "Saturn's six-sided feature is a vast atmospheric jet, not a solid structure. Explore Cassini's observations and the wave models that try to explain it.",
    category: "Solar System", tags: ["Saturn hexagon", "Polar jet stream", "Cassini", "Planetary weather"],
    sources: [
      { label: "NASA Cassini: Saturn's hexagon in motion", url: "https://science.nasa.gov/mission/cassini/science/saturn/hexagon-in-motion/" },
      { label: "Morales-Juberias and colleagues: Modeling Saturn's hexagonal jet", url: "https://doi.org/10.1088/2041-8205/806/1/l18" },
      { label: "NASA: Spring reveals Saturn's hexagon jet stream", url: "https://science.nasa.gov/resource/spring-reveals-saturns-hexagon-jet-stream/" }
    ],
    relatedPaths: [
      { label: "Saturn's rings and changing views", href: "/guides/saturn-rings-and-changing-views" },
      { label: "Why Jupiter has stripes", href: "/guides/why-does-jupiter-have-stripes" },
      { label: "Does it rain on Titan?", href: "/guides/does-it-rain-on-titan" }
    ]
  },
  {
    slug: "why-does-jupiter-have-stripes", publishedAt: "2026-11-26",
    title: "Why Does Jupiter Have Stripes?",
    description: "Jupiter's bright zones and dark belts trace clouds and powerful jet streams. Learn how rotation, atmospheric chemistry, and Juno's data explain the bands.",
    category: "Solar System", tags: ["Jupiter stripes", "Belts and zones", "Juno", "Gas giant weather"],
    sources: [
      { label: "NASA: Jupiter facts and atmosphere", url: "https://science.nasa.gov/jupiter/jupiter-facts/" },
      { label: "NASA Juno: Deep atmospheric jet streams", url: "https://science.nasa.gov/mission/juno/" }
    ],
    relatedPaths: [
      { label: "Observe Jupiter and its moons", href: "/guides/observing-jupiter-and-its-moons" },
      { label: "Can you land on Jupiter?", href: "/guides/can-you-land-on-jupiter" },
      { label: "Saturn's six-sided jet stream", href: "/guides/why-does-saturn-have-a-hexagon" },
      { label: "Why Is Jupiter's Great Red Spot Shrinking?", href: "/guides/why-is-jupiters-great-red-spot-shrinking" }
    ]
  },
  {
    slug: "does-it-rain-diamonds-on-neptune", publishedAt: "2026-11-26",
    title: "Does It Really Rain Diamonds on Neptune?",
    description: "Diamond rain is supported by high-pressure experiments, not direct weather photos of Neptune. Learn what the labs show and what remains uncertain.",
    category: "Solar System", tags: ["Diamond rain", "Neptune", "Uranus", "High-pressure experiments"],
    sources: [
      { label: "SLAC: Creating diamond rain in the laboratory", url: "https://www6.slac.stanford.edu/news/2017-08-21-scientists-create-diamond-rain-forms-interior-icy-giant-planets" },
      { label: "SLAC: Oxygen promotes nanodiamond formation", url: "https://www6.slac.stanford.edu/news/2022-09-02-diamond-rain-giant-icy-planets-could-be-more-common" },
      { label: "SLAC: Diamond rain and ice-giant magnetic fields", url: "https://www6.slac.stanford.edu/news/2024-01-08-diamond-rain-icy-planets-offers-clues-magnetic-field-mysteries" }
    ],
    relatedPaths: [
      { label: "Uranus and Neptune: ice giants", href: "/guides/uranus-and-neptune-ice-giants" },
      { label: "Why Uranus lies sideways", href: "/guides/why-is-uranus-tilted-sideways" },
      { label: "A different kind of rain on Titan", href: "/guides/does-it-rain-on-titan" }
    ]
  },
  {
    slug: "how-did-mars-lose-its-atmosphere", publishedAt: "2026-11-26",
    title: "How Did Mars Lose Most of Its Atmosphere?",
    description: "Mars still has air, but far less than Earth. Explore atmospheric escape, MAVEN's argon evidence, and why losing a magnetic field is not the whole story.",
    category: "Solar System", tags: ["Mars atmosphere", "Atmospheric escape", "MAVEN", "Solar wind"],
    sources: [
      { label: "NASA: MAVEN reveals atmospheric loss to space", url: "https://www.nasa.gov/news-release/nasas-maven-reveals-most-of-mars-atmosphere-was-lost-to-space/" },
      { label: "NASA: MAVEN mission science", url: "https://science.nasa.gov/mission/maven/" },
      { label: "NASA: MAVEN observes the disappearing solar wind", url: "https://www.nasa.gov/missions/maven/nasas-maven-observes-the-disappearing-solar-wind/" }
    ],
    relatedPaths: [
      { label: "Why Mars is red", href: "/guides/mars-red-color-and-observing" },
      { label: "Why sunsets on Mars are blue", href: "/guides/why-are-sunsets-blue-on-mars" },
      { label: "Solar flares versus coronal mass ejections", href: "/guides/solar-flares-versus-coronal-mass-ejections" }
    ]
  },
  {
    slug: "can-a-planet-orbit-two-stars", publishedAt: "2026-11-26",
    title: "Can a Planet Orbit Two Stars?",
    description: "Planets with two suns are real. Explore Kepler-16b, how circumbinary orbits work, and why a double sunset does not make a world Earthlike.",
    category: "Deep Space", tags: ["Two suns", "Circumbinary planets", "Kepler-16b", "Binary stars"],
    sources: [
      { label: "NASA JPL: Kepler confirms a planet orbiting two stars", url: "https://www.jpl.nasa.gov/news/nasas-kepler-discovery-confirms-first-planet-orbiting-two-stars/" },
      { label: "NASA: Kepler-16b, almost a real-life Tatooine", url: "https://science.nasa.gov/exoplanets/other-stars-other-worlds/kepler-16-b-almost-a-real-life-tatooine/" }
    ],
    relatedPaths: [
      { label: "How we find exoplanets", href: "/guides/how-we-find-exoplanets" },
      { label: "What the habitable zone means", href: "/guides/what-the-habitable-zone-means" },
      { label: "What is a rogue planet?", href: "/guides/what-is-a-rogue-planet" }
    ]
  },
  {
    slug: "what-is-a-brown-dwarf", publishedAt: "2026-11-26",
    title: "What Is a Brown Dwarf: A Star or a Planet?",
    description: "Brown dwarfs cannot sustain hydrogen fusion like ordinary stars. Learn why they glow, how they cool, and why their boundary with planets is not simple.",
    category: "Deep Space", tags: ["Brown dwarfs", "Failed stars", "Hydrogen fusion", "Substellar objects"],
    sources: [
      { label: "NASA Webb: What makes brown dwarfs unique?", url: "https://science.nasa.gov/mission/webb/science-overview/science-explainers/what-makes-brown-dwarfs-unique/" },
      { label: "NASA: Types of stars and substellar objects", url: "https://science.nasa.gov/universe/stars/types/" },
      { label: "NASA Hubble: Planet or failed star?", url: "https://science.nasa.gov/missions/hubble/planet-or-failed-star-nasas-hubble-telescope-photographs-one-of-smallest-stellar-companions-ever-seen/" }
    ],
    relatedPaths: [
      { label: "How stars are born and die", href: "/guides/how-stars-are-born-and-die" },
      { label: "What is a white dwarf?", href: "/guides/what-is-a-white-dwarf" },
      { label: "Planets without a parent star", href: "/guides/what-is-a-rogue-planet" }
    ]
  },
  {
    slug: "what-is-a-white-hole", publishedAt: "2026-11-26",
    title: "What Is a White Hole, and Do They Exist?",
    description: "A white hole is a theoretical time-reversed black hole, not a confirmed cosmic object. Explore the mathematics, physical problems, and evidence gap.",
    category: "Deep Space", tags: ["White holes", "General relativity", "Black hole theory", "Scientific evidence"],
    sources: [
      { label: "JILA, Andrew Hamilton: White holes and wormholes", url: "https://jila.colorado.edu/~ajsh/bh/schww.html" },
      { label: "JILA, Andrew Hamilton: Limits of idealized black-hole extensions", url: "https://jila.colorado.edu/~ajsh/insidebh/rn.html" },
      { label: "Bianchi and colleagues: A speculative white-hole remnant model", url: "https://arxiv.org/abs/1802.04264" }
    ],
    relatedPaths: [
      { label: "What is inside a black hole?", href: "/guides/what-is-inside-a-black-hole" },
      { label: "Are wormholes real?", href: "/guides/are-wormholes-real" },
      { label: "Can black holes evaporate?", href: "/guides/can-black-holes-evaporate" }
    ]
  },
  {
    slug: "can-light-orbit-a-black-hole", publishedAt: "2026-11-26",
    title: "Can Light Orbit a Black Hole?",
    description: "Light can follow circular paths outside a black hole, but those photon orbits are unstable. Learn how the photon sphere differs from the event horizon.",
    category: "Deep Space", tags: ["Photon sphere", "Light orbits", "Black hole shadow", "Event horizon"],
    sources: [
      { label: "NASA: Anatomy of a black hole", url: "https://science.nasa.gov/universe/black-holes/anatomy/" },
      { label: "JILA, Andrew Hamilton: The photon sphere", url: "https://jila.colorado.edu/~ajsh/courses/insidebh/schw.html" },
      { label: "NASA: Visual distortions near a black hole", url: "https://science.nasa.gov/apod/visual-distortions-near-a-black-hole-and-neutron-star/" }
    ],
    relatedPaths: [
      { label: "Black holes explained", href: "/guides/black-holes-explained" },
      { label: "Why we cannot travel faster than light", href: "/guides/why-cant-we-travel-faster-than-light" },
      { label: "When two black holes merge", href: "/guides/what-happens-when-black-holes-collide" }
    ]
  },
  {
    slug: "what-happens-when-black-holes-collide", publishedAt: "2026-11-26",
    title: "What Happens When Two Black Holes Collide?",
    description: "Two black holes can merge into one while releasing gravitational waves. Follow the inspiral, merger, and ringdown, and discover where the missing mass goes.",
    category: "Deep Space", tags: ["Black hole merger", "Gravitational waves", "LIGO", "GW150914"],
    sources: [
      { label: "LIGO: First gravitational-wave detection", url: "https://www.ligo.caltech.edu/page/press-release-gw150914" },
      { label: "LIGO and Virgo: GW150914 discovery science summary", url: "https://www.ligo.caltech.edu/system/media_files/binaries/301/original/detection-science-summary.pdf" },
      { label: "LIGO and Virgo: GW150914 discovery paper", url: "https://www.ligo.caltech.edu/system/media_files/binaries/306/original/ligo-press-kit.pdf" }
    ],
    relatedPaths: [
      { label: "Gravitational waves and LIGO", href: "/guides/gravitational-waves-and-ligo" },
      { label: "Can light orbit a black hole?", href: "/guides/can-light-orbit-a-black-hole" },
      { label: "What happens when galaxies collide?", href: "/guides/what-happens-when-galaxies-collide" }
    ]
  },
  {
    slug: "what-is-the-oort-cloud", publishedAt: "2026-11-26",
    title: "What Is the Oort Cloud? Have We Actually Seen It?",
    description: "The Oort Cloud is an inferred reservoir of distant icy bodies, not a photographed shell. Learn how comet orbits reveal it and how it differs from the Kuiper Belt.",
    category: "Solar System", tags: ["Oort Cloud", "Long-period comets", "Kuiper Belt", "Solar system boundary"],
    sources: [
      { label: "NASA: Oort Cloud facts", url: "https://science.nasa.gov/solar-system/oort-cloud/facts/" },
      { label: "NASA: Oort Cloud observations and illustrations", url: "https://science.nasa.gov/solar-system/oort-cloud/" },
      { label: "NASA: Solar system scale and regions", url: "https://science.nasa.gov/solar-system/solar-system-facts/" }
    ],
    relatedPaths: [
      { label: "The Kuiper Belt is a different region", href: "/guides/what-is-the-kuiper-belt" },
      { label: "Why comets have tails", href: "/guides/why-comets-have-tails" },
      { label: "Why comet brightness is unpredictable", href: "/guides/why-comet-brightness-is-hard-to-predict" },
      { label: "Astronomical units and light-years", href: "/guides/astronomical-distances-au-and-light-years" }
    ]
  },
  {
    slug: "why-do-galaxies-have-spiral-arms", publishedAt: "2026-11-26",
    title: "Why Do Galaxies Have Spiral Arms?",
    description: "Spiral arms are patterns in galactic disks, not rigid blades. Explore star formation, density waves, and why no single explanation fits every galaxy.",
    category: "Deep Space", tags: ["Spiral galaxies", "Density waves", "Star formation", "Galactic structure"],
    sources: [
      { label: "NASA Hubble: A galactic traffic jam", url: "https://science.nasa.gov/missions/hubble/hubble-spies-galactic-traffic-jam/" },
      { label: "NASA Hubble: The Whirlpool Galaxy and its companion", url: "https://science.nasa.gov/asset/hubble/out-of-this-whirl-the-whirlpool-galaxy-m51-and-companion-galaxy/" },
      { label: "Sellwood and Masters: Spirals in galaxies", url: "https://arxiv.org/abs/2110.05615" }
    ],
    relatedPaths: [
      { label: "Galaxies and our Milky Way", href: "/guides/galaxies-and-our-milky-way" },
      { label: "What happens when galaxies collide?", href: "/guides/what-happens-when-galaxies-collide" },
      { label: "How many stars are in the Milky Way?", href: "/guides/how-many-stars-in-the-milky-way" }
    ]
  },
  {
    slug: "what-is-a-white-dwarf", publishedAt: "2026-11-26",
    title: "What Is a White Dwarf, and Why Does It Still Glow?",
    description: "A white dwarf is a hot, dense stellar remnant, not a small ordinary star. Learn what supports it against gravity and why it can shine without steady fusion.",
    category: "Deep Space", tags: ["White dwarfs", "Stellar remnants", "Electron degeneracy", "Stellar cooling"],
    sources: [
      { label: "NASA Imagine: Introduction to white dwarfs", url: "https://imagine.gsfc.nasa.gov/science/objects/dwarfs1.html" },
      { label: "NASA Imagine: White-dwarf structure and support", url: "https://imagine.gsfc.nasa.gov/science/objects/dwarfs2.html" },
      { label: "Tremblay and colleagues: Crystallization in cooling white dwarfs", url: "https://arxiv.org/abs/1908.00370" }
    ],
    relatedPaths: [
      { label: "Planetary nebulae are not planets", href: "/guides/planetary-nebulae-not-planets" },
      { label: "Nova versus supernova", href: "/guides/nova-vs-supernova" },
      { label: "How brown dwarfs differ", href: "/guides/what-is-a-brown-dwarf" }
    ]
  },
  {
    slug: "how-can-ice-volcanoes-exist", publishedAt: "2026-11-26",
    title: "How Can Ice Volcanoes Exist?",
    description: "Ice volcanoes can erupt water-rich slush instead of molten rock. Explore cryovolcanism on Ceres and why a frozen world can still have a mobile interior.",
    category: "Solar System", tags: ["Ice volcanoes", "Cryovolcanism", "Ceres", "Ahuna Mons"],
    sources: [
      { label: "NASA: Ceres' likely salty-mud cryovolcano", url: "https://www.nasa.gov/missions/nasa-discovers-lonely-mountain-on-ceres-likely-a-salty-mud-cryovolcano/" },
      { label: "NASA JPL: Ceres' geological activity and ice", url: "https://www.jpl.nasa.gov/news/ceres-geological-activity-ice-revealed-in-new-research/" },
      { label: "NASA Dawn: Ceres' brines and geological highlights", url: "https://science.nasa.gov/mission/dawn/toolkit/highlights/" }
    ],
    relatedPaths: [
      { label: "Dwarf planets: Pluto and Ceres", href: "/guides/dwarf-planets-pluto-and-ceres" },
      { label: "Oceans inside Europa and Enceladus", href: "/guides/europa-and-enceladus-oceans" },
      { label: "Methane weather on Titan", href: "/guides/does-it-rain-on-titan" }
    ]
  },
  {
    slug: "does-it-rain-on-titan", publishedAt: "2026-11-26",
    title: "Does It Rain on Titan? A Moon With Methane Weather",
    description: "Titan has rain, rivers, and seas, but its surface weather runs on methane rather than water. Explore the evidence from Cassini and the Huygens lander.",
    category: "Solar System", tags: ["Titan rain", "Methane cycle", "Cassini-Huygens", "Alien weather"],
    sources: [
      { label: "NASA: Titan facts", url: "https://science.nasa.gov/saturn/moons/titan/facts/" },
      { label: "ESA: Rain, winds, and haze during Huygens' descent", url: "https://www.esa.int/Science_Exploration/Space_Science/Results_from_Mars_Express_and_Huygens/Rain_winds_and_haze_during_the_descent_to_Titan" },
      { label: "NASA Cassini: Titan's climate cycle", url: "https://science.nasa.gov/missions/cassini/nine-ways-cassini-matters-no-2/" }
    ],
    relatedPaths: [
      { label: "How ice volcanoes work", href: "/guides/how-can-ice-volcanoes-exist" },
      { label: "Does Neptune have diamond rain?", href: "/guides/does-it-rain-diamonds-on-neptune" },
      { label: "Saturn's polar hexagon", href: "/guides/why-does-saturn-have-a-hexagon" }
    ]
  },
  {
    slug: "what-is-a-magnetar", publishedAt: "2026-11-26",
    title: "What Is a Magnetar? The Universe's Extreme Magnets",
    description: "A magnetar is a neutron star with an exceptionally strong magnetic field. Learn how magnetic stress powers flares and how it differs from a pulsar.",
    category: "Deep Space", tags: ["Magnetars", "Neutron stars", "Magnetic fields", "Stellar flares"],
    sources: [
      { label: "NASA: Neutron stars are weird", url: "https://science.nasa.gov/universe/stories/quick-reads/neutron-stars-are-weird/" },
      { label: "NASA Hubble: Tracking a roaming magnetar", url: "https://science.nasa.gov/missions/hubble/nasas-hubble-tracks-a-roaming-magnetar-of-unknown-origin/" }
    ],
    relatedPaths: [
      { label: "Neutron stars and pulsars", href: "/guides/neutron-stars-and-pulsars" },
      { label: "Nova versus supernova", href: "/guides/nova-vs-supernova" },
      { label: "Another kind of stellar remnant: white dwarfs", href: "/guides/what-is-a-white-dwarf" }
    ]
  },
  {
    slug: "why-do-planets-move-backwards", publishedAt: "2026-11-26",
    title: "Why Do Planets Sometimes Move Backward in the Sky?",
    description: "Retrograde motion is an apparent reversal against the stars, not a planet turning around. Learn why Mars loops and how to recognize the effect yourself.",
    category: "Skywatching", tags: ["Retrograde motion", "Mars", "Planetary orbits", "Observing planets"],
    sources: [
      { label: "NASA: Retrograde Mars, October 2022 skywatching explanation", url: "https://science.nasa.gov/resource/whats-up-october-2022/" },
      { label: "NASA Night Sky Network: The Red Planet", url: "https://science.nasa.gov/solar-system/skywatching/night-sky-network/jan2025-night-sky-notes/" },
      { label: "NASA APOD: A photographic loop of Mars", url: "https://science.nasa.gov/image-article/apod-2003-december-16-retrograde-mars/" }
    ],
    relatedPaths: [
      { label: "Conjunctions and opposition", href: "/guides/planets-conjunctions-and-opposition" },
      { label: "Keep a night-sky observing log", href: "/guides/night-sky-observing-log" },
      { label: "Why Venus actually spins backward", href: "/guides/why-does-venus-spin-backwards" }
    ]
  },
  {
    slug: "december-solstice-2026", publishedAt: "2026-11-25",
    title: "December Solstice 2026: Date, Time, and Shortest Day",
    description: "The December solstice is on 21 December 2026 at 20:50 UTC (02:20 IST on 22 December). See daylight hours by city and why the earliest sunset comes first.",
    category: "Skywatching", tags: ["December solstice", "Winter solstice 2026", "Shortest day of the year", "Earliest sunset"],
    sources: [
      { label: "Royal Museums Greenwich: Winter solstice 2026", url: "https://www.rmg.co.uk/wintersolstice" },
      { label: "NASA Space Place: What causes the seasons?", url: "https://spaceplace.nasa.gov/seasons/en/" },
      { label: "timeanddate: Why the earliest sunset is not on the solstice", url: "https://www.timeanddate.com/astronomy/earliest-sunset.html" }
    ],
    relatedPaths: [
      { label: "Why Earth has seasons", href: "/guides/why-earth-has-seasons" },
      { label: "Civil, nautical, and astronomical twilight", href: "/guides/twilight-civil-nautical-astronomical" },
      { label: "How long a day lasts on other planets", href: "/guides/how-long-is-a-day-on-each-planet" },
      { label: "See upcoming sky events", href: "/events" }
    ]
  },
  {
    slug: "how-old-is-the-universe", publishedAt: "2026-11-25",
    title: "How Old Is the Universe?",
    description: "The universe is about 13.8 billion years old. Learn how the cosmic microwave background and expansion rate give that age, and why the Hubble tension matters.",
    category: "Deep Space", tags: ["Age of the universe", "Big Bang", "Cosmic microwave background", "Hubble tension"],
    sources: [
      { label: "NASA: Overview of the universe's history", url: "https://science.nasa.gov/universe/overview/" },
      { label: "ESA: Planck reveals an almost perfect universe", url: "https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_reveals_an_almost_perfect_Universe" },
      { label: "Planck Collaboration: 2018 cosmological parameters", url: "https://arxiv.org/abs/1807.06209" },
      { label: "NASA Hubble: The Hubble constant and the tension", url: "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-constant-and-tension/" }
    ],
    relatedPaths: [
      { label: "How big is the observable universe?", href: "/guides/how-big-is-the-observable-universe" },
      { label: "Read the cosmic microwave background", href: "/guides/cosmic-microwave-background" },
      { label: "What came before the Big Bang?", href: "/guides/what-was-before-the-big-bang" },
      { label: "Redshift and lookback time", href: "/guides/cosmological-redshift-and-lookback-time" },
      { label: "How Old Is the Earth?", href: "/guides/how-old-is-the-earth" }
    ]
  },
  {
    slug: "how-big-is-the-observable-universe", publishedAt: "2026-11-25",
    title: "How Big Is the Observable Universe?",
    description: "The observable universe is about 93 billion light-years across, not 27.6 billion. Learn why expansion stretches the horizon and what lies beyond it.",
    category: "Deep Space", tags: ["Observable universe", "Size of the universe", "Cosmic expansion", "Cosmic horizon"],
    sources: [
      { label: "Davis and Lineweaver: Expanding confusion about cosmic distances", url: "https://arxiv.org/abs/astro-ph/0310808" },
      { label: "NASA: Overview of the universe's history", url: "https://science.nasa.gov/universe/overview/" },
      { label: "NASA Hubble: The Hubble constant and the tension", url: "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-constant-and-tension/" }
    ],
    relatedPaths: [
      { label: "How old is the universe?", href: "/guides/how-old-is-the-universe" },
      { label: "What is the universe expanding into?", href: "/guides/what-is-the-universe-expanding-into" },
      { label: "Does the universe have a center?", href: "/guides/does-the-universe-have-a-center" },
      { label: "Understand light-years", href: "/guides/astronomical-distances-au-and-light-years" },
      { label: "What Is a Cosmic Void? Is It Really Empty?", href: "/guides/what-is-a-cosmic-void" },
      { label: "How Many Galaxies Are There?", href: "/guides/how-many-galaxies-are-there" }
    ]
  },
  {
    slug: "how-hot-is-the-sun", publishedAt: "2026-11-25",
    title: "How Hot Is the Sun? Core, Surface, and Corona",
    description: "The Sun's core is about 15 million °C, its surface about 5,500 °C, and its corona up to 2 million °C. See why each layer has such a different temperature.",
    category: "Solar System", tags: ["Sun temperature", "Solar core", "Photosphere", "Solar corona"],
    sources: [
      { label: "NASA: Sun facts", url: "https://science.nasa.gov/sun/facts/" },
      { label: "NASA Space Place: How does the Sun produce energy?", url: "https://spaceplace.nasa.gov/sun-heat/en/" },
      { label: "Prša and colleagues: IAU nominal values for solar properties", url: "https://arxiv.org/abs/1605.09001" }
    ],
    relatedPaths: [
      { label: "How we study the Sun's interior", href: "/guides/how-do-we-know-what-is-inside-the-sun" },
      { label: "Why the corona is hotter than the surface", href: "/guides/why-is-the-suns-corona-hotter-than-its-surface" },
      { label: "How the Sun burns without oxygen", href: "/guides/how-does-the-sun-burn-without-oxygen" },
      { label: "What color is the Sun?", href: "/guides/what-color-is-the-sun" },
      { label: "Energy's slow escape from the Sun", href: "/guides/how-long-does-sunlight-take-to-escape-the-sun" }
    ]
  },
  {
    slug: "how-long-does-it-take-to-get-to-mars", publishedAt: "2026-11-25",
    title: "How Long Does It Take to Get to Mars?",
    description: "Most Mars missions take about seven to ten months. Learn why spacecraft follow a curved path, why launch windows open every 26 months, and what speeds a trip.",
    category: "Missions", tags: ["Mars travel time", "Mars launch windows", "Transfer orbits", "Perseverance"],
    sources: [
      { label: "NASA: How long does it take to get to the Moon, Mars, and Jupiter?", url: "https://www.nasa.gov/directorates/smd/how-long-does-it-take-to-get-to-the-moon-mars-jupiter-we-asked-a-nasa-expert-episode-51/" },
      { label: "NASA: Mars 2020 Perseverance mission", url: "https://science.nasa.gov/mission/mars-2020-perseverance/" },
      { label: "NASA Houston We Have a Podcast: Mars is hard", url: "https://www.nasa.gov/podcasts/houston-we-have-a-podcast/mars-is-hard-heres-why-2/" }
    ],
    relatedPaths: [
      { label: "Why Mars looks red", href: "/guides/mars-red-color-and-observing" },
      { label: "How gravity assists work", href: "/guides/gravity-assists-and-spacecraft-flybys" },
      { label: "Launch windows and countdowns", href: "/guides/rocket-launch-windows-and-countdowns" },
      { label: "Why signals from Mars are delayed", href: "/guides/deep-space-communication-and-light-delay" }
    ]
  },
  {
    slug: "how-far-away-is-the-moon", publishedAt: "2026-11-25",
    title: "How Far Away Is the Moon? Distance and Travel Time",
    description: "The Moon averages 384,400 km (238,855 miles) from Earth. See its closest and farthest distances and how long astronauts take to get there.",
    category: "Moon", tags: ["Distance to the Moon", "Perigee and apogee", "Travel time to the Moon", "Apollo 11"],
    sources: [
      { label: "NASA: Moon facts", url: "https://science.nasa.gov/moon/facts/" },
      { label: "NASA: Supermoons, perigee, and apogee", url: "https://science.nasa.gov/moon/supermoons/" },
      { label: "NASA: Apollo 11 mission", url: "https://www.nasa.gov/mission/apollo-11/" },
      { label: "NASA: The Apollo experiment that keeps on giving", url: "https://www.nasa.gov/missions/apollo/apollo-11/the-apollo-experiment-that-keeps-on-giving/" }
    ],
    relatedPaths: [
      { label: "Check the Moon's distance and phase now", href: "/moon" },
      { label: "Why the Moon is moving away", href: "/guides/why-is-the-moon-moving-away" },
      { label: "Supermoons and the Moon illusion", href: "/guides/moon-illusion-and-supermoons" },
      { label: "Can you see the Apollo landing sites?", href: "/guides/can-you-see-apollo-landing-sites-from-earth" }
    ]
  },
  {
    slug: "how-many-stars-in-the-milky-way", publishedAt: "2026-11-25",
    title: "How Many Stars Are in the Milky Way?",
    description: "The Milky Way holds roughly 100 to 400 billion stars. Learn why no one can count them directly, how the estimate is made, and what Gaia has measured.",
    category: "Deep Space", tags: ["Milky Way", "Number of stars", "Gaia", "Red dwarfs"],
    sources: [
      { label: "NASA Imagine the Universe: The Milky Way galaxy", url: "https://imagine.gsfc.nasa.gov/science/objects/milkyway1.html" },
      { label: "NASA Goddard Blueshift: How many stars are in the Milky Way?", url: "https://asd.gsfc.nasa.gov/blueshift/?p=7791" },
      { label: "ESA: Gaia Data Release 3", url: "https://www.cosmos.esa.int/web/gaia/dr3" }
    ],
    relatedPaths: [
      { label: "Galaxies and our Milky Way", href: "/guides/galaxies-and-our-milky-way" },
      { label: "How many stars can you see at night?", href: "/guides/how-many-stars-can-you-see-at-night" },
      { label: "Best time to see the Milky Way", href: "/guides/best-time-to-see-milky-way" },
      { label: "What happens when galaxies collide?", href: "/guides/what-happens-when-galaxies-collide" }
    ]
  },
  {
    slug: "how-many-stars-can-you-see-at-night", publishedAt: "2026-11-25",
    title: "How Many Stars Can You See at Night?",
    description: "A dark sky can show a few thousand stars to the naked eye; a city may show a few dozen. See where those numbers come from and how to see more tonight.",
    category: "Skywatching", tags: ["Naked-eye stars", "Light pollution", "Limiting magnitude", "Dark skies"],
    sources: [
      { label: "Yale Bright Star Catalogue, 5th revised edition (CDS)", url: "https://cdsarc.cds.unistra.fr/viz-bin/cat/V/50" },
      { label: "NOIRLab: Stars disappear before our eyes, citizen scientists report", url: "https://noirlab.edu/public/news/noirlab2302/" }
    ],
    relatedPaths: [
      { label: "Light pollution and dark skies", href: "/guides/light-pollution-and-dark-skies" },
      { label: "The stellar magnitude scale", href: "/guides/stellar-magnitudes-and-brightness" },
      { label: "Why stars fade near the horizon", href: "/guides/airmass-and-atmospheric-extinction" },
      { label: "How many stars are in the Milky Way?", href: "/guides/how-many-stars-in-the-milky-way" }
    ]
  },
  {
    slug: "closest-star-to-earth", publishedAt: "2026-11-25",
    title: "What Is the Closest Star to Earth?",
    description: "After the Sun, the closest star is Proxima Centauri, about 4.25 light-years away. Meet the Alpha Centauri system, its planet, and how long a trip would take.",
    category: "Deep Space", tags: ["Closest star", "Proxima Centauri", "Alpha Centauri", "Nearest stars"],
    sources: [
      { label: "NASA Imagine the Universe: The nearest neighbor star", url: "https://imagine.gsfc.nasa.gov/features/cosmic/nearest_star_info.html" },
      { label: "ESO: Planet found in habitable zone around nearest star", url: "https://www.eso.org/public/news/eso1629/" },
      { label: "NASA: Proxima Centauri b", url: "https://science.nasa.gov/exoplanet-catalog/proxima-centauri-b/" }
    ],
    relatedPaths: [
      { label: "Measure star distances with parallax", href: "/guides/stellar-parallax-and-distance" },
      { label: "Understand light-years", href: "/guides/astronomical-distances-au-and-light-years" },
      { label: "How we find exoplanets", href: "/guides/how-we-find-exoplanets" },
      { label: "Are the stars we see already dead?", href: "/guides/are-the-stars-we-see-already-dead" },
      { label: "What Is a Red Dwarf Star?", href: "/guides/what-is-a-red-dwarf-star" }
    ]
  },
  {
    slug: "how-long-is-a-day-on-each-planet", publishedAt: "2026-11-25",
    title: "How Long Is a Day on Each Planet?",
    description: "Days range from under 10 hours on Jupiter to about 176 Earth days on Mercury. Compare every planet's rotation and solar day in one table.",
    category: "Solar System", tags: ["Day length on planets", "Rotation period", "Solar day", "Sidereal day"],
    sources: [
      { label: "NASA NSSDC: Planetary fact sheet", url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/" },
      { label: "NASA: Scientists finally know what time it is on Saturn", url: "https://science.nasa.gov/solar-system/planets/saturn/scientists-finally-know-what-time-it-is-on-saturn/" },
      { label: "NASA: Hubble determines Uranus' rotation rate", url: "https://science.nasa.gov/missions/hubble/hubble-helps-determine-uranus-rotation-rate-with-unprecedented-precision/" }
    ],
    relatedPaths: [
      { label: "Why Venus spins backwards", href: "/guides/why-does-venus-spin-backwards" },
      { label: "Why Uranus is tilted sideways", href: "/guides/why-is-uranus-tilted-sideways" },
      { label: "Why we cannot feel Earth spinning", href: "/guides/why-cant-we-feel-earth-spinning" },
      { label: "December solstice 2026", href: "/guides/december-solstice-2026" }
    ]
  },
  {
    slug: "what-does-space-smell-like", publishedAt: "2026-11-22",
    title: "What Does Space Smell Like?",
    description: "Astronauts report a metallic smell after spacewalks, but they are not sniffing a vacuum. Explore what they actually smell and what remains uncertain.",
    category: "Space Science", tags: ["Smell of space", "Spacewalks", "Astronauts", "Spacecraft air"],
    sources: [
      { label: "Canadian Space Agency: Astronaut questions and the smell of space", url: "https://www.csa-asc.gc.ca/eng/astronauts/faq.asp" },
      { label: "ANU astrophysicist Brad Tucker: What does space smell like?", url: "https://reporter.anu.edu.au/all-stories/what-does-space-smell-like" },
      { label: "NASA White Sands: Odor evaluation for spacecraft", url: "https://www.nasa.gov/centers-and-facilities/white-sands/odor-evaluation/" }
    ],
    relatedPaths: [
      { label: "Can sound travel through space?", href: "/guides/can-sound-travel-through-space" },
      { label: "Why astronauts become taller", href: "/guides/why-do-astronauts-grow-taller-in-space" },
      { label: "Why a vacuum does not have a simple temperature", href: "/guides/why-is-space-cold" }
    ]
  },
  {
    slug: "can-you-see-apollo-landing-sites-from-earth", publishedAt: "2026-11-22",
    title: "Can You See the Apollo Landing Sites From Earth?",
    description: "You can locate the Apollo landing regions, but not resolve their flags from Earth. Learn why magnification is not enough and how lunar orbiters see them.",
    category: "Moon", tags: ["Apollo landing sites", "Telescope resolution", "Hubble", "Lunar Reconnaissance Orbiter"],
    sources: [
      { label: "ESA/Hubble: Apollo landing sites and resolution limits", url: "https://esahubble.org/about/faq/" },
      { label: "NASA: Hubble optics and visible-light resolution", url: "https://science.nasa.gov/mission/hubble/observatory/design/optics/" },
      { label: "NASA SVS: Revisiting Apollo landing sites", url: "https://svs.gsfc.nasa.gov/31052/" }
    ],
    relatedPaths: [
      { label: "How long lunar footprints last", href: "/guides/how-long-do-footprints-last-on-the-moon" },
      { label: "Plan your first lunar observation", href: "/guides/how-to-observe-the-moon" },
      { label: "How telescope field of view works", href: "/guides/telescope-field-of-view" },
      { label: "Read real space images carefully", href: "/guides/how-to-read-space-images" },
      { label: "Explore the lunar observatory", href: "/moon" }
    ]
  },
  {
    slug: "what-if-the-sun-disappeared", publishedAt: "2026-11-22",
    title: "What Would Happen If the Sun Suddenly Disappeared?",
    description: "Would Earth notice darkness or lost gravity first? Use a clearly hypothetical disappearing Sun to understand light-travel time, gravity, and orbital motion.",
    category: "Astronomy Basics", tags: ["Sun", "Speed of gravity", "Light-travel time", "Orbits"],
    sources: [
      { label: "NASA JPL GRACE-FO: Gravity and the disappearing-Sun thought experiment", url: "https://gracefo.jpl.nasa.gov/news/5/what-is-gravity/" },
      { label: "NASA Cosmicopia: How fast gravitational changes travel", url: "https://science.gsfc.nasa.gov/attic/cosmicopia.gsfc.nasa.gov/qa_sp_gr.html" },
      { label: "NASA: Sun facts and stellar evolution", url: "https://science.nasa.gov/sun/facts/" }
    ],
    relatedPaths: [
      { label: "Why Earth does not fall into the Sun", href: "/guides/why-doesnt-earth-fall-into-the-sun" },
      { label: "Why light cannot be outrun", href: "/guides/why-cant-we-travel-faster-than-light" },
      { label: "The much slower journey inside the Sun", href: "/guides/how-long-does-sunlight-take-to-escape-the-sun" }
    ]
  },
  {
    slug: "can-moons-have-moons", publishedAt: "2026-11-22",
    title: "Can Moons Have Moons? Submoons Explained",
    description: "A moon can theoretically host a smaller moon, but stable orbits are difficult. Explore submoons, tidal limits, and why a possible orbit is not a discovery.",
    category: "Moon", tags: ["Submoons", "Moonmoons", "Orbital stability", "Tides"],
    sources: [
      { label: "Kollmeier and Raymond: Can Moons Have Moons?", url: "https://arxiv.org/abs/1810.03304" },
      { label: "Carnegie Science: Where is Earth's submoon?", url: "https://carnegiescience.edu/news/where-earths-submoon" },
      { label: "Rosario-Franco and colleagues: Orbital stability of exomoons and submoons", url: "https://arxiv.org/abs/2005.06521" }
    ],
    relatedPaths: [
      { label: "Why our Moon is moving away", href: "/guides/why-is-the-moon-moving-away" },
      { label: "What tidal locking means", href: "/guides/why-the-moon-has-a-far-side" },
      { label: "Gravity assists and competing gravitational influences", href: "/guides/gravity-assists-and-spacecraft-flybys" },
      { label: "Does Earth Have a Second Moon?", href: "/guides/does-earth-have-a-second-moon" }
    ]
  },
  {
    slug: "why-do-astronauts-grow-taller-in-space", publishedAt: "2026-11-22",
    title: "Why Do Astronauts Grow Taller in Space?",
    description: "Astronauts can become temporarily taller as their spines unload in microgravity. Learn how much height can change and why it matters for spacecraft design.",
    category: "Space Science", tags: ["Astronaut height", "Microgravity", "Spinal elongation", "Spacecraft design"],
    sources: [
      { label: "NASA: What's your space height?", url: "https://www.nasa.gov/wp-content/uploads/2018/05/whatisyourspaceheight.pdf" },
      { label: "NASA: Astronaut health monitoring and spinal ultrasound", url: "https://www.nasa.gov/directorates/esdmd/hhp/lifetime-surveillance-of-astronaut-health-lsah/" },
      { label: "NASA Glenn: What is microgravity?", url: "https://www.nasa.gov/centers-and-facilities/glenn/what-is-microgravity/" }
    ],
    relatedPaths: [
      { label: "How astronauts drink water", href: "/guides/how-do-astronauts-drink-water" },
      { label: "Why astronauts float despite Earth's gravity", href: "/guides/why-astronauts-float-in-microgravity" },
      { label: "What astronauts mean by the smell of space", href: "/guides/what-does-space-smell-like" },
      { label: "Does time pass differently in space?", href: "/guides/does-time-pass-differently-in-space" },
      { label: "Why Do Astronauts Exercise in Space?", href: "/guides/why-do-astronauts-exercise-in-space" }
    ]
  },
  {
    slug: "why-cant-we-travel-faster-than-light", publishedAt: "2026-11-22",
    title: "Why Can't We Travel Faster Than Light?",
    description: "The light-speed limit is not just a problem of better engines. Learn what relativity predicts for spacecraft and why apparent exceptions do not overturn it.",
    category: "Space Science", tags: ["Speed of light","Special relativity","Space travel"],
    sources: [
      { label: "Max Planck Institute: The speed of light", url: "https://www.einstein-online.info/en/speed_of_light/" },
      { label: "Max Planck Institute: Energy and relativistic motion", url: "https://www.einstein-online.info/en/emc/" },
      { label: "Fermilab: Is relativistic mass real?", url: "https://www.youtube.com/watch?v=LTJauaefTZM" }
    ],
    relatedPaths: [
      { label: "What antimatter really is", href: "/guides/what-is-antimatter" },
      { label: "How time changes in space", href: "/guides/does-time-pass-differently-in-space" },
      { label: "Are wormholes real?", href: "/guides/are-wormholes-real" },
      { label: "What cosmic expansion means", href: "/guides/what-is-the-universe-expanding-into" }
    ]
  },
  {
    slug: "can-black-holes-evaporate", publishedAt: "2026-11-22",
    title: "Can Black Holes Evaporate? Hawking Radiation Explained",
    description: "Hawking radiation predicts that black holes can lose mass. Learn why this is not light escaping from inside and why evaporation remains unobserved.",
    category: "Deep Space", tags: ["Hawking radiation","Black holes","Quantum physics"],
    sources: [
      { label: "Max Planck Institute: Evaporating black holes", url: "https://www.einstein-online.info/en/evaporating_bh/" },
      { label: "NASA: Ten questions about black holes", url: "https://science.nasa.gov/universe/10-questions-you-might-have-about-black-holes/" }
    ],
    relatedPaths: [
      { label: "What lies inside a black hole?", href: "/guides/what-is-inside-a-black-hole" },
      { label: "Can a black hole swallow Earth?", href: "/guides/can-a-black-hole-swallow-earth" },
      { label: "Why light cannot be outrun", href: "/guides/why-cant-we-travel-faster-than-light" }
    ]
  },
  {
    slug: "what-is-a-rogue-planet", publishedAt: "2026-11-22",
    title: "What Is a Rogue Planet, and How Can We Find One?",
    description: "Rogue planets travel without orbiting a star. Explore possible origins, infrared searches, and the microlensing clues that can reveal these dark worlds.",
    category: "Deep Space", tags: ["Rogue planets","Microlensing","Free-floating planets"],
    sources: [
      { label: "NASA: Unveiling rogue planets", url: "https://www.nasa.gov/universe/unveiling-rogue-planets-with-nasas-roman-space-telescope/" },
      { label: "NASA Roman: Microlensing explained", url: "https://science.nasa.gov/mission/roman-space-telescope/microlensing/" },
      { label: "Research: Free-floating or wide-orbit planets in microlensing data", url: "https://ntrs.nasa.gov/citations/20210012890" },
      { label: "NASA: A young free-floating world in infrared", url: "https://science.nasa.gov/resource/where-the-nightlife-never-ends/" }
    ],
    relatedPaths: [
      { label: "How astronomers find exoplanets", href: "/guides/how-we-find-exoplanets" },
      { label: "What the habitable zone means", href: "/guides/what-the-habitable-zone-means" },
      { label: "Light and astronomical distances", href: "/guides/astronomical-distances-au-and-light-years" },
      { label: "Brown dwarf or planet?", href: "/guides/what-is-a-brown-dwarf" }
    ]
  },
  {
    slug: "why-are-meteors-different-colors", publishedAt: "2026-11-22",
    title: "Why Are Meteors Different Colors?",
    description: "Meteor colors come from glowing material and the atmosphere, not a simple rock-color chart. Learn what green, yellow, and white streaks can really tell us.",
    category: "Skywatching", tags: ["Meteor colors","Fireballs","Emission spectra"],
    sources: [
      { label: "NASA Ames: Meteor and fireball colors", url: "https://www.nasa.gov/space-science-and-astrobiology-at-ames/interesting-fact-of-the-month-current/interesting-fact-of-the-month-2021/" },
      { label: "ESO: A measured meteor spectrum", url: "https://www.eso.org/public/images/eso0424b/" },
      { label: "NASA research archive: The nature of meteor spectra", url: "https://ntrs.nasa.gov/api/citations/19810015593/downloads/19810015593.pdf" }
    ],
    relatedPaths: [
      { label: "Watch a meteor shower", href: "/guides/how-to-watch-a-meteor-shower" },
      { label: "Photograph meteor streaks", href: "/guides/photograph-a-meteor-shower" },
      { label: "How spectroscopy works", href: "/guides/spectroscopy-reading-starlight" }
    ]
  },
  {
    slug: "where-does-space-begin-karman-line", publishedAt: "2026-11-22",
    title: "Where Does Space Begin? The Karman Line Explained",
    description: "The Karman line is a useful boundary, not the end of Earth's air or gravity. Learn why reaching space and entering orbit are different achievements.",
    category: "Astronomy Basics", tags: ["Karman line","Atmosphere","Suborbital flight"],
    sources: [
      { label: "FAI: Statement about the Karman line", url: "https://www.fai.org/news/statement-about-karman-line" },
      { label: "NASA JPL: How far away is space?", url: "https://www.jpl.nasa.gov/edu/resources/lesson-plan/how-far-away-is-space/" },
      { label: "NASA Earth Observatory: The top of the atmosphere", url: "https://science.nasa.gov/earth/earth-observatory/the-top-of-the-atmosphere-7373/" }
    ],
    relatedPaths: [
      { label: "Why Earth stays in orbit", href: "/guides/why-doesnt-earth-fall-into-the-sun" },
      { label: "Why astronauts float", href: "/guides/why-astronauts-float-in-microgravity" },
      { label: "Why space feels cold", href: "/guides/why-is-space-cold" }
    ]
  },
  {
    slug: "how-long-does-sunlight-take-to-escape-the-sun", publishedAt: "2026-11-22",
    title: "How Long Does Sunlight Take to Escape the Sun?",
    description: "Sunlight takes about eight minutes to reach Earth after leaving the Sun. Its earlier journey through the solar interior is far slower and less direct.",
    category: "Space Science", tags: ["Sunlight","Photon diffusion","Solar interior"],
    sources: [
      { label: "NASA: Ancient sunlight and the random walk", url: "https://cdaweb.gsfc.nasa.gov/pub/documents/old/websites/sunearthday.nasa.gov/2007/locations/ttt_sunlight.php" },
      { label: "NASA: Sun facts and internal layers", url: "https://science.nasa.gov/sun/facts/" },
      { label: "NASA HEAT: Modeling a random walk", url: "https://assets.science.nasa.gov/content/dam/science/hpd/heliophysics-big-year/9%20July%20-%20Random%20Walk%20Problem%20-%20HBY%20and%20Math%20Odenwald%20Slide%20Deck.pdf" },
      { label: "Borexino research: Solar fusion neutrinos", url: "https://www.nature.com/articles/nature13702" }
    ],
    relatedPaths: [
      { label: "How fusion powers the Sun", href: "/guides/how-does-the-sun-burn-without-oxygen" },
      { label: "Why the corona is hotter", href: "/guides/why-is-the-suns-corona-hotter-than-its-surface" },
      { label: "Light travel and space communication", href: "/guides/deep-space-communication-and-light-delay" }
    ]
  },
  {
    slug: "why-is-the-suns-corona-hotter-than-its-surface", publishedAt: "2026-11-22",
    title: "Why Is the Sun's Corona Hotter Than Its Surface?",
    description: "The solar corona reaches millions of degrees above a much cooler visible surface. Explore magnetic heating, observational clues, and the remaining puzzle.",
    category: "Space Science", tags: ["Solar corona","Coronal heating","Magnetic reconnection"],
    sources: [
      { label: "NASA: Nanojets and coronal heating", url: "https://www.nasa.gov/solar-system/nasas-iris-spots-nanojets-shining-light-on-heating-the-solar-corona/" },
      { label: "NASA: Observing a possible nanoflare", url: "https://www.nasa.gov/solar-system/this-may-be-the-first-complete-observation-of-a-nanoflare/" },
      { label: "NASA Goddard: The coronal heating problem", url: "https://hesperia.gsfc.nasa.gov/sftheory/heatf.htm" },
      { label: "NASA: Sun facts", url: "https://science.nasa.gov/sun/facts/" }
    ],
    relatedPaths: [
      { label: "How hot is the Sun, layer by layer?", href: "/guides/how-hot-is-the-sun" },
      { label: "How the Sun produces energy", href: "/guides/how-does-the-sun-burn-without-oxygen" },
      { label: "Why sunlight takes time to escape", href: "/guides/how-long-does-sunlight-take-to-escape-the-sun" },
      { label: "Solar flares versus CMEs", href: "/guides/solar-flares-versus-coronal-mass-ejections" }
    ]
  },
  {
    slug: "nova-vs-supernova", publishedAt: "2026-11-22",
    title: "Nova vs. Supernova: What Is the Difference?",
    description: "A nova and a supernova are different stellar events, not simply small and large explosions. Learn what erupts, what survives, and how astronomers tell.",
    category: "Deep Space", tags: ["Nova","Supernova","White dwarfs"],
    sources: [
      { label: "NASA: What is a nova?", url: "https://science.nasa.gov/universe/whats-a-nova-inside-the-chaos-of-erupting-and-exploding-stars/" },
      { label: "NASA Hubble: The science of stellar explosions", url: "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-stellar-explosions/" },
      { label: "NASA Astrobiology: White dwarfs and unusual supernovae", url: "https://astrobiology.nasa.gov/news/of-white-dwarfs-zombie-stars-and-supernovae-explosions/" }
    ],
    relatedPaths: [
      { label: "How stars evolve", href: "/guides/how-stars-are-born-and-die" },
      { label: "Why the Sun will not become a black hole", href: "/guides/will-the-sun-become-a-black-hole" },
      { label: "Neutron stars and pulsars", href: "/guides/neutron-stars-and-pulsars" },
      { label: "Can a Star Disappear Without Exploding?", href: "/guides/can-a-star-disappear-without-exploding" },
      { label: "What Is a Gamma-Ray Burst?", href: "/guides/what-is-a-gamma-ray-burst" }
    ]
  },
  {
    slug: "are-the-stars-we-see-already-dead", publishedAt: "2026-11-22",
    title: "Are the Stars We See Already Dead?",
    description: "Starlight shows the past, but that does not mean most visible stars are dead. Compare light-travel time with stellar lifetimes to understand the claim.",
    category: "Astronomy Basics", tags: ["Starlight","Lookback time","Stellar lifetimes"],
    sources: [
      { label: "NASA: What is a light-year?", url: "https://science.nasa.gov/exoplanets/what-is-a-light-year/" },
      { label: "NASA StarChild: How long do stars live?", url: "https://starchild.gsfc.nasa.gov/docs/StarChild/questions/question41.html" },
      { label: "NASA Webb: The first stars", url: "https://science.nasa.gov/mission/webb/science-overview/science-explainers/what-were-the-first-stars-like/" }
    ],
    relatedPaths: [
      { label: "Nova versus supernova", href: "/guides/nova-vs-supernova" },
      { label: "Distances and light-years", href: "/guides/astronomical-distances-au-and-light-years" },
      { label: "Redshift and lookback time", href: "/guides/cosmological-redshift-and-lookback-time" }
    ]
  },
  {
    slug: "does-time-pass-differently-in-space", publishedAt: "2026-11-22",
    title: "Does Time Pass Differently in Space?",
    description: "Motion and gravity both affect elapsed time. Learn why space clocks can run faster or slower than Earth clocks and how GPS puts relativity to work.",
    category: "Space Science", tags: ["Time dilation","Relativity","Atomic clocks"],
    sources: [
      { label: "NIST: Putting Einstein to the test", url: "https://www.nist.gov/atomic-clocks/a-powerful-tool-for-science/putting-einstein-test" },
      { label: "NIST and JILA: Gravity measured across a millimeter", url: "https://www.nist.gov/news-events/news/2022/02/jila-atomic-clocks-measure-einsteins-general-relativity-millimeter-scale" },
      { label: "NIST: Relativity at everyday speeds and heights", url: "https://www.nist.gov/news-events/news/2010/09/nist-pair-aluminum-atomic-clocks-reveal-einsteins-relativity-personal-scale" }
    ],
    relatedPaths: [
      { label: "Why light has a speed limit", href: "/guides/why-cant-we-travel-faster-than-light" },
      { label: "How GPS works", href: "/guides/how-gps-finds-your-location" },
      { label: "Gravity and orbital free fall", href: "/guides/why-astronauts-float-in-microgravity" }
    ]
  },
  {
    slug: "why-does-venus-spin-backwards", publishedAt: "2026-11-22",
    title: "Why Does Venus Spin Backwards?",
    description: "Venus rotates in the opposite direction to most planets. Learn what retrograde rotation means, why its day is unusual, and what remains unexplained.",
    category: "Solar System", tags: ["Venus","Retrograde rotation","Planetary days"],
    sources: [
      { label: "NASA: Venus facts", url: "https://science.nasa.gov/venus/venus-facts/" },
      { label: "ESA: Venus and Earth, worlds apart", url: "https://blogs.esa.int/venustransit/2012/05/31/venus-and-earth-worlds-apart/" },
      { label: "Research: Atmospheric tides and planetary rotation", url: "https://arxiv.org/abs/1611.05678" }
    ],
    relatedPaths: [
      { label: "How long is a day on each planet?", href: "/guides/how-long-is-a-day-on-each-planet" },
      { label: "Why Uranus is tilted", href: "/guides/why-is-uranus-tilted-sideways" },
      { label: "Venus in the evening sky", href: "/guides/venus-morning-evening-star-and-phases" },
      { label: "Why Venus is so hot", href: "/guides/why-is-venus-hotter-than-mercury" }
    ]
  },
  {
    slug: "why-is-uranus-tilted-sideways", publishedAt: "2026-11-22",
    title: "Why Is Uranus Tilted Sideways?",
    description: "Uranus spins with an extreme axial tilt. Discover what that does to its seasons and why the event that tipped it remains an open question.",
    category: "Solar System", tags: ["Uranus","Axial tilt","Planetary seasons"],
    sources: [
      { label: "NASA: Uranus facts", url: "https://science.nasa.gov/uranus/facts/" },
      { label: "NASA and Hubble: Uranus's changing polar appearance", url: "https://science.nasa.gov/asset/hubble/uranus-nov-2014-and-nov-2022/" },
      { label: "NASA research archive: Uranus tilt and giant impacts", url: "https://ntrs.nasa.gov/citations/19910010699" }
    ],
    relatedPaths: [
      { label: "Why Venus spins backwards", href: "/guides/why-does-venus-spin-backwards" },
      { label: "Uranus and Neptune explained", href: "/guides/uranus-and-neptune-ice-giants" },
      { label: "What causes seasons", href: "/guides/why-earth-has-seasons" }
    ]
  },
  {
    slug: "why-are-sunsets-blue-on-mars", publishedAt: "2026-11-22",
    title: "Why Are Sunsets Blue on Mars?",
    description: "Martian dust makes the sky near the setting Sun look blue. Learn why the effect differs from Earth's sunsets and how camera processing changes images.",
    category: "Solar System", tags: ["Mars","Blue sunsets","Atmospheric scattering"],
    sources: [
      { label: "NASA: Sunrise and sunset on Mars", url: "https://science.nasa.gov/solar-system/planets/mars/what-does-a-sunrise-sunset-look-like-on-mars/" },
      { label: "NASA JPL: Color variations at Martian sunset", url: "https://www.jpl.nasa.gov/images/pia00917-color-variations-in-the-sky-at-sunset/" },
      { label: "NASA: Mars facts", url: "https://science.nasa.gov/mars/facts/" }
    ],
    relatedPaths: [
      { label: "Why Earth's sky is blue", href: "/guides/why-is-earths-sky-blue" },
      { label: "Why Mars looks red", href: "/guides/mars-red-color-and-observing" },
      { label: "How to read space image colors", href: "/guides/how-to-read-space-images" },
      { label: "What color is the Sun?", href: "/guides/what-color-is-the-sun" }
    ]
  },
  {
    slug: "why-does-pluto-have-a-heart", publishedAt: "2026-11-22",
    title: "Why Does Pluto Have a Heart-Shaped Region?",
    description: "Pluto's heart is a landscape, not a marking painted on ice. Explore Tombaugh Regio, nitrogen glaciers, and the slowly overturning Sputnik Planitia.",
    category: "Solar System", tags: ["Pluto","Sputnik Planitia","Nitrogen ice"],
    sources: [
      { label: "NASA: Pluto facts", url: "https://science.nasa.gov/dwarf-planets/pluto/facts/" },
      { label: "NASA: Pluto's heart and solid-ice convection", url: "https://www.nasa.gov/solar-system/plutos-heart-like-a-cosmic-lava-lamp/" },
      { label: "NASA: The two lobes of Pluto's heart", url: "https://www.nasa.gov/image-article/plutos-heart/" },
      { label: "NASA: Probing Pluto's icy heart", url: "https://www.nasa.gov/missions/scientists-probe-mystery-of-plutos-icy-heart/" }
    ],
    relatedPaths: [
      { label: "What makes a dwarf planet?", href: "/guides/dwarf-planets-pluto-and-ceres" },
      { label: "How Mercury keeps water ice", href: "/guides/how-can-mercury-have-ice" },
      { label: "Oceans inside icy moons", href: "/guides/europa-and-enceladus-oceans" }
    ]
  },
  {
    slug: "how-does-the-sun-burn-without-oxygen", publishedAt: "2026-11-22",
    title: "How Does the Sun Burn Without Oxygen?",
    description: "The Sun is powered by nuclear fusion, not ordinary fire. Learn how hydrogen becomes helium and what observations tell us about the solar core.",
    category: "Space Science", tags: ["Sun","Nuclear fusion","Solar neutrinos"],
    sources: [
      { label: "NASA StarChild: How the Sun burns without oxygen", url: "https://starchild.gsfc.nasa.gov/docs/StarChild/questions/question36.html" },
      { label: "NASA: Sun facts", url: "https://science.nasa.gov/sun/facts/" },
      { label: "Borexino research: Neutrinos from proton-proton fusion", url: "https://www.nature.com/articles/nature13702" }
    ],
    relatedPaths: [
      { label: "How sunlight escapes the Sun", href: "/guides/how-long-does-sunlight-take-to-escape-the-sun" },
      { label: "Why the corona is hotter", href: "/guides/why-is-the-suns-corona-hotter-than-its-surface" },
      { label: "The Sun's future", href: "/guides/will-the-sun-become-a-black-hole" }
    ]
  },
  {
    slug: "why-cant-we-feel-earth-spinning", publishedAt: "2026-11-22",
    title: "Why Can't We Feel Earth Spinning?",
    description: "Earth spins rapidly, but you, the ground, and the atmosphere move together. Learn why rotation feels subtle and how experiments reveal it.",
    category: "Astronomy Basics", tags: ["Earth rotation","Gravity","Foucault pendulum"],
    sources: [
      { label: "NASA: Earth's rotation and acceleration", url: "https://pwg.gsfc.nasa.gov/stargaze/StarFAQ21.htm" },
      { label: "UNSW Physics: The Foucault pendulum", url: "https://www.animations.physics.unsw.edu.au/jw/foucault_pendulum.html" },
      { label: "NASA: Earth facts", url: "https://science.nasa.gov/earth/facts/" }
    ],
    relatedPaths: [
      { label: "Why Earth stays in orbit", href: "/guides/why-doesnt-earth-fall-into-the-sun" },
      { label: "Where space begins", href: "/guides/where-does-space-begin-karman-line" },
      { label: "Why astronauts float", href: "/guides/why-astronauts-float-in-microgravity" }
    ]
  },
  {
    slug: "why-doesnt-earth-fall-into-the-sun", publishedAt: "2026-11-22",
    title: "Why Doesn't Earth Fall Into the Sun?",
    description: "Earth is falling toward the Sun while moving sideways fast enough to keep missing it. Understand orbital motion without the misleading force balance.",
    category: "Astronomy Basics", tags: ["Orbits","Gravity","Earth"],
    sources: [
      { label: "NASA: Orbital mechanics", url: "https://science.nasa.gov/learn/basics-of-space-flight/chapter3-4/" },
      { label: "NASA: Why reaching the Sun is difficult", url: "https://www.nasa.gov/solar-system/its-surprisingly-hard-to-go-to-the-sun/" }
    ],
    relatedPaths: [
      { label: "What if the Sun disappeared?", href: "/guides/what-if-the-sun-disappeared" },
      { label: "Why we cannot feel Earth's spin", href: "/guides/why-cant-we-feel-earth-spinning" },
      { label: "How gravity assists work", href: "/guides/gravity-assists-and-spacecraft-flybys" },
      { label: "Why astronauts float", href: "/guides/why-astronauts-float-in-microgravity" }
    ]
  },
  {
    slug: "why-does-the-moon-have-so-many-craters", publishedAt: "2026-11-22",
    title: "Why Does the Moon Have So Many Craters?",
    description: "The Moon preserves impacts that Earth often erases. Learn how air, erosion, lava, and overlapping craters shape the record we see today.",
    category: "Moon", tags: ["Lunar craters","Impacts","Planetary geology"],
    sources: [
      { label: "NASA: Lunar craters", url: "https://science.nasa.gov/moon/lunar-craters/" },
      { label: "NASA: Why study craters?", url: "https://science.nasa.gov/moon/lunar-craters/why-study-craters/" },
      { label: "NASA Space Place: Why Earth has fewer visible craters", url: "https://spaceplace.nasa.gov/craters/en/" }
    ],
    relatedPaths: [
      { label: "Does the Moon have an atmosphere?", href: "/guides/does-the-moon-have-an-atmosphere" },
      { label: "Lunar seas and highlands", href: "/guides/lunar-maria-and-highlands" },
      { label: "Observe lunar craters", href: "/guides/how-to-observe-the-moon" },
      { label: "What causes moonquakes?", href: "/guides/does-the-moon-have-moonquakes" }
    ]
  },
  {
    slug: "does-the-moon-have-an-atmosphere", publishedAt: "2026-11-22",
    title: "Does the Moon Have an Atmosphere?",
    description: "The Moon has a tenuous exosphere, not breathable air. Explore where its particles come from and why they behave differently from Earth's atmosphere.",
    category: "Moon", tags: ["Lunar atmosphere","Exosphere","Solar wind"],
    sources: [
      { label: "NASA: The Moon's atmosphere", url: "https://science.nasa.gov/moon/lunar-atmosphere/" },
      { label: "NASA: Weather on the Moon", url: "https://science.nasa.gov/moon/weather-on-the-moon/" },
      { label: "NASA: The solar wind and the Moon", url: "https://science.nasa.gov/moon/solar-wind/" }
    ],
    relatedPaths: [
      { label: "Why lunar dust is dangerous", href: "/guides/why-is-moon-dust-dangerous" },
      { label: "Why the Moon has craters", href: "/guides/why-does-the-moon-have-so-many-craters" },
      { label: "How Mercury can have ice", href: "/guides/how-can-mercury-have-ice" },
      { label: "Why sound needs a medium", href: "/guides/can-sound-travel-through-space" },
      { label: "Why the Moon has signs of rust", href: "/guides/why-is-the-moon-rusting" },
      { label: "Could a Helicopter Fly on the Moon?", href: "/guides/can-a-helicopter-fly-on-the-moon" }
    ]
  },
  {
    slug: "how-can-mercury-have-ice", publishedAt: "2026-11-22",
    title: "How Can Mercury Have Ice So Close to the Sun?",
    description: "Mercury's polar shadows can trap water ice despite its scorching days. See what spacecraft measurements reveal and what remains uncertain.",
    category: "Solar System", tags: ["Mercury","Water ice","Permanently shadowed regions"],
    sources: [
      { label: "NASA: Mercury facts", url: "https://science.nasa.gov/mercury/facts/" },
      { label: "NASA Goddard: Mercury polar deposits", url: "https://pgda.gsfc.nasa.gov/products/85" },
      { label: "NASA: Mercury's permanently shadowed craters", url: "https://svs.gsfc.nasa.gov/30341/" }
    ],
    relatedPaths: [
      { label: "The Moon's thin exosphere", href: "/guides/does-the-moon-have-an-atmosphere" },
      { label: "Why Venus is hotter than Mercury", href: "/guides/why-is-venus-hotter-than-mercury" },
      { label: "How to observe Mercury", href: "/guides/how-to-see-mercury" },
      { label: "Mercury's faint sodium tail", href: "/guides/why-does-mercury-have-a-tail" }
    ]
  },
  {
    slug: "understanding-moon-phases",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Moon Phases: Why the Moon Changes Shape",
    description: "Understand waxing, waning, quarter phases, and illumination so you can make sense of the Moon at a glance.",
    category: "Moon",
    tags: ["Moon phases", "Illumination", "Waxing", "Waning"],
    sources: [
      { label: "NASA: Moon Phases", url: "https://science.nasa.gov/moon/moon-phases/" },
      { label: "NASA: Moon Facts", url: "https://science.nasa.gov/moon/facts/" }
    ],
    relatedPaths: [{ label: "Check the Moon", href: "/moon" }, { label: "Plan your first lunar observation", href: "/guides/how-to-observe-the-moon" }]
  },
  {
    slug: "how-to-observe-the-moon",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "How to Observe the Moon for the First Time",
    description: "A simple observing session for finding lunar seas, craters, and shadows with your eyes or binoculars.",
    category: "Moon",
    tags: ["Lunar observing", "Craters", "Binoculars", "Terminator"],
    sources: [
      { label: "NASA: Moon Viewing Tips", url: "https://science.nasa.gov/moon/viewing-tips/" },
      { label: "NASA: Moon Facts", url: "https://science.nasa.gov/moon/facts/" }
    ],
    relatedPaths: [
      { label: "Why the Moon can look upside down", href: "/guides/why-does-the-moon-look-upside-down" },{ label: "Check lunar conditions", href: "/moon" }, { label: "Understand lunar phases", href: "/guides/understanding-moon-phases" }, { label: "Can a telescope show Apollo hardware?", href: "/guides/can-you-see-apollo-landing-sites-from-earth" }]
  },
  {
    slug: "moonrise-moonset-and-local-time",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Moonrise, Moonset, and UTC: Reading Sky Times",
    description: "Why the Moon is not always up at night, how location changes rise times, and how to convert UTC to your clock.",
    category: "Moon",
    tags: ["Moonrise", "Moonset", "UTC", "Local time", "IST"],
    sources: [
      { label: "NASA: Skywatching FAQ", url: "https://science.nasa.gov/skywatching/faq/" },
      { label: "US Naval Observatory: Universal Time", url: "https://aa.usno.navy.mil/faq/UT" }
    ],
    relatedPaths: [{ label: "See the Moon page", href: "/moon" }, { label: "Browse space events", href: "/events" }]
  },
  {
    slug: "solar-eclipses-and-eye-safety",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Solar Eclipses: What Happens and How to Watch Safely",
    description: "Understand partial, annular, and total eclipses, with the essential distinction between solar viewers and telescope filters.",
    category: "Skywatching",
    tags: ["Solar eclipse", "Eye safety", "Totality", "Annular eclipse"],
    sources: [
      { label: "NASA: Eclipse Viewing Safety", url: "https://science.nasa.gov/eclipses/safety/" },
      { label: "NASA: Types of Solar Eclipses", url: "https://science.nasa.gov/eclipses/types/" },
      { label: "American Astronomical Society: Safe Solar Viewing and Trusted Suppliers", url: "https://eclipse.aas.org/eye-safety" },
      { label: "American Astronomical Society: Pinhole and Optical Projection", url: "https://eclipse.aas.org/eye-safety/projection" }
    ],
    relatedPaths: [{ label: "Check upcoming sky events", href: "/events" }, { label: "Plan for the August 2027 solar eclipse", href: "/guides/august-2027-solar-eclipse" }, { label: "Learn about lunar eclipses", href: "/guides/lunar-eclipses-explained" }]
  },
  {
    slug: "lunar-eclipses-explained",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Lunar Eclipses: Why the Moon Can Turn Red",
    description: "Learn what Earth's shadow does to a full Moon and why a lunar eclipse is different from an ordinary phase.",
    category: "Moon",
    tags: ["Lunar eclipse", "Blood Moon", "Umbra", "Penumbral eclipse"],
    sources: [
      { label: "NASA: Eclipses and the Moon", url: "https://science.nasa.gov/moon/eclipses/" },
      { label: "NASA: Eclipses", url: "https://science.nasa.gov/eclipses/" }
    ],
    relatedPaths: [{ label: "Find sky events", href: "/events" }, { label: "Understand solar eclipse safety", href: "/guides/solar-eclipses-and-eye-safety" }]
  },
  {
    slug: "how-to-watch-a-meteor-shower",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "How to Watch a Meteor Shower",
    description: "Plan for darkness, the radiant, Moon interference, and realistic expectations rather than headline meteor counts.",
    category: "Skywatching",
    tags: ["Meteor showers", "Radiant", "Shooting stars", "Observing"],
    sources: [
      { label: "NASA Space Place: What Is a Meteor Shower?", url: "https://spaceplace.nasa.gov/meteor-shower/en/" },
      { label: "NASA Meteoroid Environments Office: Why Ideal Meteor Rates Differ from What You See", url: "https://www.nasa.gov/blogs/watch-the-skies/2019/11/19/about-the-upcoming-maybe-alpha-monocerotid-meteor-shower-outburst/" }
    ],
    relatedPaths: [
      { label: "2026 Geminids viewing guide", href: "/guides/geminid-meteor-shower-2026" },
      { label: "Why meteors have different colors", href: "/guides/why-are-meteors-different-colors" },
      { label: "2027 Quadrantids viewing guide", href: "/guides/quadrantid-meteor-shower-2027" },
      { label: "2027 Perseids viewing guide", href: "/guides/perseid-meteor-shower-2027" },
      { label: "Photograph a meteor shower", href: "/guides/photograph-a-meteor-shower" },
      { label: "Browse sky events", href: "/events" },
      { label: "Check Moon conditions", href: "/moon" }
    ]
  },
  {
    slug: "planets-conjunctions-and-opposition",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Planet Conjunctions and Opposition: What to Look For",
    description: "Decode close planetary pairings, the ecliptic, and opposition without mistaking a sky alignment for a physical encounter.",
    category: "Skywatching",
    tags: ["Planets", "Conjunction", "Opposition", "Ecliptic", "Planet parade"],
    sources: [
      { label: "NASA: Planetary Alignments and Planet Parades", url: "https://science.nasa.gov/solar-system/skywatching/planetary-alignments-and-planet-parades/" },
      { label: "NASA: Skywatching", url: "https://science.nasa.gov/skywatching/" }
    ],
    relatedPaths: [{ label: "Why planets appear to move backward", href: "/guides/why-do-planets-move-backwards" }, { label: "Find upcoming conjunctions", href: "/events" }, { label: "Read a star chart", href: "/guides/constellations-and-star-charts" }]
  },
  {
    slug: "constellations-and-star-charts",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Constellations and Star Charts for Beginners",
    description: "Find your bearings with a few bright stars, understand asterisms, and avoid using a chart for the wrong place or season.",
    category: "Skywatching",
    tags: ["Constellations", "Star charts", "Asterisms", "Latitude"],
    sources: [
      { label: "NASA Space Place: What Are Constellations?", url: "https://spaceplace.nasa.gov/constellations/en/" },
      { label: "NASA StarChild: What Are Constellations?", url: "https://starchild.gsfc.nasa.gov/docs/StarChild/questions/question9.html" }
    ],
    relatedPaths: [
      { label: "How stars get their names", href: "/guides/how-do-stars-get-their-names" },{ label: "Explore sky events", href: "/events" }, { label: "Understand light pollution", href: "/guides/light-pollution-and-dark-skies" },
      { label: "Why Do Stars Rise Earlier Each Night?", href: "/guides/why-do-stars-rise-earlier-each-night" }
    ]
  },
  {
    slug: "light-pollution-and-dark-skies",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Light Pollution: Finding a Better View of the Stars",
    description: "Understand skyglow, nearby glare, and the changes that help you observe from a city or a darker site.",
    category: "Skywatching",
    tags: ["Light pollution", "Dark skies", "Skyglow", "Urban astronomy"],
    sources: [
      { label: "US National Park Service: Light Pollution", url: "https://www.nps.gov/subjects/nightskies/lightpollution.htm" },
      { label: "US National Park Service: Outdoor Lighting Principles", url: "https://www.nps.gov/subjects/nightskies/outdoor-lighting-principles.htm" }
    ],
    relatedPaths: [{ label: "How many stars can you see at night?", href: "/guides/how-many-stars-can-you-see-at-night" }, { label: "Check the Moon before observing", href: "/moon" }, { label: "Plan a meteor-shower session", href: "/guides/how-to-watch-a-meteor-shower" },
      { label: "Why Does the Night Sky Glow Even in Dark Places?", href: "/guides/why-does-the-night-sky-glow" }
    ]
  },
  {
    slug: "binoculars-for-stargazing",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Stargazing with Binoculars You Already Own",
    description: "Use a steady, wide-field view to explore lunar detail, star clusters, and bright targets without starting with a telescope.",
    category: "Skywatching",
    tags: ["Binoculars", "Field of view", "Observing", "Star clusters"],
    sources: [
      { label: "NASA: Binoculars - A Great First Telescope", url: "https://science.nasa.gov/solar-system/skywatching/night-sky-network/binoculars-a-great-first-telescope/" },
      { label: "NASA: Skywatching Tools", url: "https://science.nasa.gov/skywatching/" },
      { label: "NASA: Moon Viewing Tips", url: "https://science.nasa.gov/moon/viewing-tips/" }
    ],
    relatedPaths: [{ label: "Find the Pleiades", href: "/guides/how-to-find-pleiades" }, { label: "Find the Andromeda Galaxy", href: "/guides/how-to-find-andromeda-galaxy" }, { label: "Observe the Moon", href: "/guides/how-to-observe-the-moon" }, { label: "Understand telescope basics", href: "/guides/telescope-basics-aperture-and-magnification" }]
  },
  {
    slug: "telescope-basics-aperture-and-magnification",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Telescope Basics: Light Comes Before Magnification",
    description: "Understand aperture, focus, eyepieces, and a steady mount before your first telescope observing session.",
    category: "Skywatching",
    tags: ["Telescopes", "Aperture", "Magnification", "Refractor", "Reflector"],
    sources: [
      { label: "NASA Space Place: How Do Telescopes Work?", url: "https://spaceplace.nasa.gov/telescopes/en/" },
      { label: "Boston University Astronomy: Optics, Aperture, and Magnification (PDF)", url: "https://www.bu.edu/astronomy/files/2024/01/Optics_newtonian-1-16-24.pdf" },
      { label: "NASA: Skywatching Tools", url: "https://science.nasa.gov/skywatching/" }
    ],
    relatedPaths: [{ label: "Try lunar observing", href: "/guides/how-to-observe-the-moon" }, { label: "Find a current observing target", href: "/events" }]
  },
  {
    slug: "why-earth-has-seasons",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Why Earth Has Seasons, Solstices, and Equinoxes",
    description: "See how Earth's tilted axis changes daylight and why the two hemispheres have opposite seasons.",
    category: "Astronomy Basics",
    tags: ["Seasons", "Solstice", "Equinox", "Earth", "Axial tilt"],
    sources: [
      { label: "NASA Space Place: What Causes the Seasons?", url: "https://spaceplace.nasa.gov/seasons/en/" },
      { label: "US Naval Observatory: Length of Day and Night at the Equinoxes", url: "https://aa.usno.navy.mil/faq/equinoxes" }
    ],
    relatedPaths: [
      { label: "The Sun's figure-eight analemma", href: "/guides/why-does-the-sun-make-a-figure-eight" },
      { label: "Why we have leap years", href: "/guides/why-do-we-have-leap-years" },{ label: "December solstice 2026: date and time", href: "/guides/december-solstice-2026" }, { label: "Find seasonal sky events", href: "/events" }, { label: "Learn to read a star chart", href: "/guides/constellations-and-star-charts" }]
  },
  {
    slug: "auroras-and-space-weather",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Auroras and Space Weather: Why the Sky Glows",
    description: "Connect the northern and southern lights to solar activity, Earth's magnetic environment, and realistic observing forecasts.",
    category: "Space Science",
    tags: ["Aurora", "Space weather", "Solar wind", "Northern lights"],
    sources: [
      { label: "NASA: Auroras", url: "https://science.nasa.gov/sun/auroras/" },
      { label: "NOAA Space Weather Prediction Center: Aurora Tutorial and Forecasting", url: "https://www.spaceweather.gov/content/aurora-tutorial" },
      { label: "NASA: Guide to Finding and Photographing Auroras", url: "https://science.nasa.gov/feature/nasas-guide-to-finding-and-photographing-auroras/" }
    ],
    relatedPaths: [
      { label: "What the solar wind is", href: "/guides/what-is-the-solar-wind" },
      { label: "Why Does Earth Have a Magnetic Field?", href: "/guides/why-does-earth-have-a-magnetic-field" },
      { label: "Read space science briefs", href: "/briefs" },
      { label: "Find a darker observing spot", href: "/guides/light-pollution-and-dark-skies" }
    ]
  },
  {
    slug: "asteroids-comets-and-meteorites",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Asteroid, Comet, Meteor, or Meteorite?",
    description: "Separate the objects traveling through space from the light streaks in our atmosphere and the material that reaches the ground.",
    category: "Asteroids",
    tags: ["Asteroids", "Comets", "Meteoroids", "Meteors", "Meteorites"],
    sources: [
      { label: "NASA: Asteroids, Comets and Meteors Facts", url: "https://science.nasa.gov/asteroids-comets-meteors/facts/" },
      { label: "NASA: Meteors and Meteorites", url: "https://science.nasa.gov/solar-system/meteors-meteorites/" }
    ],
    relatedPaths: [
      { label: "Meteorites from Mars", href: "/guides/can-meteorites-come-from-mars" },
      { label: "Understand near-Earth objects", href: "/guides/what-is-a-near-earth-object" },
      { label: "Open Asteroid Watch", href: "/asteroids" },
      { label: "What Is the Asteroid Belt?", href: "/guides/what-is-the-asteroid-belt" },
      { label: "What Are Jupiter's Trojan Asteroids?", href: "/guides/what-are-jupiter-trojan-asteroids" }
    ]
  },
  {
    slug: "why-comets-have-tails",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Why Comets Have Tails, and Which Way They Point",
    description: "Meet the nucleus, coma, dust tail, and ion tail, and learn why a comet's tail does not simply trail behind its motion.",
    category: "Solar System",
    tags: ["Comets", "Coma", "Dust tail", "Ion tail", "Solar wind"],
    sources: [
      { label: "NASA: Comet Facts", url: "https://science.nasa.gov/solar-system/comets/facts/" },
      { label: "NASA Space Place: What Is a Comet?", url: "https://spaceplace.nasa.gov/comets/en/" },
      { label: "NASA APOD: Comet Pons-Brooks and Opposing Tails", url: "https://science.nasa.gov/image-article/apod-2024-june-4-comet-pons-brooks-develops-opposing-tails/" }
    ],
    relatedPaths: [
      { label: "When a comet looks like an asteroid", href: "/guides/can-a-comet-look-like-an-asteroid" },{ label: "The Oort Cloud's distant comet reservoir", href: "/guides/what-is-the-oort-cloud" }, { label: "Read astronomy briefs", href: "/briefs" }, { label: "Compare comets and meteors", href: "/guides/asteroids-comets-and-meteorites" }]
  },
  {
    slug: "astronomical-distances-au-and-light-years",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "AU, Lunar Distance, and Light-Years Explained",
    description: "Choose the right scale for a Moon crossing, an asteroid approach, a planetary orbit, or a distant star.",
    category: "Astronomy Basics",
    tags: ["AU", "Light-year", "Lunar distance", "Distance", "Light travel time"],
    sources: [
      { label: "NASA: What Is a Light-Year?", url: "https://science.nasa.gov/exoplanets/what-is-a-light-year/" },
      { label: "Paris Observatory: IAU 2012 Resolution B2 and the Defined Astronomical Unit", url: "https://syrte.obspm.fr/IAU_resolutions/IAUResol_2012.html" },
      { label: "NASA JPL CNEOS: Close-Approach Data Notes", url: "https://cneos.jpl.nasa.gov/ca/neo_ca_info.html" }
    ],
    relatedPaths: [{ label: "Compare asteroid approach distances", href: "/asteroids" }, { label: "Understand near-Earth objects", href: "/guides/what-is-a-near-earth-object" }]
  },
  {
    slug: "how-stars-are-born-and-die",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "How Stars Are Born, Shine, and Die",
    description: "Follow a star from a collapsing cloud to a long fusion-powered life and an ending shaped largely by its mass.",
    category: "Deep Space",
    tags: ["Stars", "Fusion", "Stellar evolution", "Supernova", "White dwarf"],
    sources: [
      { label: "NASA: Stars", url: "https://science.nasa.gov/universe/stars/" },
      { label: "NASA Webb: Star Lifecycle", url: "https://science.nasa.gov/mission/webb/star-lifecycle/" }
    ],
    relatedPaths: [
      { label: "Are the stars we see already dead?", href: "/guides/are-the-stars-we-see-already-dead" },
      { label: "Compare novae and supernovae", href: "/guides/nova-vs-supernova" },
      { label: "Explore the astronomy gallery", href: "/gallery" },
      { label: "Learn about black holes", href: "/guides/black-holes-explained" },
      { label: "Why Do Stars Become Red Giants?", href: "/guides/why-do-stars-become-red-giants" }
    ]
  },
  {
    slug: "black-holes-explained",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Black Holes: What They Are and How We Find Them",
    description: "Understand event horizons, glowing accretion disks, and the observations that reveal an object light cannot escape.",
    category: "Deep Space",
    tags: ["Black holes", "Event horizon", "Accretion", "Gravity"],
    sources: [
      { label: "NASA: Black Holes", url: "https://science.nasa.gov/universe/black-holes/" },
      { label: "NASA Webb: How Do We Know There Are Black Holes?", url: "https://science.nasa.gov/mission/webb/science-overview/science-explainers/how-do-we-know-there-are-black-holes/" }
    ],
    relatedPaths: [
      { label: "What is inside a black hole?", href: "/guides/what-is-inside-a-black-hole" },
      { label: "Can black holes evaporate?", href: "/guides/can-black-holes-evaporate" },
      { label: "Could a black hole swallow Earth?", href: "/guides/can-a-black-hole-swallow-earth" },
      { label: "Are wormholes real?", href: "/guides/are-wormholes-real" },
      { label: "Follow the life cycle of stars", href: "/guides/how-stars-are-born-and-die" },
      { label: "Read deep-space briefs", href: "/briefs" },
      { label: "What Is a Quasar?", href: "/guides/what-is-a-quasar" }
    ]
  },
  {
    slug: "galaxies-and-our-milky-way",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Galaxies and the Milky Way: Finding Our Place",
    description: "Distinguish a galaxy from a solar system or a nebula, and understand why our home galaxy looks like a band of light.",
    category: "Deep Space",
    tags: ["Galaxies", "Milky Way", "Nebulae", "Spiral galaxies"],
    sources: [
      { label: "NASA: Galaxies", url: "https://science.nasa.gov/universe/galaxies/" },
      { label: "NASA: What Is the Universe?", url: "https://science.nasa.gov/exoplanets/what-is-the-universe/" }
    ],
    relatedPaths: [
      { label: "What Is the Local Group of Galaxies?", href: "/guides/what-is-the-local-group" },
      { label: "Seeing the Milky Way from inside", href: "/guides/how-can-we-see-the-milky-way-from-inside" },
      { label: "How many stars are in the Milky Way?", href: "/guides/how-many-stars-in-the-milky-way" },
      { label: "What happens when galaxies collide?", href: "/guides/what-happens-when-galaxies-collide" },
      { label: "Dark matter vs. dark energy", href: "/guides/dark-matter-vs-dark-energy" },
      { label: "Does the universe have a center?", href: "/guides/does-the-universe-have-a-center" },
      { label: "Understand astronomical distances", href: "/guides/astronomical-distances-au-and-light-years" },
      { label: "Explore galaxy images", href: "/gallery" },
      { label: "Why galaxies have spiral arms", href: "/guides/why-do-galaxies-have-spiral-arms" },
      { label: "Why Are Some Galaxies Red and Others Blue?", href: "/guides/why-are-galaxies-different-colors" }
    ]
  },
  {
    slug: "how-we-find-exoplanets",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "How Astronomers Find Planets Around Other Stars",
    description: "Explore transits, stellar wobble, direct imaging, and why a planet candidate needs follow-up observations.",
    category: "Deep Space",
    tags: ["Exoplanets", "Transits", "Radial velocity", "Planet discovery"],
    sources: [
      { label: "NASA: How We Find and Characterize Exoplanets", url: "https://science.nasa.gov/exoplanets/how-we-find-and-characterize/" },
      { label: "NASA: 10 Steps to Confirm a Planet Around Another Star", url: "https://science.nasa.gov/universe/exoplanets/10-steps-to-confirm-a-planet-around-another-star/" }
    ],
    relatedPaths: [
      { label: "What Is a Hot Jupiter?", href: "/guides/what-is-a-hot-jupiter" },
      { label: "Do all stars have planets?", href: "/guides/do-all-stars-have-planets" },{ label: "Planets that orbit two stars", href: "/guides/can-a-planet-orbit-two-stars" }, { label: "Read discovery briefs", href: "/briefs" }, { label: "Understand habitable zones", href: "/guides/what-the-habitable-zone-means" },
      { label: "How Do We Study a Distant Planet's Atmosphere?", href: "/guides/how-do-we-study-exoplanet-atmospheres" }
    ]
  },
  {
    slug: "what-the-habitable-zone-means",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "The Habitable Zone Is Not a Promise of Life",
    description: "Understand what a planet's orbit can suggest about liquid water and what it cannot tell us about a living world.",
    category: "Space Science",
    tags: ["Habitable zone", "Exoplanets", "Liquid water", "Astrobiology"],
    sources: [
      { label: "NASA: The Habitable Zone", url: "https://science.nasa.gov/exoplanets/habitable-zone/" },
      { label: "NASA: How We Find and Characterize Exoplanets", url: "https://science.nasa.gov/exoplanets/how-we-find-and-characterize/" }
    ],
    relatedPaths: [
      { label: "What Is a Super-Earth?", href: "/guides/what-is-a-super-earth" },
      { label: "Could a tidally locked planet support life?", href: "/guides/can-tidally-locked-planets-support-life" },
      { label: "What is a rogue planet?", href: "/guides/what-is-a-rogue-planet" },
      { label: "Why is Venus hotter than Mercury?", href: "/guides/why-is-venus-hotter-than-mercury" },
      { label: "Learn how exoplanets are detected", href: "/guides/how-we-find-exoplanets" },
      { label: "Follow astronomy discoveries", href: "/briefs" }
    ]
  },
  {
    slug: "webb-and-hubble-compared",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Webb and Hubble: Two Different Views of Space",
    description: "Why complementary wavelengths, mirrors, and observing locations matter more than deciding which telescope wins.",
    category: "Missions",
    tags: ["JWST", "Hubble", "Infrared", "Space telescopes"],
    sources: [
      { label: "NASA: Webb FAQs", url: "https://science.nasa.gov/mission/webb/faqs-full/" },
      { label: "NASA: Hubble vs. Webb", url: "https://science.nasa.gov/mission/hubble/observatory/hubble-vs-webb/" },
      { label: "ESA/Webb: Image Comparisons", url: "https://esawebb.org/images/comparisons/" }
    ],
    relatedPaths: [{ label: "Explore observatory images", href: "/gallery" }, { label: "Read colors and captions", href: "/guides/how-to-read-space-images" }]
  },
  {
    slug: "how-to-read-space-images",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "How to Read a Space Image Beyond the Colors",
    description: "Use captions, filter keys, scale bars, and credits to understand what an astronomy image actually shows.",
    category: "Astronomy Basics",
    tags: ["Space images", "Image processing", "Filters", "False color", "Gallery"],
    sources: [
      { label: "NASA: About Webb Images", url: "https://science.nasa.gov/mission/webb/multimedia/about-webb-images/" },
      { label: "NASA: Webb Image Galleries", url: "https://science.nasa.gov/mission/webb/multimedia/images/" }
    ],
    relatedPaths: [
      { label: "How to recognize a light echo", href: "/guides/what-is-a-light-echo" },
      { label: "Can you see the Great Wall from space?", href: "/guides/can-you-see-great-wall-from-space" },{ label: "Recognize Webb's diffraction spikes", href: "/guides/why-webb-stars-have-eight-spikes" }, { label: "Why stars disappear in spacecraft photos", href: "/guides/why-no-stars-in-space-photos" }, { label: "Practice in the gallery", href: "/gallery" }, { label: "Compare Webb and Hubble", href: "/guides/webb-and-hubble-compared" }]
  },
  {
    slug: "rocket-launch-windows-and-countdowns",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Launch Windows, Holds, and Scrubs Explained",
    description: "Read a launch listing and follow a countdown without confusing a scheduled target time with a guaranteed liftoff.",
    category: "Missions",
    tags: ["Launches", "Launch windows", "Countdown", "Scrub", "UTC"],
    sources: [
      { label: "NASA: Basics of Space Flight, Chapter 14 - Launch", url: "https://science.nasa.gov/learn/basics-of-space-flight/chapter14-1/" },
      { label: "NASA: Artemis II Press Kit, Countdown Procedures", url: "https://www.nasa.gov/artemis-ii-press-kit/" }
    ],
    relatedPaths: [
      { label: "Why launch pads use water", href: "/guides/why-do-launch-pads-use-so-much-water" },
      { label: "Why rockets curve after launch", href: "/guides/why-do-rockets-curve-after-launch" },{ label: "How long it takes to get to Mars", href: "/guides/how-long-does-it-take-to-get-to-mars" }, { label: "See upcoming launches", href: "/events" }, { label: "Understand UTC conversion", href: "/guides/moonrise-moonset-and-local-time" }]
  },
  {
    slug: "orbits-and-lagrange-points",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-22",
    title: "Earth Orbits and Lagrange Points: Where Missions Go",
    description: "Compare low Earth, geostationary, and polar orbits, then understand why some observatories operate around L1 or L2.",
    category: "Missions",
    tags: ["Orbits", "Satellites", "LEO", "Geostationary", "Lagrange points", "L2"],
    sources: [
      { label: "ESA: Types of Orbits", url: "https://www.esa.int/Enabling_Support/Space_Transportation/Types_of_orbits" },
      { label: "ESA: What Are Lagrange Points?", url: "https://www.esa.int/Enabling_Support/Operations/What_are_Lagrange_points" }
    ],
    relatedPaths: [{ label: "Follow mission milestones", href: "/events" }, { label: "Compare Webb and Hubble", href: "/guides/webb-and-hubble-compared" }]
  },
  {
    slug: "how-to-spot-the-space-station",
    publishedAt: "2026-10-24",
    title: "How to Spot the International Space Station",
    description: "Find a visible ISS pass, know where to look, and follow the station with your eyes.",
    category: "Skywatching",
    tags: ["ISS", "International Space Station", "Satellite passes", "Elevation"],
    sources: [
      { label: "NASA: Spot the Station", url: "https://www.nasa.gov/spot-the-station/" },
      { label: "NASA: Space Station Facts and Figures", url: "https://www.nasa.gov/international-space-station/space-station-facts-and-figures/" }
    ],
    relatedPaths: [
      { label: "Find your bearings with a star chart", href: "/guides/constellations-and-star-charts" },
      { label: "Understand Earth orbits", href: "/guides/orbits-and-lagrange-points" },
      { label: "How Fast Does the International Space Station Travel?", href: "/guides/how-fast-does-the-international-space-station-travel" }
    ]
  },
  {
    slug: "twilight-civil-nautical-astronomical",
    publishedAt: "2026-10-24",
    title: "When Is It Dark Enough to Stargaze?",
    description: "Understand the three stages of twilight and choose a simple observing window.",
    category: "Skywatching",
    tags: ["Twilight", "Sunset", "Astronomical darkness", "Observing plans"],
    sources: [
      { label: "US Naval Observatory: Rise, Set, and Twilight Definitions", url: "https://aa.usno.navy.mil/faq/RST_defs" },
      { label: "US National Weather Service: Types of Twilight", url: "https://www.weather.gov/fsd/twilight" }
    ],
    relatedPaths: [{ label: "Plan a meteor-shower session", href: "/guides/how-to-watch-a-meteor-shower" }, { label: "Check Moon conditions", href: "/moon" }]
  },
  {
    slug: "photographing-the-night-sky-with-a-phone",
    publishedAt: "2026-10-24",
    title: "How to Photograph Stars with Your Phone",
    description: "Take a first night-sky photo with a steady phone, a clear target, and a few simple checks.",
    category: "Skywatching",
    tags: ["Astrophotography", "Smartphone", "Night mode", "Exposure", "Photography"],
    sources: [
      { label: "NASA Night Sky Network: Astrophotography with Your Smartphone", url: "https://science.nasa.gov/solar-system/skywatching/night-sky-network/astrophotography-with-your-smartphone/" },
      { label: "NASA HEAT: A Guide to Smartphone Astrophotography", url: "https://science.nasa.gov/learn/heat/resource/a-guide-to-smartphone-astrophotography/" }
    ],
    relatedPaths: [{ label: "Understand twilight", href: "/guides/twilight-civil-nautical-astronomical" }, { label: "Read astronomy image processing", href: "/guides/how-to-read-space-images" }]
  },
  {
    slug: "sky-coordinates-altitude-and-azimuth", publishedAt: "2026-10-27",
    title: "Altitude and Azimuth: Find Your Way Around the Sky",
    description: "Turn a direction and an angle into a place to look, with a worked southwest-sky example.",
    category: "Skywatching", tags: ["Altitude", "Azimuth", "Coordinates", "Horizon"],
    sources: [
      { label: "NASA JPL: Observer Coordinate FAQ", url: "https://ssd.jpl.nasa.gov/faq.html" },
      { label: "NASA JPL: Horizons Manual", url: "https://ssd.jpl.nasa.gov/horizons/manual.html" }
    ],
    relatedPaths: [{ label: "Read a star chart", href: "/guides/constellations-and-star-charts" }, { label: "Spot the ISS", href: "/guides/how-to-spot-the-space-station" }]
  },
  {
    slug: "stellar-magnitudes-and-brightness", publishedAt: "2026-10-27",
    title: "Star Magnitudes: Smaller Numbers, Brighter Stars",
    description: "Compare brightness without reversing the magnitude scale or confusing apparent and intrinsic light.",
    category: "Astronomy Basics", tags: ["Magnitude", "Brightness", "Stars", "Absolute magnitude"],
    sources: [
      { label: "NASA Chandra: Magnitudes", url: "https://wwwastro.msfc.nasa.gov/solar/chandra101/variable_stars/mag.html" },
      { label: "Las Cumbres Observatory: Absolute Magnitude", url: "https://lco.global/spacebook/distance/what-absolute-magnitude/" },
      { label: "Las Cumbres Observatory: Magnitude and Color", url: "https://lco.global/spacebook/distance/magnitude-and-color/" }
    ],
    relatedPaths: [{ label: "Find darker skies", href: "/guides/light-pollution-and-dark-skies" }, { label: "Measure stellar distance", href: "/guides/stellar-parallax-and-distance" }]
  },
  {
    slug: "earthshine-on-the-crescent-moon", publishedAt: "2026-10-27",
    title: "Earthshine: See Earth's Light on the Moon",
    description: "Understand the faint lunar disk beside a bright crescent and try a short evening observation.",
    category: "Moon", tags: ["Earthshine", "Crescent Moon", "Reflected light"],
    sources: [
      { label: "NASA Earth Observatory: Earth's Reflections on the Moon", url: "https://science.nasa.gov/earth/earth-observatory/earths-reflections-on-the-moon-153044/" },
      { label: "NASA Earth Observatory: Earthshine", url: "https://science.nasa.gov/earth/earth-observatory/earthshine-83782/" }
    ],
    relatedPaths: [{ label: "Check Moon conditions", href: "/moon" }, { label: "Understand Moon phases", href: "/guides/understanding-moon-phases" }]
  },
  {
    slug: "why-the-moon-causes-tides", publishedAt: "2026-10-27",
    title: "Why the Moon Causes Tides",
    description: "Understand tidal stretching, spring and neap tides, and why a Moon phase is not a local tide forecast.",
    category: "Moon", tags: ["Tides", "Gravity", "Spring tides", "Neap tides"],
    sources: [
      { label: "NOAA: Gravity and Tidal Bulges", url: "https://oceanservice.noaa.gov/education/tutorial_tides/tides03_gravity.html" },
      { label: "NOAA: Spring and Neap Tides", url: "https://oceanservice.noaa.gov/facts/springtide.html" },
      { label: "NOAA: The Moon and High Tide", url: "https://oceanservice.noaa.gov/facts/moon-tide.html" }
    ],
    relatedPaths: [
      { label: "Why is the Moon moving away?", href: "/guides/why-is-the-moon-moving-away" },
      { label: "Learn lunar phases", href: "/guides/understanding-moon-phases" },
      { label: "Explore the Moon page", href: "/moon" }
    ]
  },
  {
    slug: "how-planetary-defense-works", publishedAt: "2026-10-27",
    title: "Planetary Defense: Finding and Deflecting Asteroids",
    description: "Follow discovery, orbit refinement, and the DART demonstration without mistaking a watch list for an impact prediction.",
    category: "Asteroids", tags: ["Planetary defense", "DART", "Sentry", "Impact probability"],
    sources: [
      { label: "NASA: Planetary Defense Explained", url: "https://science.nasa.gov/solar-system/10-things-you-should-know-about-planetary-defense/" },
      { label: "NASA JPL CNEOS: Sentry Introduction", url: "https://cneos.jpl.nasa.gov/sentry/intro.html" },
      { label: "NASA: DART", url: "https://science.nasa.gov/planetary-defense-dart/" }
    ],
    relatedPaths: [
      { label: "Why asteroids have moons", href: "/guides/why-do-some-asteroids-have-moons" },{ label: "Understand near-Earth objects", href: "/guides/what-is-a-near-earth-object" }, { label: "Open Asteroid Watch", href: "/asteroids" }]
  },
  {
    slug: "isro-science-missions-and-instruments", publishedAt: "2026-10-27",
    title: "ISRO Science Missions: What Do They Measure?",
    description: "Compare the scientific jobs of Chandrayaan-3, Aditya-L1, and AstroSat through their instruments.",
    category: "Missions", tags: ["ISRO", "Chandrayaan-3", "Aditya-L1", "AstroSat"],
    sources: [
      { label: "ISRO: Chandrayaan-3 Details", url: "https://www.isro.gov.in/ISRO_EN/Chandrayaan3_Details.html" },
      { label: "ISRO: Aditya-L1 Details", url: "https://www.isro.gov.in/Aditya_L1-MissionDetails.html" },
      { label: "ISRO: AstroSat", url: "https://www.isro.gov.in/AstroSat.html" }
    ],
    relatedPaths: [{ label: "Understand mission orbits", href: "/guides/orbits-and-lagrange-points" }, { label: "Read mission briefs", href: "/briefs" }]
  },
  {
    slug: "spectroscopy-reading-starlight", publishedAt: "2026-10-27",
    title: "Spectroscopy: Read the Information in Starlight",
    description: "Learn what spectral lines can reveal about chemistry and motion, and what one unexplained dip cannot prove.",
    category: "Space Science", tags: ["Spectroscopy", "Spectra", "Absorption", "Emission", "Doppler shift"],
    sources: [
      { label: "NASA Webb: Absorption and Emission Spectra", url: "https://science.nasa.gov/mission/webb/science-overview/science-explainers/spectroscopy-101-how-absorption-and-emission-spectra-work/" },
      { label: "NASA: Hubble Spectroscopy", url: "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-spectroscopy/" }
    ],
    relatedPaths: [{ label: "Read a space image", href: "/guides/how-to-read-space-images" }, { label: "Learn how exoplanets are found", href: "/guides/how-we-find-exoplanets" }]
  },
  {
    slug: "why-stars-twinkle-and-seeing", publishedAt: "2026-10-27",
    title: "Why Stars Twinkle: Seeing Versus Clear Skies",
    description: "Separate atmospheric steadiness from transparency and make better sense of a shimmering telescope view.",
    category: "Skywatching", tags: ["Twinkling", "Seeing", "Transparency", "Atmosphere"],
    sources: [
      { label: "ESO: Atmospheric Turbulence and Adaptive Optics", url: "https://www.eso.org/public/teles-instr/technology/adaptive_optics/" },
      { label: "NASA: Skywatching FAQ", url: "https://science.nasa.gov/skywatching/faq/" }
    ],
    relatedPaths: [
      { label: "Understand telescope basics", href: "/guides/telescope-basics-aperture-and-magnification" },
      { label: "Compare star brightness", href: "/guides/stellar-magnitudes-and-brightness" },
      { label: "How to Tell a Planet From a Star", href: "/guides/how-to-tell-a-planet-from-a-star" }
    ]
  },
  {
    slug: "stellar-parallax-and-distance", publishedAt: "2026-10-27",
    title: "Stellar Parallax: Measuring Distance with Geometry",
    description: "Try an eye-to-eye demonstration, then work through an arcsecond-to-parsec example without the factor-of-two trap.",
    category: "Astronomy Basics", tags: ["Parallax", "Parsecs", "Distance", "Arcseconds"],
    sources: [
      { label: "Las Cumbres Observatory: Stellar Parallax", url: "https://lco.global/spacebook/distance/parallax-and-distance-measurement/" },
      { label: "Las Cumbres Observatory: Absolute Magnitude", url: "https://lco.global/spacebook/distance/what-absolute-magnitude/" },
      { label: "Gaia Collaboration: Using Gaia Parallaxes", url: "https://doi.org/10.1051/0004-6361/201832964" }
    ],
    relatedPaths: [{ label: "What is the closest star to Earth?", href: "/guides/closest-star-to-earth" }, { label: "Understand astronomical distances", href: "/guides/astronomical-distances-au-and-light-years" }, { label: "Read the magnitude scale", href: "/guides/stellar-magnitudes-and-brightness" },
      { label: "How Do Astronomers Weigh a Star?", href: "/guides/how-do-astronomers-weigh-stars" }
    ]
  },
  {
    slug: "open-and-globular-star-clusters", publishedAt: "2026-10-27",
    title: "Open and Globular Clusters: Two Stellar Families",
    description: "Tell a real stellar group from a sky pattern and choose a sensible first cluster observation.",
    category: "Deep Space", tags: ["Star clusters", "Open clusters", "Globular clusters", "Pleiades"],
    sources: [
      { label: "NASA Hubble: Star Clusters", url: "https://science.nasa.gov/mission/hubble/science/universe-uncovered/hubble-star-clusters/" },
      { label: "NASA Hubble: Open Clusters as Stellar Laboratories", url: "https://science.nasa.gov/missions/hubble/gemstones-in-the-southern-sky/" }
    ],
    relatedPaths: [{ label: "Use binoculars for stargazing", href: "/guides/binoculars-for-stargazing" }, { label: "Follow stellar life cycles", href: "/guides/how-stars-are-born-and-die" }]
  },
  {
    slug: "observing-jupiter-and-its-moons", publishedAt: "2026-10-27",
    title: "Jupiter and Its Moons: Your First Observation",
    description: "Find the giant planet, sketch its four bright moons, and understand why they do not always appear together.",
    category: "Solar System", tags: ["Jupiter", "Galilean moons", "Io", "Europa", "Observing"],
    sources: [
      { label: "NASA: Jupiter Facts", url: "https://science.nasa.gov/jupiter/jupiter-facts/" },
      { label: "NASA: Jupiter's Moons", url: "https://science.nasa.gov/jupiter/jupiter-moons/" }
    ],
    relatedPaths: [
      { label: "Why Io has so many volcanoes", href: "/guides/why-does-io-have-so-many-volcanoes" },{ label: "Why Jupiter has stripes", href: "/guides/why-does-jupiter-have-stripes" }, { label: "Check upcoming sky events", href: "/events" }, { label: "Understand opposition", href: "/guides/planets-conjunctions-and-opposition" }]
  },
  {
    slug: "saturn-rings-and-changing-views", publishedAt: "2026-10-27",
    title: "Saturn's Rings: Why the View Keeps Changing",
    description: "Learn what the rings are made of and why a familiar ringed planet can look surprisingly thin.",
    category: "Solar System", tags: ["Saturn", "Rings", "Ring plane", "Telescope observing"],
    sources: [
      { label: "NASA: Saturn Facts", url: "https://science.nasa.gov/saturn/facts/" },
      { label: "NASA Space Place: Saturn", url: "https://spaceplace.nasa.gov/all-about-saturn/en/" }
    ],
    relatedPaths: [{ label: "Saturn's north-polar hexagon", href: "/guides/why-does-saturn-have-a-hexagon" }, { label: "Check telescope fundamentals", href: "/guides/telescope-basics-aperture-and-magnification" }, { label: "Understand atmospheric seeing", href: "/guides/why-stars-twinkle-and-seeing" }]
  },
  {
    slug: "venus-morning-evening-star-and-phases", publishedAt: "2026-10-27",
    title: "Venus: Morning Star, Evening Star, and Crescent",
    description: "Explain Venus's changing place in twilight and why a thin crescent need not be faint.",
    category: "Solar System", tags: ["Venus", "Morning star", "Evening star", "Phases", "Elongation"],
    sources: [
      { label: "NASA: Venus Facts", url: "https://science.nasa.gov/venus/venus-facts/" },
      { label: "NASA: Venus Overview", url: "https://science.nasa.gov/venus/" }
    ],
    relatedPaths: [{ label: "Choose an observing time", href: "/guides/twilight-civil-nautical-astronomical" }, { label: "Understand apparent alignments", href: "/guides/planets-conjunctions-and-opposition" },
      { label: "Why Is Venus So Bright in the Sky?", href: "/guides/why-is-venus-so-bright" }
    ]
  },
  {
    slug: "mars-red-color-and-observing", publishedAt: "2026-10-27",
    title: "Mars: Why It Is Red and When Detail Is Visible",
    description: "Connect rusty dust to the planet's color and set realistic expectations for a small telescope.",
    category: "Solar System", tags: ["Mars", "Red planet", "Iron oxide", "Dust storms", "Opposition"],
    sources: [
      { label: "NASA: Mars Facts", url: "https://science.nasa.gov/mars/facts/" },
      { label: "NASA Space Place: Mars", url: "https://spaceplace.nasa.gov/all-about-mars/en/" }
    ],
    relatedPaths: [
      { label: "Why Olympus Mons is so big", href: "/guides/why-is-olympus-mons-so-big" },
      { label: "Why sunsets are blue on Mars", href: "/guides/why-are-sunsets-blue-on-mars" },
      { label: "Learn about opposition", href: "/guides/planets-conjunctions-and-opposition" },
      { label: "Read the limits of magnification", href: "/guides/telescope-basics-aperture-and-magnification" },
      { label: "How Mars lost much of its atmosphere", href: "/guides/how-did-mars-lose-its-atmosphere" },
      { label: "Why Does Mars Have Two Moons?", href: "/guides/why-does-mars-have-two-moons" }
    ]
  },
  {
    slug: "gravity-assists-and-spacecraft-flybys", publishedAt: "2026-10-27",
    title: "Gravity Assists: Why Spacecraft Take the Long Way",
    description: "Understand a planetary flyby's energy exchange and why a detour can make a mission possible.",
    category: "Missions", tags: ["Gravity assist", "Flybys", "Trajectories", "Orbital energy"],
    sources: [
      { label: "ESA: Let Gravity Assist You", url: "https://www.esa.int/Science_Exploration/Space_Science/Exploring_space/Let_gravity_assist_you" },
      { label: "NASA: Basics of Space Flight, Trajectories", url: "https://science.nasa.gov/learn/basics-of-space-flight/chapter4-1/" }
    ],
    relatedPaths: [{ label: "Understand orbits", href: "/guides/orbits-and-lagrange-points" }, { label: "Read launch schedules", href: "/guides/rocket-launch-windows-and-countdowns" }]
  },
  {
    slug: "deep-space-communication-and-light-delay", publishedAt: "2026-10-27",
    title: "Talking to Spacecraft: Signals, Antennas, and Delay",
    description: "Follow a command through the Deep Space Network and calculate a simple round-trip light delay.",
    category: "Missions", tags: ["Deep Space Network", "Radio", "Light travel time", "Telemetry"],
    sources: [
      { label: "NASA: Deep Space Network", url: "https://www.nasa.gov/communicating-with-missions/dsn/" },
      { label: "NASA: Basics of Space Flight, Deep Space Network", url: "https://science.nasa.gov/learn/basics-of-space-flight/chapter18-1/" },
      { label: "NASA: Delay/Disruption Tolerant Networking", url: "https://www.nasa.gov/communicating-with-missions/delay-disruption-tolerant-networking/" }
    ],
    relatedPaths: [
      { label: "Power far from the Sun", href: "/guides/how-do-spacecraft-get-power-far-from-sun" },
      { label: "Can sound travel through space?", href: "/guides/can-sound-travel-through-space" },
      { label: "Learn light-travel distances", href: "/guides/astronomical-distances-au-and-light-years" },
      { label: "Follow mission events", href: "/events" }
    ]
  },
  {
    slug: "why-astronauts-float-in-microgravity", publishedAt: "2026-10-27",
    title: "Why Astronauts Float When Gravity Is Still There",
    description: "Understand free fall, the difference between mass and apparent weight, and microgravity experiments.",
    category: "Space Science", tags: ["Microgravity", "Free fall", "Astronauts", "Weightlessness", "Mass"],
    sources: [
      { label: "NASA Glenn: What Is Microgravity?", url: "https://www.nasa.gov/centers-and-facilities/glenn/what-is-microgravity/" },
      { label: "NASA: Microgravity for Students", url: "https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-microgravity-grades-5-8/" }
    ],
    relatedPaths: [
      { label: "How astronauts sleep", href: "/guides/how-do-astronauts-sleep" },{ label: "Explore orbital motion", href: "/guides/orbits-and-lagrange-points" }, { label: "Spot an orbiting station", href: "/guides/how-to-spot-the-space-station" }, { label: "Why astronauts grow taller", href: "/guides/why-do-astronauts-grow-taller-in-space" }]
  },
  {
    slug: "solar-flares-versus-coronal-mass-ejections", publishedAt: "2026-10-27",
    title: "Solar Flares and CMEs Are Not the Same Thing",
    description: "Separate radiation, moving plasma, and geomagnetic effects before reading a space-weather alert.",
    category: "Space Science", tags: ["Solar flares", "CME", "Space weather", "Radio blackouts", "Geomagnetic storms"],
    sources: [
      { label: "NOAA SWPC: Solar Flares", url: "https://www.spaceweather.gov/phenomena/solar-flares-radio-blackouts" },
      { label: "NOAA SWPC: Coronal Mass Ejections", url: "https://www.spaceweather.gov/phenomena/coronal-mass-ejections" }
    ],
    relatedPaths: [{ label: "Understand auroras", href: "/guides/auroras-and-space-weather" }, { label: "Read solar science briefs", href: "/briefs" }]
  },
  {
    slug: "moon-illusion-and-supermoons", publishedAt: "2026-10-27",
    title: "Huge Horizon Moon or Supermoon? Tell the Difference",
    description: "Separate a visual illusion from a genuine size change and try a repeatable camera comparison.",
    category: "Moon", tags: ["Moon illusion", "Supermoon", "Perigee", "Angular size"],
    sources: [
      { label: "NASA: The Moon Illusion", url: "https://science.nasa.gov/solar-system/moon/the-moon-illusion-why-does-the-moon-look-so-big-sometimes/" },
      { label: "NASA JPL: What Is a Supermoon?", url: "https://www.jpl.nasa.gov/edu/resources/teachable-moment/whats-a-supermoon-and-just-how-super-is-it/" }
    ],
    relatedPaths: [{ label: "Observe the Moon", href: "/guides/how-to-observe-the-moon" }, { label: "Check lunar conditions", href: "/moon" }]
  },
  {
    slug: "planetary-nebulae-not-planets", publishedAt: "2026-10-27",
    title: "Planetary Nebulae: Beautiful Shells, Not Planets",
    description: "Follow a Sun-like star's glowing outer layers and learn how to read a nebula image without confusing stellar endings.",
    category: "Deep Space", tags: ["Planetary nebula", "White dwarf", "Ionization", "Stellar evolution"],
    sources: [
      { label: "ESA/Hubble: Planetary Nebula", url: "https://esahubble.org/wordbank/planetary-nebula/" },
      { label: "ESA/Hubble: Stars Going Out in Style", url: "https://esahubble.org/announcements/ann0710/" }
    ],
    relatedPaths: [
      { label: "Will the Sun become a black hole?", href: "/guides/will-the-sun-become-a-black-hole" },
      { label: "Why are there no green stars?", href: "/guides/why-are-there-no-green-stars" },
      { label: "Understand stellar life cycles", href: "/guides/how-stars-are-born-and-die" },
      { label: "Read image colors", href: "/guides/how-to-read-space-images" },
      { label: "Why a white-dwarf remnant still glows", href: "/guides/what-is-a-white-dwarf" }
    ]
  },
  {
    slug: "telescope-field-of-view", publishedAt: "2026-11-09",
    title: "Telescope Field of View: Will the Target Fit?",
    description: "Estimate how much sky an eyepiece shows before trying to frame a Moon, planet pair, or cluster.",
    category: "Skywatching", tags: ["Eyepieces", "Field of view", "Magnification"],
    sources: [
      { label: "AAVSO: Visual Observing Manual", url: "https://www.aavso.org/sites/default/files/EnglishManual-2013.pdf" },
      { label: "Celestron: Measuring True Field by Drift", url: "https://www.celestron.com/blogs/knowledgebase/how-much-magnification-and-true-field-of-view-does-the-neximage-camera-have-when-placed-in-my-eyepiece-holder" }
    ],
    relatedPaths: [{ label: "Check telescope basics", href: "/guides/telescope-basics-aperture-and-magnification" }, { label: "Choose a cluster", href: "/guides/open-and-globular-star-clusters" }]
  },
  {
    slug: "night-sky-observing-log", publishedAt: "2026-11-09",
    title: "Keep a Skywatching Log You Can Use Again",
    description: "Make a short record that lets you compare nights without mistaking changing conditions for changing objects.",
    category: "Skywatching", tags: ["Observing log", "Sketching", "UTC"],
    sources: [
      { label: "AAVSO: Visual Observing Manual", url: "https://www.aavso.org/sites/default/files/EnglishManual-2013.pdf" },
      { label: "NASA: Skywatching FAQ", url: "https://science.nasa.gov/skywatching/faq/" }
    ],
    relatedPaths: [{ label: "Read sky times", href: "/guides/moonrise-moonset-and-local-time" }, { label: "Sketch Jupiter and its moons", href: "/guides/observing-jupiter-and-its-moons" }]
  },
  {
    slug: "find-polaris-and-true-north", publishedAt: "2026-11-09",
    title: "Find Polaris and Estimate Your Latitude",
    description: "Use the Big Dipper's pointer stars to locate true north, then check how high the pole appears from your site.",
    category: "Skywatching", tags: ["Polaris", "Latitude", "Celestial pole", "True north"],
    sources: [
      { label: "NASA: How to Find the North Star", url: "https://science.nasa.gov/solar-system/skywatching/what-is-the-north-star-and-how-do-you-find-it/" },
      { label: "NASA Goddard: Finding Latitude with the Pole Star", url: "https://pwg.gsfc.nasa.gov/stargaze/Snavigat.htm" }
    ],
    relatedPaths: [
      { label: "How to Find the Southern Cross and True South", href: "/guides/how-to-find-the-southern-cross" },
      { label: "Read altitude and azimuth", href: "/guides/sky-coordinates-altitude-and-azimuth" },
      { label: "Identify star patterns", href: "/guides/constellations-and-star-charts" },
      { label: "How to Find the Big Dipper in the Night Sky", href: "/guides/how-to-find-the-big-dipper" }
    ]
  },
  {
    slug: "airmass-and-atmospheric-extinction", publishedAt: "2026-11-09",
    title: "Airmass: Why Stars Fade Near the Horizon",
    description: "Understand what airmass means and use it to choose a better time to observe a faint target.",
    category: "Skywatching", tags: ["Airmass", "Atmospheric extinction", "Transparency"],
    sources: [
      { label: "ESO: La Silla Extinction Coefficients", url: "https://www.eso.org/sci/observing/tools/Extinction.html" },
      { label: "AAVSO: DSLR Observing Manual", url: "https://www.aavso.org/sites/default/files/publications_files/dslr_manual/AAVSO_DSLR_Observing_Manual_V1-4.pdf" }
    ],
    relatedPaths: [
      { label: "Why the setting Sun looks flattened", href: "/guides/why-does-the-sun-look-flattened-at-sunset" },{ label: "Distinguish seeing from transparency", href: "/guides/why-stars-twinkle-and-seeing" }, { label: "Read stellar magnitudes", href: "/guides/stellar-magnitudes-and-brightness" }]
  },
  {
    slug: "lunar-and-asteroid-occultations", publishedAt: "2026-11-09",
    title: "Occultations: When a Star Briefly Disappears",
    description: "Read a local prediction, understand what a timed disappearance measures, and distinguish a missed event from lost data.",
    category: "Skywatching", tags: ["Occultation", "Lunar limb", "Asteroid shadow", "Timing"],
    sources: [
      { label: "IOTA: Occultation Observing Basics", url: "https://occultations.org/observing/observing-basics/" },
      { label: "IOTA India: Occultation Observing Guide", url: "https://iota-india.in/occultations/" }
    ],
    relatedPaths: [{ label: "Check sky events", href: "/events" }, { label: "Understand asteroid light curves", href: "/guides/asteroid-light-curves-and-rotation" }]
  },
  {
    slug: "lunar-libration", publishedAt: "2026-11-09",
    title: "Lunar Libration: A Peek Around the Moon's Edge",
    description: "See why the Moon's visible edge shifts and compare two views without confusing libration with phase.",
    category: "Moon", tags: ["Libration", "Lunar limb", "Moon orbit"],
    sources: [
      { label: "NASA Goddard: Librations of the Moon", url: "https://cdaweb.gsfc.nasa.gov/pub/documents/archived_websites/pwg.gsfc.nasa.gov/stargaze/Smoon4.htm" },
      { label: "NASA: Moon Phases and Libration", url: "https://science.nasa.gov/moon/moon-phases/" }
    ],
    relatedPaths: [{ label: "Why the Moon keeps one face toward Earth", href: "/guides/why-the-moon-has-a-far-side" }, { label: "Explore the Moon page", href: "/moon" }]
  },
  {
    slug: "why-the-moon-has-a-far-side", publishedAt: "2026-11-09",
    title: "The Moon Rotates: Why We Still See the Same Face",
    description: "Use a simple tabletop model to distinguish lunar rotation, orbital motion, and the far side's daylight.",
    category: "Moon", tags: ["Tidal locking", "Far side", "Synchronous rotation"],
    sources: [
      { label: "NASA: Tidal Locking", url: "https://science.nasa.gov/moon/tidal-locking/" },
      { label: "NASA: Moon Phases", url: "https://science.nasa.gov/moon/moon-phases/" },
      { label: "NASA: Moon Fact Sheet", url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html" }
    ],
    relatedPaths: [
      { label: "How hot and cold the Moon gets", href: "/guides/how-hot-and-cold-is-the-moon" },{ label: "See how libration shifts the view", href: "/guides/lunar-libration" }, { label: "Understand the phases", href: "/guides/understanding-moon-phases" }]
  },
  {
    slug: "lunar-maria-and-highlands", publishedAt: "2026-11-09",
    title: "Read the Moon's Dark Plains and Bright Highlands",
    description: "Tell broad lunar terrain apart from moving shadows, and trace an impact basin in a binocular view.",
    category: "Moon", tags: ["Maria", "Highlands", "Basalt", "Impact basins"],
    sources: [
      { label: "NASA: Lunar Craters and Basins", url: "https://science.nasa.gov/moon/lunar-craters/" },
      { label: "NASA LRO: Wrinkle Ridge in Mare Crisium", url: "https://science.nasa.gov/resource/wrinkle-ridge-in-mare-crisium/" }
    ],
    relatedPaths: [{ label: "Try a first lunar observation", href: "/guides/how-to-observe-the-moon" }, { label: "See how the lunar edge shifts", href: "/guides/lunar-libration" },
      { label: "Why Does the Moon's Far Side Look Different?", href: "/guides/why-is-the-moons-far-side-different" }
    ]
  },
  {
    slug: "dwarf-planets-pluto-and-ceres", publishedAt: "2026-11-09",
    title: "Dwarf Planets: Why Pluto and Ceres Share a Category",
    description: "Read the Solar System classification as a test of orbital dominance, not a ranking by size or scientific interest.",
    category: "Solar System", tags: ["Dwarf planets", "Pluto", "Ceres", "IAU"],
    sources: [
      { label: "IAU: 2006 Solar System Classification", url: "https://www.iau.org/IAU/Iau/News/PR2006/iau-2006-general-assembly-resolution-votes.aspx" },
      { label: "NASA: Ceres Facts", url: "https://science.nasa.gov/dwarf-planets/ceres/facts/" },
      { label: "NASA: New Horizons", url: "https://science.nasa.gov/mission/new-horizons/" }
    ],
    relatedPaths: [
      { label: "Why Pluto has a heart-shaped region", href: "/guides/why-does-pluto-have-a-heart" },
      { label: "Understand asteroid and comet differences", href: "/guides/asteroids-comets-and-meteorites" },
      { label: "Meet the ice giants", href: "/guides/uranus-and-neptune-ice-giants" },
      { label: "How ice volcanoes work on Ceres", href: "/guides/how-can-ice-volcanoes-exist" }
    ]
  },
  {
    slug: "uranus-and-neptune-ice-giants", publishedAt: "2026-11-09",
    title: "Uranus and Neptune: What Makes an Ice Giant?",
    description: "Compare two distant planets without taking the word ice or a processed blue photograph too literally.",
    category: "Solar System", tags: ["Uranus", "Neptune", "Ice giants", "Voyager 2"],
    sources: [
      { label: "NASA: Uranus Facts", url: "https://science.nasa.gov/uranus/facts/" },
      { label: "NASA: Neptune Facts", url: "https://science.nasa.gov/neptune/neptune-facts/" },
      { label: "NASA: Color and Haze on the Ice Giants", url: "https://science.nasa.gov/solar-system/why-uranus-and-neptune-are-different-colors/" }
    ],
    relatedPaths: [
      { label: "Why Does Triton Orbit Neptune Backwards?", href: "/guides/why-does-triton-orbit-neptune-backwards" },
      { label: "The evidence for diamond rain", href: "/guides/does-it-rain-diamonds-on-neptune" }, { label: "Read a space image", href: "/guides/how-to-read-space-images" }, { label: "Compare with Saturn", href: "/guides/saturn-rings-and-changing-views" },
      { label: "Why Is Neptune Blue? Its Real Color Explained", href: "/guides/why-is-neptune-blue" }
    ]
  },
  {
    slug: "asteroid-light-curves-and-rotation", publishedAt: "2026-11-09",
    title: "Asteroid Light Curves: Find a Spin Without Seeing the Shape",
    description: "Learn how brightness changes reveal a possible rotation period and why two peaks can be one turn.",
    category: "Asteroids", tags: ["Light curve", "Rotation period", "Photometry"],
    sources: [
      { label: "Rosetta team: The Light Curve of Asteroid Steins", url: "https://arxiv.org/abs/astro-ph/0612097" },
      { label: "TESS research: Rotation Periods from Asteroid Light Curves", url: "https://arxiv.org/abs/2501.07189" }
    ],
    relatedPaths: [{ label: "How occultations measure a silhouette", href: "/guides/lunar-and-asteroid-occultations" }, { label: "Browse near-Earth approaches", href: "/asteroids" }]
  },
  {
    slug: "asteroid-sample-return", publishedAt: "2026-11-09",
    title: "Why Bring Asteroid Samples Back to Earth?",
    description: "Compare Bennu and Ryugu and learn why collecting a little material can answer questions a flyby cannot.",
    category: "Missions", tags: ["Sample return", "Bennu", "Ryugu", "OSIRIS-REx", "Hayabusa2"],
    sources: [
      { label: "NASA: OSIRIS-REx In Depth", url: "https://science.nasa.gov/mission/osiris-rex/in-depth/" },
      { label: "ISAS/JAXA: Science from Asteroid Sample Returns", url: "https://www.isas.jaxa.jp/en/topics/004280.html" },
      { label: "ISAS/JAXA: Sample Curation Archive", url: "https://darts.isas.jaxa.jp/en/missions/curation" }
    ],
    relatedPaths: [
      { label: "How heat shields protect returning samples", href: "/guides/why-do-spacecraft-need-heat-shields" },{ label: "Read asteroid light curves", href: "/guides/asteroid-light-curves-and-rotation" }, { label: "Explore near-Earth objects", href: "/guides/what-is-a-near-earth-object" }]
  },
  {
    slug: "read-landsat-false-color-images", publishedAt: "2026-11-09",
    title: "Read a Landsat Image: What Does the Color Mean?",
    description: "Decode the band numbers in a Landsat image and avoid mistaking a useful color assignment for a literal photograph.",
    category: "Earth Observation", tags: ["Landsat", "False color", "Near infrared", "Resolution"],
    sources: [
      { label: "USGS: Landsat Band Designations", url: "https://www.usgs.gov/faqs/what-are-band-designations-landsat-satellites" },
      { label: "NASA Earth Observatory: Interpret a False-Color Image", url: "https://science.nasa.gov/earth/earth-observatory/how-to-interpret-a-false-color-satellite-image/" }
    ],
    relatedPaths: [{ label: "Read other space images", href: "/guides/how-to-read-space-images" }, { label: "Compare weather satellite orbits", href: "/guides/weather-satellite-orbits" }]
  },
  {
    slug: "weather-satellite-orbits", publishedAt: "2026-11-09",
    title: "Weather Satellites: One Stays Put, One Sweeps the Globe",
    description: "Choose between a rapid regional loop and a polar-orbiting swath, and check what the image timestamp actually means.",
    category: "Earth Observation", tags: ["Weather satellites", "Geostationary orbit", "Polar orbit", "GOES", "JPSS"],
    sources: [
      { label: "NOAA: Weather Satellites", url: "https://www.noaa.gov/jetstream/weather-satellites" },
      { label: "NOAA NESDIS: Why Satellites Have Different Orbits", url: "https://www.nesdis.noaa.gov/about/k-12-education/satellites-technology/why-do-satellites-have-different-orbits" },
      { label: "ESA: Spacecraft Orbits", url: "https://www.esa.int/Science_Exploration/Space_Science/Spacecraft_orbits" }
    ],
    relatedPaths: [
      { label: "Space junk and collision risk", href: "/guides/what-is-space-junk" },{ label: "Understand orbit fundamentals", href: "/guides/orbits-and-lagrange-points" }, { label: "Decode satellite colors", href: "/guides/read-landsat-false-color-images" }]
  },
  {
    slug: "rocket-stages-fairings-and-deployment", publishedAt: "2026-11-09",
    title: "Rocket Stages and Fairings: Read a Launch Timeline",
    description: "Tell engine cutoff, stage separation, fairing release, and payload deployment apart on a mission webcast.",
    category: "Missions", tags: ["Rocket staging", "Fairing", "Upper stage", "Deployment"],
    sources: [
      { label: "ESA: Ariane 6 Components", url: "https://www.esa.int/articles/about-us/directorates/space-transportation/ariane/ariane-6-what-s-it-made-of" },
      { label: "SpaceX: Falcon Payload User's Guide", url: "https://www.spacex.com/assets/media/falcon-users-guide-2025-05-09.pdf" }
    ],
    relatedPaths: [
      { label: "How rockets work without air", href: "/guides/how-do-rockets-work-in-space" },{ label: "Understand countdowns and launch windows", href: "/guides/rocket-launch-windows-and-countdowns" }, { label: "Browse upcoming launches", href: "/events" }]
  },
  {
    slug: "radio-interferometry-and-alma", publishedAt: "2026-11-09",
    title: "Radio Interferometry: How ALMA Links Its Antennas",
    description: "See how antenna spacing sets image detail and why a wider array can miss broad emission.",
    category: "Space Science", tags: ["ALMA", "Interferometry", "Baseline", "Radio astronomy"],
    sources: [
      { label: "ALMA Observatory: Interferometry", url: "https://www.almaobservatory.org/en/about-alma/how-alma-works/technologies/interferometry/" },
      { label: "NRAO: ALMA Basics", url: "https://almascience.nrao.edu/about-alma/alma-basics" }
    ],
    relatedPaths: [{ label: "Read a space image", href: "/guides/how-to-read-space-images" }, { label: "Understand wavelengths and spectra", href: "/guides/spectroscopy-reading-starlight" }]
  },
  {
    slug: "neutron-stars-and-pulsars", publishedAt: "2026-11-09",
    title: "Pulsars: How a Neutron Star Keeps Time",
    description: "Read a pulse period and understand why a flashing signal does not mean the whole star switches on and off.",
    category: "Deep Space", tags: ["Neutron stars", "Pulsars", "Rotation", "Timing"],
    sources: [
      { label: "NASA Goddard: Neutron Stars and Pulsars", url: "https://imagine.gsfc.nasa.gov/science/objects/neutron_stars1.html" },
      { label: "NASA Hubble: Pulsars", url: "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-pulsars/" }
    ],
    relatedPaths: [
      { label: "What Is a Kilonova?", href: "/guides/what-is-a-kilonova" },
      { label: "Meet an extreme magnetar", href: "/guides/what-is-a-magnetar" }, { label: "Follow stellar life cycles", href: "/guides/how-stars-are-born-and-die" }, { label: "See how mergers are measured", href: "/guides/gravitational-waves-and-ligo" }]
  },
  {
    slug: "gravitational-waves-and-ligo", publishedAt: "2026-11-09",
    title: "Gravitational Waves: Read a LIGO Chirp",
    description: "Understand what a laser interferometer measures and how scientists check that a brief signal came from space.",
    category: "Deep Space", tags: ["Gravitational waves", "LIGO", "Strain", "Compact mergers"],
    sources: [
      { label: "LIGO Lab: What Are Gravitational Waves?", url: "https://www.ligo.caltech.edu/page/what-are-gw" },
      { label: "LIGO Collaboration: The GW150914 Detection", url: "https://ligo.org/science-summaries/GW150914/" },
      { label: "LIGO Collaboration: Vetting GW150914", url: "https://ligo.org/science-summaries/GW150914Detchar/" }
    ],
    relatedPaths: [
      { label: "Where gold comes from in space", href: "/guides/where-does-gold-come-from-in-space" },{ label: "What happens when black holes merge?", href: "/guides/what-happens-when-black-holes-collide" }, { label: "Understand black holes", href: "/guides/black-holes-explained" }, { label: "Meet neutron stars", href: "/guides/neutron-stars-and-pulsars" }]
  },
  {
    slug: "cosmic-microwave-background", publishedAt: "2026-11-09",
    title: "The Cosmic Microwave Background: Read the Oldest Light",
    description: "Understand what a Planck map shows, what its colors encode, and why it is not a picture of the Big Bang itself.",
    category: "Deep Space", tags: ["Cosmic microwave background", "CMB", "Planck", "Early universe"],
    sources: [
      { label: "ESA: Planck and the Cosmic Microwave Background", url: "https://www.esa.int/articles/about-us/directorates/science/planck/planck-and-the-cosmic-microwave-background" },
      { label: "ESA: Planck Science Highlights", url: "https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_science_highlights" },
      { label: "Planck Team at IPAC: Interactive Data Viewer", url: "https://planck.ipac.caltech.edu/wwt" }
    ],
    relatedPaths: [{ label: "Learn how expansion shifts light", href: "/guides/cosmological-redshift-and-lookback-time" }, { label: "Read a space image", href: "/guides/how-to-read-space-images" }]
  },
  {
    slug: "cosmological-redshift-and-lookback-time", publishedAt: "2026-11-09",
    title: "Cosmological Redshift: How Old Light Reaches Webb",
    description: "Calculate a simple redshift and distinguish stretched wavelengths, light travel time, and distance today.",
    category: "Deep Space", tags: ["Redshift", "Lookback time", "Webb", "Expansion"],
    sources: [
      { label: "NASA Hubble: Cosmological Redshift", url: "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-cosmological-redshift/" },
      { label: "NASA Webb: Early Universe", url: "https://science.nasa.gov/mission/webb/early-universe/" }
    ],
    relatedPaths: [{ label: "Read spectral lines", href: "/guides/spectroscopy-reading-starlight" }, { label: "Explore the cosmic microwave background", href: "/guides/cosmic-microwave-background" }]
  },
  {
    slug: "geminid-meteor-shower-2026", publishedAt: "2026-11-17",
    title: "Geminid Meteor Shower 2026: When and Where to Look",
    description: "Plan your December 2026 Geminid watch around the broad peak, local darkness, and the rising radiant.",
    category: "Skywatching", tags: ["Geminids", "Meteor shower", "December 2026", "3200 Phaethon"],
    sources: [
      { label: "International Meteor Organization: 2026 Shower Calendar", url: "https://www.imo.net/files/meteor-shower/cal2026.pdf" },
      { label: "NASA: Geminids", url: "https://science.nasa.gov/solar-system/meteors-meteorites/geminids/" }
    ],
    relatedPaths: [{ label: "Check Astroboat's sky calendar", href: "/events" }, { label: "Learn how to photograph meteors", href: "/guides/photograph-a-meteor-shower" }]
  },
  {
    slug: "quadrantid-meteor-shower-2027", publishedAt: "2026-11-17",
    title: "Quadrantid Meteor Shower 2027: Plan for the Short Peak",
    description: "Find the January 2027 Quadrantid peak in local time and decide whether the radiant will be above your horizon.",
    category: "Skywatching", tags: ["Quadrantids", "January 2027", "Meteor shower", "Bootes"],
    sources: [
      { label: "International Meteor Organization: 2027 Shower Calendar", url: "https://www.imo.net/files/data/calendar/cal2027.pdf" },
      { label: "NASA: Quadrantids", url: "https://science.nasa.gov/solar-system/meteors-meteorites/quadrantids/" }
    ],
    relatedPaths: [{ label: "Read UTC and local sky times", href: "/guides/moonrise-moonset-and-local-time" }, { label: "Plan a naked-eye meteor watch", href: "/guides/how-to-watch-a-meteor-shower" }]
  },
  {
    slug: "perseid-meteor-shower-2027", publishedAt: "2026-11-17",
    title: "Perseid Meteor Shower 2027: Find the Darkest Window",
    description: "Use the August 2027 Perseid peak, local moonset, and the start of twilight to choose an observing window.",
    category: "Skywatching", tags: ["Perseids", "August 2027", "Meteor shower", "Swift-Tuttle"],
    sources: [
      { label: "International Meteor Organization: 2027 Shower Calendar", url: "https://www.imo.net/files/data/calendar/cal2027.pdf" },
      { label: "NASA: Perseids", url: "https://science.nasa.gov/solar-system/meteors-meteorites/perseids/" }
    ],
    relatedPaths: [{ label: "Check local Moon timing", href: "/guides/moonrise-moonset-and-local-time" }, { label: "Understand twilight limits", href: "/guides/twilight-civil-nautical-astronomical" }]
  },
  {
    slug: "august-2027-solar-eclipse", publishedAt: "2026-11-17",
    title: "August 2, 2027 Solar Eclipse: Path, Times, and Safe Viewing",
    description: "Find out where the August 2027 eclipse is total or partial, how to read your local map, and how to view it safely.",
    category: "Skywatching", tags: ["Solar eclipse", "2027 eclipse", "Totality", "Eclipse map", "Eye safety"],
    sources: [
      { label: "NASA Goddard: August 2, 2027 Eclipse Path Map", url: "https://eclipse.gsfc.nasa.gov/SEgoogle/SEgoogle2001/SE2027Aug02Tgoogle.html" },
      { label: "National Solar Observatory: 2027 Eclipse Map", url: "https://nso.edu/eclipse-map-2027-aug2/" },
      { label: "NASA: Eclipse Viewing Safety", url: "https://science.nasa.gov/eclipses/safety/" }
    ],
    relatedPaths: [{ label: "Understand solar eclipse geometry", href: "/guides/solar-eclipses-and-eye-safety" }, { label: "Browse space events", href: "/events" }]
  },
  {
    slug: "photograph-a-meteor-shower", publishedAt: "2026-11-17",
    title: "How to Photograph a Meteor Shower With a Camera",
    description: "Set up a wide lens and a continuous exposure sequence, then distinguish likely meteors from aircraft and satellites.",
    category: "Skywatching", tags: ["Meteor photography", "Astrophotography", "Wide lens", "Camera settings"],
    sources: [
      { label: "NASA: How to Photograph a Meteor Shower", url: "https://science.nasa.gov/solar-system/meteors-meteorites/how-to-photograph-a-meteor-shower/" },
      { label: "NASA: Meteor Showers", url: "https://science.nasa.gov/solar-system/meteors-meteorites/meteor-showers/" }
    ],
    relatedPaths: [{ label: "Try a phone setup", href: "/guides/photographing-the-night-sky-with-a-phone" }, { label: "Plan for the Geminids", href: "/guides/geminid-meteor-shower-2026" }]
  },
  {
    slug: "how-to-find-andromeda-galaxy", publishedAt: "2026-11-17",
    title: "How to Find the Andromeda Galaxy With Binoculars",
    description: "Follow a short hop from the Great Square of Pegasus to M31 and recognize the faint glow through binoculars.",
    category: "Skywatching", tags: ["Andromeda Galaxy", "M31", "Binoculars", "Star hopping"],
    sources: [
      { label: "NASA Night Sky Network: Finding Andromeda", url: "https://nightsky.jpl.nasa.gov/documents/918/Oct24_Andromeda_Refresh_20240917_123354.pdf" },
      { label: "NASA Hubble: Messier 31", url: "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-31/" }
    ],
    relatedPaths: [{ label: "Choose a binocular field", href: "/guides/binoculars-for-stargazing" }, { label: "See another binocular target", href: "/guides/how-to-find-pleiades" }]
  },
  {
    slug: "how-to-find-orion-nebula", publishedAt: "2026-11-17",
    title: "How to Find the Orion Nebula Below Orion's Belt",
    description: "Use Orion's Belt and Sword to locate M42, then know what detail to expect with eyes, binoculars, or a small telescope.",
    category: "Skywatching", tags: ["Orion Nebula", "M42", "Orion's Belt", "Trapezium"],
    sources: [
      { label: "NASA: Discovering Orion", url: "https://science.nasa.gov/universe/stories/quick-reads/discovering-the-universe-through-the-constellation-orion/" },
      { label: "NASA Hubble: Messier 42", url: "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-42/" }
    ],
    relatedPaths: [{ label: "Estimate your telescope's field", href: "/guides/telescope-field-of-view" }, { label: "Trace the Belt to Sirius", href: "/guides/how-to-find-sirius" },
      { label: "What Is a Dark Nebula?", href: "/guides/what-is-a-dark-nebula" }
    ]
  },
  {
    slug: "how-to-find-pleiades", publishedAt: "2026-11-17",
    title: "How to Find the Pleiades: The Seven Sisters in Taurus",
    description: "Identify the compact M45 cluster, tell it apart from the Little Dipper, and choose a wide enough binocular view.",
    category: "Skywatching", tags: ["Pleiades", "Seven Sisters", "M45", "Taurus", "Binoculars"],
    sources: [
      { label: "NASA Night Sky Network: Hyades and Pleiades", url: "https://science.nasa.gov/solar-system/skywatching/night-sky-network/spot-the-young-stars-of-the-hyades-and-pleiades/" },
      { label: "NASA Hubble: Messier 45", url: "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-45/" }
    ],
    relatedPaths: [{ label: "Learn how open clusters form", href: "/guides/open-and-globular-star-clusters" }, { label: "Choose a wide field of view", href: "/guides/telescope-field-of-view" }]
  },
  {
    slug: "how-to-find-sirius", publishedAt: "2026-11-17",
    title: "How to Find Sirius, the Brightest Star in the Night Sky",
    description: "Use Orion's Belt to identify Sirius and tell an intensely twinkling star from a bright planet.",
    category: "Skywatching", tags: ["Sirius", "Dog Star", "Canis Major", "Orion's Belt", "White dwarf"],
    sources: [
      { label: "NASA: Skywatching FAQ and Stellar Brightness", url: "https://science.nasa.gov/skywatching/faq/" },
      { label: "ESA/Hubble: Sirius A and Sirius B", url: "https://esahubble.org/images/heic0516a/" },
      { label: "NASA: Orion Constellation", url: "https://science.nasa.gov/asset/hubble/orion-constellation/" }
    ],
    relatedPaths: [{ label: "Find the Orion Nebula", href: "/guides/how-to-find-orion-nebula" }, { label: "Understand why stars twinkle", href: "/guides/why-stars-twinkle-and-seeing" }]
  },
  {
    slug: "best-time-to-see-milky-way", publishedAt: "2026-11-17",
    title: "When Is the Best Time to See the Milky Way?",
    description: "Find the overlap between a dark sky, a low Moon, and a high Galactic center instead of relying on a universal month.",
    category: "Skywatching", tags: ["Milky Way season", "Galactic center", "Sagittarius", "Dark sky"],
    sources: [
      { label: "NASA Night Sky Network: The Great Rift", url: "https://science.nasa.gov/solar-system/skywatching/night-sky-network/augusts-night-sky-notes-the-great-rift/" },
      { label: "NASA: Skywatching FAQ", url: "https://science.nasa.gov/skywatching/faq/" },
      { label: "NASA Goddard: Night Sky Questions", url: "https://imagine.gsfc.nasa.gov/ask_astro/night_sky.html" }
    ],
    relatedPaths: [{ label: "Choose a darker site", href: "/guides/light-pollution-and-dark-skies" }, { label: "Know when twilight ends", href: "/guides/twilight-civil-nautical-astronomical" }]
  },
  {
    slug: "how-to-see-mercury", publishedAt: "2026-11-17",
    title: "How to See Mercury After Sunset or Before Sunrise",
    description: "Find Mercury in twilight by checking its elongation, local altitude, and the direction of the horizon.",
    category: "Skywatching", tags: ["Mercury", "Planet spotting", "Elongation"],
    sources: [
      { label: "NASA Mercury facts", url: "https://science.nasa.gov/mercury/facts/" },
      { label: "NASA Goddard: Mercury and elongation", url: "https://spdf.gsfc.nasa.gov/pub/documents/archived_websites/pwg.gsfc.nasa.gov/stargaze/Smercury.htm" }
    ],
    relatedPaths: [{ label: "Read altitude and azimuth", href: "/guides/sky-coordinates-altitude-and-azimuth" }, { label: "Understand the stages of twilight", href: "/guides/twilight-civil-nautical-astronomical" }]
  },
  {
    slug: "why-moon-visible-during-day", publishedAt: "2026-11-17",
    title: "Why Can You See the Moon During the Day?",
    description: "Learn why the Moon is visible in daylight and which phases are easiest to look for in the morning or afternoon.",
    category: "Moon", tags: ["Daytime Moon", "Moon phases", "First quarter"],
    sources: [
      { label: "NASA: Why can you see the Moon during the day?", url: "https://www.nasa.gov/solar-system/why-can-you-see-the-moon-during-the-day-we-asked-a-nasa-scientist-episode-19/" },
      { label: "NASA Moon phases", url: "https://science.nasa.gov/moon/moon-phases/" }
    ],
    relatedPaths: [{ label: "Explore Moon phases", href: "/moon" }, { label: "Read moonrise and moonset times", href: "/guides/moonrise-moonset-and-local-time" }]
  },
  {
    slug: "what-is-a-blue-moon", publishedAt: "2026-11-17",
    title: "What Is a Blue Moon? Two Definitions, No Color Change",
    description: "Understand calendar and seasonal blue moons, and why the date can differ with your time zone.",
    category: "Moon", tags: ["Blue Moon", "Full Moon", "Time zones"],
    sources: [
      { label: "NASA: Super blue moons explained", url: "https://science.nasa.gov/solar-system/moon/super-blue-moons-your-questions-answered/" },
      { label: "US Naval Observatory Moon phase tables", url: "https://aa.usno.navy.mil/data/MoonPhases" }
    ],
    relatedPaths: [{ label: "Understand Moon phases", href: "/guides/understanding-moon-phases" }, { label: "Moon illusion and supermoons", href: "/guides/moon-illusion-and-supermoons" }]
  },
  {
    slug: "how-to-see-zodiacal-light", publishedAt: "2026-11-17",
    title: "How to See Zodiacal Light Before Dawn or After Dusk",
    description: "Find the faint cone of sunlight scattered by interplanetary dust and tell it apart from twilight or city glow.",
    category: "Skywatching", tags: ["Zodiacal light", "Dark skies", "Ecliptic"],
    sources: [
      { label: "NASA Night Sky Network: Night lights", url: "https://science.nasa.gov/solar-system/skywatching/night-sky-network/nsn-night-lights/" },
      { label: "ESO zodiacal glow over Paranal", url: "https://www.hq.eso.org/public/images/potw1348a/" }
    ],
    relatedPaths: [{ label: "Plan a Milky Way session", href: "/guides/best-time-to-see-milky-way" }, { label: "Check astronomical twilight", href: "/guides/twilight-civil-nautical-astronomical" }]
  },
  {
    slug: "earth-shadow-and-belt-of-venus", publishedAt: "2026-11-17",
    title: "How to See Earth's Shadow and the Belt of Venus",
    description: "Look opposite the setting Sun for a blue-gray shadow and the pink twilight arch above it. No telescope needed.",
    category: "Skywatching", tags: ["Belt of Venus", "Earth's shadow", "Twilight"],
    sources: [
      { label: "ESO: The Belt of Venus", url: "https://www.eso.org/public/images/potw1331a/" },
      { label: "ESO: Twilight over Paranal", url: "https://www.hq.eso.org/public/images/potw1251a/" }
    ],
    relatedPaths: [
      { label: "Rings around the Sun and Moon", href: "/guides/what-causes-a-ring-around-the-sun-or-moon" },{ label: "Learn the stages of twilight", href: "/guides/twilight-civil-nautical-astronomical" }, { label: "Find the zodiacal light", href: "/guides/how-to-see-zodiacal-light" }]
  },
  {
    slug: "starlink-train-lights-in-sky", publishedAt: "2026-11-17",
    title: "A Line of Lights in the Sky? How to Identify a Starlink Train",
    description: "Tell a satellite train from aircraft lights and meteors, and check whether a pass matches what you saw.",
    category: "Skywatching", tags: ["Starlink", "Satellite train", "Twilight"],
    sources: [
      { label: "FCC: Starlink satellite brightness and deployment", url: "https://docs.fcc.gov/public/attachments/DA-26-36A1.pdf" },
      { label: "AARO: Satellite reflections and observed Starlink trains", url: "https://www.aaro.mil/Portals/136/PDFs/Information%20Papers/AARO_Satellite_Flaring_Paper.pdf" },
      { label: "Heavens-Above: Observing location and Starlink passes", url: "https://www.heavens-above.com/" }
    ],
    relatedPaths: [{ label: "Find an International Space Station pass", href: "/guides/how-to-spot-the-space-station" }, { label: "Understand satellite deployment", href: "/guides/rocket-stages-fairings-and-deployment" },
      { label: "Why Do Satellites Flash in the Night Sky?", href: "/guides/why-do-satellites-flash-in-the-sky" }
    ]
  },
  {
    slug: "why-comet-brightness-is-hard-to-predict", publishedAt: "2026-11-17",
    title: "Will That Comet Be Visible? How to Read a Brightness Forecast",
    description: "Learn why comet brightness can surprise observers and how to check elongation, altitude, twilight, and recent reports.",
    category: "Skywatching", tags: ["Comets", "Brightness forecasts", "Magnitude", "Elongation"],
    sources: [
      { label: "NASA: When and how to spot comet 12P/Pons-Brooks", url: "https://www.nasa.gov/blogs/watch-the-skies/2024/04/05/when-and-how-to-spot-the-devil-comet/" },
      { label: "NASA: Observing comet Tsuchinshan-ATLAS", url: "https://www.nasa.gov/blogs/watch-the-skies/2024/10/02/ancient-oort-cloud-comet-to-make-first-documented-pass-by-earth-in-mid-october/" }
    ],
    relatedPaths: [{ label: "Why comet tails point away from the Sun", href: "/guides/why-comets-have-tails" }, { label: "Read the magnitude scale", href: "/guides/stellar-magnitudes-and-brightness" }]
  },
  {
    slug: "why-webb-stars-have-eight-spikes", publishedAt: "2026-11-17",
    title: "Why Do Stars in Webb Images Have Eight Spikes?",
    description: "See how Webb's hexagonal mirror and support struts leave six bright spikes and two fainter ones around point sources.",
    category: "Astronomy Basics", tags: ["James Webb Space Telescope", "Diffraction spikes", "Optics"],
    sources: [
      { label: "NASA and STScI: Webb's diffraction spikes", url: "https://science.nasa.gov/asset/webb/webbs-diffraction-spikes/" },
      { label: "NASA: About Webb images", url: "https://science.nasa.gov/mission/webb/multimedia/about-webb-images/" }
    ],
    relatedPaths: [{ label: "Compare Webb and Hubble", href: "/guides/webb-and-hubble-compared" }, { label: "Practice with Astroboat's gallery", href: "/gallery" }]
  },
  {
    slug: "europa-and-enceladus-oceans", publishedAt: "2026-11-17",
    title: "Europa and Enceladus: How Do We Know They Have Oceans?",
    description: "Compare the magnetic evidence at Europa with the plume and wobble evidence at Enceladus, and see what it says about habitability.",
    category: "Astronomy Basics", tags: ["Europa", "Enceladus", "Ocean worlds", "Cassini", "Galileo"],
    sources: [
      { label: "NASA Europa Clipper: Why Europa?", url: "https://science.nasa.gov/mission/europa-clipper/why-europa-overview/" },
      { label: "NASA Cassini: Enceladus", url: "https://science.nasa.gov/mission/cassini/science/enceladus/" },
      { label: "NASA: Evidence for possible Europa plumes", url: "https://www.nasa.gov/missions/are-water-plumes-spraying-from-europa-nasas-europa-clipper-is-on-the-case/" }
    ],
    relatedPaths: [{ label: "Methane rain on Titan", href: "/guides/does-it-rain-on-titan" }, { label: "Observe Jupiter's moons", href: "/guides/observing-jupiter-and-its-moons" }, { label: "What a habitable zone means", href: "/guides/what-the-habitable-zone-means" }]
  },
  {
    slug: "how-gps-finds-your-location", publishedAt: "2026-11-17",
    title: "How GPS Finds Your Location and Why It Drifts Near Buildings",
    description: "Follow the timing measurements that locate your phone, and learn how reflected signals and poor satellite geometry move the map dot.",
    category: "Missions", tags: ["GPS", "Satellite navigation", "Timing", "Multipath"],
    sources: [
      { label: "NIST: How GPS measures location", url: "https://www.nist.gov/how-do-you-measure-it/how-do-you-measure-your-location-using-gps" },
      { label: "FAA: How GPS works", url: "https://www.faa.gov/about/office_org/headquarters_offices/ato/service_units/techops/navservices/gnss/gps/howitworks" },
      { label: "GPS.gov: Factors that affect accuracy", url: "https://archive.gps.gov/systems/gps/performance/accuracy/" }
    ],
    relatedPaths: [{ label: "Compare weather satellite orbits", href: "/guides/weather-satellite-orbits" }, { label: "Understand light travel time", href: "/guides/deep-space-communication-and-light-delay" }]
  },
  {
    slug: "why-is-space-black", publishedAt: "2026-11-20",
    title: "Why Is Space Black If There Are So Many Stars?",
    description: "Two different questions explain the dark sky: why sunlight does not fill a vacuum with blue, and why distant stars do not light every direction.",
    category: "Astronomy Basics", tags: ["Dark sky","Olbers' paradox","Scattered light"],
    sources: [
      { label: "NASA StarChild: Why is space black?", url: "https://starchild.gsfc.nasa.gov/docs/StarChild/questions/question52.html" },
      { label: "NASA John Mather: Cosmology FAQ (archive)", url: "https://lhea.gsfc.nasa.gov/archive/mather/faq/cosmology.html" },
      { label: "NASA: Cosmic microwave background", url: "https://science.nasa.gov/mission/wmap/wmap-overview/" }
    ],
    relatedPaths: [
      { label: "Understand the cosmic microwave background", href: "/guides/cosmic-microwave-background" },
      { label: "Read what space expands into", href: "/guides/what-is-the-universe-expanding-into" },
      { label: "How stars produce light", href: "/guides/how-stars-are-born-and-die" }
    ]
  },
  {
    slug: "can-sound-travel-through-space", publishedAt: "2026-11-20",
    title: "Can Sound Travel Through Space?",
    description: "Sound needs matter, but space is not empty everywhere. Learn why astronauts use radios and what NASA's black-hole recordings actually represent.",
    category: "Space Science", tags: ["Sound in space","Sonification","Pressure waves","Radio"],
    sources: [
      { label: "NASA: Black-hole data sonifications", url: "https://science.nasa.gov/science-research/astrophysics/data-sonifications/" },
      { label: "Chandra: How the M87 sonification works", url: "https://chandra.harvard.edu/sound/m87.html" },
      { label: "NASA: Space data sonification", url: "https://science.nasa.gov/open-science/astronomy-data-sonification/" }
    ],
    relatedPaths: [
      { label: "Can astronauts smell space?", href: "/guides/what-does-space-smell-like" },
      { label: "Read why space looks black", href: "/guides/why-is-space-black" },
      { label: "Understand radio communication", href: "/guides/deep-space-communication-and-light-delay" },
      { label: "Explore black holes", href: "/guides/black-holes-explained" }
    ]
  },
  {
    slug: "why-is-space-cold", publishedAt: "2026-11-20",
    title: "Why Is Space Cold If the Sun Is So Hot?",
    description: "Space has no single everyday temperature. Learn how sunlight, radiation, shade, and thin gas determine whether an object heats up or cools down.",
    category: "Space Science", tags: ["Temperature","Heat transfer","Thermal radiation","Vacuum"],
    sources: [
      { label: "NASA Cosmicopia: Heat and temperature in space", url: "https://science.gsfc.nasa.gov/attic/cosmicopia.gsfc.nasa.gov/qa_sp_ht.html" },
      { label: "NASA: Spacecraft thermal control", url: "https://science.nasa.gov/learn/basics-of-space-flight/chapter11-4/" },
      { label: "NASA: Cosmic microwave background", url: "https://science.nasa.gov/mission/wmap/wmap-overview/" }
    ],
    relatedPaths: [
      { label: "Read why space is black", href: "/guides/why-is-space-black" },
      { label: "Understand the Sun's light", href: "/guides/what-color-is-the-sun" },
      { label: "Why Venus is hotter than Mercury", href: "/guides/why-is-venus-hotter-than-mercury" },
      { label: "What Is the Coldest Place in the Universe?", href: "/guides/what-is-the-coldest-place-in-the-universe" }
    ]
  },
  {
    slug: "what-is-inside-a-black-hole", publishedAt: "2026-11-20",
    title: "What Is Inside a Black Hole? What Physics Can Tell Us",
    description: "Separate the event horizon, tidal forces, and the predicted singularity from the parts of a black-hole interior that science has not established.",
    category: "Deep Space", tags: ["Event horizon","Singularity","General relativity","Black holes"],
    sources: [
      { label: "NASA: Anatomy of a black hole", url: "https://science.nasa.gov/universe/black-holes/anatomy/" },
      { label: "NASA: Ten black-hole questions", url: "https://science.nasa.gov/solar-system/10-questions-you-might-have-about-black-holes/" },
      { label: "NASA: Black-hole questions on infalling observers", url: "https://science.nasa.gov/apod/frequently-asked-questions-faqs-on-black-holes/" }
    ],
    relatedPaths: [
      { label: "Start with black-hole basics", href: "/guides/black-holes-explained" },
      { label: "Could a black hole swallow Earth?", href: "/guides/can-a-black-hole-swallow-earth" },
      { label: "Are wormholes real?", href: "/guides/are-wormholes-real" },
      { label: "Can light orbit outside a black hole?", href: "/guides/can-light-orbit-a-black-hole" }
    ]
  },
  {
    slug: "can-a-black-hole-swallow-earth", publishedAt: "2026-11-20",
    title: "Could a Black Hole Swallow Earth?",
    description: "Black holes are not cosmic vacuum cleaners. Understand how mass, distance, and an object's orbit matter more than the frightening name.",
    category: "Deep Space", tags: ["Black-hole gravity","Earth","Orbits","Sagittarius A*"],
    sources: [
      { label: "NASA: Black-hole overview and misconceptions", url: "https://science.nasa.gov/universe/black-holes/" },
      { label: "NASA: Ten black-hole questions", url: "https://science.nasa.gov/solar-system/10-questions-you-might-have-about-black-holes/" },
      { label: "NASA: Black-hole anatomy and accretion disks", url: "https://science.nasa.gov/universe/black-holes/anatomy/" }
    ],
    relatedPaths: [
      { label: "Read black-hole basics", href: "/guides/black-holes-explained" },
      { label: "What is inside a black hole?", href: "/guides/what-is-inside-a-black-hole" },
      { label: "Why the Sun will not become a black hole", href: "/guides/will-the-sun-become-a-black-hole" }
    ]
  },
  {
    slug: "are-wormholes-real", publishedAt: "2026-11-20",
    title: "Are Wormholes Real, or Just Science Fiction?",
    description: "Wormholes appear in mathematical models, but none has been confirmed. Learn why a black hole or quantum experiment is not a usable space tunnel.",
    category: "Deep Space", tags: ["Wormholes","Einstein-Rosen bridge","Quantum models","Spacetime"],
    sources: [
      { label: "Einstein Online: Wormholes", url: "https://www.einstein-online.info/en/explandict/Wormhole/" },
      { label: "Caltech: Questions about the 2022 wormhole experiment", url: "https://inqnet.caltech.edu/wormhole2022/" },
      { label: "NASA: What black holes are not", url: "https://science.nasa.gov/universe/black-holes/" }
    ],
    relatedPaths: [
      { label: "What is inside a black hole?", href: "/guides/what-is-inside-a-black-hole" },
      { label: "Understand gravitational waves", href: "/guides/gravitational-waves-and-ligo" },
      { label: "Read about the universe's expansion", href: "/guides/what-is-the-universe-expanding-into" },
      { label: "What is a white hole?", href: "/guides/what-is-a-white-hole" }
    ]
  },
  {
    slug: "what-is-the-universe-expanding-into", publishedAt: "2026-11-20",
    title: "What Is the Universe Expanding Into?",
    description: "Cosmic expansion does not require an outside room. Understand growing distances, the limits of the balloon analogy, and what telescopes measure.",
    category: "Deep Space", tags: ["Cosmic expansion","Spacetime","Scale factor","Big Bang"],
    sources: [
      { label: "NASA John Mather: Cosmology FAQ (archive)", url: "https://lhea.gsfc.nasa.gov/archive/mather/faq/cosmology.html" },
      { label: "NASA Webb: Big Bang questions with John Mather", url: "https://science.nasa.gov/mission/webb/big-bang-q-and-a/" },
      { label: "NASA Webb: Studying the early universe", url: "https://science.nasa.gov/mission/webb/early-universe/" }
    ],
    relatedPaths: [
      { label: "How big is the observable universe?", href: "/guides/how-big-is-the-observable-universe" },
      { label: "Does the universe have a center?", href: "/guides/does-the-universe-have-a-center" },
      { label: "Read redshift and lookback time", href: "/guides/cosmological-redshift-and-lookback-time" },
      { label: "Dark matter versus dark energy", href: "/guides/dark-matter-vs-dark-energy" }
    ]
  },
  {
    slug: "does-the-universe-have-a-center", publishedAt: "2026-11-20",
    title: "Does the Universe Have a Center?",
    description: "Earth is central to our observable horizon, not necessarily to space. See why expansion looks similar from other galaxies without a central blast site.",
    category: "Deep Space", tags: ["Center of the universe","Observable universe","Expansion","Cosmology"],
    sources: [
      { label: "NASA Webb: The Big Bang did not have a central location", url: "https://science.nasa.gov/mission/webb/big-bang-q-and-a/" },
      { label: "NASA John Mather: Cosmology FAQ (archive) and expansion", url: "https://lhea.gsfc.nasa.gov/archive/mather/faq/cosmology.html" },
      { label: "NASA Imagine the Universe: Cosmology questions", url: "https://imagine.gsfc.nasa.gov/ask_astro/cosmology.html" }
    ],
    relatedPaths: [
      { label: "What is the universe expanding into?", href: "/guides/what-is-the-universe-expanding-into" },
      { label: "What came before the Big Bang?", href: "/guides/what-was-before-the-big-bang" },
      { label: "Learn about the microwave background", href: "/guides/cosmic-microwave-background" }
    ]
  },
  {
    slug: "what-was-before-the-big-bang", publishedAt: "2026-11-20",
    title: "What Was Before the Big Bang? What We Actually Know",
    description: "The hot Big Bang describes an early cosmic history, not a confirmed answer to ultimate origins. Separate evidence, inflation models, and speculation.",
    category: "Deep Space", tags: ["Big Bang","Cosmic inflation","Origins","Early universe"],
    sources: [
      { label: "NASA Webb: Early-universe science and inflation", url: "https://science.nasa.gov/mission/webb/early-universe/" },
      { label: "NASA WMAP: Limits of the Big Bang model", url: "https://lhea.gsfc.nasa.gov/archive/mather/faq/cosmology.html" },
      { label: "NASA Hubble: Evidence for the Big Bang", url: "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-big-bang/" }
    ],
    relatedPaths: [
      { label: "How old is the universe?", href: "/guides/how-old-is-the-universe" },
      { label: "Does the universe have a center?", href: "/guides/does-the-universe-have-a-center" },
      { label: "Read the cosmic microwave background", href: "/guides/cosmic-microwave-background" },
      { label: "What is space expanding into?", href: "/guides/what-is-the-universe-expanding-into" }
    ]
  },
  {
    slug: "dark-matter-vs-dark-energy", publishedAt: "2026-11-20",
    title: "Dark Matter vs. Dark Energy: What Is the Difference?",
    description: "Dark matter helps explain gravitational structure; dark energy describes accelerated expansion. Compare the evidence without treating either as a known substance.",
    category: "Deep Space", tags: ["Dark matter","Dark energy","Gravitational lensing","Cosmic acceleration"],
    sources: [
      { label: "NASA: What dark matter means", url: "https://science.nasa.gov/dark-matter/" },
      { label: "NASA: Investigating dark energy", url: "https://science.nasa.gov/astrophysics/programs/physics-of-the-cosmos/expand-our-knowledge-of-dark-energy/" },
      { label: "ESA: Dark matter and dark energy", url: "https://www.esa.int/Science_Exploration/Space_Science/What_are_dark_matter_and_dark_energy" }
    ],
    relatedPaths: [
      { label: "How gravitational lensing works", href: "/guides/what-is-gravitational-lensing" },
      { label: "What is the universe expanding into?", href: "/guides/what-is-the-universe-expanding-into" },
      { label: "Read cosmic redshift and lookback time", href: "/guides/cosmological-redshift-and-lookback-time" },
      { label: "Understand galaxy structure", href: "/guides/galaxies-and-our-milky-way" }
    ]
  },
  {
    slug: "will-the-sun-become-a-black-hole", publishedAt: "2026-11-20",
    title: "Will the Sun Become a Black Hole?",
    description: "No: the Sun will leave a white dwarf, not a black hole. Follow the red-giant stage, mass loss, and the difference between shrinking and collapsing.",
    category: "Space Science", tags: ["Sun's future","White dwarf","Red giant","Stellar evolution"],
    sources: [
      { label: "NASA: Why the Sun will not become a black hole", url: "https://www.nasa.gov/image-article/why-sun-wont-become-black-hole/" },
      { label: "NASA: Sun facts and lifetime", url: "https://science.nasa.gov/sun/facts/" },
      { label: "NASA: The lives of stars", url: "https://science.nasa.gov/universe/stars/" }
    ],
    relatedPaths: [
      { label: "How stars are born and die", href: "/guides/how-stars-are-born-and-die" },
      { label: "Why planetary nebulae are not planets", href: "/guides/planetary-nebulae-not-planets" },
      { label: "Could a black hole swallow Earth?", href: "/guides/can-a-black-hole-swallow-earth" }
    ]
  },
  {
    slug: "what-color-is-the-sun", publishedAt: "2026-11-20",
    title: "What Color Is the Sun: White, Yellow, or Something Else?",
    description: "Sunlight contains a broad mix of visible colors. Learn why the Sun looks white from space, warmer near the horizon, and different in observatory images.",
    category: "Astronomy Basics", tags: ["Sunlight","Star colors","Atmospheric scattering","Solar images"],
    sources: [
      { label: "NASA HEAT: Portrayals of the Sun in art", url: "https://science.nasa.gov/learn/heat/resource/hby-math-7-portrayals-of-the-sun-in-art/" },
      { label: "NASA: Why observe the Sun in different colors?", url: "https://svs.gsfc.nasa.gov/vis/a010000/a013800/a013859/script_31299_00.html" },
      { label: "NASA: Eclipse viewing safety", url: "https://science.nasa.gov/eclipses/safety/" }
    ],
    relatedPaths: [
      { label: "Why sunspots look dark", href: "/guides/why-are-sunspots-dark" },
      { label: "Why are there no green stars?", href: "/guides/why-are-there-no-green-stars" },
      { label: "Read space-image colors", href: "/guides/how-to-read-space-images" },
      { label: "Learn safe solar viewing", href: "/guides/solar-eclipses-and-eye-safety" }
    ]
  },
  {
    slug: "why-is-venus-hotter-than-mercury", publishedAt: "2026-11-20",
    title: "Why Is Venus Hotter Than Mercury?",
    description: "Distance from the Sun is only part of a planet's temperature. Compare Venus's thick atmosphere with Mercury's nearly airless, hot-and-cold surface.",
    category: "Solar System", tags: ["Venus","Mercury","Greenhouse effect","Planetary temperatures"],
    sources: [
      { label: "NASA: Venus facts", url: "https://science.nasa.gov/venus/venus-facts/" },
      { label: "NASA: Mercury facts", url: "https://science.nasa.gov/mercury/facts/" },
      { label: "NASA: Temperatures across the solar system", url: "https://science.nasa.gov/solar-system/temperatures-across-our-solar-system/" }
    ],
    relatedPaths: [
      { label: "What makes a planet potentially habitable?", href: "/guides/what-the-habitable-zone-means" },
      { label: "Why space can be hot or cold", href: "/guides/why-is-space-cold" },
      { label: "How to see Mercury", href: "/guides/how-to-see-mercury" }
    ]
  },
  {
    slug: "can-you-land-on-jupiter", publishedAt: "2026-11-20",
    title: "Can You Land on Jupiter? Does It Have a Surface?",
    description: "Jupiter has no ground beneath its clouds like Earth's. Follow what changes as a probe descends, and why a dense core does not provide a landing site.",
    category: "Solar System", tags: ["Jupiter","Gas giant","Galileo probe","Metallic hydrogen"],
    sources: [
      { label: "NASA: Jupiter facts and interior", url: "https://science.nasa.gov/jupiter/jupiter-facts/" },
      { label: "NASA: Galileo atmospheric probe", url: "https://science.nasa.gov/mission/galileo-jupiter-atmospheric-probe/" }
    ],
    relatedPaths: [
      { label: "Observe Jupiter and its moons", href: "/guides/observing-jupiter-and-its-moons" },
      { label: "Would Saturn float in water?", href: "/guides/would-saturn-float-in-water" },
      { label: "Europa and Enceladus ocean evidence", href: "/guides/europa-and-enceladus-oceans" }
    ]
  },
  {
    slug: "would-saturn-float-in-water", publishedAt: "2026-11-20",
    title: "Would Saturn Really Float in Water?",
    description: "The famous bathtub fact compares average densities, not a realistic experiment. Learn what it says about Saturn and what the comparison leaves out.",
    category: "Solar System", tags: ["Saturn","Density","Buoyancy","Gas giants"],
    sources: [
      { label: "NASA: Saturn facts", url: "https://science.nasa.gov/saturn/facts/" },
      { label: "NASA Cassini: Saturn questions", url: "https://science.nasa.gov/mission/cassini/faq/" },
      { label: "NASA Cassini: Density reference", url: "https://science.nasa.gov/wp-content/uploads/2023/09/cassini-arrival-1.pdf" }
    ],
    relatedPaths: [
      { label: "Why Jupiter has no landing surface", href: "/guides/can-you-land-on-jupiter" },
      { label: "See Saturn's rings", href: "/guides/saturn-rings-and-changing-views" },
      { label: "Why planets are nearly round", href: "/guides/why-are-planets-round" }
    ]
  },
  {
    slug: "why-is-the-moon-moving-away", publishedAt: "2026-11-20",
    title: "Why Is the Moon Moving Away From Earth?",
    description: "Laser measurements show the Moon's orbit slowly widening. Understand the tidal energy exchange, why Earth's day changes, and why the current rate is not eternal.",
    category: "Moon", tags: ["Lunar recession","Laser ranging","Tides","Angular momentum"],
    sources: [
      { label: "NASA: The Apollo experiment that keeps on giving", url: "https://www.nasa.gov/missions/apollo/apollo-11/the-apollo-experiment-that-keeps-on-giving/" },
      { label: "NASA: Tidal locking and orbital evolution", url: "https://science.nasa.gov/moon/tidal-locking/" },
      { label: "NASA Eclipse: Lunar secular acceleration", url: "https://eclipse.gsfc.nasa.gov/LEcat5/secular.html" }
    ],
    relatedPaths: [
      { label: "How far away is the Moon?", href: "/guides/how-far-away-is-the-moon" },
      { label: "Could our Moon have a moon?", href: "/guides/can-moons-have-moons" },
      { label: "Why the Moon causes tides", href: "/guides/why-the-moon-causes-tides" },
      { label: "Why we see the same lunar face", href: "/guides/why-the-moon-has-a-far-side" },
      { label: "Read lunar distance and apparent size", href: "/guides/moon-illusion-and-supermoons" }
    ]
  },
  {
    slug: "why-are-there-no-green-stars", publishedAt: "2026-11-20",
    title: "Why Are There No Green Stars?",
    description: "Stars emit green light, but that rarely makes them look green. Learn how a broad thermal spectrum differs from a single-color lamp or a colored nebula.",
    category: "Astronomy Basics", tags: ["Green stars","Stellar colors","Blackbody radiation","Color perception"],
    sources: [
      { label: "NASA Ames: Stellar colors and the green-star question", url: "https://www.nasa.gov/space-science-and-astrobiology-at-ames/interesting-fact-of-the-month-current/interesting-fact-of-the-month-2020/" },
      { label: "NASA Webb: Continuous stellar spectra", url: "https://science.nasa.gov/asset/webb/continuous-spectra-blackbody-curves-of-stars/" },
      { label: "NASA: Why solar images use different colors", url: "https://svs.gsfc.nasa.gov/vis/a010000/a013800/a013859/script_31299_00.html" }
    ],
    relatedPaths: [
      { label: "What color is the Sun?", href: "/guides/what-color-is-the-sun" },
      { label: "Read a stellar spectrum", href: "/guides/spectroscopy-reading-starlight" },
      { label: "Why planetary nebulae are not planets", href: "/guides/planetary-nebulae-not-planets" }
    ]
  },
  {
    slug: "why-are-planets-round", publishedAt: "2026-11-20",
    title: "Why Are Planets Round but Many Asteroids Are Not?",
    description: "Gravity reshapes large worlds, while material strength preserves small bodies' bumps. Learn why size, composition, rotation, and history all matter.",
    category: "Astronomy Basics", tags: ["Planet shapes","Hydrostatic equilibrium","Asteroids","Gravity"],
    sources: [
      { label: "NASA Space Place: Why are planets round?", url: "https://spaceplace.nasa.gov/planets-round/en/" },
      { label: "NASA Space Place: Small-body shapes and composition", url: "https://spaceplace.nasa.gov/review/posters/small-bodies/small-bodies-factsheet.pdf" },
      { label: "NASA: What is a planet?", url: "https://science.nasa.gov/solar-system/planets/what-is-a-planet/" }
    ],
    relatedPaths: [
      { label: "Pluto, Ceres, and dwarf planets", href: "/guides/dwarf-planets-pluto-and-ceres" },
      { label: "How asteroid rotation is measured", href: "/guides/asteroid-light-curves-and-rotation" },
      { label: "Would Saturn float in water?", href: "/guides/would-saturn-float-in-water" }
    ]
  },
  {
    slug: "what-happens-when-galaxies-collide", publishedAt: "2026-11-20",
    title: "What Happens When Two Galaxies Collide?",
    description: "Galaxy collisions can rearrange orbits and trigger star birth without most stars hitting each other. Learn what images show and what simulations infer.",
    category: "Deep Space", tags: ["Galaxy collisions","Mergers","Starbursts","Andromeda"],
    sources: [
      { label: "NASA: How galaxies evolve", url: "https://science.nasa.gov/universe/galaxies/evolution/" },
      { label: "NASA and ESA: The colliding galaxies NGC 6052", url: "https://science.nasa.gov/missions/hubble/hubbles-dazzling-display-of-2-colliding-galaxies/" },
      { label: "NASA Hubble: Uncertainty in the Milky Way-Andromeda encounter", url: "https://science.nasa.gov/missions/hubble/apocalypse-when-hubble-casts-doubt-on-certainty-of-galactic-collision/" }
    ],
    relatedPaths: [
      { label: "Understand the Milky Way and other galaxies", href: "/guides/galaxies-and-our-milky-way" },
      { label: "Find Andromeda in the sky", href: "/guides/how-to-find-andromeda-galaxy" },
      { label: "How gravitational waves reveal mergers", href: "/guides/gravitational-waves-and-ligo" }
    ]
  },
  {
    slug: "can-tidally-locked-planets-support-life", publishedAt: "2026-11-20",
    title: "Could Life Exist on a Tidally Locked Planet?",
    description: "Permanent day and night do not automatically rule out habitability. Explore how air, oceans, clouds, and stellar activity affect the possible climates.",
    category: "Space Science", tags: ["Tidally locked planets","Habitability","Exoplanet climates","Red dwarfs"],
    sources: [
      { label: "NASA: Exoplanet terminology and tidal locking", url: "https://science.nasa.gov/exoplanets/glossary/" },
      { label: "Yang and colleagues: Ocean dynamics on tidally locked worlds", url: "https://arxiv.org/abs/1902.02103" },
      { label: "Yang, Cowan, and Abbot: Cloud feedback on locked planets", url: "https://arxiv.org/abs/1307.0515" },
      { label: "NASA: Conditions for planetary habitability", url: "https://science.nasa.gov/astrobiology/learning-resources/alp/if-a-planet-can-have-life/" }
    ],
    relatedPaths: [
      { label: "What the habitable zone really means", href: "/guides/what-the-habitable-zone-means" },
      { label: "How we discover exoplanets", href: "/guides/how-we-find-exoplanets" },
      { label: "Ocean worlds beyond Earth", href: "/guides/europa-and-enceladus-oceans" }
    ]
  }
];

export const astronomyGuides: Guide[] = entries.map((entry) => {
  const sections = guideSections[entry.slug];
  const words = sections.flatMap((section) => [
    section.heading,
    ...section.paragraphs,
    ...(section.list?.items ?? []),
    ...(section.table ? [section.table.caption, ...section.table.columns, ...section.table.rows.flat()] : [])
  ]).join(" ").split(/\s+/).length;

  return {
    ...entry,
    sections,
    author: "Astroboat",
    aiAssisted: true,
    readingMinutes: Math.max(1, Math.ceil(words / 200)),
    showTableOfContents: true,
    status: "published"
  };
});
