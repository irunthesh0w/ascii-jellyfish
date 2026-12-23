// Ready-made colours. To use one, write its name after "palette" in config.js.
// Each has the same parts as "colors" in config.js, where they are explained. To make your own, copy one and give it a new name.
window.PALETTES = {
  wine: {
    light: {
      water: [[0, '#f7d6d6'], [0.12, '#ecb6bc'], [0.25, '#dc92a0'], [0.37, '#c86c80'], [0.5, '#9a3854'], [0.62, '#6a1c38'], [0.75, '#3a0c22'], [0.88, '#1c0510'], [1, '#02040b']],
      jellyfish: ['#5a1220', '#34061a', '#15020a'],
      tentacles: ['#5a1220', '#c02040', '#f06a70', '#ffb8a8', '#fff2ea'],
      name: '#2a0515', halo: '#f7d6d6', tagline: '#0d0207',
      heading: '#ffb8a8', projectText: '#ffb8a8', contactText: '#ffb8a8', notice: '#ffb8a8'
    },
    dark: {
      water: [[0, '#02040b'], [0.12, '#1c0510'], [0.25, '#3a0c22'], [0.38, '#6a1c38'], [0.5, '#9a3854'], [0.63, '#c86c80'], [0.75, '#dc92a0'], [0.88, '#ecb6bc'], [1, '#f7d6d6']],
      jellyfish: ['#5a1220', '#c02040', '#f06a70', '#ffb8a8', '#fff2ea'],
      tentacles: ['#5a1028', '#34061a'],
      name: '#ffb8a8', tagline: '#fff0ea',
      heading: '#1c0410', projectText: '#1c0410', contactText: '#1c0410', notice: '#1c0410'
    },
    glow: '#a01838', ring: '#601020'
  },
  dusk: {
    light: {
      water: [[0, '#f2d0ca'], [0.12, '#e4b2b2'], [0.25, '#d2909a'], [0.37, '#b96a7e'], [0.5, '#8f4262'], [0.62, '#6a2c56'], [0.75, '#431d4c'], [0.88, '#15123c'], [1, '#04071a']],
      jellyfish: ['#4a3f98', '#1c0826', '#0b030f'],
      tentacles: ['#4a3f98', '#8a63b8', '#cc8fb0', '#f6bfae', '#ffeee2'],
      name: '#16061e', halo: '#f2d0ca', tagline: '#07020a',
      heading: '#f6bfae', projectText: '#f6bfae', contactText: '#f6bfae', notice: '#f6bfae'
    },
    dark: {
      water: [[0, '#04071a'], [0.12, '#15123c'], [0.25, '#431d4c'], [0.38, '#6a2c56'], [0.5, '#8f4262'], [0.63, '#b96a7e'], [0.75, '#d2909a'], [0.88, '#e4b2b2'], [1, '#f2d0ca']],
      jellyfish: ['#4a3f98', '#8a63b8', '#cc8fb0', '#f6bfae', '#ffeee2'],
      tentacles: ['#30103a', '#1c0826'],
      name: '#ffc4b4', tagline: '#fff0ea',
      heading: '#1c0826', projectText: '#1c0826', contactText: '#1c0826', notice: '#1c0826'
    },
    glow: '#7a3a86', ring: '#3a2470'
  },
  lagoon: {
    light: {
      water: [[0, '#c6eae8'], [0.12, '#9cd6d6'], [0.25, '#72bfc2'], [0.37, '#4aa5ac'], [0.5, '#1f7f8a'], [0.62, '#126070'], [0.75, '#0b454e'], [0.88, '#05212a'], [1, '#02080e']],
      jellyfish: ['#146070', '#03222a', '#010e11'],
      tentacles: ['#146070', '#2c98a0', '#6cc8c0', '#b4ece0', '#f2fffb'],
      name: '#021b22', halo: '#c6eae8', tagline: '#01090b',
      heading: '#b4ece0', projectText: '#b4ece0', contactText: '#b4ece0', notice: '#b4ece0'
    },
    dark: {
      water: [[0, '#02080e'], [0.12, '#05212a'], [0.25, '#0b454e'], [0.38, '#126070'], [0.5, '#1f7f8a'], [0.63, '#4aa5ac'], [0.75, '#72bfc2'], [0.88, '#9cd6d6'], [1, '#c6eae8']],
      jellyfish: ['#146070', '#2c98a0', '#6cc8c0', '#b4ece0', '#f2fffb'],
      tentacles: ['#063a44', '#03222a'],
      name: '#a8e6dc', tagline: '#e6fffb',
      heading: '#021c24', projectText: '#021c24', contactText: '#021c24', notice: '#021c24'
    },
    glow: '#137880', ring: '#0a4854'
  },
  jade: {
    light: {
      water: [[0, '#c6eade'], [0.12, '#9bd5c6'], [0.25, '#70bfae'], [0.37, '#46a594'], [0.5, '#1c7f73'], [0.62, '#126058'], [0.75, '#0b413c'], [0.88, '#05211f'], [1, '#02090c']],
      jellyfish: ['#14635a', '#032422', '#010e0e'],
      tentacles: ['#14635a', '#2c9a88', '#6cc8b0', '#b4ecd6', '#f2fff8'],
      name: '#021d1b', halo: '#c6eade', tagline: '#010909',
      heading: '#b4ecd6', projectText: '#b4ecd6', contactText: '#b4ecd6', notice: '#b4ecd6'
    },
    dark: {
      water: [[0, '#02090c'], [0.12, '#05211f'], [0.25, '#0b413c'], [0.38, '#126058'], [0.5, '#1c7f73'], [0.63, '#46a594'], [0.75, '#70bfae'], [0.88, '#9bd5c6'], [1, '#c6eade']],
      jellyfish: ['#14635a', '#2c9a88', '#6cc8b0', '#b4ecd6', '#f2fff8'],
      tentacles: ['#063a36', '#032422'],
      name: '#a8e6cf', tagline: '#e6fff5',
      heading: '#021e1a', projectText: '#021e1a', contactText: '#021e1a', notice: '#021e1a'
    },
    glow: '#137a6c', ring: '#0a4a48'
  },
  iris: {
    light: {
      water: [[0, '#dcd3f6'], [0.12, '#bfb0ec'], [0.25, '#a692de'], [0.37, '#8a72d0'], [0.5, '#6148ac'], [0.62, '#38246e'], [0.75, '#24154c'], [0.88, '#150d2e'], [1, '#0a0716']],
      jellyfish: ['#4a34a0', '#170a4c', '#09041e'],
      tentacles: ['#4a34a0', '#7a5fd8', '#a892f0', '#d4c6fb', '#f7f2ff'],
      name: '#12083d', halo: '#dcd3f6', tagline: '#060313',
      heading: '#d4c6fb', projectText: '#d4c6fb', contactText: '#d4c6fb', notice: '#d4c6fb'
    },
    dark: {
      water: [[0, '#0a0716'], [0.12, '#150d2e'], [0.25, '#24154c'], [0.38, '#38246e'], [0.5, '#6148ac'], [0.63, '#8a72d0'], [0.75, '#a692de'], [0.88, '#bfb0ec'], [1, '#dcd3f6']],
      jellyfish: ['#4a34a0', '#7a5fd8', '#a892f0', '#d4c6fb', '#f7f2ff'],
      tentacles: ['#2a1878', '#170a4c'],
      name: '#cdbcf7', tagline: '#efe8ff',
      heading: '#10062e', projectText: '#10062e', contactText: '#10062e', notice: '#10062e'
    },
    glow: '#5836b4', ring: '#33207a'
  },
  ember: {
    light: {
      water: [[0, '#f9dfc4'], [0.12, '#eebe96'], [0.25, '#df9c68'], [0.37, '#cb7842'], [0.5, '#a04a20'], [0.62, '#7c3216'], [0.75, '#5a2013'], [0.88, '#2a0d0c'], [1, '#0d0508']],
      jellyfish: ['#7a2c14', '#280a02', '#100401'],
      tentacles: ['#7a2c14', '#c25a2a', '#ee9a5c', '#ffd0a0', '#fff4e2'],
      name: '#200802', halo: '#f9dfc4', tagline: '#0a0301',
      heading: '#ffd0a0', projectText: '#ffd0a0', contactText: '#ffd0a0', notice: '#ffd0a0'
    },
    dark: {
      water: [[0, '#0d0508'], [0.12, '#2a0d0c'], [0.25, '#5a2013'], [0.38, '#7c3216'], [0.5, '#a04a20'], [0.63, '#cb7842'], [0.75, '#df9c68'], [0.88, '#eebe96'], [1, '#f9dfc4']],
      jellyfish: ['#7a2c14', '#c25a2a', '#ee9a5c', '#ffd0a0', '#fff4e2'],
      tentacles: ['#4a1608', '#280a02'],
      name: '#ffc896', tagline: '#fff0e0',
      heading: '#220802', projectText: '#220802', contactText: '#220802', notice: '#220802'
    },
    glow: '#a2441a', ring: '#5e220e'
  },
  moss: {
    light: {
      water: [[0, '#e1e8c6'], [0.12, '#c5d29e'], [0.25, '#a4ba78'], [0.37, '#809c58'], [0.5, '#52703a'], [0.62, '#36502a'], [0.75, '#22341a'], [0.88, '#10190d'], [1, '#060a06']],
      jellyfish: ['#3d5a2a', '#0e1e06', '#060c02'],
      tentacles: ['#3d5a2a', '#6f8a45', '#a9b46c', '#dcd8a0', '#fbf8df'],
      name: '#0b1805', halo: '#e1e8c6', tagline: '#040802',
      heading: '#dcd8a0', projectText: '#dcd8a0', contactText: '#dcd8a0', notice: '#dcd8a0'
    },
    dark: {
      water: [[0, '#060a06'], [0.12, '#10190d'], [0.25, '#22341a'], [0.38, '#36502a'], [0.5, '#52703a'], [0.63, '#809c58'], [0.75, '#a4ba78'], [0.88, '#c5d29e'], [1, '#e1e8c6']],
      jellyfish: ['#3d5a2a', '#6f8a45', '#a9b46c', '#dcd8a0', '#fbf8df'],
      tentacles: ['#1c3410', '#0e1e06'],
      name: '#dcd8a0', tagline: '#fbf8df',
      heading: '#0a1604', projectText: '#0a1604', contactText: '#0a1604', notice: '#0a1604'
    },
    glow: '#42652b', ring: '#2b4a22'
  },
  rose: {
    light: {
      water: [[0, '#fbe6de'], [0.12, '#f5c9c4'], [0.25, '#eba5ad'], [0.37, '#d98598'], [0.5, '#b85f7c'], [0.62, '#7a2c4f'], [0.75, '#48132f'], [0.88, '#230819'], [1, '#0d040c']],
      jellyfish: ['#8a2f4c', '#541530', '#260611'],
      tentacles: ['#93304f', '#d05a7a', '#ee94a6', '#fbc6cc', '#fff1f1'],
      name: '#2a0814', halo: '#ffe4de', tagline: '#0d0307',
      heading: '#fbc6cc', projectText: '#f6c8d0', contactText: '#e8aab8', notice: '#e8aab8'
    },
    dark: {
      water: [[0, '#0d040c'], [0.12, '#230819'], [0.25, '#48132f'], [0.38, '#7a2c4f'], [0.5, '#b85f7c'], [0.63, '#d98598'], [0.75, '#eba5ad'], [0.88, '#f5c9c4'], [1, '#fbe6de']],
      jellyfish: ['#93304f', '#d05a7a', '#ee94a6', '#fbc6cc', '#fff1f1'],
      tentacles: ['#5a1838', '#300a1e'],
      name: '#fbc6cc', halo: '#ffe4de', tagline: '#ffffff',
      heading: '#1c0512', projectText: '#1c0512', contactText: '#1c0512', notice: '#1c0512'
    },
    glow: '#9a2f57', ring: '#6a1838'
  }
};
