// Everything that is easy to change. Save, then reload the page.
// Colours marked "hex" must be written as '#rrggbb'. The others can be any CSS colour.
window.JELLYFISH = {

  // ---------- words ----------
  title: 'ASCII Jellyfish',                       // the browser tab
  description: 'A giant jellyfish, drawn in text characters, swimming down the page.',
  name: 'Your\nName',                             // the big letters; \n starts a new line
  tagline: 'One line about who you are.\nAnother about what you make.',
  handle: '@irunthesh0w',                         // the small upright word on the left
  menu: [
    { text: 'About', link: '#about' },
    { text: 'Things I built', link: '#built' },
    { text: 'Jellyfish', link: 'guide/' }
  ],
  projects: {
    heading: 'Projects',
    list: [
      { name: 'Project name', link: '#built', text: 'What it is, in one short sentence.\nWhat it is made with, and the part of it you like best.' }
    ]
  },
  contact: {
    heading: 'Contact Info',
    text: 'Contact me to design your website',
    email: 'ninthmoon19@gmail.com',               // '' for none
    links: [
      { text: 'GitHub', link: 'https://github.com/irunthesh0w' }
    ]
  },
  notice: '© 2026 @irunthesh0w',                  // the last line of the page

  // The letters of these words are hidden in the jellyfish: here and there one stands in place of a 1 or a 0.
  // Letters, digits and @ _ . - / work, up to 30 different ones. [] for none.
  hiddenWords: ['GET/jelly200', '@irunthesh0w'],

  // ---------- colours ----------
  startWith: 'light',                             // 'light' or 'dark'; a visitor who clicks the icon keeps their own choice
  palette: 'blue',                                // 'blue', or one from palettes.js: 'wine', 'dusk', 'lagoon', 'jade', 'iris', 'ember', 'moss', 'rose'
  paletteDots: true,                              // the small dots under the light/dark button, for visitors to try every palette. false for none
  colors: {                                       // the colours of 'blue'. The other palettes have their own, in palettes.js
    light: {
      // The water, from the top of the page (0) to its end (1). hex
      water: [[0, '#8cc4f0'], [0.12, '#74b2e6'], [0.25, '#5a9edc'], [0.37, '#3f86cc'], [0.50, '#1f5aa3'], [0.62, '#0f3677'], [0.75, '#071d4c'], [0.88, '#030b24'], [1, '#02040b']],
      jellyfish: ['#3a4350', '#1a1f27', '#05070a'],                                   // faint parts to the densest. 3 hex
      tentacles: ['#122296', '#243eeb', '#548cfa', '#96cdff', '#e8f8ff'],             // further down, where the water is dark. 5 hex
      name: '#0b0e13', halo: '#92c8f6',           // the big letters, and the light round them
      tagline: '#020407',
      heading: 'rgb(150 176 250 / 0.85)', projectText: '#94a9e9', contactText: '#6f88d6', notice: '#6f88d6'
    },
    dark: {
      water: [[0, '#02040b'], [0.12, '#030b24'], [0.25, '#071d4c'], [0.38, '#0f3677'], [0.50, '#1f5aa3'], [0.63, '#3f86cc'], [0.75, '#5a9edc'], [0.88, '#74b2e6'], [1, '#8cc4f0']],
      jellyfish: ['#122296', '#243eeb', '#548cfa', '#96cdff', '#e8f8ff'],             // faint parts to the brightest. 5 hex
      tentacles: ['#1a2ea0', '#081260'],                                              // further down, where the water is light. 2 hex
      name: 'rgb(150 176 252)',
      tagline: '#dbe5ff',
      heading: '#060d2c', projectText: '#04081c', contactText: '#04081c', notice: '#04081c'
    },
    glow: '#1634b9',                              // the light inside the bell. hex
    ring: '#0c2280'                               // the faint light in the water round it. hex
  }
};
