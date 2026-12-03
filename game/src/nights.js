// The five heists. `reads` lists every real word a sign can be left as,
// with the headline the morning paper prints about it.
export const NIGHTS = [
  {
    street: 'Crumb Alley',
    loot: 'PIE',
    brief: 'A small job to warm up the fingers. One of these signs is best left alone.',
    signs: [
      { word: 'COINS', shop: 'First Honest Bank', color: 'gold', reads: { CONS: 'Bank now deals openly in CONS' } },
      { word: 'PRINTS', shop: 'Inky & Daughter', color: 'cyan', reads: {} },
      { word: 'BEARDS', shop: 'The Close Shave', color: 'pink', reads: { BARDS: 'Barber trims BARDS, poets leave shorter' } },
      { word: 'SPORTS', shop: 'Sweat Emporium', color: 'lime', reads: { SORTS: 'Gym welcomes all SORTS' } },
    ],
  },
  {
    street: 'Wick Street',
    loot: 'LAMP',
    brief: 'Several signs can spare the same letter. Only one can spare the rare one.',
    signs: [
      {
        word: 'CLAMPS', shop: 'Grip Hardware', color: 'cyan',
        reads: {
          CAMPS: 'Hardware shop CAMPS on the pavement',
          CLAPS: 'Hardware shop CLAPS for every customer',
          CLAMS: 'Hardware shop smells strongly of CLAMS',
          CAPS: 'Hardware shop pivots to CAPS',
          CAMS: 'Hardware shop caught hoarding CAMS',
        },
      },
      {
        word: 'PLANTS', shop: 'Mossy Corner', color: 'lime',
        reads: { PANTS: 'Florist waters the PANTS twice a day', ANTS: 'Florist sells ANTS by the dozen' },
      },
      { word: 'COATS', shop: 'Button & Bow', color: 'pink', reads: { COTS: 'Tailor offers COTS, shoppers nap' } },
      { word: 'SPELLS', shop: "Madam Oona's", color: 'violet', reads: { SELLS: 'Witch SELLS. She will not say what' } },
    ],
  },
  {
    street: 'Regent Row',
    loot: 'CROWN',
    brief: 'Five letters, five signs. Share the damage, or ruin one sign properly.',
    signs: [
      { word: 'CLOCKS', shop: 'Tick & Sons', color: 'gold', reads: { LOCKS: 'Clockmaker LOCKS up, loses track of time' } },
      { word: 'CARTS', shop: 'Wheel Good', color: 'lime', reads: { CATS: 'Cart dealer overrun by buyers of CATS', ARTS: 'Cart dealer wins a grant for the ARTS' } },
      { word: 'COURSES', shop: 'Night School', color: 'violet', reads: { CURSES: 'Night school now teaches CURSES', USES: 'Night school finally finds its USES' } },
      { word: 'SWINGS', shop: 'Playground Supply', color: 'cyan', reads: { SINGS: 'Playground shop SINGS until dawn', SWIGS: 'Playground shop sells SWIGS, parents relieved' } },
      { word: 'BUNS', shop: 'The Warm Oven', color: 'pink', reads: { BUS: 'Forty people wait at bakery for a BUS' } },
    ],
  },
  {
    street: 'Encore Avenue',
    loot: 'PIANO',
    brief: 'Four signs, five letters. Somebody has to lose two at once.',
    signs: [
      { word: 'CABINS', shop: 'Pine Getaways', color: 'lime', reads: { CABS: 'Log CABS prove slow in traffic' } },
      { word: 'SALOON', shop: 'The Dusty Boot', color: 'gold', reads: { SALON: 'Cowboys get perms at new SALON' } },
      {
        word: 'PAINTS', shop: 'Hue Knew', color: 'violet',
        reads: {
          PINTS: 'Paint shop pours PINTS, nobody drinks twice',
          PANTS: 'Paint shop sells PANTS, all still wet',
          PATS: 'Paint shop gives PATS on the back',
          PITS: 'Paint shop is the PITS, says sign',
          ANTS: 'Paint shop stocks ANTS in nine shades',
          ITS: 'Paint shop loses ITS apostrophe, grammarians riot',
          AITS: 'Paint shop sells AITS, buyers look up "small islands"',
        },
      },
      { word: 'PEARLS', shop: 'Oyster & Co', color: 'cyan', reads: { EARLS: 'Jeweller strings EARLS on a necklace' } },
    ],
  },
  {
    street: 'Carat Square',
    loot: 'DIAMOND',
    brief: 'The big one. A letter that is easy to take may be needed where it hangs.',
    signs: [
      { word: 'DAIRY', shop: 'Udder Delight', color: 'cyan', reads: { AIRY: 'Milk is AIRY this week', DRY: 'Milk shop runs DRY' } },
      { word: 'BOARDS', shop: 'Plank Bros', color: 'gold', reads: { BOARS: 'Timber yard releases BOARS', BARDS: 'Timber yard stacks BARDS by length', BARS: 'Timber yard opens two BARS' } },
      { word: 'PALMS', shop: 'Fortunes Read', color: 'violet', reads: { PALS: 'Fortune teller just wants PALS' } },
      { word: 'WAGONS', shop: 'Haul or Nothing', color: 'lime', reads: { WAGS: 'Wagon dealer WAGS at strangers' } },
      { word: 'CHAIRS', shop: 'Sit Happens', color: 'pink', reads: { CHARS: 'Chair shop CHARS everything it sells' } },
      { word: 'BEADS', shop: 'String Theory', color: 'cyan', reads: { BEDS: 'Doll-size BEDS sold on a string' } },
    ],
  },
];
