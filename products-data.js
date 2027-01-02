// BNR PRODUCTS - the only file to edit when adding a design.
//
// 1. Put the pictures in assets/products/<id>/ (landscape 4:3, 1600 x 1200, JPG or PNG).
// 2. Copy the template below into the list, fill it in, and save.
//    Newest first. The first picture is the main one.
//
// status: 'concept'   = designed, not made yet
//         'prototype' = one has been made and is being test-fitted
//         'proven'    = made and fitted to a car
//
// Only list a spec you know. Delete any line you are not sure of.
// Pictures only: this repo is public, so never put STEP, STL or 3MF files in it.
//
// {
//   id: 'example-part',
//   name: 'Example part name',
//   fits: 'R32, R33 and R34 GT-R, RB26DETT',
//   status: 'concept',
//   summary: 'What it does and the problem it solves, in one or two sentences.',
//   specs: [
//     ['Material', '6061-T6 aluminium'],
//     ['Made by', 'CNC machining'],
//     ['Finish', 'Black anodised'],
//   ],
//   // Optional. Choices the customer can make. The first choice is the default.
//   // Put {build} in a picture's name to show a different one for each build:
//   // '01-hero-{build}.jpg' loads 01-hero-dual-cas.jpg, using the choice ids in order.
//   // Give an option a key, such as key: 'hose', to use its choice alone: {hose} in a picture's name, or in a spec's text.
//   // A choice can also carry a kit: { folder, fits, summary, specs, images }, which replaces the product's own
//   // when it is picked. See the coil conversion kit. Its folder also works as a link: products.html#folder
//   // A kit or a note can also be a function of the choice ids, when it depends on more than one choice. See the air conditioning kit.
//   // Options side by side in the list with the same group, such as group: 'Block mount ports', share one drop-down.
//   // Each also needs a short name for its column: short: 'Pressure'. See the oil filter kit.
//   // compare: { title, columns, rows, note } adds a comparison table, folded away behind a button that shows its title. See the air conditioning kit.
//   options: [
//     { name: 'Triggers', choices: [
//       { id: 'dual', label: 'Dual trigger', note: 'One sentence on who it suits.' },
//     ] },
//   ],
//   images: [
//     ['01-hero.jpg', 'Example part, three-quarter view'],
//     ['02-back.jpg', 'Example part from behind, showing the mounting face'],
//   ],
// },

// The air conditioning kit comes in two sizes, each with or without its compressor. These build its specs and pictures.
const AC = {
  large: {
    model: 'Sanden 4910 (TRSA12)', about: 'scroll compressor, 121 cc, 12 V clutch, for R134a',
    belts: ['4PK880', '4PK870', '4PK930'], cutAt: ['6,900', '7,200', '5,600'], maxRpm: ['8,200', '8,600', '6,700'], travel: '36 mm',
    lugs: 'Four M10 bolts hold the compressor to the bracket',
    hose: 'Hose block with standard #10 suction and #8 discharge threads, its sealing washers, and two crimp-on hose ends, so your lines can be made to suit',
    images: full => [
      ['09-kit-' + (full ? 'full' : 'bracket') + '.jpg?v=3', full ? 'Everything in the full-size kit laid out, including the compressor' : 'Everything in the full-size bracket kit laid out, without a compressor'],
      ['07-fitted' + (full ? '' : '-bracket') + '.jpg?v=4', full ? 'The kit mounted on the exhaust side of a 3D-scanned RB26, with the belt on the balancer' : 'The kit mounted on a 3D-scanned RB26. The compressor is not included with the bracket kit'],
      ['01-bracket-idler.jpg?v=3', 'The one-piece machined bracket with its idler pulley and bolts'],
      ['02-idler.jpg?v=3', 'The 75 mm ribbed idler pulley and its bearing, on the front of the bracket'],
      ['03-tensioner.jpg?v=3', 'The tensioner from the side. The bolt underneath pulls the idler down to tighten the belt'],
      ['04-block-bolts.jpg?v=3', 'The four block bolts on their hardened washers, set into the face of the bracket'],
      ['05-bracket-back.jpg?v=2', 'The back of the bracket, with the four machined mounts that sit against the block'],
      ...(full ? [['08-hose-block.jpg', '3D model of the hose block and sealing washers that clamp to the compressor ports'], ['06-compressor.jpg?v=2', '3D model of the Sanden 4910 compressor on its own']] : []),
    ],
  },
  small: {
    model: 'Sanden TRSA05 (3375)', about: 'scroll compressor, 54 cc, 12 V clutch, for R134a',
    belts: ['4PK890', '4PK880', '4PK940'], cutAt: ['8,600', '9,000', '7,000'], maxRpm: ['9,800', '10,300', '7,900'], travel: '34 mm',
    lugs: 'Three M8 bolts hold the compressor to the bracket',
    hose: 'Machined hose block with standard #10 suction and #8 discharge threads, its O-rings and bolt, and two crimp-on hose ends, so your lines can be made to suit',
    images: full => [
      ['18-small-kit-' + (full ? 'full' : 'bracket') + '.jpg?v=3', full ? 'Everything in the small kit laid out, including the compressor' : 'Everything in the small bracket kit laid out, without a compressor'],
      ['17-small-fitted' + (full ? '' : '-bracket') + '.jpg?v=3', full ? 'The small compressor kit mounted on the exhaust side of a 3D-scanned RB26, with the belt on the balancer' : 'The small compressor kit mounted on a 3D-scanned RB26. The compressor is not included with the bracket kit'],
      ['11-small-bracket-idler.jpg?v=2', 'The one-piece bracket for the small compressor, with its idler pulley and bolts'],
      ['12-small-tensioner.jpg?v=2', 'The tensioner from the side. The bolt underneath pulls the idler down to tighten the belt'],
      ['13-small-block-bolts.jpg?v=2', 'The face of the bracket, with four block bolts on hardened washers and three raised pads for the compressor'],
      ['14-small-bracket-back.jpg?v=2', 'The back of the bracket, with the four machined mounts that sit against the block'],
      ...(full ? [['15-small-hose-block.jpg?v=2', '3D model of the hose block for the small compressor, with its bolt'], ['16-small-compressor.jpg?v=2', '3D model of the Sanden TRSA05 compressor on its own']] : []),
    ],
  },
};
// Belt and engine speeds for a balancer, in the order the lists above use: factory size, small ATI, large ATI.
// Above cutAt the compressor passes 10,000 rpm. Above maxRpm its pulley passes 12,000 rpm or the idler bearing passes 19,000 rpm.
const acBalancer = (size, i) => 'Comes with a ' + AC[size].belts[i] + ' belt. Maximum engine speed ' + AC[size].maxRpm[i] + ' rpm, with the air conditioning on or off. Set the ECU to switch the compressor clutch off above about ' + AC[size].cutAt[i] + ' rpm.';
const acKit = (size, kit) => {
  const c = AC[size], full = kit === 'full';
  return {
    specs: [
      ['In the kit', (full ? 'Compressor, bracket' : 'Bracket') + ', idler, belt, tensioner' + (full ? ', mounting bolts and hose fittings' : ' and mounting bolts')],
      ['Compressor', full ? 'New ' + c.model + ' ' + c.about : 'Not included. The bracket is made for the ' + c.model + ', 12 V, for R134a'],
      ['Bracket', 'One piece, CNC machined from 6061-T6 aluminium'],
      ['Mounting', 'Four bolts into the block on the exhaust side, on wide hardened washers. ' + c.lugs],
      ['Belt', 'Included. Four-rib (4PK), on the middle (air conditioning) row of the balancer. Choose your balancer for the length. Sizes are calculated, and other balancers may need another length'],
      ['Idler', '75 mm ribbed pulley on a shielded ball bearing'],
      ['Tensioner', 'Works like the factory one. A bolt from below pulls the idler down to tighten the belt, with ' + c.travel + ' of travel'],
      ['Maximum engine speed', c.maxRpm[0] + ' rpm with a factory or Fluidampr balancer, ' + c.maxRpm[1] + ' rpm with a small ATI and ' + c.maxRpm[2] + ' rpm with a large ATI. The compressor pulley and idler keep turning with the belt, so this applies with the air conditioning on or off'],
      ['High-rpm clutch cut', 'Common practice when tuning. The ECU switches the compressor clutch off above a set rpm, which takes unnecessary strain off the compressor and frees up engine power. Ask your tuner to set it at about ' + c.cutAt[0] + ' rpm, or ' + c.cutAt[2] + ' rpm with a large ATI balancer'],
      ['Hose fittings', full ? c.hose : 'Not included. Your hoses need to be made to suit the compressor ports'],
      ['Gas', 'Must be degassed and regassed by a licensed air conditioning technician'],
    ],
    images: c.images(full),
  };
};

// The oil filter kit. Every sensor port takes any of these threads. {plug} in a picture name is the plug you see, since some threads look the same from outside.
// The first choice is the default. factory names the sender that the default thread was made for.
const oilThreads = (first, factory, about) => {
  const all = [
    { id: 'npt', plug: 'taper', label: '1/8 NPT' }, { id: 'bspt', plug: 'taper', label: '1/8 BSPT' }, { id: 'm10', plug: 'm10', label: 'M10x1.0' },
    { id: 'm12-125', plug: 'm12', label: 'M12x1.25' }, { id: 'm12-15', plug: 'm12', label: 'M12x1.5' },
  ];
  all.sort((a, b) => (b.id === first) - (a.id === first));
  return all.map(c => factory
    ? { ...c, label: c.label + (c.id === first ? ' (factory)' : ''), note: c.id === first ? 'The factory thread. Choose this to keep the original RB26 oil ' + factory + ' sender.' : 'For aftermarket sensors with this thread. The factory sender will not fit.' }
    : { ...c, note: about });
};
const oilKit = cooler => ({
  // The address of the old cooler kit, so links to it still land here with the cooler chosen.
  ...(cooler ? { folder: 'rb-oil-filter-cooler-bypass-kit', fits: 'R32, R33 and R34 GT-R, RB26DETT, with an oil cooler' } : {}),
  summary: 'Moves the oil filter from the side of the block, under the intake, to a remote mount that is easier to reach. A machined mount fits the four factory mounting points, with a bolt pattern matched to a 3D scan of a real RB26. '
    + (cooler
      ? 'This version plumbs your oil cooler through the filter head and puts oil pressure first at high revs. A spring valve in the head opens when the cooler is holding back too much flow, so some oil goes straight to the engine. When the revs drop, the valve shuts and the oil goes back through the cooler. All the oil is filtered, whether the valve is open or shut.'
      : 'All the oil is filtered. You choose the thread for each of the four sensor ports, and the factory threads are marked so you can keep the original oil pressure and temperature senders.'),
  specs: [
    ['Mount and head', 'CNC machined aluminium, black with bright edges and a raised BNR logo'],
    ['Hose fittings', (cooler ? 'Six' : 'Four') + ' {hose} male fittings, included'],
    ...(cooler ? [['Cooler bypass valve', 'Built into the filter head. Designed to start opening when the cooler costs about 0.5 bar. Shims adjust it. It is not a thermostat']] : []),
    ['Block mount ports', 'Oil pressure {press}. Oil temperature {temp}'],
    ['Filter head ports', cooler ? 'Port 1 {port1}, before the cooler, for sensors that reach no more than 15 mm into the port. Port 2 {port2}, after the cooler' : 'Port 1 {port1}. Port 2 {port2}'],
    ['Blanking plugs', 'One for every sensor port, so any you do not use stay sealed'],
    ['Mounting', 'On a flat gasket, with three bolts and a nut on the factory stud. A fourth bolt is included in case your stud has been removed'],
    ['Filter thread', '3/4-16 UNF'],
    ['Not included', 'Oil filter, sensors, hoses and oil cooler'],
  ],
  images: [
    ['01-kit-{hose}.jpg?v=4', 'Block mount and filter head, with {hose} fittings and a blanking plug in every sensor port. Shown with the standard sensor threads'],
    // The third item is an animation that plays in place of the picture.
    cooler
      ? ['07-bypass-valve.jpg?v=2', 'Animation of the filter head cut open, with oil flowing through it. In normal driving the bypass valve is shut, and all the filtered oil goes through the cooler. At high revs the valve opens and some of the filtered oil goes straight to the engine. Shown with -10 AN fittings', '07-bypass-valve.mp4?v=2']
      : ['07-oil-flow.jpg?v=1', 'Animation of the filter head cut open, with oil flowing through it. Oil comes in from the engine or cooler, goes up through the filter, back down the centre and out to the engine. Shown with -10 AN fittings', '07-oil-flow.mp4?v=1'],
    ['03-head-{hose}-{port1:plug}-{port2:plug}.jpg?v=4', 'Filter head with {hose} fittings. Sensor port 1 is {port1} and port 2 is {port2}, both plugged'],
    ...(cooler ? [['06-cooler-side-{hose}.jpg?v=4', 'The other side of the filter head, with the two {hose} cooler fittings']] : []),
    ['../rb-oil-filter-relocation-kit/02-block-{hose}-{press}-{temp}.jpg?v=4', 'Block mount with {hose} fittings. Oil pressure port {press} and oil temperature port {temp}, both plugged'],
    ['../rb-oil-filter-relocation-kit/04-fitted-{hose}-{press}-{temp}.jpg?v=4', 'Block mount in position on the block of a 3D-scanned RB26, with {hose} fittings, both sensor ports plugged and a nut on the factory stud'],
    ['../rb-oil-filter-relocation-kit/05-engine-{hose}.jpg?v=4', 'The whole 3D-scanned RB26 from the intake side, with the block mount on the factory oil filter position'],
  ],
});

// The power steering kit. Both pumps use the same bracket. The sleeves, spacer and adjuster block change with the pump.
const PS = {
  type2: {
    model: 'GM Type II (Corvette style)', about: 'aluminium pump for a remote reservoir',
    small: 'two steel sleeves, a front spacer, the adjuster block and its swivel',
  },
  elite: {
    model: 'KRC Elite (10096000)', about: 'aluminium pump for a remote reservoir, 9.6 cc per turn',
    small: 'two steel sleeves, the adjuster block and its swivel',
  },
};
const psKit = (pump, kit) => {
  const c = PS[pump], full = kit === 'full';
  return {
    specs: [
      ['In the kit', (full ? 'Pump, bracket' : 'Bracket') + ', 140 mm pulley, belt, tensioner and mounting bolts' + (full ? ', with the two hose fittings on the pump' : '')],
      ['Pump', full ? 'New ' + c.model + ', ' + c.about : 'Not included. This version is made for the ' + c.model],
      ['Bracket', 'One piece, CNC machined from 7050-T7451 aluminium, about 1.6 kg'],
      ['Mounting', 'Three M10 bolts into the side of the engine, one in the head and two in the block, on hardened washers. Nothing bolts to the timing covers'],
      ['Tensioner', 'Works like the factory one. An adjuster bolt swings the pump to tighten the belt, then one bolt locks it. There is no idler pulley'],
      ['Belt', 'Included. Four-rib (4PK) like the factory RB26 belt, and about 915 mm long. It runs on the front row of the crank pulley. The length is calculated for a factory-size pulley, so tell us which balancer you have'],
      ['Pulley', '140 mm, six ribs, turning the pump at 0.84 times engine speed. That is about 7,600 pump rpm at 9,000 engine rpm'],
      ['Small parts', 'Made for your pump: ' + c.small],
      ['Hose fittings', full ? '-10 AN inlet and -6 AN pressure outlet' : 'Not included. The pump needs a -10 AN inlet and a -6 AN pressure outlet'],
      ['Not included', (full ? '' : 'Pump, ') + (full ? 'Reservoir' : 'reservoir') + ', hoses, fluid and heat shielding'],
      ['R32 rear steering', 'The HICAS rear steering must be removed or locked out, because these pumps only feed the front steering'],
      ['Still to test', 'Strength on the final shape, engine vibration, belt fit, clearance to the turbos and manifolds on a real car, and the pump speed limit. It is not ready to order until these are done'],
    ],
    images: [
      ['01-kit-' + pump + '-' + (full ? 'full' : 'bracket') + '.jpg?v=2', full ? 'Everything in the ' + c.model + ' kit laid out, including the pump' : 'Everything in the bracket kit laid out, without a pump. Small parts shown are for the ' + c.model],
      ['02-fitted-' + pump + '.jpg?v=2', '3D model of the kit in position on the exhaust side of a 3D-scanned RB26, with the ' + c.model + ' pump' + (full ? '' : '. The pump is not included with the bracket kit')],
      ['03-tensioner-' + pump + '.jpg?v=2', 'The tensioner from the front, with the pulley and belt left off. The long bolt at the bottom swings the pump to tighten the belt'],
      ['04-bracket.jpg', 'The one-piece bracket from the pump side'],
      ['05-bracket-back.jpg', 'The back of the bracket, with the three machined mounts that sit against the engine'],
      ...(full ? [['06-pump-' + pump + '.jpg?v=2', '3D model of the ' + c.model + ' pump on its own']] : []),
      ['07-fitted-with-ac.jpg', '3D model of the kit above our full-size air conditioning kit, sold separately, on a 3D-scanned RB26. Shown with the KRC Elite pump'],
    ],
  };
};

window.BNR_PRODUCTS = [
{
  id: 'rb26-power-steering-pump-kit',
  name: 'RB26 power steering pump kit',
  fits: 'R32, R33 and R34 GT-R, RB26DETT',
  status: 'concept',
  summary: 'Replaces the factory power steering pump with a new belt-driven aluminium pump on a one-piece machined bracket. The pump swings on the bracket to tighten the belt, the same way the factory one does, so there is no idler pulley. Choose from two pumps. The bracket is the same for both. Designed around a 3D scan of a real RB26. This is a concept and is not ready to order, because vibration and final strength testing are still to be done.',
  options: [
    { name: 'Pump', choices: [
      { id: 'type2', label: 'GM Type II', note: 'The Corvette-style pump, made by several brands. The lower-cost choice, and easier to replace.', kit: (pump, kit) => psKit(pump, kit) },
      { id: 'elite', label: 'KRC Elite', note: 'The upgrade. You can change how much fluid it moves by swapping the outlet fitting, to tune how heavy the steering feels.', kit: (pump, kit) => psKit(pump, kit) },
    ] },
    { name: 'What you get', choices: [
      { id: 'bracket', label: 'Bracket kit only', note: pump => 'No pump. You supply a ' + PS[pump].model + ' pump. Some small parts differ between the two, so choose the pump you will use.', kit: (pump, kit) => psKit(pump, kit) },
      { id: 'full', label: 'With pump', note: pump => 'Includes a new ' + PS[pump].model + ' pump.', kit: (pump, kit) => psKit(pump, kit) },
    ] },
  ],
  compare: {
    title: 'Pumps compared with factory',
    // The first name is the factory part. The others match the choices of the first option, in order.
    columns: ['Factory R32 GT-R', 'GM Type II', 'KRC Elite'],
    rows: [
      ['Flow', 'No figure found', 'About 11 L/min', 'About 9 L/min as supplied'],
      ['Flow can be changed', 'No figure found', 'Depends on the brand', 'Yes, nine outlet fittings'],
      ['Maximum pressure', 'No figure found', 'About 83 bar', 'About 107 bar'],
      ['Pump size per turn', 'No figure found', 'No figure found', '9.6 cc'],
      ['HICAS rear steering', 'Supplied by the same pump', 'Not supplied', 'Not supplied'],
      ['Hose connections', 'Factory hoses', '-10 AN in, -6 AN out', '-10 AN in, -6 AN out'],
      ['Maximum pump speed', 'No figure found', 'Not published', 'Not published'],
    ],
    note: 'Flow and pressure come from the pump makers and their dealers, and vary between Type II brands. They have not been measured in a car. We still need written pump speed limits from the makers before the kit goes on sale.',
  },
},
{
  id: 'rb26-ac-compressor-kit',
  name: 'RB air conditioning compressor kit',
  fits: 'all RB engines, including RB20, RB25, RB26 and RB30',
  status: 'concept',
  summary: 'Mounts a new Sanden scroll compressor in place of the factory air conditioning compressor, on a one-piece machined bracket. Choose the full-size compressor for the strongest cooling, or the small one for less weight and much less load on the engine. Each has its own bracket, which bolts to the exhaust side of the block with no loose spacers to line up in the car. Designed around a 3D scan of a real RB26.',
  options: [
    { name: 'Compressor size', choices: [
      { id: 'large', label: 'Full size (Sanden 4910)', note: 'Moves about as much gas as the factory R32 GT-R compressor. The pick for a street car in a hot climate.', kit: (size, kit) => acKit(size, kit) },
      { id: 'small', label: 'Small (Sanden TRSA05)', note: 'Takes about 60% less engine power than the 4910, but gives only about a third of the cooling. Expect it to struggle on hot days, mostly at idle.', kit: (size, kit) => acKit(size, kit) },
    ] },
    { name: 'What you get', choices: [
      { id: 'bracket', label: 'Bracket kit only', note: size => 'No compressor. You supply a ' + AC[size].model + ', 12 V. The two brackets are different, so choose the size you will use.', kit: (size, kit) => acKit(size, kit) },
      { id: 'full', label: 'With compressor', note: size => 'Includes a new ' + AC[size].model + ' compressor.', kit: (size, kit) => acKit(size, kit) },
    ] },
    { name: 'Balancer', choices: [
      { id: 'factory', label: 'Factory', note: size => acBalancer(size, 0) },
      { id: 'fluidampr', label: 'Fluidampr', note: size => acBalancer(size, 0) },
      { id: 'ati-small', label: 'Small ATI', note: size => acBalancer(size, 1) },
      { id: 'ati-large', label: 'Large ATI', note: size => acBalancer(size, 2) },
    ] },
  ],
  compare: {
    title: 'Compressors compared with factory',
    // The first name is the factory part. The others match the choices of the first option, in order.
    columns: ['Factory R32 GT-R', 'Sanden 4910', 'Sanden TRSA05'],
    rows: [
      ['Type', 'Variable piston', 'Scroll', 'Scroll'],
      ['Pump size', 'About 170 cc', '121 cc', '54 cc'],
      ['Compressor pulley', '138 mm', '100 mm', '125 mm'],
      ['Gas moved per engine turn', '100%, at full stroke', 'About 98%', 'About 35%'],
      ['Cooling at 900 rpm idle', 'No figure found', '3.7 kW', '1.3 kW'],
      ['Cooling at 2,000 engine rpm', 'No figure found', '8.7 kW', '3.1 kW'],
      ['Engine power used at 2,000 engine rpm', 'No figure found', '4.3 kW', '1.7 kW'],
      ['Weight with clutch', 'No figure found', '6.5 kg', '5.0 kg'],
      ['Switch the clutch off above', 'No figure found', 'About 6,900 rpm', 'About 8,600 rpm'],
      ['Maximum engine speed', 'No figure found', 'About 8,200 rpm', 'About 9,800 rpm'],
    ],
    note: 'Worked out for a factory-size balancer. Cooling and engine power are read from Sanden test curves, so treat them as a guide. They have not been measured in a car. The clutch should switch off where the compressor reaches its 10,000 rpm steady limit. Maximum engine speed is where the compressor pulley reaches 12,000 rpm or the idler bearing reaches its 19,000 rpm rating, whichever comes first. For the 4910, the compressor limits come from closely related Sanden models. Factory sizes come from parts listings for the R32 GT-R compressor, and other RB cars may have a different one.',
  },
},
{
  id: 'rb-oil-filter-relocation-kit',
  name: 'RB26 oil filter relocation kit',
  fits: 'R32, R33 and R34 GT-R, RB26DETT',
  status: 'concept',
  options: [
    { name: 'Filter head style', key: 'cooler', choices: [
      { id: 'none', label: '2 hose ports', note: 'You can still run an oil cooler. It goes in the hose from the block mount to the filter head, so the oil is cooled before it is filtered.', kit: oilKit(false) },
      { id: 'cooler', label: '4 hose ports, cooler bypass valve', note: 'The cooler connects to the filter head and cools the oil after it is filtered. The valve lets oil skip the cooler when it holds back too much flow.', kit: oilKit(true) },
    ] },
    { name: 'Hose size', key: 'hose', choices: [
      { id: 'an10', label: '-10 AN', note: cooler => (cooler === 'cooler' ? 'Six' : 'Four') + ' -10 AN male fittings are included.' },
      { id: 'an12', label: '-12 AN', note: cooler => (cooler === 'cooler' ? 'Six' : 'Four') + ' -12 AN male fittings are included, for larger hose.' },
    ] },
    { name: 'Block mount oil pressure port', group: 'Block mount ports', short: 'Pressure', key: 'press', choices: oilThreads('bspt', 'pressure') },
    { name: 'Block mount oil temperature port', group: 'Block mount ports', short: 'Temperature', key: 'temp', choices: oilThreads('m12-125', 'temperature') },
    { name: 'Filter head sensor port 1', group: 'Filter head ports', short: 'Port 1', key: 'port1', choices: oilThreads('npt', '', cooler => cooler === 'cooler' ? 'Reads the filtered oil before the cooler. Suits short sensors, no more than 15 mm into the port.' : 'Reads the filtered oil.') },
    { name: 'Filter head sensor port 2', group: 'Filter head ports', short: 'Port 2', key: 'port2', choices: oilThreads('npt', '', cooler => cooler === 'cooler' ? 'Reads the oil after the cooler, on its way to the engine.' : 'Reads the filtered oil on its way to the engine.') },
  ],
},
{
  id: 'rb-coil-kit',
  name: 'RB26 coil conversion kit',
  status: 'concept',
  options: [
    { name: 'Coils', pictures: false, choices: [
      { label: 'Hitachi U08001', note: 'Sits higher, on a bracket made to be seen. The factory centre cover stays off.', kit: {
        folder: 'rb-u08001-coil-kit',
        fits: 'R32, R33 and R34 GT-R, RB26DETT, with the centre cover and the hose between the cam covers removed',
        summary: 'Fits six Hitachi U08001 coils to the RB26. The coils sit on a black machined bracket that is meant to be seen, and a plug-in loom joins them to the factory wiring. These coils have the igniter built in, so the R32 and R33 looms plug in where the separate factory igniter did. The coil spacing is set from a 3D scan of a real RB26. Choose your coils and your car, and the pictures will change to match.',
        specs: [
          ['Coils', 'Six genuine Hitachi U08001, included in the kit'],
          ['Bracket', '6061-T6 aluminium, CNC machined'],
          ['Finish', 'Black anodised with bright cut edges, laser etched BNR logo and front arrow'],
          ['Mounting', 'Four M8 stainless socket head cap screws, flush with the bracket, on machined aluminium posts'],
          ['Breathers', 'The factory hose between the cam covers runs only a few millimetres above coil 5, so plan to re-route the breathers, for example to a catch can'],
          ['Loom', 'Sealed 3-pin plug for each coil, with an earth strap to the cylinder head'],
          ['ECU', 'Needs a coil dwell setting to suit these coils'],
        ],
        images: [
          ['06-fitted-{build}.jpg?v=head2', 'Kit shown in position on a 3D-scanned RB26, with the centre cover and breather hose removed. The area under the coils is modelled from photos and measurements, not scanned. {build}'],
          ['09-front.jpg?v=head2', 'Front of the bracket on the 3D-scanned RB26, with the front arrow and a flush M8 socket head cap screw'],
          ['04-detail.jpg?v=head2', 'Close-up of the BNR logo, bright cut edges and socket head cap screws, with the kit on the engine'],
          ['08-above-{build}.jpg?v=head2', 'Kit on the 3D-scanned RB26 from above, with the loom leaving at the back of the engine. {build}'],
          ['07-engine-{build}.jpg?v=head2', 'The whole 3D-scanned RB26 with the coil kit in position between the cam covers. {build}'],
          ['01-kit-{build}.jpg?v=head2', 'Six black coils on the BNR bracket with the wiring loom connected. {build}'],
          ['02-top-{build}.jpg?v=head2', 'Kit from above, showing the loom running along the bracket to each coil. {build}'],
          ['03-loom-{build}.jpg?v=scan', 'The whole wiring loom laid out, with six coil plugs, the factory plug connection and the earth lead. {build}'],
          ['05-bracket.jpg?v=head2', 'Black bracket on its own, with its posts, bolts, logo and front arrow'],
        ],
      } },
      { label: 'Nissan R35 GT-R', note: 'Sits lower, on short stalks. The aim is to refit the factory centre cover, still to be proven on a real engine.', kit: {
        folder: 'rb-r35-coil-kit',
        fits: 'R32, R33 and R34 GT-R, RB26DETT',
        summary: 'Fits genuine Nissan R35 GT-R coils to the RB26. Short coil stalks and a low bracket keep the coils down between the cam covers. The aim is to let the factory centre cover go back on, which we still have to prove on a real engine. A plug-in loom joins the coils to the factory wiring. Choose your coils and your car, and the pictures will change to match.',
        specs: [
          ['Coils', 'Six genuine Nissan R35 GT-R coils with the igniter built in, included in the kit'],
          ['Stalks', 'Six short stalks, included in the kit. They replace the standard R35 stalks so the coils sit lower'],
          ['Bracket', '6061-T6 aluminium, CNC machined'],
          ['Finish', 'Black anodised with bright cut edges, laser etched BNR logo and front arrow'],
          ['Mounting', 'Four M8 stainless socket head cap screws, flush with the bracket, on machined aluminium posts'],
          ['Loom', 'Sealed 3-pin plug for each coil, with an earth strap to the cylinder head'],
          ['ECU', 'Needs a coil dwell setting to suit these coils'],
        ],
        images: [
          ['01-fitted-{build}.jpg', 'Kit shown in position on a 3D-scanned RB26, with the centre cover and breather hose removed. The area under the coils is modelled from photos and measurements, not scanned. {build}'],
          ['04-detail.jpg', 'Close-up of the R35 coils, BNR logo and bright cut edges, with the kit on the engine'],
          ['02-front.jpg', 'Front of the kit on the 3D-scanned RB26, with the front arrow on the bracket'],
          ['05-above-{build}.jpg', 'Kit on the 3D-scanned RB26 from above, with the loom leaving at the back of the engine. {build}'],
          ['03-coil.jpg', 'Close-up of an R35 coil on the bracket, with its plug connected and the short stalk below. The coil is modelled from photos'],
          ['06-kit-{build}.jpg', 'Six R35 coils on the BNR bracket with the wiring loom connected. {build}'],
          ['07-loom-{build}.jpg', 'The whole wiring loom, with six coil plugs, the factory plug connection and the earth lead. {build}'],
          ['08-bracket.jpg', 'Black bracket on its own, with its posts, bolts, logo and front arrow'],
        ],
      } },
    ] },
    { name: 'Wiring loom', choices: [
      { id: 'r32', label: 'R32 GT-R', note: 'Factory 6-pin igniter plug, with a grey 3-pin plug for power. The factory igniter is removed.' },
      { id: 'r33', label: 'R33 GT-R', note: 'Factory 6-pin igniter plug, with a black 2-pin plug for power. The factory igniter is removed.' },
      { id: 'r34', label: 'R34 GT-R', note: 'One black 8-pin plug carries the triggers and power. The R34 has no separate igniter to remove.' },
    ] },
  ],
},
{
  id: 'rb26-trigger-kit',
  name: 'RB26 cam trigger kit',
  fits: 'R32, R33 and R34 GT-R, RB26DETT, with an aftermarket ECU',
  status: 'concept',
  summary: 'Replaces the factory cam angle sensor with Hall effect sensors reading a steel trigger wheel on the exhaust cam. It bolts to the original sensor mount and sits flat against the factory timing cover, with the plugs facing down and the loom kept low. The mounting holes are matched to a 3D scan of a real RB26.',
  options: [
    { name: 'Triggers', choices: [
      { id: 'dual', label: 'Dual trigger', note: 'Two sensors give the ECU both the crank and home signals from the exhaust cam, so no separate crank trigger is needed.' },
      { id: 'single', label: 'Single trigger', note: 'One sensor reads a 12-1 wheel, so no separate crank trigger is needed. Your ECU must support a missing-tooth wheel on the cam.' },
    ] },
    { name: 'Loom plug', choices: [
      { id: 'cas', label: 'Factory CAS plug', note: 'Plugs into the original cam angle sensor connector. Pin order differs between models, so tell us which car you have.' },
      { id: 'deutsch', label: 'Deutsch DT 4-pin', note: 'For aftermarket engine looms. Your loom needs the matching DT06-4S plug.' },
    ] },
  ],
  specs: [
    ['Sensors', 'MoTeC flange mount Hall effect'],
    ['Housing', '6061-T6 aluminium, CNC machined'],
    ['Finish', 'Black anodised with bright cut edges and a laser etched logo'],
    ['Trigger wheel', 'Dual: 12 teeth plus one home tooth. Single: 12-1, with one tooth missing'],
    ['Fitting', 'No shim needed. The factory rubber gasket and its spacers come off'],
    ['Mounting', 'Three stainless M6 socket cap screws in the original positions'],
  ],
  images: [
    ['06-close-{build}.jpg?v=final', 'Close-up of the BNR sensor housing in position on a 3D-scanned RB26. {build}'],
    ['02-fitted-{build}.jpg?v=final', 'Kit shown in position on the timing cover of a 3D-scanned RB26. {build}'],
    ['01-kit-{build}.jpg?v=final', 'Black BNR sensor housing with its wiring loom. {build}'],
    ['03-exploded-{build}.jpg?v=final', 'All the parts separated, showing the trigger wheel, housing, sensors and loom. {build}'],
  ],
},
{
  id: 'r32-battery-side-catch-can',
  name: 'R32 GT-R battery-side catch can',
  fits: 'R32 GT-R, RB26DETT, with the battery in the factory position',
  status: 'concept',
  summary: 'Catches the oil carried in the engine breathers without relocating the battery. It is shaped to sit between an NS60 battery and the headlight, under the battery bracket. Baffles send the gases to the far end of the can and back before they reach the vent, to give the oil more chance to drop out. Choose how yours is built and the pictures will change to match.',
  options: [
    { name: 'Oil outlet', choices: [
      { id: 'plug', label: 'Drain plug', note: 'Flush plug for emptying the can by hand, with a clear window to check the oil level.' },
      { id: 'line', label: 'Drain line', note: 'An outlet low on the can for a drain hose, using the same fitting as the breathers. This version has no oil window or drain plug.' },
    ] },
    { name: 'Breather fittings', choices: [
      { id: 'an10', label: '-10 AN', note: 'Two weld-on -10 AN male fittings. They are welded in place, so the size is fixed once the can is made.' },
      { id: 'an12', label: '-12 AN', note: 'Two weld-on -12 AN male fittings. They are welded in place, so the size is fixed once the can is made.' },
      { id: 'barb', label: '3/4 inch barb', note: 'Two weld-on barbs for 19 mm hose. They are welded in place, so the size is fixed once the can is made.' },
    ] },
  ],
  specs: [
    ['Material', '5052 aluminium sheet, 6061 aluminium fittings'],
    ['Made by', 'Cut, folded and TIG welded'],
    ['Finish', 'Brushed aluminium with stainless bolts. The drain plug is black anodised'],
    ['Body size', '281 x 96 x 179 mm'],
    ['Breathers', 'Both fittings sit beside the battery'],
    ['Mounting', 'Top tab shares the battery bracket bolt, with two round rubber mounts screwed in underneath'],
  ],
  images: [
    ['01-hero-{build}.jpg?v=silver2', 'Slim aluminium catch can from the battery side, with its breather fittings, oil outlet and BNR vent plate. {build}'],
    ['02-front-{build}.jpg?v=silver2', 'Headlight side of the catch can, with the top mounting tab and a cut-out at the front corner. {build}'],
    ['03-below-{build}.jpg?v=silver2', 'Catch can seen from below, showing two rubber strips and two round rubber mounts. {build}'],
    ['04-vent-{build}.jpg?v=silver2', 'Close-up of the aluminium vent plate with BNR cut through it over the black filter foam. {build}'],
    ['05-exploded-{build}.jpg?v=silver2', 'All the parts separated, showing the baffles, foam, vent plate and mounts. {build}'],
    ['06-fitted-{build}.jpg?v=silver2', 'Catch can in position between the battery and the front panel of a 3D-scanned R32 GT-R engine bay, with the battery bracket over the top. {build}'],
  ],
},
{
  id: 'r32-catch-can',
  name: 'R32 GT-R catch can and coolant overflow',
  fits: 'R32 GT-R, RB26DETT, with the battery relocated',
  status: 'concept',
  summary: 'Catches the oil carried in the engine breathers, designed for the space where the factory battery sits. Baffles and foam separate the oil. Choose how yours is built and the pictures will change to match.',
  options: [
    { name: 'Coolant overflow', choices: [
      { id: 'tank', label: 'With coolant tank', note: 'Catch can and coolant overflow in one unit, with a clear level window on the coolant side.' },
      { id: 'notank', label: 'Catch can only', note: 'The whole body is used as the catch can, so it holds more oil. The coolant overflow stays separate.' },
    ] },
    { name: 'Oil outlet', choices: [
      { id: 'drain', label: 'Drain plug', note: 'Flush plug for emptying the can by hand, with a clear window to check the oil level.' },
      { id: 'return', label: 'Sump return', note: 'An outlet for a line back to the sump, in the same fitting as the breathers. This version has no oil window or drain plug.' },
    ] },
    { name: 'Hose fittings', choices: [
      { id: 'an10', label: '-10 AN', note: 'Weld-on -10 AN male fittings on both breathers, and on the sump return if you choose it. They are welded in place, so the size is fixed once the can is made.' },
      { id: 'an12', label: '-12 AN', note: 'Weld-on -12 AN male fittings on both breathers, and on the sump return if you choose it. They are welded in place, so the size is fixed once the can is made.' },
      { id: 'barb', label: '3/4 inch barb', note: 'Weld-on barbs for 19 mm hose on both breathers, and on the sump return if you choose it. They are welded in place, so the size is fixed once the can is made.' },
    ] },
  ],
  specs: [
    ['Material', '5052 aluminium sheet, 6061 aluminium fittings'],
    ['Made by', 'Cut, folded and TIG welded'],
    ['Finish', 'Brushed aluminium with clear anodised vent plate and window frames'],
    ['Body size', '245 x 168 x 150 mm'],
  ],
  images: [
    ['01-hero-{build}.jpg', 'Aluminium catch can with a silver BNR vent plate and two breather fittings. {build}'],
    ['02-back-{build}.jpg', 'Underside showing the mounting plate, four spacers and rubber pads. {build}'],
    ['03-detail-{build}.jpg', 'Close-up of the silver vent plate with BNR cut through it over the black filter foam. {build}'],
    ['04-exploded-{build}.jpg', 'All the parts separated in assembly order, showing the baffles, foam and mounts. {build}'],
    ['05-fitted-{build}.jpg', 'Catch can in position on the battery tray of a 3D-scanned R32 GT-R engine bay. {build}'],
  ],
},
];
