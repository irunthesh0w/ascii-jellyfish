// Every colour combination, by role. A jellyfish never names a colour: its light says which part is body, accent or strand.
// Change a combination here and every jellyfish changes with it.
//   water   the gradient from the top of the page (0) to its end (1), in light and in dark mode
//   body, accent, strand   two colours each: on dark water, on light water
//   glow    neon only: how far the light of the characters spreads into the water
//   metal   1 for a metallic finish: bright and dark bands that stand still in the water, so the shine slides over the jellyfish as it swims
// The neon rule: the water stays almost black but keeps a hue; the body is one bright pure colour; the accent is a paler relative
// of the body, not its opposite; the strand sits between them. Only light on the dark side glows, so on light water the same hues turn to deep ink.
window.COMBINATIONS = {
  // System 1, the water has the colour: the jellyfish has none, only dark or pale characters. These open in light mode, where the water shows.
  blue: { start: 'light',
    water: { light: [[0, '#8cc4f0'], [0.12, '#74b2e6'], [0.25, '#5a9edc'], [0.37, '#3f86cc'], [0.5, '#1f5aa3'], [0.62, '#0f3677'], [0.75, '#071d4c'], [0.88, '#030b24'], [1, '#02040b']],
             dark:  [[0, '#02040b'], [0.12, '#030b24'], [0.25, '#071d4c'], [0.38, '#0f3677'], [0.5, '#1f5aa3'], [0.63, '#3f86cc'], [0.75, '#5a9edc'], [0.88, '#74b2e6'], [1, '#8cc4f0']] },
    body:   ['#cbe4f8', '#02040b'],
    accent: ['#cbe4f8', '#02040b'],
    strand: ['#cbe4f8', '#02040b'],
    words: { light: { name: '#0b0e13', tagline: '#020407', heading: 'rgb(150 176 250 / 0.85)', projectText: '#94a9e9', contactText: '#6f88d6' },
             dark:  { name: 'rgb(150 176 252)', tagline: '#dbe5ff', heading: '#060d2c', projectText: '#04081c', contactText: '#04081c' } }
  },
  wine: { start: 'light',
    water: { light: [[0, '#f7d6d6'], [0.12, '#ecb6bc'], [0.25, '#dc92a0'], [0.37, '#c86c80'], [0.5, '#9a3854'], [0.62, '#6a1c38'], [0.75, '#3a0c22'], [0.88, '#1c0510'], [1, '#02040b']],
             dark:  [[0, '#02040b'], [0.12, '#1c0510'], [0.25, '#3a0c22'], [0.38, '#6a1c38'], [0.5, '#9a3854'], [0.63, '#c86c80'], [0.75, '#dc92a0'], [0.88, '#ecb6bc'], [1, '#f7d6d6']] },
    body:   ['#fbeded', '#02040b'],
    accent: ['#fbeded', '#02040b'],
    strand: ['#fbeded', '#02040b'],
    words: { light: { name: '#2a0515', tagline: '#0d0207', heading: '#ffb8a8', projectText: '#ffb8a8', contactText: '#ffb8a8' },
             dark:  { name: '#ffb8a8', tagline: '#fff0ea', heading: '#1c0410', projectText: '#1c0410', contactText: '#1c0410' } }
  },
  lagoon: { start: 'light',
    water: { light: [[0, '#c6eae8'], [0.12, '#9cd6d6'], [0.25, '#72bfc2'], [0.37, '#4aa5ac'], [0.5, '#1f7f8a'], [0.62, '#126070'], [0.75, '#0b454e'], [0.88, '#05212a'], [1, '#02080e']],
             dark:  [[0, '#02080e'], [0.12, '#05212a'], [0.25, '#0b454e'], [0.38, '#126070'], [0.5, '#1f7f8a'], [0.63, '#4aa5ac'], [0.75, '#72bfc2'], [0.88, '#9cd6d6'], [1, '#c6eae8']] },
    body:   ['#e5f6f5', '#02080e'],
    accent: ['#e5f6f5', '#02080e'],
    strand: ['#e5f6f5', '#02080e'],
    words: { light: { name: '#021b22', tagline: '#01090b', heading: '#b4ece0', projectText: '#b4ece0', contactText: '#b4ece0' },
             dark:  { name: '#a8e6dc', tagline: '#e6fffb', heading: '#021c24', projectText: '#021c24', contactText: '#021c24' } }
  },
  iris: { start: 'light',
    water: { light: [[0, '#dcd3f6'], [0.12, '#bfb0ec'], [0.25, '#a692de'], [0.37, '#8a72d0'], [0.5, '#6148ac'], [0.62, '#38246e'], [0.75, '#24154c'], [0.88, '#150d2e'], [1, '#0a0716']],
             dark:  [[0, '#0a0716'], [0.12, '#150d2e'], [0.25, '#24154c'], [0.38, '#38246e'], [0.5, '#6148ac'], [0.63, '#8a72d0'], [0.75, '#a692de'], [0.88, '#bfb0ec'], [1, '#dcd3f6']] },
    body:   ['#efebfb', '#0a0716'],
    accent: ['#efebfb', '#0a0716'],
    strand: ['#efebfb', '#0a0716'],
    words: { light: { name: '#12083d', tagline: '#060313', heading: '#d4c6fb', projectText: '#d4c6fb', contactText: '#d4c6fb' },
             dark:  { name: '#cdbcf7', tagline: '#efe8ff', heading: '#10062e', projectText: '#10062e', contactText: '#10062e' } }
  },
  moss: { start: 'light',
    water: { light: [[0, '#e1e8c6'], [0.12, '#c5d29e'], [0.25, '#a4ba78'], [0.37, '#809c58'], [0.5, '#52703a'], [0.62, '#36502a'], [0.75, '#22341a'], [0.88, '#10190d'], [1, '#060a06']],
             dark:  [[0, '#060a06'], [0.12, '#10190d'], [0.25, '#22341a'], [0.38, '#36502a'], [0.5, '#52703a'], [0.63, '#809c58'], [0.75, '#a4ba78'], [0.88, '#c5d29e'], [1, '#e1e8c6']] },
    body:   ['#f2f5e5', '#060a06'],
    accent: ['#f2f5e5', '#060a06'],
    strand: ['#f2f5e5', '#060a06'],
    words: { light: { name: '#0b1805', tagline: '#040802', heading: '#dcd8a0', projectText: '#dcd8a0', contactText: '#dcd8a0' },
             dark:  { name: '#dcd8a0', tagline: '#fbf8df', heading: '#0a1604', projectText: '#0a1604', contactText: '#0a1604' } }
  },
  // System 2, the jellyfish has the colour: the water is almost black and the jellyfish glows. These open in dark mode.
  pearl: { glow: 1,
    water: { light: [[0, '#f7f9fc'], [0.125, '#eaeff6'], [0.25, '#dde4ef'], [0.375, '#d0dae8'], [0.5, '#c3d0e2'], [0.625, '#99a6ba'], [0.75, '#707d93'], [0.875, '#46546c'], [1, '#1c2a44']],
             dark:  [[0, '#020308'], [0.125, '#04060d'], [0.25, '#050812'], [0.375, '#060b17'], [0.5, '#080e1c'], [0.625, '#0c1324'], [0.75, '#0f182c'], [0.875, '#121e34'], [1, '#16233c']] },
    body:   ['#dfe9fa', '#2c3f63'],
    accent: ['#fffaf0', '#8a5f1a'],
    strand: ['#d6e4fa', '#46608c'],
    words: { light: { name: '#2c3f63', tagline: '#05060f', heading: '#dfe9fa', projectText: '#e1e9f4', contactText: '#e1e9f4' },
             dark:  { name: '#dfe9fa', tagline: '#e1e9f4', heading: '#dfe9fa', projectText: '#e1e9f4', contactText: '#e1e9f4' } }
  },
  ember: { glow: 1,
    water: { light: [[0, '#fff0e2'], [0.125, '#fce2d0'], [0.25, '#f8d4bf'], [0.375, '#f5c5ae'], [0.5, '#f2b79c'], [0.625, '#c88d7c'], [0.75, '#9e635b'], [0.875, '#74393a'], [1, '#4a0f1a']],
             dark:  [[0, '#050102'], [0.125, '#090204'], [0.25, '#0e0306'], [0.375, '#120408'], [0.5, '#16050a'], [0.625, '#1f070c'], [0.75, '#28080f'], [0.875, '#310a12'], [1, '#3a0c14']] },
    body:   ['#ff6a58', '#8a1418'],
    accent: ['#f2dc5c', '#7a5a00'],
    strand: ['#ffa36b', '#a8400c'],
    words: { light: { name: '#8a1418', tagline: '#05060f', heading: '#ff6a58', projectText: '#ffcbc5', contactText: '#ffcbc5' },
             dark:  { name: '#ff6a58', tagline: '#ffcbc5', heading: '#ff6a58', projectText: '#ffcbc5', contactText: '#ffcbc5' } }
  },
  aqua: { glow: 1,
    water: { light: [[0, '#e4fbf8'], [0.125, '#d0f3f0'], [0.25, '#bcece7'], [0.375, '#a8e4de'], [0.5, '#94dcd6'], [0.625, '#72b8b4'], [0.75, '#509393'], [0.875, '#2e6e72'], [1, '#0c4a50']],
             dark:  [[0, '#010708'], [0.125, '#020c0d'], [0.25, '#021012'], [0.375, '#021418'], [0.5, '#03191d'], [0.625, '#042328'], [0.75, '#052c34'], [0.875, '#06363f'], [1, '#07404a']] },
    body:   ['#3fdcd2', '#0a5a5c'],
    accent: ['#d9ffe6', '#1f7a4c'],
    strand: ['#6fb4ff', '#1c4a94'],
    words: { light: { name: '#0a5a5c', tagline: '#05060f', heading: '#3fdcd2', projectText: '#bcf3ef', contactText: '#bcf3ef' },
             dark:  { name: '#3fdcd2', tagline: '#bcf3ef', heading: '#3fdcd2', projectText: '#bcf3ef', contactText: '#bcf3ef' } }
  },
  electric: { glow: 1,
    water: { light: [[0, '#e6f0ff'], [0.125, '#d4e2fb'], [0.25, '#c2d4f6'], [0.375, '#b1c6f2'], [0.5, '#9fb8ee'], [0.625, '#7b91ca'], [0.75, '#576aa5'], [0.875, '#334380'], [1, '#0f1c5c']],
             dark:  [[0, '#02030f'], [0.125, '#03061d'], [0.25, '#040a2a'], [0.375, '#050d38'], [0.5, '#061046'], [0.625, '#081656'], [0.75, '#091d66'], [0.875, '#0a2476'], [1, '#0c2a86']] },
    body:   ['#58a6ff', '#0a2f8a'],
    accent: ['#e6b0ff', '#7a2aa8'],
    strand: ['#74efe6', '#0b6470'],
    words: { light: { name: '#0a2f8a', tagline: '#05060f', heading: '#58a6ff', projectText: '#c5e0ff', contactText: '#c5e0ff' },
             dark:  { name: '#58a6ff', tagline: '#c5e0ff', heading: '#58a6ff', projectText: '#c5e0ff', contactText: '#c5e0ff' } }
  },
  ultraviolet: { glow: 1,
    water: { light: [[0, '#f1e8ff'], [0.125, '#e6d8fb'], [0.25, '#dac7f6'], [0.375, '#ceb6f2'], [0.5, '#c3a6ee'], [0.625, '#9c80ca'], [0.75, '#745ba6'], [0.875, '#4d3682'], [1, '#26105e']],
             dark:  [[0, '#05020f'], [0.125, '#0a041d'], [0.25, '#10062c'], [0.375, '#15083a'], [0.5, '#1a0a48'], [0.625, '#220d5a'], [0.75, '#2a106c'], [0.875, '#32127e'], [1, '#3a1590']] },
    body:   ['#a583ff', '#35128a'],
    accent: ['#a6e4ff', '#0a5a8c'],
    strand: ['#ff9fd6', '#97206a'],
    words: { light: { name: '#35128a', tagline: '#05060f', heading: '#a583ff', projectText: '#e0d4ff', contactText: '#e0d4ff' },
             dark:  { name: '#a583ff', tagline: '#e0d4ff', heading: '#a583ff', projectText: '#e0d4ff', contactText: '#e0d4ff' } }
  },
  silver: { glow: .8, metal: 1,
    water: { light: [[0, '#f4f6f9'], [0.125, '#e8ecf1'], [0.25, '#dde2e8'], [0.375, '#d2d8e0'], [0.5, '#c6ced8'], [0.625, '#9fa7b2'], [0.75, '#78808b'], [0.875, '#515964'], [1, '#2a323e']],
             dark:  [[0, '#030406'], [0.125, '#05060a'], [0.25, '#06090e'], [0.375, '#080c11'], [0.5, '#0a0e15'], [0.625, '#0e131b'], [0.75, '#121822'], [0.875, '#161d28'], [1, '#1a222e']] },
    body:   ['#b4c0d0', '#33404f'],
    accent: ['#f6e2ee', '#6a4a62'],
    strand: ['#93abbe', '#3c5264'],
    words: { light: { name: '#33404f', tagline: '#05060f', heading: '#b4c0d0', projectText: '#e5e9ef', contactText: '#e5e9ef' },
             dark:  { name: '#b4c0d0', tagline: '#e5e9ef', heading: '#b4c0d0', projectText: '#e5e9ef', contactText: '#e5e9ef' } }
  },
  coral: { glow: 1,
    water: { light: [[0, '#ffe9ee'], [0.125, '#f6d5e6'], [0.25, '#ecc2df'], [0.375, '#e2aed8'], [0.5, '#d99ad0'], [0.625, '#ad77b2'], [0.75, '#825494'], [0.875, '#563276'], [1, '#2a0f58']],
             dark:  [[0, '#04020e'], [0.125, '#08041a'], [0.25, '#0c0625'], [0.375, '#100830'], [0.5, '#140a3c'], [0.625, '#1a0c49'], [0.75, '#1f0f56'], [0.875, '#241263'], [1, '#2a1470']] },
    body:   ['#ff6fa8', '#6a0038'],
    accent: ['#ffd08a', '#a04a00'],
    strand: ['#a98bff', '#3a1c90'],
    words: { light: { name: '#6a0038', tagline: '#05060f', heading: '#ff6fa8', projectText: '#ffcde1', contactText: '#ffcde1' },
             dark:  { name: '#ff6fa8', tagline: '#ffcde1', heading: '#ff6fa8', projectText: '#ffcde1', contactText: '#ffcde1' } }
  },
  gold: { glow: .8, metal: 1,
    water: { light: [[0, '#fcf5e6'], [0.125, '#f6ecd7'], [0.25, '#f1e4c8'], [0.375, '#ecdcb9'], [0.5, '#e6d3aa'], [0.625, '#bfab84'], [0.75, '#98825d'], [0.875, '#715a36'], [1, '#4a3210']],
             dark:  [[0, '#050302'], [0.125, '#080503'], [0.25, '#0c0704'], [0.375, '#0f0904'], [0.5, '#120b05'], [0.625, '#180f06'], [0.75, '#1e1208'], [0.875, '#241609'], [1, '#2a1a0a']] },
    body:   ['#d9a441', '#6e4308'],
    accent: ['#ffd36a', '#8a5a00'],
    strand: ['#b87a3a', '#7a4312'],
    words: { light: { name: '#6e4308', tagline: '#05060f', heading: '#d9a441', projectText: '#f2dfbc', contactText: '#f2dfbc' },
             dark:  { name: '#d9a441', tagline: '#f2dfbc', heading: '#d9a441', projectText: '#f2dfbc', contactText: '#f2dfbc' } }
  },
  lantern: { glow: 1,
    water: { light: [[0, '#eef7fd'], [0.125, '#dcebf6'], [0.25, '#cadfee'], [0.375, '#b8d3e6'], [0.5, '#a6c7de'], [0.625, '#7fa3bd'], [0.75, '#587f9b'], [0.875, '#325b79'], [1, '#0c3857']],
             dark:  [[0, '#01040a'], [0.125, '#020810'], [0.25, '#030c17'], [0.375, '#04101e'], [0.5, '#051525'], [0.625, '#071c31'], [0.75, '#09243d'], [0.875, '#0b2b49'], [1, '#0d3355']] },
    body:   ['#a8d2f2', '#164a72'],
    accent: ['#ffc45c', '#9a4e00'],
    strand: ['#86aed0', '#3d6c92'],
    words: { light: { name: '#164a72', tagline: '#05060f', heading: '#ffd48a', projectText: '#dcecf8', contactText: '#dcecf8' },
             dark:  { name: '#a8d2f2', tagline: '#dcecf8', heading: '#ffc45c', projectText: '#dcecf8', contactText: '#dcecf8' } }
  }
};
