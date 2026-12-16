export const ORDER_ONLINE_URL = 'https://framer.link/0otw4ZQ';

export const HERO_ASSETS = {
  background:
    'https://framerusercontent.com/images/nHTKv7B3rLe9EEixF7Z5U2nY6zc.jpg?width=1672&height=941',
  leftBurger: {
    name: 'The Bird',
    src: 'https://framerusercontent.com/images/RLYOlmdZ2DEQdhdnFNJZa4GZl8.webp?scale-down-to=512&width=1139&height=797',
  },
  centerBurger: {
    name: 'The Double',
    src: 'https://framerusercontent.com/images/NoQujTh05JEhbroSKjVrY3C5aI.webp',
  },
  rightBurger: {
    name: 'The Green',
    src: 'https://framerusercontent.com/images/S3XHwXBDWPXp4Iv1xOH8HTUBbhs.webp?scale-down-to=512&width=1091&height=931',
  },
  steamPrimary: 'https://framerusercontent.com/images/41CLxbD48zlgb4G08fhBgKP6Ho.webp',
  steamSecondary: 'https://framerusercontent.com/images/mE4ub9eHjXkEV2vtUCzM2NDdCQ.webp',
};

export const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'The press', href: '#press' },
  { label: 'Locations', href: '#locations' },
  { label: 'Guests', href: '#guests' },
  { label: 'Questions', href: '#faq' },
];

export const MARQUEE_ITEMS = [
  'CHUCK AND SHORT RIB',
  'PRESSED ONE AT A TIME',
  'TWO SLICES OF CHEESE',
  'SOFT POTATO BUNS',
  'READY IN SIX MINUTES',
];

export const PRESS_CHAPTERS = [
  {
    id: 'ball',
    word: 'BALL',
    image: 'https://framerusercontent.com/images/UO7xwbyG0ijLCJINDSHv4Pl1qNU.webp',
    alt: 'Fresh raw ground beef ball ready to be smashed',
    specs: [
      { title: '100% beef', sub: 'chuck & brisket' },
      { title: 'Ground daily', sub: 'never frozen' },
      { title: 'Local farms', sub: 'pasture-raised' },
    ],
  },
  {
    id: 'press',
    word: 'PRESS',
    pressImage: 'https://framerusercontent.com/images/WQ4kIkV4egbdTs4PhHN9wQavO4.webp',
    pattyImage: 'https://framerusercontent.com/images/b7RuOsHDL7DXXELgvvNDkYdDSXI.webp',
    steamLeft: 'https://framerusercontent.com/images/hwv1eFb674xnAp5tG4XJycVgkA.webp',
    alt: 'Cast-iron press smashing a lacy burger patty on the steel griddle',
    specs: [
      { title: 'Crispy crust', sub: 'smashed on hot steel' },
      { title: 'Juicy inside', sub: 'seared, never dry' },
      { title: 'Grill cooks', sub: 'trained in-house' },
    ],
  },
  {
    id: 'stack',
    word: 'STACK',
    steam: 'https://framerusercontent.com/images/cmZgm0Ar2r2tnXQSAUgcfftxas.webp',
    finishedImage: 'https://framerusercontent.com/images/NoQujTh05JEhbroSKjVrY3C5aI.webp',
    specs: [
      { title: 'Best ingredients', sub: 'fresh every morning' },
      { title: 'Made to order', sub: 'never pre-built' },
      { title: 'By hand', sub: 'stacked with love' },
    ],
    layers: [
      {
        id: 'top-bun',
        src: 'https://framerusercontent.com/images/PWum1Nzt4E8tpLvACoLSZUrKN8.webp',
        alt: 'Toasted potato crown bun',
        offsetSpread: -155,
        offsetStacked: -58,
        zIndex: 5,
        width: '78%',
      },
      {
        id: 'sauce-onions-pickles',
        src: 'https://framerusercontent.com/images/vnLlCwb8oc8iRW0MrCRLxtjw.webp',
        alt: 'House sauce, diced white onions, and dill pickles',
        offsetSpread: -72,
        offsetStacked: -22,
        zIndex: 4,
        width: '74%',
      },
      {
        id: 'upper-patty-cheese',
        src: 'https://framerusercontent.com/images/207TEh0ygqdXtckzOuk8AkKRkLI.webp',
        alt: 'Upper smashed patty with melted cheddar',
        offsetSpread: 2,
        offsetStacked: 0,
        zIndex: 3,
        width: '82%',
      },
      {
        id: 'lower-patty-cheese',
        src: 'https://framerusercontent.com/images/BypCNIKUSvJQa1mYDgLhjsOpY.webp',
        alt: 'Lower smashed patty with melted cheddar',
        offsetSpread: 76,
        offsetStacked: 24,
        zIndex: 2,
        width: '82%',
      },
      {
        id: 'bottom-bun',
        src: 'https://framerusercontent.com/images/TGJGRijtlvMSMovn7vWVhjJtwE.webp',
        alt: 'Toasted potato bottom bun',
        offsetSpread: 148,
        offsetStacked: 54,
        zIndex: 1,
        width: '76%',
      },
    ],
  },
];

export const MENU_CATEGORIES = ['Burgers', 'Sides', 'Shakes', 'Dips'];

export const MENU_ITEMS = {
  Burgers: [
    {
      id: 'double',
      shortName: 'Double',
      index: '01',
      name: 'THE DOUBLE',
      price: 11.0,
      vegan: false,
      description: 'Two patties, two slices of cheese, pickles, onion and house sauce.',
      image:
        'https://framerusercontent.com/images/NoQujTh05JEhbroSKjVrY3C5aI.webp?scale-down-to=768&width=1054&height=829',
    },
    {
      id: 'works',
      shortName: 'Works',
      index: '02',
      name: 'THE WORKS',
      price: 11.5,
      vegan: false,
      description: 'Two patties, cheese, lettuce, tomato, red onion and house sauce.',
      image:
        'https://framerusercontent.com/images/e0Z3BzMcsbiqux8czLpXvsEOY.webp?scale-down-to=768&width=1039&height=896',
    },
    {
      id: 'onion',
      shortName: 'Onion',
      index: '03',
      name: 'THE ONION',
      price: 11.5,
      vegan: false,
      description: 'Two patties pressed into paper-thin onions, with cheese and mustard.',
      image:
        'https://framerusercontent.com/images/SOFJT4He7DnfnhrBNKOcUUVNWjI.webp?scale-down-to=768&width=1020&height=678',
    },
    {
      id: 'bacon',
      shortName: 'Bacon',
      index: '04',
      name: 'THE BACON',
      price: 12.5,
      vegan: false,
      description: 'Two patties, cheese, crisp smoked bacon and a spoon of onion jam.',
      image:
        'https://framerusercontent.com/images/kh93NP6Ek6OuGnLP93zB9IB1cE.webp?scale-down-to=768&width=1200&height=894',
    },
    {
      id: 'heat',
      shortName: 'Heat',
      index: '05',
      name: 'THE HEAT',
      price: 12.0,
      vegan: false,
      description: 'Two patties, sharp cheddar, green chili relish and raw onion.',
      image:
        'https://framerusercontent.com/images/KR5JNVOfutDkGMwjOBVNuD4D4E.webp?scale-down-to=768&width=1085&height=776',
    },
    {
      id: 'truffle',
      shortName: 'Truffle',
      index: '06',
      name: 'THE TRUFFLE',
      price: 13.0,
      vegan: false,
      description: 'Two patties, Swiss cheese, truffle mayonnaise and fried onions.',
      image:
        'https://framerusercontent.com/images/oR85nM40EyGuN3PL6t5WMKBZVa8.webp?scale-down-to=768&width=1000&height=765',
    },
    {
      id: 'bird',
      shortName: 'Bird',
      index: '07',
      name: 'THE BIRD',
      price: 11.0,
      vegan: false,
      description: 'Buttermilk-fried chicken thigh, lettuce, pickles and hot honey.',
      image:
        'https://framerusercontent.com/images/RLYOlmdZ2DEQdhdnFNJZa4GZl8.webp?scale-down-to=768&width=1139&height=797',
    },
    {
      id: 'green',
      shortName: 'Green',
      index: '08',
      name: 'THE GREEN',
      price: 11.5,
      vegan: true,
      description: 'Pressed plant patty, vegan cheese, avocado, tomato and herb sauce.',
      image:
        'https://framerusercontent.com/images/S3XHwXBDWPXp4Iv1xOH8HTUBbhs.webp?scale-down-to=768&width=1091&height=931',
    },
    {
      id: 'shroom',
      shortName: 'Shroom',
      index: '09',
      name: 'THE SHROOM',
      price: 11.5,
      vegan: true,
      description: 'Pressed oyster mushroom, vegan cheese, pickled onion and mustard.',
      image:
        'https://framerusercontent.com/images/eZWNfKQN66w8odnpiKlRNJ44s.webp?scale-down-to=768&width=1000&height=824',
    },
    {
      id: 'suxhuk',
      shortName: 'Suxhuk',
      index: '10',
      name: 'THE SUXHUK',
      price: 13.0,
      vegan: false,
      localStudio: true,
      description: 'Two patties, charred spicy Albanian suxhuk, cheddar, red pepper and garlic sauce.',
      image: '/images/burger-suxhuk.jpg',
    },
    {
      id: 'kackavall',
      shortName: 'Kaçkavall',
      index: '11',
      name: 'THE KAÇKAVALL',
      price: 12.5,
      vegan: false,
      localStudio: true,
      description: 'Two patties, thick melted aged kaçkavall cheese, griddled onions and mustard.',
      image: '/images/burger-kackavall.jpg',
    },
    {
      id: 'korca',
      shortName: 'Korça',
      index: '12',
      name: 'THE KORÇA',
      price: 12.5,
      vegan: false,
      localStudio: true,
      description: 'Two patties, smoky roasted pepper ajvar glaze, whipped feta and pickled cucumber.',
      image: '/images/burger-korca.jpg',
    },
  ],
  Sides: [
    {
      id: 'fries',
      index: '01',
      name: 'FRIES',
      price: 4.0,
      vegan: true,
      description: 'Skin-on potatoes, fried crisp and salted while they are still hot.',
      image:
        'https://framerusercontent.com/images/QlMz5Qm7tIL1RS9ImqrEV37Ga0.webp?scale-down-to=768&width=1000&height=1176',
    },
    {
      id: 'cheese-fries',
      index: '02',
      name: 'CHEESE FRIES',
      price: 6.0,
      vegan: false,
      description: 'The same fries under warm cheese sauce and dark griddled onions.',
      image:
        'https://framerusercontent.com/images/6VvIJWlDswy5WHoIvDIlLwkPEfA.webp?scale-down-to=512&width=1000&height=538',
    },
    {
      id: 'bacon-fries',
      index: '03',
      name: 'BACON FRIES',
      price: 7.0,
      vegan: false,
      description: 'Fries with cheese sauce, smoked bacon, jalapeño and house sauce.',
      image:
        'https://framerusercontent.com/images/HpeB1KO8g0liMqbNEwewVLBK854.webp?scale-down-to=512&width=1000&height=606',
    },
    {
      id: 'truffle-fries',
      index: '04',
      name: 'TRUFFLE FRIES',
      price: 7.0,
      vegan: false,
      description: 'Fries with parmesan, parsley and a line of truffle mayonnaise.',
      image:
        'https://framerusercontent.com/images/Wz1ixPUIQYKooruPVYdJimRqqVg.webp?scale-down-to=768&width=1000&height=1159',
    },
    {
      id: 'onion-rings',
      index: '05',
      name: 'ONION RINGS',
      price: 5.0,
      vegan: false,
      description: 'Six thick rings in beer batter with a pot of our house sauce.',
      image:
        'https://framerusercontent.com/images/nitH6OxvJ9nO3oKXVW13rWLAQ.webp?scale-down-to=512&width=1000&height=596',
    },
    {
      id: 'chicken-bites',
      index: '06',
      name: 'CHICKEN BITES',
      price: 6.5,
      vegan: false,
      description: 'Eight buttermilk-fried pieces with a pot of our hot honey.',
      image:
        'https://framerusercontent.com/images/N9E1fLUtHZICONvBeoDlaUmo0Q.webp?scale-down-to=512&width=1000&height=573',
    },
    {
      id: 'halloumi-sticks',
      index: '07',
      name: 'HALLOUMI STICKS',
      price: 6.5,
      vegan: false,
      localStudio: true,
      description: 'Crisp golden fried halloumi fingers dusted with wild mountain oregano.',
      image: '/images/side-halloumi.jpg',
    },
    {
      id: 'pepper-poppers',
      index: '08',
      name: 'PEPPER POPPERS',
      price: 6.0,
      vegan: false,
      localStudio: true,
      description: 'Blistered green peppers stuffed with warm cream cheese and herbs.',
      image: '/images/side-peppers.jpg',
    },
    {
      id: 'suxhuk-fries',
      index: '09',
      name: 'SUXHUK FRIES',
      price: 7.5,
      vegan: false,
      localStudio: true,
      description: 'Hot skin-on fries loaded with cheese sauce, crispy suxhuk and scallions.',
      image: '/images/side-suxhuk-fries.jpg',
    },
  ],
  Shakes: [
    {
      id: 'vanilla',
      index: '01',
      name: 'VANILLA',
      price: 5.5,
      vegan: false,
      description: 'Whole milk and vanilla ice cream, thick enough to hold a spoon.',
      image:
        'https://framerusercontent.com/images/b5883mKqhPTSdeqO3jEbvW6lLPM.webp?scale-down-to=1024&width=667&height=1400',
    },
    {
      id: 'chocolate',
      index: '02',
      name: 'CHOCOLATE',
      price: 5.5,
      vegan: false,
      description: 'The vanilla shake with melted dark chocolate stirred through.',
      image:
        'https://framerusercontent.com/images/s5HNUIYU9rsZrQ59zfhHJtsUNMM.webp?scale-down-to=1024&width=682&height=1400',
    },
    {
      id: 'salted-caramel',
      index: '03',
      name: 'SALTED CARAMEL',
      price: 6.0,
      vegan: false,
      description: 'Caramel that we burn ourselves, finished with a pinch of sea salt.',
      image:
        'https://framerusercontent.com/images/NfkLu7QMWbYac1Rp5wW0QQpfEs.webp?scale-down-to=1024&width=664&height=1400',
    },
    {
      id: 'strawberry',
      index: '04',
      name: 'STRAWBERRY',
      price: 6.0,
      vegan: false,
      description: 'Fresh strawberries crushed into vanilla ice cream and whole milk.',
      image:
        'https://framerusercontent.com/images/P92EgF54MY3EcGkoD1iGkuqd1g.webp?scale-down-to=1024&width=776&height=1400',
    },
    {
      id: 'peanut-butter',
      index: '05',
      name: 'PEANUT BUTTER',
      price: 6.0,
      vegan: false,
      description: 'Roasted peanut butter blended smooth, with crushed nuts on top.',
      image:
        'https://framerusercontent.com/images/LsRvfp4xG1c9T4KU9yt1EtDStSo.webp?scale-down-to=1024&width=686&height=1400',
    },
    {
      id: 'cookies-cream',
      index: '06',
      name: 'COOKIES & CREAM',
      price: 6.0,
      vegan: false,
      description: 'Dark chocolate cookies crumbled into thick vanilla ice cream.',
      image:
        'https://framerusercontent.com/images/ylb9TDh49jwtqLtORURzomMZrQ.webp?scale-down-to=1024&width=742&height=1400',
    },
    {
      id: 'pistachio',
      index: '07',
      name: 'PISTACHIO',
      price: 6.5,
      vegan: false,
      localStudio: true,
      description: 'Roasted green pistachio butter spun thick with whole milk and crushed nuts.',
      image: '/images/shake-pistachio.jpg',
    },
    {
      id: 'espresso',
      index: '08',
      name: 'ESPRESSO',
      price: 6.0,
      vegan: false,
      localStudio: true,
      description: 'Double Tirana espresso pulled fresh into vanilla ice cream and cocoa.',
      image: '/images/shake-espresso.jpg',
    },
    {
      id: 'sour-cherry',
      index: '09',
      name: 'SOUR CHERRY',
      price: 6.0,
      vegan: false,
      localStudio: true,
      description: 'Tart Balkan vishnje compote swirled through thick cream and vanilla.',
      image: '/images/shake-cherry.jpg',
    },
  ],
  Dips: [
    {
      id: 'cheese-sauce',
      index: '01',
      name: 'CHEESE SAUCE',
      price: 1.5,
      vegan: false,
      description: 'Warm, molten and made from two cheeses, for fries and burgers.',
      image:
        'https://framerusercontent.com/images/7sMaOO45ukTWDDmYgRZ1XvAEt3U.webp?scale-down-to=512&width=610&height=455',
    },
    {
      id: 'house-sauce',
      index: '02',
      name: 'HOUSE SAUCE',
      price: 1.5,
      vegan: false,
      description: 'The pale orange one from the Double, with chopped pickles.',
      image:
        'https://framerusercontent.com/images/IHkgbiA4CPtsG396fUhkitovTg.webp?scale-down-to=512&width=610&height=459',
    },
    {
      id: 'truffle-mayo',
      index: '03',
      name: 'TRUFFLE MAYO',
      price: 2.0,
      vegan: false,
      description: 'Thick mayonnaise with black truffle, best with skin-on fries.',
      image:
        'https://framerusercontent.com/images/D80Gb4UdYqmFoVv5pUoYsKYRqVg.webp?scale-down-to=512&width=611&height=456',
    },
    {
      id: 'garlic-mayo',
      index: '04',
      name: 'GARLIC MAYO',
      price: 1.5,
      vegan: false,
      description: 'Roasted garlic and chives, stirred into our own mayonnaise.',
      image:
        'https://framerusercontent.com/images/iAuVJESXpPacFlCxIAnWsGdgIoc.webp?scale-down-to=512&width=574&height=417',
    },
    {
      id: 'hot-honey',
      index: '05',
      name: 'HOT HONEY',
      price: 1.5,
      vegan: false,
      description: 'Honey warmed with red chili flakes, made for chicken bites.',
      image:
        'https://framerusercontent.com/images/btNm8Jb0pn245bx0lq3SKxGrJbU.webp?scale-down-to=512&width=577&height=422',
    },
    {
      id: 'smoky-barbecue',
      index: '06',
      name: 'SMOKY BARBECUE',
      price: 1.5,
      vegan: true,
      description: 'Dark, sticky and smoked over oak, with a little black pepper.',
      image:
        'https://framerusercontent.com/images/ZnLy0hExbsJmPC6pW3Rl5G5CX4.webp?scale-down-to=512&width=577&height=425',
    },
    {
      id: 'red-ajvar',
      index: '07',
      name: 'RED AJVAR',
      price: 1.5,
      vegan: true,
      localStudio: true,
      description: 'Charred red peppers slow-cooked with garlic and olive oil.',
      image: '/images/dip-ajvar.jpg',
    },
    {
      id: 'tahini-garlic',
      index: '08',
      name: 'TAHINI GARLIC',
      price: 1.5,
      vegan: true,
      localStudio: true,
      description: 'Whipped sesame tahini with lemon juice, roasted garlic and chives.',
      image: '/images/dip-tahini.jpg',
    },
    {
      id: 'spicy-feta',
      index: '09',
      name: 'SPICY FETA',
      price: 2.0,
      vegan: false,
      localStudio: true,
      description: 'Creamy whipped white cheese with crushed chili flakes and oregano.',
      image: '/images/dip-feta.jpg',
    },
  ],
};

export const TRAY_ASSETS = {
  fries:
    'https://framerusercontent.com/images/QlMz5Qm7tIL1RS9ImqrEV37Ga0.webp?scale-down-to=768&width=1000&height=1176',
  shake:
    'https://framerusercontent.com/images/u0F8sVk4BygDhcqy7hsbJrvtLU.webp?scale-down-to=512&width=667&height=1400',
  addOnPrice: 7.0,
};

export const LOCATIONS = [
  {
    id: 'blloku',
    name: 'BLLOKU',
    status: 'Open until 2 am',
    address: 'Rruga Ismail Qemali 14',
    daily: '11 am to 2 am',
    seats: '24 stools',
    image:
      'https://framerusercontent.com/images/sGrwKctpaLsSeqvIEkUmHQLMavY.jpg?scale-down-to=1024&width=1500&height=938',
    mapsUrl: 'https://maps.google.com/?q=Rruga+Ismail+Qemali+14+Tirana',
  },
  {
    id: 'pazari',
    name: 'PAZARI I RI',
    status: 'Open until midnight',
    address: 'Sheshi Avni Rustemi 3',
    daily: '11 am to midnight',
    seats: '18 stools',
    image:
      'https://framerusercontent.com/images/xEH4Sx20k1lEQNMG0vvK7wctxkI.jpg?scale-down-to=1024&width=1500&height=938',
    mapsUrl: 'https://maps.google.com/?q=Pazari+i+Ri+Tirana',
  },
  {
    id: 'liqeni',
    name: 'LIQENI',
    status: 'Open until 11 pm',
    address: 'Rruga Sami Frashëri 42',
    daily: '11 am to 11 pm',
    seats: '20 stools',
    image:
      'https://framerusercontent.com/images/b4dVqwKhyDKh7S5kcC95dxBAC0.jpg?scale-down-to=1024&width=1500&height=938',
    mapsUrl: 'https://maps.google.com/?q=Rruga+Sami+Frasheri+42+Tirana',
  },
  {
    id: 'durres',
    name: 'DURRËS',
    status: 'Open until midnight',
    address: 'Shëtitorja Taulantia 9',
    daily: 'Noon to midnight',
    seats: '16 stools',
    image:
      'https://framerusercontent.com/images/jX0G4cvPv7QR4unNZLJFNARlkw.jpg?scale-down-to=1024&width=1500&height=939',
    mapsUrl: 'https://maps.google.com/?q=Shetitorja+Taulantia+Durres',
  },
  {
    id: 'shkodra',
    name: 'SHKODRA',
    status: 'Open until 11 pm',
    address: 'Pedonalja Kole Idromeno 7',
    daily: 'Noon to 11 pm',
    seats: '14 stools',
    image:
      'https://framerusercontent.com/images/Yc0MER72JaHkRiwTSsiDMqJW34.jpg?scale-down-to=1024&width=1500&height=938',
    mapsUrl: 'https://maps.google.com/?q=Rruga+Kole+Idromeno+Shkoder',
  },
];

export const GUEST_REVIEWS = [
  {
    id: 'guest-1',
    quote: '“Best crust in Tirana, and I have tried them all.”',
    image: 'https://framerusercontent.com/images/COXW6rTaV9iv93y3eTak9eIaCs.jpg?width=496&height=711',
  },
  {
    id: 'guest-2',
    quote: '“I sit by the flat-top in Blloku just to watch the press.”',
    image: 'https://framerusercontent.com/images/ao3poD8gutCIvVOrAzhGlLzLw.jpg?width=496&height=711',
  },
  {
    id: 'guest-3',
    quote: '“Four burgers in, and I still order the Suxhuk.”',
    image: 'https://framerusercontent.com/images/5ygnJzUKTJl5atB1rsod4BkXWY.jpg?width=496&height=711',
  },
  {
    id: 'guest-4',
    quote: '“Ordered from Pazari, ready by the time I walked up.”',
    image: 'https://framerusercontent.com/images/0TPBigjrQFSQhNx0irkskrEErnM.jpg?width=496&height=711',
  },
  {
    id: 'guest-5',
    quote: '“The halloumi sticks and ajvar dip alone are worth the trip.”',
    image: 'https://framerusercontent.com/images/uKiL4pvTMlUj6BEqvTP1fZwZAE.jpg?width=496&height=711',
  },
  {
    id: 'guest-6',
    quote: '“My kids measure every burger in Albania against this one.”',
    image: 'https://framerusercontent.com/images/ZjeACA2UtxjBE0cgPglKVKx9wE.jpg?width=750&height=1000',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'book-table',
    question: 'Can I book a table?',
    answer:
      'No. All five kitchens are walk-in only. Stools turn over fast, and you can order online and pick up at the counter.',
  },
  {
    id: 'beef-source',
    question: 'Where does the beef come from?',
    answer:
      'From highland pastures in Korça and Dibra. The chuck and short rib go through our own grinder every morning before we open.',
  },
  {
    id: 'no-meat',
    question: 'Is there anything without meat?',
    answer:
      'Yes. The Green and The Shroom are vegan, and so are the fries. Any beef burger can be made with a pressed mushroom instead.',
  },
  {
    id: 'allergens',
    question: 'Which allergens are in the burgers?',
    answer:
      'Bun, cheese and house sauce contain gluten, milk, egg and mustard. The full list hangs at every counter.',
  },
  {
    id: 'group-order',
    question: 'Can I order for a group?',
    answer:
      "Yes. Order online and pick a time, and every burger comes boxed with a name on it. For more than twelve, give us an hour's notice.",
  },
  {
    id: 'catering',
    question: 'Do you cater?',
    answer:
      'We bring a flat-top and a press to offices and parties across Albania from thirty burgers up. Write to us a week ahead.',
  },
];

export const ORDER_CTA_ASSETS = {
  boxImage:
    'https://framerusercontent.com/images/S9yDBC8AQWkb4i4QsSVuphV7zUo.webp?scale-down-to=1024&width=1083&height=645',
  modes: [
    {
      title: 'Pickup',
      description: 'Order online, collect at the counter.',
    },
    {
      title: 'Delivery',
      description: 'Straight to your door, still hot.',
    },
    {
      title: 'Dine in',
      description: 'Walk in. No booking needed.',
    },
  ],
};

export const FOOTER_COLUMNS = [
  {
    heading: 'MENU',
    links: [
      { label: 'Burgers', href: '/#menu' },
      { label: 'Sides and dips', href: '/#menu' },
      { label: 'Shakes', href: '/#menu' },
    ],
  },
  {
    heading: 'VISIT',
    links: [
      { label: 'Blloku', href: '/#locations' },
      { label: 'Pazari i Ri', href: '/#locations' },
      { label: 'All five locations', href: '/#locations' },
    ],
  },
  {
    heading: 'COMPANY',
    links: [
      { label: 'The press', href: '/#press' },
      { label: 'Catering', href: '/#faq' },
      { label: 'Work with us', href: 'mailto:hello@tirona.al' },
    ],
  },
  {
    heading: 'CONTACT',
    links: [
      { label: '+355 4 555 0142', href: 'tel:+35545550142' },
      { label: 'Write to us', href: 'mailto:hello@tirona.al' },
      { label: 'Hours by location', href: '/#locations' },
    ],
  },
];

export const LEGAL_PAGES = {
  privacy: {
    pageTitle: 'Privacy · Tirona',
    eyebrow: 'LEGAL',
    title: 'PRIVACY',
    lead: 'What we collect when you order, visit or write to us, and what we do with it.',
    meta: 'LAST UPDATED 1 NOVEMBER 2026',
    sections: [
      {
        heading: 'WHO WE ARE',
        body: 'Tirona Burger Company operates five kitchens across Albania and the online ordering pages linked from this website. You can reach our privacy contact at hello@tirona.al or by calling +355 4 555 0142.',
      },
      {
        heading: 'WHAT WE COLLECT',
        body: 'When you place an order for pickup or delivery, we collect your name, phone number, email address, order items, and delivery address if applicable. When you write to us, we keep your message and reply details.',
      },
      {
        heading: 'WHY WE USE IT',
        body: 'We use your details to prepare your burgers, notify you when your tray is ready at the counter, coordinate delivery, and answer questions sent to our kitchen inbox.',
      },
      {
        heading: 'COOKIES',
        body: 'This site uses only strictly necessary technical storage required to keep your tray selection and ordering session working smoothly.',
      },
      {
        heading: 'WHO SEES IT',
        body: 'Only our kitchen staff, payment processor, and local courier partners see the details required to fulfill your order. We never sell guest data.',
      },
      {
        heading: 'HOW LONG WE KEEP IT',
        body: 'Order receipts are kept only as long as required for tax and accounting rules. Support emails are cleared periodically once resolved.',
      },
      {
        heading: 'YOUR RIGHTS',
        body: 'You can request access to, correction of, or deletion of your personal data at any time by writing to hello@tirona.al.',
      },
    ],
  },
  terms: {
    pageTitle: 'Terms · Tirona',
    eyebrow: 'LEGAL',
    title: 'TERMS',
    lead: 'The rules for ordering online, picking up and paying at Tirona.',
    meta: 'LAST UPDATED 1 NOVEMBER 2026',
    sections: [
      {
        heading: 'ORDERING',
        body: 'Orders placed online are confirmed once payment is authorized and routed to your selected kitchen counter.',
      },
      {
        heading: 'PRICES AND PAYMENT',
        body: 'All prices listed on the menu include applicable local sales taxes unless noted otherwise at checkout.',
      },
      {
        heading: 'PICKUP',
        body: 'Burgers are pressed to order and are normally ready at the counter in six minutes. Please collect hot food promptly for best crust quality.',
      },
      {
        heading: 'CHANGES AND CANCELLATIONS',
        body: 'Because patties go onto hot steel immediately after ordering, please call the kitchen directly on +355 4 555 0142 if you need to adjust an order.',
      },
      {
        heading: 'ALLERGENS',
        body: 'Our potato buns, cheese, and house sauce contain gluten, milk, egg, and mustard. Our kitchens handle wheat, dairy, soy, and nuts.',
      },
      {
        heading: 'TRAY OFFERS',
        body: 'The tray bundle pairs any burger with skin-on fries and a shake for $7.00 over the burger price, saving $2.50 compared to separate items.',
      },
      {
        heading: 'LIABILITY',
        body: 'Nothing in these terms limits statutory consumer rights under applicable Albanian law.',
      },
      {
        heading: 'CHANGES TO THESE TERMS',
        body: 'We may update these terms when opening new kitchens or changing ordering procedures. The date at the top shows the latest version.',
      },
    ],
  },
  imprint: {
    pageTitle: 'Imprint · Tirona',
    eyebrow: 'LEGAL',
    title: 'IMPRINT',
    lead: 'Who is behind Tirona and how to reach the company.',
    meta: 'LAST UPDATED 1 NOVEMBER 2026',
    sections: [
      {
        heading: 'COMPANY',
        body: 'Tirona Burger Company Sh.p.k.\nRruga Ismail Qemali 14\nBlloku, Tirana, Albania',
      },
      {
        heading: 'CONTACT',
        body: 'Telephone: +355 4 555 0142\nEmail: hello@tirona.al',
      },
      {
        heading: 'TAX',
        body: 'NUIS: M61204014A\nRegistered Commercial Kitchen & Counter Operations',
      },
      {
        heading: 'RESPONSIBLE FOR CONTENT',
        body: 'Tirona Burger Company Management, Rruga Ismail Qemali 14, Tirana.',
      },
      {
        heading: 'DESIGN & ENGINEERING',
        body: 'Made by Quolytech — https://quolytech.com/',
      },
      {
        heading: 'DISPUTE RESOLUTION',
        body: 'We prefer resolving guest issues directly at the counter or via hello@tirona.al.',
      },
      {
        heading: 'IMAGE CREDITS',
        body: 'All product photography, press process renders, and kitchen photography courtesy of Tirona Burger Company.',
      },
    ],
  },
};

export function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}
