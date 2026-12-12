// Keys refer to institutional IDs. Text here is original editorial interpretation.
type Pair = [string, string, string, string, string, string];
export const issues: { title: string; pairs: Pair[] }[] = [
  {
    title: 'Attention',
    pairs: [
      [
        '37846437',
        '16260330',
        'A signal',
        'What happens when one colour tells you where to look?',
        'Follow the red 8 back to the masthead. Now look for the single orange control on the receiver. In a field of black marks, one exception can tell you where to begin.',
        'Colour',
      ],
      [
        '11163784',
        'chndm_1960-79-10',
        'Repetition',
        'When does repeating something make it easier to understand?',
        'Your eye sorts the fruit by following the rows. On the cotton, the repeated medallion lets you continue the pattern beyond the cut edge.',
        'Rhythm',
      ],
      [
        '143846',
        'chndm_1943-33-1-32',
        'The frame',
        'How does a border change what feels important?',
        'The poster fits letters, a picture and an address inside one narrow rule. On Alice Cordelia Morse’s cover, the knotted border becomes the image.',
        'Composition',
      ],
    ],
  },
  {
    title: 'Construction',
    pairs: [
      [
        '150985',
        'chndm_1985-103-260',
        'Joining',
        'Which part of a joint do you notice first?',
        'The two curves in the chair back cross in plain sight. On the travelling fork, a small stretch of chiselled metal draws attention to the place where the handle turns.',
        'Detail',
      ],
      [
        'chndm_2016-9-2',
        '160807',
        'Folding',
        'Where does an object go when it closes?',
        'The fan gathers a broad painted surface into the width of a stick. Look beneath the tabletop for a second answer. Its supports can fold away while the top keeps its shape.',
        'Function',
      ],
      [
        'chndm_2007-45-11',
        '110790',
        'Structure',
        'Can you trace a path through empty space?',
        'The staircase turns around a shaft of air. The stool holds its seat above a knot of curved supports. Try following the openings between the solid parts.',
        'Structure',
      ],
    ],
  },
  {
    title: 'Information',
    pairs: [
      [
        'chndm_1976-103-19',
        'chndm_1945-55-27',
        'Grids',
        'What can a square help you compare?',
        'The checkered ground makes the curve of the ivy easier to follow. In the printer’s notebook the grid holds still so the tiny differences between swatches can stand out.',
        'Rhythm',
      ],
      [
        'chndm_1963-39-560',
        'chndm_1938-57-785',
        'Symbols',
        'How much can a single letter carry?',
        'An A on a luggage label tells a handler where a bag belongs. The J above Jupiter gives a reader a picture to remember the letter by.',
        'Typography',
      ],
      [
        'chndm_1945-20-15-a_c',
        'chndm_1921-6-332-65',
        'Instructions',
        'Could you make the full-sized object from this?',
        'The small garments show how fabric gathers at the waist. The chair print changes viewpoint to show the outline of each seat. One lesson uses a sample you can touch, the other a view you seldom see.',
        'Proportion',
      ],
    ],
  },
];
export const connections: [string, string, string, string][] = [
  ...issues.flatMap((issue) =>
    issue.pairs.map(([a, b, title, , , quality]): [string, string, string, string] => [
      a,
      b,
      title,
      quality,
    ]),
  ),
  ['chndm_1921-22-61', '150685', 'Small compartments turn loose objects into a set.', 'Function'],
  [
    '296869',
    'chndm_1941-69-152',
    'Flowers are built from small pieces of colour, in glass and in thread.',
    'Colour',
  ],
  ['162398', '37846437', 'Blocks of colour divide a long horizontal field.', 'Composition'],
  [
    '101049',
    'chndm_1963-39-560',
    'A circular mark brings the eye back to the centre.',
    'Composition',
  ],
  [
    '100983',
    'chndm_1981-28-135',
    'Letters surround a demonstration of textile craft.',
    'Typography',
  ],
  ['100996', '150738', 'A double border holds a grid inside a larger rectangle.', 'Structure'],
  [
    '168002',
    'chndm_1935-12-1-16',
    'A figure holds a sheet inside the sheet we are looking at.',
    'Detail',
  ],
  ['82525', '149015', 'A circle balances above a narrow support.', 'Proportion'],
  ['124009', 'chndm_1940-120-24', 'A centred field is framed on all four sides.', 'Composition'],
  ['chndm_1952-161-226', '126807', 'Narrow supports meet at a pivot.', 'Function'],
  [
    'chndm_1938-88-1222',
    'chndm_1921-6-396-4',
    'Symmetry gives the centre the status of an entrance.',
    'Structure',
  ],
  [
    'chndm_1960-126-15',
    '143846',
    'A narrow rectangle guides movement from one end to the other.',
    'Proportion',
  ],
  [
    'chndm_1938-88-1082',
    'chndm_1943-33-1-32',
    'A curved outline gathers smaller marks around a centre.',
    'Rhythm',
  ],
  ['129201', 'chndm_1981-1-24', 'A pale silhouette cuts across a saturated field.', 'Colour'],
];
