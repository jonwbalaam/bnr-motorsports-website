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

window.BNR_PRODUCTS = [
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
