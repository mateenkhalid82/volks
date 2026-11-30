// All site content lives here. Facts come from VW-case-study.md (vw.com, Nov 2026).
// Photos: Unsplash (free license). `null` = not published on vw.com, shown as "—".
const img = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const MODELS = [
  {
    slug: 'jetta', name: 'Jetta', year: 2027, body: 'Compact sedan', cats: ['sedan'], badge: 'New',
    msrp: 23995, color: '#2F6FB5', photo: '1630953189094-cd818fc7c3c9',
    tagline: 'Hello, Jetta!',
    intro: 'More than a clever choice for the long run. Day-to-day reliability, a surprisingly luxurious feel and a price that makes sense. An all-time legend.',
    specs: [{ v: 158, u: 'hp', l: 'Turbocharged engine' }, { v: 40, u: 'mpg', l: 'EPA highway' }, { v: 14.1, u: 'cu ft', l: 'Trunk capacity' }, { v: 37.4, u: 'in', l: 'Rear legroom' }],
    stories: [
      { t: 'Roomy, sleek, and just the right amount of different', d: 'A minimalist cabin with available dual-zone climate, heated steering wheel and heated and ventilated front seats.' },
      { t: 'The Jetta Sport plays to win', d: 'Black accents, a grille light bar, XDS® Cross Differential and 17" alloys. The details that change your game.' },
    ],
    features: ['1.5L turbo TSI®', '29 city / 40 hwy mpg', 'Dual-zone climate', 'Heated rear seats', 'IQ.DRIVE®', 'Digital Cockpit'],
    compare: { hp: 158, cargo: 14.1, seats: 5, eff: '40 mpg hwy' },
  },
  {
    slug: 'taos', name: 'Taos', year: 2027, body: 'Compact SUV', cats: ['suv'], badge: 'New',
    msrp: 26500, color: '#C8742B', photo: '1655286517582-08a1483aa0fd',
    tagline: 'Get away with it.',
    intro: 'The compact SUV made for drives like yours: efficient, roomy, and loaded with features that build confidence on the road.',
    specs: [{ v: 174, u: 'hp', l: 'Turbocharged engine' }, { v: 65.9, u: 'cu ft', l: 'Cargo, seats folded' }, { v: 35, u: 'mpg', l: 'EPA highway' }, { v: 400, u: 'W', l: 'Premium audio' }],
    stories: [
      { t: 'Sport model: champion the road ahead', d: 'Blacked-out grille, 18" black alloys, gunmetal trim and yellow-stitched seats.' },
      { t: 'Isn’t that a marvelous view?', d: 'An available panoramic sunroof big enough for everyone to see out of.' },
    ],
    features: ['Available 4MOTION® AWD', 'Panoramic sunroof', 'Heated steering wheel', '8" touchscreen', 'IQ.DRIVE®', 'Competitive maintenance cost'],
    compare: { hp: 174, cargo: 65.9, seats: 5, eff: '35 mpg hwy' },
  },
  {
    slug: 'tiguan', name: 'Tiguan', year: 2027, body: 'Compact family SUV', cats: ['suv'], badge: 'New',
    msrp: 31205, color: '#5B6B4E', photo: '1655286182008-2a6578c7f487',
    tagline: 'Adventure is waiting.',
    intro: 'Named in a magazine contest (tiger + iguana), built to be powerful, elegant and adaptable. The compact SUV that likes you back.',
    specs: [{ v: 268, u: 'hp', l: 'Available R-Line Turbo' }, { v: 69.8, u: 'cu ft', l: 'Cargo, 2nd row down' }, { v: 15, u: 'in', l: 'Available display' }, { v: 1800, u: 'lbs', l: 'Braked towing' }],
    stories: [
      { t: 'Luxury, brought to the people', d: 'Available massage and ventilated front seats, Harman Kardon® audio and mood lighting that sets the energy.' },
      { t: 'It puts in the work, too', d: '201 hp standard, 268 available, and room for everything the weekend throws at you.' },
    ],
    features: ['Massage front seats', 'Harman Kardon® audio', '15" touchscreen', 'Mood lighting', '4MOTION® AWD', 'IQ.DRIVE®'],
    compare: { hp: 268, cargo: 69.8, seats: 5, eff: null },
  },
  {
    slug: 'jetta-gli', name: 'Jetta GLI', year: 2027, body: 'Sports sedan', cats: ['sedan', 'performance'], badge: 'New',
    msrp: 33795, color: '#B3202A', photo: '1667821915859-dc92e6bc1862',
    tagline: 'The road’s wide open.',
    intro: 'German craftsmanship with modern details, tuned to make your daily drive flat-out fun.',
    specs: [{ v: 228, u: 'hp', l: 'Turbocharged engine' }, { v: 258, u: 'lb-ft', l: 'Torque' }, { v: 36, u: 'psi', l: 'Max turbo boost' }, { v: 400, u: 'W', l: 'Audio amplifier' }],
    stories: [
      { t: 'DCC® helps you ride like no other', d: 'Adaptive suspension reads the road and your drive mode to cut roll and pitch in corners.' },
      { t: 'The available Black Package', d: 'Black mirrors and 18" black alloys. The right amount of drama for every commute.' },
    ],
    features: ['DCC® adaptive chassis', 'Sport-bolstered seats', 'Black Package', '400W audio', 'Paddle shifters', 'IQ.DRIVE®'],
    compare: { hp: 228, cargo: null, seats: 5, eff: null },
  },
  {
    slug: 'golf-gti', name: 'Golf GTI', year: 2027, body: 'Hot hatch', cats: ['performance'], badge: 'New',
    msrp: 34905, color: '#C4161C', photo: '1572811298797-9eecadf6cb24',
    tagline: 'Never settle.',
    intro: 'A little aggressive? Maybe. A lot dynamic? Of course. The original hot hatch thrills again.',
    specs: [{ v: 241, u: 'hp', l: '2.0L TSI®' }, { v: 5.8, u: 's', l: '0–60 mph' }, { v: 32.9, u: 'psi', l: 'Max turbo' }, { v: 12.9, u: 'in', l: 'Touchscreen' }],
    stories: [
      { t: 'Hot hatchback design', d: 'We created the original hot hatch. Versatile, stylish, maneuverable, with that can’t-miss-it design.' },
      { t: 'Clubsport ArtVelours seats', d: 'Race-inspired and straight out of Europe, and they feel as good as they look.' },
    ],
    features: ['273 lb-ft torque', 'DSG® paddle shifters', 'Heated front seats', '34.5 cu ft cargo', 'Digital Cockpit Pro', 'IQ.DRIVE®'],
    compare: { hp: 241, cargo: 34.5, seats: 5, eff: null },
  },
  {
    slug: 'atlas-cross-sport', name: 'Atlas Cross Sport', year: 2026, body: '2-row crossover SUV', cats: ['suv'], badge: null,
    msrp: 38300, color: '#33363B', photo: '1566347238520-e5140344cf0d',
    tagline: 'That turbo means business.',
    intro: 'Performance, style and technology. An IIHS TOP SAFETY PICK that gets noticed in all the right ways. The all-new 2027 is dropping soon.',
    specs: [{ v: 269, u: 'hp', l: '2.0 TSI® engine' }, { v: 273, u: 'lb-ft', l: 'Torque' }, { v: 77.6, u: 'cu ft', l: 'Cargo, seats down' }, { v: 3, u: 'yr', l: 'Safe & Secure plan' }],
    stories: [
      { t: 'Looks? Stand out. Security? To match.', d: 'Built with safety in mind and named an IIHS TOP SAFETY PICK. Nice.' },
      { t: 'SEL R-Line Black', d: 'Bold details that make a big impression, from every angle.' },
    ],
    features: ['IIHS TOP SAFETY PICK', '4MOTION® AWD', '12" display', 'Digital Cockpit Pro', 'Massage seats', 'IQ.DRIVE®'],
    compare: { hp: 269, cargo: 77.6, seats: 5, eff: null },
  },
  {
    slug: 'atlas', name: 'Atlas', year: 2027, body: '3-row family SUV', cats: ['suv'], badge: 'New',
    msrp: 41610, color: '#22355E', photo: '1760713170685-b67abc3be5ad', heroPhoto: '1760713164476-7eb5063b3d07',
    tagline: 'Big on comfort, bigger on style.',
    intro: 'Seat seven (adults, even) with three-zone climate, dual wireless charging and up to seven charging ports. Be your family’s hero. Fancy that.',
    specs: [{ v: 282, u: 'hp', l: 'Turbocharged engine' }, { v: 95.4, u: 'cu ft', l: 'Max cargo' }, { v: 5000, u: 'lbs', l: 'Available towing' }, { v: 29, u: 'mpg', l: 'EPA highway' }],
    stories: [
      { t: 'A redesigned exterior', d: 'All-new sheet metal, an illuminated double LED light line and an upright stance. Bold in a world of lookalike SUVs.' },
      { t: 'Reimagined technology', d: 'An available 15" display with a generative-AI voice assistant, plus AirConsole games that use phones as controllers.' },
      { t: 'Redefined luxury', d: 'Real wood accents, heated and ventilated seats, and available massage front seats. Your second home.' },
    ],
    features: ['Massage front seats', '15" touchscreen', 'Three-zone climate', 'Up to 17 cupholders', 'Panoramic sunroof', '4MOTION® AWD', 'Harman Kardon® audio', '30-colour ambient light'],
    trims: [['SE', 41610], ['SE with Technology', 45610], ['SEL R-Line', 52110], ['SEL Premium R-Line', 56610]],
    rivals: {
      cols: ['VW Atlas', 'Honda Pilot', 'Subaru Ascent', 'Hyundai Palisade'],
      rows: [
        ['Starting MSRP', '$41,610', '$42,395', '$40,795', '$39,735'],
        ['3rd-row legroom', '34.1 in', '32.5 in', '31.7 in', '32.1 in'],
        ['Max cargo', '95.4 cu ft', '87 cu ft', '75.6 cu ft', '86.7 cu ft'],
        ['EPA city / hwy', '22 / 29', '19 / 27', '19 / 26', '19 / 26'],
        ['HP / torque', '282 / 258', '285 / 262', '260 / 277', '287 / 260'],
        ['15" touchscreen', 'Available', '—', '—', '—'],
      ],
    },
    compare: { hp: 282, cargo: 95.4, seats: 7, eff: '29 mpg hwy' },
  },
  {
    slug: 'id-4', name: 'ID.4', year: 2026, body: 'Electric SUV', cats: ['suv', 'electric'], badge: 'Electric',
    msrp: 45095, color: '#1E7F74', photo: '1571872579779-876c5c06ebb7',
    tagline: 'The future of driving is electric.',
    intro: 'Sophisticated, comfortable and fun to drive (it’s okay to stare). Assembled in Chattanooga, Tennessee.',
    specs: [{ v: 291, u: 'mi', l: 'EPA est. range (Pro)' }, { v: 2, u: 'yr', l: 'Electrify America Pass+' }, { v: 12.9, u: 'in', l: 'Touchscreen' }, { v: 8, u: 'yr', l: 'Battery warranty' }],
    stories: [
      { t: 'Wired up for all kinds of fun', d: 'An EPA-estimated 291 miles on a charge, and 0–60 in under five seconds with available AWD.' },
      { t: 'ID. Light: if lights could talk', d: 'A light strip that talks to you: navigation cues, charging status and more.' },
    ],
    features: ['Plug&Charge', 'Available AWD', 'Black Package', 'ID. Light', '12.9" display', 'IQ.DRIVE®'],
    compare: { hp: null, cargo: null, seats: 5, eff: '291 mi range' },
  },
  {
    slug: 'golf-r', name: 'Golf R', year: 2026, body: 'Performance AWD hatch', cats: ['performance'], badge: null,
    msrp: 49455, color: '#1F4FA8', photo: '1655125611330-585e7d8b6c19',
    tagline: 'Grabbing attention, in all the best ways.',
    intro: 'Form follows world-class function. 328 R-tuned horsepower and an all-wheel-drive system you dream about.',
    specs: [{ v: 328, u: 'hp', l: 'R-tuned engine' }, { v: 4, u: 'MOTION', l: 'R-Performance AWD' }, { v: 12.9, u: 'in', l: 'Touchscreen' }, { v: 2, u: 'yr', l: 'Carefree Maintenance' }],
    stories: [
      { t: 'R-Performance 4MOTION®', d: 'A rear differential that actively splits torque between the rear wheels, with modes to match.' },
      { t: 'Euro Styling Package', d: 'It removes weight from the sunroof and seats. Sometimes taking things away adds to the drive.' },
    ],
    features: ['328 hp', 'Torque-vectoring AWD', 'Performance Monitor', 'Euro Styling pkg', 'Drive modes', 'IQ.DRIVE®'],
    compare: { hp: 328, cargo: null, seats: 5, eff: null },
  },
  {
    slug: 'id-buzz', name: 'ID. Buzz', year: 2025, body: 'Electric bus', cats: ['electric'], badge: 'Electric',
    msrp: 59995, color: '#2BA39A', photo: '1768401627507-bde20567c0bf', heroPhoto: '1760044275059-c837e2a3a5da',
    tagline: 'Free your spirit.',
    intro: 'The iconic VW bus, electrified. Room for big adventures, personality for miles, and seven spacious seats.',
    specs: [{ v: 145.5, u: 'cu ft', l: 'Max cargo' }, { v: 6, u: 's', l: '0–60 with 4MOTION®' }, { v: 7, u: 'seats', l: 'Three rows' }, { v: 3, u: 'zones', l: 'Climate control' }],
    stories: [
      { t: 'Bring power to more people', d: 'Three climate zones and industry-leading 3rd-row legroom. No need to RSVP.' },
      { t: 'Paint the town', d: 'Available two-tone colorways on that unmistakable, upright bus body.' },
    ],
    features: ['Two-tone paint', '4MOTION® AWD', 'Panoramic roof', '7 seats', 'Easy to park', '8-yr battery warranty'],
    compare: { hp: null, cargo: 145.5, seats: 7, eff: null },
  },
];

const PHOTOS = {
  heroGti: '1564988190342-4976fa6445c9',
  heroBuzz: '1760044275059-c837e2a3a5da',
  heroAtlas: '1760713173223-59ef015ad368',
  interior: '1571872580550-5a0570339714',
  charging: '1593941707874-ef25b8b4a92b',
  family: '1690533681839-01c4d82d7c86',
  bus: '1558337249-17a4dbae9146',
  vanRoad: '1469854523086-cc02fe5d8800',
  beetle: '1511125357779-27038c647d9d',
  classicGti: '1565786089437-496904c48734',
  classicGolf: '1564988190342-4976fa6445c9',
  steering: '1535745425003-d41f0bcca956',
};

const money = n => '$' + n.toLocaleString('en-US');
const bySlug = s => MODELS.find(m => m.slug === s);
